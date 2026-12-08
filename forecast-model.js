(function (root) {
  "use strict";

  const MIN_MATCHES = 20;
  const MIN_WINS_PER_SIDE = 3;
  const RIDGE = 1;
  const ROUNDS_PER_TIME_UNIT = 30;
  const Z_95 = 1.96;

  function sigmoid(value) {
    if (value >= 0) return 1 / (1 + Math.exp(-value));
    const exp = Math.exp(value);
    return exp / (1 + exp);
  }

  function solve3(matrix, vector) {
    const rows = matrix.map((row, index) => [...row, vector[index]]);
    for (let column = 0; column < 3; column += 1) {
      let pivot = column;
      for (let row = column + 1; row < 3; row += 1) {
        if (Math.abs(rows[row][column]) > Math.abs(rows[pivot][column])) pivot = row;
      }
      if (Math.abs(rows[pivot][column]) < 1e-10) return null;
      [rows[column], rows[pivot]] = [rows[pivot], rows[column]];
      const scale = rows[column][column];
      for (let offset = column; offset <= 3; offset += 1) rows[column][offset] /= scale;
      for (let row = 0; row < 3; row += 1) {
        if (row === column) continue;
        const factor = rows[row][column];
        for (let offset = column; offset <= 3; offset += 1) rows[row][offset] -= factor * rows[column][offset];
      }
    }
    return rows.map((row) => row[3]);
  }

  function signedHandicap(match, playerA, playerB) {
    if (!Number.isFinite(match.handicap) || match.handicap < 0) return null;
    if (match.handicap === 0) return 0;
    if (match.handicapGiver === playerA) return match.handicap;
    if (match.handicapGiver === playerB) return -match.handicap;
    return null;
  }

  function insufficient(sampleSize, reason) {
    return { status: "insufficient", sampleSize, reason, point: null, nextProbability: null };
  }

  function estimatePairForecast(matches, playerA, playerB, next) {
    const rows = (Array.isArray(matches) ? matches : [])
      .filter((match) => match.winner === playerA || match.winner === playerB)
      .map((match) => ({ x: signedHandicap(match, playerA, playerB), y: Number(match.winner === playerB) }))
      .filter((row) => row.x !== null);
    const count = rows.length;
    if (count < MIN_MATCHES) return insufficient(count, "场次不足");
    const bWins = rows.reduce((sum, row) => sum + row.y, 0);
    if (bWins < MIN_WINS_PER_SIDE || count - bWins < MIN_WINS_PER_SIDE) return insufficient(count, "双方胜场不足");

    const observedMin = Math.min(...rows.map((row) => row.x));
    const observedMax = Math.max(...rows.map((row) => row.x));
    if (observedMax <= observedMin) return insufficient(count, "让分档不足");
    const nextX = signedHandicap({ handicap: next?.handicap, handicapGiver: next?.giver }, playerA, playerB);
    if (nextX === null || nextX < observedMin || nextX > observedMax) return insufficient(count, "下一届让分缺少历史样本");

    const center = rows.reduce((sum, row) => sum + row.x, 0) / count;
    let coefficients = [0, 0.5, 0];
    let information = null;
    for (let iteration = 0; iteration < 30; iteration += 1) {
      const gradient = [0, 0, 0];
      information = Array.from({ length: 3 }, () => [0, 0, 0]);
      rows.forEach((row, index) => {
        const features = [1, row.x - center, (index - count + 1) / ROUNDS_PER_TIME_UNIT];
        const logOdds = features.reduce((sum, feature, term) => sum + feature * coefficients[term], 0);
        const probability = sigmoid(logOdds);
        const variance = probability * (1 - probability);
        for (let term = 0; term < 3; term += 1) {
          gradient[term] += (row.y - probability) * features[term];
          for (let other = 0; other < 3; other += 1) {
            information[term][other] += variance * features[term] * features[other];
          }
        }
      });
      for (const term of [0, 1, 2]) {
        gradient[term] -= RIDGE * coefficients[term];
        information[term][term] += RIDGE;
      }
      const step = solve3(information, gradient);
      if (!step || step.some((value) => !Number.isFinite(value))) return insufficient(count, "模型无法稳定拟合");
      coefficients = coefficients.map((value, term) => value + step[term]);
      if (Math.max(...step.map(Math.abs)) < 1e-8) break;
    }

    const [intercept, handicapEffect, timeEffect] = coefficients;
    if (!Number.isFinite(handicapEffect) || handicapEffect <= 0.05) return insufficient(count, "未观察到稳定的让分关系");
    const nextTime = 1 / ROUNDS_PER_TIME_UNIT;
    const currentIntercept = intercept + timeEffect * nextTime;
    const point = center - currentIntercept / handicapEffect;
    if (!Number.isFinite(point) || point < observedMin || point > observedMax) {
      return insufficient(count, "均势点超出已赛让分范围");
    }

    // 用最终拟合参数重算信息矩阵，再取 delta-method 近似区间。
    information = Array.from({ length: 3 }, () => [0, 0, 0]);
    rows.forEach((row, index) => {
      const features = [1, row.x - center, (index - count + 1) / ROUNDS_PER_TIME_UNIT];
      const logOdds = features.reduce((sum, feature, term) => sum + feature * coefficients[term], 0);
      const probability = sigmoid(logOdds);
      const variance = probability * (1 - probability);
      for (let term = 0; term < 3; term += 1) {
        for (let other = 0; other < 3; other += 1) {
          information[term][other] += variance * features[term] * features[other];
        }
      }
    });
    for (const term of [0, 1, 2]) information[term][term] += RIDGE;
    // 区间只反映模型内的不确定性，并非赛果保证。
    const pointGradient = [-1 / handicapEffect, currentIntercept / (handicapEffect ** 2), -nextTime / handicapEffect];
    const pointInfluence = solve3(information, pointGradient);
    const nextFeatures = [1, nextX - center, nextTime];
    const nextInfluence = solve3(information, nextFeatures);
    if (!pointInfluence || !nextInfluence) return insufficient(count, "模型不确定性无法估计");
    const pointVariance = pointGradient.reduce((sum, value, term) => sum + value * pointInfluence[term], 0);
    const logOddsVariance = nextFeatures.reduce((sum, value, term) => sum + value * nextInfluence[term], 0);
    if (!(pointVariance > 0) || !(logOddsVariance > 0)) return insufficient(count, "模型不确定性无法估计");

    const nextLogOdds = currentIntercept + handicapEffect * (nextX - center);
    const pointError = Z_95 * Math.sqrt(pointVariance);
    const oddsError = Z_95 * Math.sqrt(logOddsVariance);
    const sameHandicap = rows.filter((row) => row.x === nextX);
    return {
      status: "ok",
      sampleSize: count,
      point,
      pointInterval: [point - pointError, point + pointError],
      nextProbability: sigmoid(nextLogOdds),
      nextInterval: [sigmoid(nextLogOdds - oddsError), sigmoid(nextLogOdds + oddsError)],
      sameHandicap: { total: sameHandicap.length, bWins: sameHandicap.reduce((sum, row) => sum + row.y, 0) },
      probabilityAt: (handicap) => sigmoid(currentIntercept + handicapEffect * (handicap - center)),
    };
  }

  const api = { estimatePairForecast };
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.LionForecast = api;
})(globalThis);
