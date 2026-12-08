(function initLionPlayerIdentities(root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.LionPlayerIdentities = api;
})(typeof globalThis !== "undefined" ? globalThis : this, () => {
  const IDENTITY_GROUPS = Object.freeze([
    Object.freeze({
      id: "lion-king-person",
      label: "同一真人 · 三种器材身份",
      members: Object.freeze(["老狮王", "长胶狮王", "铁拍狮王"]),
    }),
  ]);

  function identityGroupFor(playerName) {
    return IDENTITY_GROUPS.find((group) => group.members.includes(playerName)) || null;
  }

  function isSamePersonPair(playerA, playerB) {
    if (!playerA || !playerB || playerA === playerB) return false;
    const groupA = identityGroupFor(playerA);
    const groupB = identityGroupFor(playerB);
    return Boolean(groupA && groupB && groupA.id === groupB.id);
  }

  function canFaceEachOther(playerA, playerB) {
    return Boolean(playerA && playerB && playerA !== playerB && !isSamePersonPair(playerA, playerB));
  }

  function countRealPeople(players) {
    const identities = new Set();
    players.forEach((player) => identities.add(identityGroupFor(player)?.id || `player:${player}`));
    return identities.size;
  }

  return {
    IDENTITY_GROUPS,
    identityGroupFor,
    isSamePersonPair,
    canFaceEachOther,
    countRealPeople,
  };
});
