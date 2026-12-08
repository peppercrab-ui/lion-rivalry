const {
  IDENTITY_GROUPS,
  identityGroupFor,
  isSamePersonPair,
  canFaceEachOther,
  countRealPeople,
} = window.LionPlayerIdentities;

let players = ["老狮王","幼狮","长胶狮王","幼幼狮","中海猛狮","中海智狮","帅狮","铁拍狮王"];

const initialRecords = [{"id":"base-1","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":0},{"id":"base-2","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":1},{"id":"base-3","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":1},{"id":"base-4","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":2},{"id":"base-5","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":3},{"id":"base-6","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":2,"bGames":4},{"id":"base-7","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":2},{"id":"base-8","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":2,"bGames":4},{"id":"base-9","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":2,"bGames":4},{"id":"base-10","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":2,"bGames":4},{"id":"base-11","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":3},{"id":"base-12","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":3},{"id":"base-13","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":2,"bGames":4},{"id":"base-14","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":3},{"id":"base-15","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":2,"bGames":4},{"id":"base-16","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":1,"bGames":4},{"id":"base-17","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":0},{"id":"base-18","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":1,"bGames":4},{"id":"base-19","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":3},{"id":"base-20","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":1,"bGames":4},{"id":"base-21","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":1},{"id":"base-22","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":1,"bGames":4},{"id":"base-23","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":1},{"id":"base-24","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":1,"bGames":4},{"id":"base-25","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":1,"bGames":4},{"id":"base-26","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":3,"bGames":4},{"id":"base-27","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":0},{"id":"base-28","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":0,"bGames":4},{"id":"base-29","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":0},{"id":"base-30","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":1},{"id":"base-31","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":1},{"id":"base-32","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":1},{"id":"base-33","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":3},{"id":"base-34","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":2,"bGames":4},{"id":"base-35","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":1,"bGames":4},{"id":"base-36","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":1},{"id":"base-37","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":1,"bGames":4},{"id":"base-38","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":3,"bGames":4},{"id":"base-39","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":2},{"id":"base-40","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":2,"bGames":4},{"id":"base-41","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":2},{"id":"base-42","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":2},{"id":"base-43","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":0,"bGames":4},{"id":"base-44","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":2,"bGames":4},{"id":"base-45","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":3},{"id":"base-46","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":3},{"id":"base-47","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":1,"bGames":4},{"id":"base-48","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":3,"bGames":4},{"id":"base-49","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":1},{"id":"base-50","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":2,"bGames":4},{"id":"base-51","source":"base","playerA":"长胶狮王","playerB":"幼狮","winner":"幼狮","aGames":3,"bGames":4},{"id":"base-52","source":"base","playerA":"长胶狮王","playerB":"幼狮","winner":"长胶狮王","aGames":4,"bGames":1},{"id":"base-53","source":"base","playerA":"长胶狮王","playerB":"幼狮","winner":"长胶狮王","aGames":4,"bGames":0},{"id":"base-54","source":"base","playerA":"长胶狮王","playerB":"幼狮","winner":"长胶狮王","aGames":4,"bGames":3},{"id":"base-55","source":"base","playerA":"长胶狮王","playerB":"幼狮","winner":"长胶狮王","aGames":4,"bGames":2},{"id":"base-56","source":"base","playerA":"长胶狮王","playerB":"幼狮","winner":"幼狮","aGames":2,"bGames":4},{"id":"base-57","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":0,"bGames":4},{"id":"base-58","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":3},{"id":"base-59","source":"base","playerA":"长胶狮王","playerB":"幼狮","winner":"幼狮","aGames":1,"bGames":4},{"id":"base-60","source":"base","playerA":"长胶狮王","playerB":"幼狮","winner":"幼狮","aGames":0,"bGames":4},{"id":"base-61","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":2},{"id":"base-62","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":1,"bGames":4},{"id":"base-63","source":"base","playerA":"长胶狮王","playerB":"幼狮","winner":"长胶狮王","aGames":4,"bGames":3},{"id":"base-64","source":"base","playerA":"长胶狮王","playerB":"幼狮","winner":"长胶狮王","aGames":4,"bGames":2},{"id":"base-65","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":2,"bGames":4},{"id":"base-66","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":1},{"id":"base-67","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"幼幼狮","aGames":2,"bGames":4},{"id":"base-68","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"老狮王","aGames":4,"bGames":0},{"id":"base-69","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"老狮王","aGames":4,"bGames":3},{"id":"base-70","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"幼幼狮","aGames":0,"bGames":4},{"id":"base-71","source":"base","playerA":"长胶狮王","playerB":"幼狮","winner":"长胶狮王","aGames":4,"bGames":1,"openingGiver":"长胶狮王","openingHandicap":3,"closingGiver":"长胶狮王","closingHandicap":4},{"id":"base-72","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":3},{"id":"base-73","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":3},{"id":"base-74","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":2},{"id":"base-75","source":"base","playerA":"长胶狮王","playerB":"幼狮","winner":"幼狮","aGames":0,"bGames":4},{"id":"base-76","source":"base","playerA":"长胶狮王","playerB":"幼狮","winner":"长胶狮王","aGames":4,"bGames":1},{"id":"base-77","source":"base","playerA":"长胶狮王","playerB":"幼狮","winner":"幼狮","aGames":1,"bGames":4},{"id":"base-78","source":"base","playerA":"长胶狮王","playerB":"幼狮","winner":"长胶狮王","aGames":4,"bGames":3},{"id":"base-79","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":1,"bGames":4},{"id":"base-80","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":2,"bGames":4},{"id":"base-81","source":"base","playerA":"长胶狮王","playerB":"幼狮","winner":"幼狮","aGames":0,"bGames":4},{"id":"base-82","source":"base","playerA":"长胶狮王","playerB":"幼狮","winner":"长胶狮王","aGames":4,"bGames":3},{"id":"base-83","source":"base","playerA":"长胶狮王","playerB":"幼狮","winner":"幼狮","aGames":3,"bGames":4},{"id":"base-84","source":"base","playerA":"长胶狮王","playerB":"幼狮","winner":"长胶狮王","aGames":4,"bGames":1},{"id":"base-85","source":"base","playerA":"长胶狮王","playerB":"幼狮","winner":"长胶狮王","aGames":4,"bGames":1},{"id":"base-86","source":"base","playerA":"长胶狮王","playerB":"幼狮","winner":"幼狮","aGames":2,"bGames":4},{"id":"base-87","source":"base","playerA":"长胶狮王","playerB":"幼狮","winner":"长胶狮王","aGames":4,"bGames":1},{"id":"base-88","source":"base","playerA":"长胶狮王","playerB":"幼狮","winner":"幼狮","aGames":3,"bGames":4},{"id":"base-89","source":"base","playerA":"长胶狮王","playerB":"幼狮","winner":"幼狮","aGames":3,"bGames":4},{"id":"base-90","source":"base","playerA":"长胶狮王","playerB":"幼狮","winner":"长胶狮王","aGames":4,"bGames":0},{"id":"base-91","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":3},{"id":"base-92","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":0,"bGames":4},{"id":"base-93","source":"base","playerA":"长胶狮王","playerB":"幼狮","winner":"幼狮","aGames":3,"bGames":4},{"id":"base-94","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":1},{"id":"base-95","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":0,"bGames":4},{"id":"base-96","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":2},{"id":"base-97","source":"base","playerA":"长胶狮王","playerB":"幼狮","winner":"长胶狮王","aGames":4,"bGames":3},{"id":"base-98","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":1,"bGames":4},{"id":"base-99","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":1,"bGames":4},{"id":"base-100","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":2,"bGames":4},{"id":"base-101","source":"base","playerA":"长胶狮王","playerB":"幼狮","winner":"幼狮","aGames":3,"bGames":4},{"id":"base-102","source":"base","playerA":"长胶狮王","playerB":"幼狮","winner":"幼狮","aGames":3,"bGames":4},{"id":"base-103","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":1},{"id":"base-104","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":3},{"id":"base-105","source":"base","playerA":"长胶狮王","playerB":"幼狮","winner":"长胶狮王","aGames":4,"bGames":1},{"id":"base-106","source":"base","playerA":"长胶狮王","playerB":"幼狮","winner":"长胶狮王","aGames":4,"bGames":1},{"id":"base-107","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":3,"bGames":4},{"id":"base-108","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":3,"bGames":4},{"id":"base-109","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":2},{"id":"base-110","source":"base","playerA":"长胶狮王","playerB":"幼狮","winner":"长胶狮王","aGames":4,"bGames":3},{"id":"base-111","source":"base","playerA":"长胶狮王","playerB":"幼狮","winner":"长胶狮王","aGames":4,"bGames":0},{"id":"base-112","source":"base","playerA":"长胶狮王","playerB":"幼狮","winner":"幼狮","aGames":1,"bGames":4},{"id":"base-113","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":3,"bGames":4},{"id":"base-114","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"老狮王","aGames":4,"bGames":2},{"id":"base-115","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"幼幼狮","aGames":1,"bGames":4},{"id":"base-116","source":"base","playerA":"长胶狮王","playerB":"幼狮","winner":"幼狮","aGames":1,"bGames":4},{"id":"base-117","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"老狮王","aGames":4,"bGames":2},{"id":"base-118","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"幼幼狮","aGames":2,"bGames":4},{"id":"base-119","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"老狮王","aGames":4,"bGames":2},{"id":"base-120","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"幼幼狮","aGames":0,"bGames":4},{"id":"base-121","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"老狮王","aGames":4,"bGames":3},{"id":"base-122","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"幼幼狮","aGames":1,"bGames":4},{"id":"base-123","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"幼幼狮","aGames":0,"bGames":4},{"id":"base-124","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"老狮王","aGames":4,"bGames":2},{"id":"base-125","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"幼幼狮","aGames":3,"bGames":4},{"id":"base-126","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"老狮王","aGames":4,"bGames":0},{"id":"base-127","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"老狮王","aGames":4,"bGames":3},{"id":"base-128","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"幼幼狮","aGames":2,"bGames":4},{"id":"base-129","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"老狮王","aGames":4,"bGames":3},{"id":"base-130","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"幼幼狮","aGames":3,"bGames":4},{"id":"base-131","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"老狮王","aGames":1,"bGames":4},{"id":"base-132","source":"base","playerA":"老狮王","playerB":"中海猛狮","winner":"老狮王","aGames":4,"bGames":0},{"id":"base-133","source":"base","playerA":"中海猛狮","playerB":"幼幼狮","winner":"中海猛狮","aGames":4,"bGames":0},{"id":"base-134","source":"base","playerA":"老狮王","playerB":"中海智狮","winner":"老狮王","aGames":4,"bGames":1},{"id":"base-135","source":"base","playerA":"中海智狮","playerB":"幼幼狮","winner":"中海智狮","aGames":4,"bGames":1},{"id":"base-136","source":"base","playerA":"中海智狮","playerB":"幼幼狮","winner":"中海智狮","aGames":4,"bGames":2},{"id":"base-137","source":"base","playerA":"中海智狮","playerB":"幼幼狮","winner":"幼幼狮","aGames":1,"bGames":4},{"id":"base-138","source":"base","playerA":"老狮王","playerB":"中海智狮","winner":"中海智狮","aGames":3,"bGames":4},{"id":"base-139","source":"base","playerA":"老狮王","playerB":"中海猛狮","winner":"老狮王","aGames":4,"bGames":0},{"id":"base-140","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"老狮王","aGames":2,"bGames":4},{"id":"base-141","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"老狮王","aGames":4,"bGames":3},{"id":"base-142","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"帅狮","aGames":4,"bGames":2},{"id":"base-143","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"幼幼狮","aGames":0,"bGames":4},{"id":"base-144","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"老狮王","aGames":4,"bGames":1},{"id":"base-145","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"幼幼狮","aGames":3,"bGames":4},{"id":"base-146","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"帅狮","aGames":4,"bGames":3},{"id":"base-147","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"幼幼狮","aGames":3,"bGames":4},{"id":"base-148","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"老狮王","aGames":4,"bGames":3},{"id":"base-149","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"老狮王","aGames":0,"bGames":4},{"id":"base-150","source":"base","playerA":"长胶狮王","playerB":"幼狮","winner":"幼狮","aGames":3,"bGames":4},{"id":"base-151","source":"base","playerA":"幼幼狮","playerB":"铁拍狮王","winner":"铁拍狮王","aGames":0,"bGames":4},{"id":"base-152","source":"base","playerA":"帅狮","playerB":"铁拍狮王","winner":"帅狮","aGames":4,"bGames":2},{"id":"base-153","source":"base","playerA":"幼幼狮","playerB":"幼狮","winner":"幼幼狮","aGames":4,"bGames":1},{"id":"base-154","source":"base","playerA":"幼幼狮","playerB":"铁拍狮王","winner":"铁拍狮王","aGames":0,"bGames":4},{"id":"base-155","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"幼幼狮","aGames":2,"bGames":4},{"id":"base-156","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"老狮王","aGames":4,"bGames":3},{"id":"base-157","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"幼幼狮","aGames":1,"bGames":4},{"id":"base-158","source":"base","playerA":"长胶狮王","playerB":"幼狮","winner":"长胶狮王","aGames":4,"bGames":0},{"id":"base-159","source":"base","playerA":"长胶狮王","playerB":"幼狮","winner":"长胶狮王","aGames":4,"bGames":2},{"id":"base-160","source":"base","playerA":"幼幼狮","playerB":"铁拍狮王","winner":"铁拍狮王","aGames":3,"bGames":4},{"id":"base-161","source":"base","playerA":"帅狮","playerB":"铁拍狮王","winner":"铁拍狮王","aGames":3,"bGames":4},{"id":"base-162","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"幼幼狮","aGames":2,"bGames":4},{"id":"base-163","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"幼幼狮","aGames":3,"bGames":4},{"id":"base-164","source":"base","playerA":"幼狮","playerB":"帅狮","winner":"帅狮","aGames":0,"bGames":4,"date":"2026-07-30","openingHandicap":4,"openingGiver":"幼狮"},{"id":"base-165","source":"base","playerA":"帅狮","playerB":"铁拍狮王","winner":"帅狮","aGames":4,"bGames":2,"date":"2026-07-30","openingHandicap":0,"openingGiver":null},{"id":"base-166","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"帅狮","aGames":4,"bGames":0,"date":"2026-07-30","openingHandicap":7,"openingGiver":"老狮王"},{"id":"base-167","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"帅狮","aGames":4,"bGames":1,"date":"2026-07-30","openingHandicap":6,"openingGiver":"老狮王"},{"id":"base-168","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"老狮王","aGames":2,"bGames":4,"date":"2026-07-30","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-169","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"老狮王","aGames":4,"bGames":3,"date":"2026-07-30","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-170","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"幼幼狮","aGames":0,"bGames":4,"date":"2026-07-30","openingHandicap":6,"openingGiver":"老狮王"},{"id":"base-171","source":"base","playerA":"长胶狮王","playerB":"幼狮","winner":"幼狮","aGames":2,"bGames":4,"date":"2026-07-30","openingHandicap":5,"openingGiver":"长胶狮王"},{"id":"base-172","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"老狮王","aGames":4,"bGames":1,"date":"2026-07-30","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-173","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"帅狮","aGames":4,"bGames":1,"date":"2026-07-31","openingHandicap":6,"openingGiver":"老狮王"},{"id":"base-174","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":0,"date":"2026-07-31","openingHandicap":2,"openingGiver":"老狮王"},{"id":"base-175","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"老狮王","aGames":2,"bGames":4,"date":"2026-07-31","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-176","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"老狮王","aGames":4,"bGames":2,"date":"2026-07-31","openingHandicap":6,"openingGiver":"老狮王"},{"id":"base-177","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"幼幼狮","aGames":1,"bGames":4,"date":"2026-07-31","openingHandicap":7,"openingGiver":"老狮王"},{"id":"base-178","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"老狮王","aGames":4,"bGames":3,"date":"2026-07-31","openingHandicap":6,"openingGiver":"老狮王"},{"id":"base-179","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"帅狮","aGames":4,"bGames":1,"date":"2026-08-02","openingHandicap":6,"openingGiver":"老狮王"},{"id":"base-180","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"老狮王","aGames":2,"bGames":4,"date":"2026-08-03","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-181","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"帅狮","aGames":4,"bGames":2,"date":"2026-08-03","openingHandicap":6,"openingGiver":"老狮王"},{"id":"base-182","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"幼幼狮","aGames":2,"bGames":4,"date":"2026-08-03","openingHandicap":7,"openingGiver":"老狮王"},{"id":"base-183","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":0,"date":"2026-08-03","openingHandicap":2,"openingGiver":"老狮王"},{"id":"base-184","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"幼幼狮","aGames":2,"bGames":4,"date":"2026-08-03","openingHandicap":6,"openingGiver":"老狮王"},{"id":"base-185","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"老狮王","aGames":4,"bGames":0,"date":"2026-08-03","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-186","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"老狮王","aGames":0,"bGames":4,"date":"2026-08-03","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-187","source":"base","playerA":"幼幼狮","playerB":"幼狮","winner":"幼幼狮","aGames":4,"bGames":2,"date":"2026-08-03","openingHandicap":4,"openingGiver":"幼狮"},{"id":"base-188","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"老狮王","aGames":4,"bGames":1,"date":"2026-08-03","openingHandicap":6,"openingGiver":"老狮王"},{"id":"base-189","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"老狮王","aGames":3,"bGames":4,"date":"2026-08-03","openingHandicap":6,"openingGiver":"老狮王"},{"id":"base-190","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"帅狮","aGames":4,"bGames":1,"date":"2026-08-03","openingHandicap":7,"openingGiver":"老狮王"},{"id":"base-191","source":"base","playerA":"幼幼狮","playerB":"幼狮","winner":"幼幼狮","aGames":4,"bGames":2,"date":"2026-08-03","openingHandicap":3,"openingGiver":"幼狮"},{"id":"base-192","source":"base","playerA":"幼狮","playerB":"帅狮","winner":"帅狮","aGames":2,"bGames":4,"date":"2026-08-03","openingHandicap":3,"openingGiver":"幼狮"},{"id":"base-193","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"老狮王","aGames":4,"bGames":2,"date":"2026-08-03","openingHandicap":7,"openingGiver":"老狮王"},{"id":"base-194","source":"base","playerA":"幼狮","playerB":"帅狮","winner":"幼狮","aGames":4,"bGames":0,"date":"2026-08-03","openingHandicap":2,"openingGiver":"幼狮"},{"id":"base-195","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"老狮王","aGames":3,"bGames":4,"date":"2026-08-03","openingHandicap":6,"openingGiver":"老狮王"},{"id":"base-196","source":"base","playerA":"幼幼狮","playerB":"幼狮","winner":"幼狮","aGames":2,"bGames":4,"date":"2026-08-03","openingHandicap":2,"openingGiver":"幼狮"},{"id":"base-197","source":"base","playerA":"帅狮","playerB":"幼幼狮","winner":"帅狮","aGames":4,"bGames":2,"date":"2026-08-03","openingHandicap":0,"openingGiver":null},{"id":"base-198","source":"base","playerA":"帅狮","playerB":"幼幼狮","winner":"帅狮","aGames":4,"bGames":3,"date":"2026-08-03","openingHandicap":1,"openingGiver":"帅狮"},{"id":"base-199","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"幼幼狮","aGames":1,"bGames":4,"date":"2026-08-03","openingHandicap":8,"openingGiver":"老狮王"},{"id":"base-200","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"老狮王","aGames":4,"bGames":3,"date":"2026-08-03","openingHandicap":7,"openingGiver":"老狮王"},{"id":"base-201","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"幼幼狮","aGames":0,"bGames":4,"date":"2026-08-03","openingHandicap":8,"openingGiver":"老狮王"},{"id":"base-202","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"帅狮","aGames":4,"bGames":1,"date":"2026-08-04","openingHandicap":7,"openingGiver":"老狮王"},{"id":"base-203","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":1,"date":"2026-08-04","openingHandicap":3,"openingGiver":"老狮王"},{"id":"base-204","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"老狮王","aGames":4,"bGames":0,"date":"2026-08-05","openingHandicap":6,"openingGiver":"老狮王"},{"id":"base-205","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"老狮王","aGames":4,"bGames":0,"date":"2026-08-05","openingHandicap":7,"openingGiver":"老狮王"},{"id":"base-206","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"老狮王","aGames":4,"bGames":2,"date":"2026-08-05","openingHandicap":8,"openingGiver":"老狮王"},{"id":"base-207","source":"base","playerA":"帅狮","playerB":"幼幼狮","winner":"帅狮","aGames":4,"bGames":1,"date":"2026-08-05","openingHandicap":2,"openingGiver":"帅狮"},{"id":"base-208","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":2,"date":"2026-08-05","openingHandicap":4,"openingGiver":"老狮王"},{"id":"base-209","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":0,"bGames":4,"date":"2026-08-05","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-210","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"帅狮","aGames":4,"bGames":1,"date":"2026-08-05","openingHandicap":6,"openingGiver":"老狮王"},{"id":"base-211","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"老狮王","aGames":3,"bGames":4,"date":"2026-08-05","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-212","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"帅狮","aGames":4,"bGames":2,"date":"2026-08-05","openingHandicap":6,"openingGiver":"老狮王"},{"id":"base-213","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"老狮王","aGames":1,"bGames":4,"date":"2026-08-05","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-214","source":"base","playerA":"帅狮","playerB":"铁拍狮王","winner":"帅狮","aGames":4,"bGames":3,"date":"2026-08-06","openingHandicap":1,"openingGiver":"帅狮"},{"id":"base-215","source":"base","playerA":"幼幼狮","playerB":"幼狮","winner":"幼狮","aGames":2,"bGames":4,"date":"2026-08-06","openingHandicap":3,"openingGiver":"幼狮"},{"id":"base-216","source":"base","playerA":"幼幼狮","playerB":"幼狮","winner":"幼幼狮","aGames":4,"bGames":1,"date":"2026-08-06","openingHandicap":4,"openingGiver":"幼狮"},{"id":"base-217","source":"base","playerA":"幼幼狮","playerB":"幼狮","winner":"幼幼狮","aGames":4,"bGames":2,"date":"2026-08-06","openingHandicap":3,"openingGiver":"幼狮"},{"id":"base-218","source":"base","playerA":"帅狮","playerB":"幼幼狮","winner":"幼幼狮","aGames":0,"bGames":4,"date":"2026-08-06","openingHandicap":3,"openingGiver":"帅狮"},{"id":"base-219","source":"base","playerA":"幼幼狮","playerB":"幼狮","winner":"幼狮","aGames":2,"bGames":4,"date":"2026-08-06","openingHandicap":2,"openingGiver":"幼狮"},{"id":"base-220","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"幼幼狮","aGames":1,"bGames":4,"date":"2026-08-06","openingHandicap":9,"openingGiver":"老狮王"},{"id":"base-221","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"幼幼狮","aGames":0,"bGames":4,"date":"2026-08-06","openingHandicap":8,"openingGiver":"老狮王"},{"id":"base-222","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"老狮王","aGames":4,"bGames":2,"date":"2026-08-06","openingHandicap":7,"openingGiver":"老狮王"},{"id":"base-223","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"幼幼狮","aGames":3,"bGames":4,"date":"2026-08-07","openingHandicap":8,"openingGiver":"老狮王"},{"id":"base-224","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":0,"bGames":4,"date":"2026-08-07","openingHandicap":4,"openingGiver":"老狮王"},{"id":"base-225","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":2,"date":"2026-08-07","openingHandicap":3,"openingGiver":"老狮王"},{"id":"base-226","source":"base","playerA":"幼幼狮","playerB":"幼狮","winner":"幼幼狮","aGames":4,"bGames":1,"date":"2026-08-07","openingHandicap":3,"openingGiver":"幼狮"},{"id":"base-227","source":"base","playerA":"幼幼狮","playerB":"幼狮","winner":"幼狮","aGames":0,"bGames":4,"date":"2026-08-07","openingHandicap":2,"openingGiver":"幼狮"},{"id":"base-228","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":0,"date":"2026-08-07","openingHandicap":4,"openingGiver":"老狮王"},{"id":"base-229","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"老狮王","aGames":3,"bGames":4,"date":"2026-08-10","openingHandicap":6,"openingGiver":"老狮王"},{"id":"base-230","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"帅狮","aGames":4,"bGames":3,"date":"2026-08-10","openingHandicap":7,"openingGiver":"老狮王"},{"id":"base-231","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"帅狮","aGames":4,"bGames":3,"date":"2026-08-10","openingHandicap":6,"openingGiver":"老狮王"},{"id":"base-232","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"帅狮","aGames":4,"bGames":0,"date":"2026-08-11","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-233","source":"base","playerA":"幼狮","playerB":"帅狮","winner":"帅狮","aGames":1,"bGames":4,"date":"2026-08-11","openingHandicap":3,"openingGiver":"幼狮"},{"id":"base-234","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":1,"bGames":4,"date":"2026-08-11","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-235","source":"base","playerA":"帅狮","playerB":"幼幼狮","winner":"帅狮","aGames":4,"bGames":1,"date":"2026-08-11","openingHandicap":2,"openingGiver":"帅狮"},{"id":"base-236","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"老狮王","aGames":4,"bGames":1,"date":"2026-08-11","openingHandicap":7,"openingGiver":"老狮王"},{"id":"base-237","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"幼幼狮","aGames":0,"bGames":4,"date":"2026-08-11","openingHandicap":8,"openingGiver":"老狮王"},{"id":"base-238","source":"base","playerA":"幼幼狮","playerB":"幼狮","winner":"幼狮","aGames":0,"bGames":4,"date":"2026-08-11","openingHandicap":3,"openingGiver":"幼狮"},{"id":"base-239","source":"base","playerA":"幼幼狮","playerB":"幼狮","winner":"幼狮","aGames":1,"bGames":4,"date":"2026-08-11","openingHandicap":4,"openingGiver":"幼狮"},{"id":"base-240","source":"base","playerA":"幼幼狮","playerB":"幼狮","winner":"幼幼狮","aGames":4,"bGames":1,"date":"2026-08-11","openingHandicap":5,"openingGiver":"幼狮"},{"id":"base-241","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"幼幼狮","aGames":1,"bGames":4,"date":"2026-08-11","openingHandicap":7,"openingGiver":"老狮王"},{"id":"base-242","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":2,"bGames":4,"date":"2026-08-11","openingHandicap":4,"openingGiver":"老狮王"},{"id":"base-243","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"老狮王","aGames":3,"bGames":4,"date":"2026-08-11","openingHandicap":4,"openingGiver":"老狮王"},{"id":"base-244","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"老狮王","aGames":3,"bGames":4,"date":"2026-08-12","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-245","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"老狮王","aGames":4,"bGames":1,"date":"2026-08-12","openingHandicap":6,"openingGiver":"老狮王"},{"id":"base-246","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"老狮王","aGames":4,"bGames":1,"date":"2026-08-12","openingHandicap":7,"openingGiver":"老狮王"},{"id":"base-247","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"老狮王","aGames":3,"bGames":4,"date":"2026-08-12","openingHandicap":6,"openingGiver":"老狮王"},{"id":"base-248","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"幼幼狮","aGames":3,"bGames":4,"date":"2026-08-12","openingHandicap":8,"openingGiver":"老狮王"},{"id":"base-249","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"帅狮","aGames":4,"bGames":0,"date":"2026-08-13","openingHandicap":7,"openingGiver":"老狮王"},{"id":"base-250","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"帅狮","aGames":4,"bGames":1,"date":"2026-08-13","openingHandicap":6,"openingGiver":"老狮王"},{"id":"base-251","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"幼幼狮","aGames":1,"bGames":4,"date":"2026-08-13","openingHandicap":7,"openingGiver":"老狮王"},{"id":"base-252","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":2,"date":"2026-08-14","openingHandicap":3,"openingGiver":"老狮王"},{"id":"base-253","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"老狮王","aGames":1,"bGames":4,"date":"2026-08-14","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-254","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"老狮王","aGames":4,"bGames":2,"date":"2026-08-15","openingHandicap":6,"openingGiver":"老狮王"},{"id":"base-255","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"帅狮","aGames":4,"bGames":3,"date":"2026-08-16","openingHandicap":6,"openingGiver":"老狮王"},{"id":"base-256","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"帅狮","aGames":4,"bGames":2,"date":"2026-08-16","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-257","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"老狮王","aGames":3,"bGames":4,"date":"2026-08-16","openingHandicap":4,"openingGiver":"老狮王"},{"id":"base-258","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"帅狮","aGames":4,"bGames":3,"date":"2026-08-16","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-259","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"老狮王","aGames":2,"bGames":4,"date":"2026-08-16","openingHandicap":4,"openingGiver":"老狮王"},{"id":"base-260","source":"base","playerA":"幼狮","playerB":"帅狮","winner":"帅狮","aGames":0,"bGames":4,"date":"2026-08-16","openingHandicap":4,"openingGiver":"幼狮"},{"id":"base-261","source":"base","playerA":"幼狮","playerB":"帅狮","winner":"帅狮","aGames":0,"bGames":4,"date":"2026-08-16","openingHandicap":3,"openingGiver":"幼狮"},{"id":"base-262","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"老狮王","aGames":3,"bGames":4,"date":"2026-08-16","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-263","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":0,"date":"2026-08-16","openingHandicap":4,"openingGiver":"老狮王"},{"id":"base-264","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":3,"bGames":4,"date":"2026-08-16","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-265","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":0,"date":"2026-08-17","openingHandicap":4,"openingGiver":"老狮王"},{"id":"base-266","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"老狮王","aGames":4,"bGames":2,"date":"2026-08-17","openingHandicap":7,"openingGiver":"老狮王"},{"id":"base-267","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"老狮王","aGames":2,"bGames":4,"date":"2026-08-17","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-268","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"帅狮","aGames":4,"bGames":1,"date":"2026-08-17","openingHandicap":6,"openingGiver":"老狮王"},{"id":"base-269","source":"base","playerA":"幼狮","playerB":"帅狮","winner":"帅狮","aGames":0,"bGames":4,"date":"2026-08-17","openingHandicap":3,"openingGiver":"幼狮"},{"id":"base-270","source":"base","playerA":"幼幼狮","playerB":"幼狮","winner":"幼狮","aGames":1,"bGames":4,"date":"2026-08-17","openingHandicap":4,"openingGiver":"幼狮"},{"id":"base-271","source":"base","playerA":"帅狮","playerB":"幼幼狮","winner":"帅狮","aGames":4,"bGames":1,"date":"2026-08-17","openingHandicap":3,"openingGiver":"帅狮"},{"id":"base-272","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"老狮王","aGames":2,"bGames":4,"date":"2026-08-17","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-273","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"幼幼狮","aGames":0,"bGames":4,"date":"2026-08-17","openingHandicap":8,"openingGiver":"老狮王"},{"id":"base-274","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"老狮王","aGames":4,"bGames":1,"date":"2026-08-17","openingHandicap":7,"openingGiver":"老狮王"},{"id":"base-275","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"老狮王","aGames":4,"bGames":2,"date":"2026-08-17","openingHandicap":8,"openingGiver":"老狮王"},{"id":"base-276","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":3,"bGames":4,"date":"2026-08-17","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-277","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"幼幼狮","aGames":0,"bGames":4,"date":"2026-08-17","openingHandicap":9,"openingGiver":"老狮王"},{"id":"base-278","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"帅狮","aGames":4,"bGames":0,"date":"2026-08-17","openingHandicap":6,"openingGiver":"老狮王"},{"id":"base-279","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"帅狮","aGames":4,"bGames":1,"date":"2026-08-17","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-280","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"老狮王","aGames":1,"bGames":4,"date":"2026-08-17","openingHandicap":4,"openingGiver":"老狮王"},{"id":"base-281","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"老狮王","aGames":2,"bGames":4,"date":"2026-08-17","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-282","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"幼幼狮","aGames":0,"bGames":4,"date":"2026-08-17","openingHandicap":8,"openingGiver":"老狮王"},{"id":"base-283","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"幼幼狮","aGames":3,"bGames":4,"date":"2026-08-17","openingHandicap":7,"openingGiver":"老狮王"},{"id":"base-284","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"幼幼狮","aGames":1,"bGames":4,"date":"2026-08-20","openingHandicap":6,"openingGiver":"老狮王"},{"id":"base-285","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"幼幼狮","aGames":3,"bGames":4,"date":"2026-08-24","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-286","source":"base","playerA":"幼狮","playerB":"帅狮","winner":"幼狮","aGames":4,"bGames":0,"date":"2026-08-24","openingHandicap":1,"openingGiver":"幼狮"},{"id":"base-287","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":1,"date":"2026-08-24","openingHandicap":4,"openingGiver":"老狮王"},{"id":"base-288","source":"base","playerA":"帅狮","playerB":"幼幼狮","winner":"幼幼狮","aGames":1,"bGames":4,"date":"2026-08-24","openingHandicap":4,"openingGiver":"帅狮"},{"id":"base-289","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":2,"bGames":4,"date":"2026-08-24","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-290","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"幼幼狮","aGames":3,"bGames":4,"date":"2026-08-24","openingHandicap":4,"openingGiver":"老狮王"},{"id":"base-291","source":"base","playerA":"幼幼狮","playerB":"幼狮","winner":"幼幼狮","aGames":4,"bGames":1,"date":"2026-08-24","openingHandicap":5,"openingGiver":"幼狮"},{"id":"base-292","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"老狮王","aGames":1,"bGames":4,"date":"2026-08-26","openingHandicap":4,"openingGiver":"老狮王"},{"id":"base-293","source":"base","playerA":"幼狮","playerB":"帅狮","winner":"幼狮","aGames":4,"bGames":3,"date":"2026-08-26","openingHandicap":2,"openingGiver":"幼狮"},{"id":"base-294","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":1,"bGames":4,"date":"2026-08-26","openingHandicap":4,"openingGiver":"老狮王"},{"id":"base-295","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":3,"bGames":4,"date":"2026-08-26","openingHandicap":3,"openingGiver":"老狮王"},{"id":"base-296","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":2,"date":"2026-08-26","openingHandicap":2,"openingGiver":"老狮王"},{"id":"base-297","source":"base","playerA":"幼狮","playerB":"帅狮","winner":"帅狮","aGames":3,"bGames":4,"date":"2026-08-26","openingHandicap":3,"openingGiver":"幼狮"},{"id":"base-298","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"老狮王","aGames":4,"bGames":2,"date":"2026-08-28","openingHandicap":3,"openingGiver":"老狮王"},{"id":"base-299","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"幼幼狮","aGames":2,"bGames":4,"date":"2026-08-28","openingHandicap":4,"openingGiver":"老狮王"},{"id":"base-300","source":"base","playerA":"幼幼狮","playerB":"幼狮","winner":"幼幼狮","aGames":4,"bGames":0,"date":"2026-08-28","openingHandicap":4,"openingGiver":"幼狮"},{"id":"base-301","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"老狮王","aGames":4,"bGames":0,"date":"2026-08-31","openingHandicap":3,"openingGiver":"老狮王"},{"id":"base-302","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"帅狮","aGames":4,"bGames":1,"date":"2026-08-31","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-303","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"老狮王","aGames":0,"bGames":4,"date":"2026-08-31","openingHandicap":4,"openingGiver":"老狮王"},{"id":"base-304","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"老狮王","aGames":4,"bGames":1,"date":"2026-08-31","openingHandicap":4,"openingGiver":"老狮王"},{"id":"base-305","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"老狮王","aGames":4,"bGames":1,"date":"2026-08-31","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-306","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"幼幼狮","aGames":1,"bGames":4,"date":"2026-08-31","openingHandicap":6,"openingGiver":"老狮王"},{"id":"base-307","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"老狮王","aGames":3,"bGames":4,"date":"2026-08-31","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-308","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"老狮王","aGames":4,"bGames":1,"date":"2026-09-02","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-309","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"幼幼狮","aGames":3,"bGames":4,"date":"2026-09-02","openingHandicap":6,"openingGiver":"老狮王"},{"id":"base-310","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"帅狮","aGames":4,"bGames":0,"date":"2026-09-02","openingHandicap":6,"openingGiver":"老狮王"},{"id":"base-311","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"帅狮","aGames":4,"bGames":0,"date":"2026-09-02","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-312","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"帅狮","aGames":4,"bGames":2,"date":"2026-09-02","openingHandicap":4,"openingGiver":"老狮王"},{"id":"base-313","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"老狮王","aGames":4,"bGames":3,"date":"2026-09-02","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-314","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"老狮王","aGames":4,"bGames":1,"date":"2026-09-02","openingHandicap":6,"openingGiver":"老狮王"},{"id":"base-315","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"老狮王","aGames":1,"bGames":4,"date":"2026-09-02","openingHandicap":3,"openingGiver":"老狮王"},{"id":"base-316","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"帅狮","aGames":4,"bGames":3,"date":"2026-09-02","openingHandicap":4,"openingGiver":"老狮王"},{"id":"base-317","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"幼幼狮","aGames":1,"bGames":4,"date":"2026-09-02","openingHandicap":7,"openingGiver":"老狮王"},{"id":"base-318","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"老狮王","aGames":4,"bGames":3,"date":"2026-09-02","openingHandicap":6,"openingGiver":"老狮王"},{"id":"base-319","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"老狮王","aGames":0,"bGames":4,"date":"2026-09-14","openingHandicap":3,"openingGiver":"老狮王"},{"id":"base-320","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"老狮王","aGames":1,"bGames":4,"date":"2026-09-14","openingHandicap":4,"openingGiver":"老狮王"},{"id":"base-321","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"老狮王","aGames":3,"bGames":4,"date":"2026-09-14","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-322","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":0,"date":"2026-09-16","openingHandicap":3,"openingGiver":"老狮王"},{"id":"base-323","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":2,"date":"2026-09-16","openingHandicap":4,"openingGiver":"老狮王"},{"id":"base-324","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":1,"bGames":4,"date":"2026-09-16","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-325","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":3,"date":"2026-09-16","openingHandicap":4,"openingGiver":"老狮王"},{"id":"base-326","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"帅狮","aGames":4,"bGames":1,"date":"2026-09-17","openingHandicap":6,"openingGiver":"老狮王"},{"id":"base-327","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"帅狮","aGames":4,"bGames":1,"date":"2026-09-17","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-328","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":0,"date":"2026-09-17","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-329","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":1,"bGames":4,"date":"2026-09-17","openingHandicap":6,"openingGiver":"老狮王"},{"id":"base-330","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"帅狮","aGames":4,"bGames":3,"date":"2026-09-17","openingHandicap":4,"openingGiver":"老狮王"},{"id":"base-331","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"老狮王","aGames":1,"bGames":4,"date":"2026-09-18","openingHandicap":3,"openingGiver":"老狮王"},{"id":"base-332","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"老狮王","aGames":1,"bGames":4,"date":"2026-09-18","openingHandicap":4,"openingGiver":"老狮王"},{"id":"base-333","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"帅狮","aGames":4,"bGames":3,"date":"2026-09-18","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-334","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"老狮王","aGames":3,"bGames":4,"date":"2026-09-20","openingHandicap":4,"openingGiver":"老狮王"},{"id":"base-335","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"帅狮","aGames":4,"bGames":0,"date":"2026-09-20","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-336","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"帅狮","aGames":4,"bGames":1,"date":"2026-09-23","openingHandicap":4,"openingGiver":"老狮王"},{"id":"base-337","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"老狮王","aGames":0,"bGames":4,"date":"2026-09-23","openingHandicap":3,"openingGiver":"老狮王"},{"id":"base-338","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"老狮王","aGames":1,"bGames":4,"date":"2026-09-23","openingHandicap":4,"openingGiver":"老狮王"},{"id":"base-339","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"帅狮","aGames":4,"bGames":2,"date":"2026-09-23","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-340","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"老狮王","aGames":1,"bGames":4,"date":"2026-09-24","openingHandicap":4,"openingGiver":"老狮王"},{"id":"base-341","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"老狮王","aGames":3,"bGames":4,"date":"2026-09-24","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-342","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":3,"date":"2026-09-25","openingHandicap":3,"openingGiver":"老狮王"},{"id":"base-343","source":"base","playerA":"老狮王","playerB":"幼幼狮","winner":"幼幼狮","aGames":1,"bGames":4,"date":"2026-09-25","openingHandicap":7,"openingGiver":"老狮王"},{"id":"base-344","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"帅狮","aGames":4,"bGames":3,"date":"2026-09-28","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-345","source":"base","playerA":"幼狮","playerB":"帅狮","winner":"幼狮","aGames":4,"bGames":3,"date":"2026-09-28","openingHandicap":3,"openingGiver":"幼狮"},{"id":"base-346","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":0,"bGames":4,"date":"2026-09-28","openingHandicap":4,"openingGiver":"老狮王"},{"id":"base-347","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":0,"bGames":4,"date":"2026-09-28","openingHandicap":3,"openingGiver":"老狮王"},{"id":"base-348","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":2,"date":"2026-09-28","openingHandicap":2,"openingGiver":"老狮王"},{"id":"base-349","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":2,"bGames":4,"date":"2026-09-28","openingHandicap":3,"openingGiver":"老狮王"},{"id":"base-350","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":3,"date":"2026-09-28","openingHandicap":2,"openingGiver":"老狮王"},{"id":"base-351","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"帅狮","aGames":4,"bGames":3,"date":"2026-09-29","openingHandicap":4,"openingGiver":"老狮王"},{"id":"base-352","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":1,"date":"2026-10-08","openingHandicap":4,"openingGiver":"老狮王"},{"id":"base-353","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":0,"bGames":4,"date":"2026-10-08","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-354","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":2,"date":"2026-10-08","openingHandicap":4,"openingGiver":"老狮王"},{"id":"base-355","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"帅狮","aGames":4,"bGames":3,"date":"2026-10-01","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-356","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":2,"date":"2026-10-09","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-357","source":"base","playerA":"幼狮","playerB":"帅狮","winner":"帅狮","aGames":2,"bGames":4,"date":"2026-10-09","openingHandicap":4,"openingGiver":"幼狮"},{"id":"base-358","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":2,"bGames":4,"date":"2026-10-09","openingHandicap":6,"openingGiver":"老狮王"},{"id":"base-359","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":3,"date":"2026-10-09","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-360","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":2,"date":"2026-10-12","openingHandicap":6,"openingGiver":"老狮王"},{"id":"base-361","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":3,"bGames":4,"date":"2026-10-12","openingHandicap":7,"openingGiver":"老狮王"},{"id":"base-362","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":1,"date":"2026-10-12","openingHandicap":6,"openingGiver":"老狮王"},{"id":"base-363","source":"base","playerA":"帅狮","playerB":"老狮王","winner":"老狮王","aGames":1,"bGames":4,"date":"2026-10-13","openingHandicap":4,"openingGiver":"老狮王"},{"id":"base-364","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":0,"bGames":4,"date":"2026-10-26","openingHandicap":7,"openingGiver":"老狮王"},{"id":"base-365","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":3,"date":"2026-10-26","openingHandicap":6,"openingGiver":"老狮王"},{"id":"base-366","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":2,"bGames":4,"date":"2026-10-26","openingHandicap":7,"openingGiver":"老狮王"},{"id":"base-367","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":3,"date":"2026-10-26","openingHandicap":6,"openingGiver":"老狮王"},{"id":"base-368","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":1,"bGames":4,"date":"2026-10-28","openingHandicap":7,"openingGiver":"老狮王"},{"id":"base-369","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":2,"date":"2026-10-28","openingHandicap":6,"openingGiver":"老狮王"},{"id":"base-370","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":0,"bGames":4,"date":"2026-10-28","openingHandicap":7,"openingGiver":"老狮王"},{"id":"base-371","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":1,"bGames":4,"date":"2026-10-28","openingHandicap":6,"openingGiver":"老狮王"},{"id":"base-372","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":3,"date":"2026-10-28","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-373","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":2,"bGames":4,"date":"2026-11-06","openingHandicap":7,"openingGiver":"老狮王"},{"id":"base-374","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":1,"bGames":4,"date":"2026-11-06","openingHandicap":6,"openingGiver":"老狮王"},{"id":"base-375","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":0,"bGames":4,"date":"2026-11-06","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-376","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":3,"bGames":4,"date":"2026-11-06","openingHandicap":4,"openingGiver":"老狮王"},{"id":"base-377","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":3,"date":"2026-11-06","openingHandicap":3,"openingGiver":"老狮王"},{"id":"base-378","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":3,"bGames":4,"date":"2026-11-06","openingHandicap":4,"openingGiver":"老狮王"},{"id":"base-379","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":1,"date":"2026-11-20","openingHandicap":3,"openingGiver":"老狮王"},{"id":"base-380","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":2,"date":"2026-11-20","openingHandicap":4,"openingGiver":"老狮王"},{"id":"base-381","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":3,"date":"2026-11-20","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-382","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":1,"date":"2026-11-23","openingHandicap":6,"openingGiver":"老狮王"},{"id":"base-383","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":2,"date":"2026-11-23","openingHandicap":7,"openingGiver":"老狮王"},{"id":"base-384","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":0,"bGames":4,"date":"2026-11-23","openingHandicap":8,"openingGiver":"老狮王"},{"id":"base-385","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":2,"bGames":4,"date":"2026-11-23","openingHandicap":7,"openingGiver":"老狮王"},{"id":"base-386","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":1,"bGames":4,"date":"2026-11-23","openingHandicap":6,"openingGiver":"老狮王"},{"id":"base-387","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":2,"bGames":4,"date":"2026-11-27","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-388","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":0,"date":"2026-11-27","openingHandicap":4,"openingGiver":"老狮王"},{"id":"base-389","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":3,"bGames":4,"date":"2026-11-27","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-390","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":2,"date":"2026-11-27","openingHandicap":4,"openingGiver":"老狮王"},{"id":"base-391","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":2,"date":"2026-11-27","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-392","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":1,"bGames":4,"date":"2026-11-30","openingHandicap":6,"openingGiver":"老狮王"},{"id":"base-393","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":3,"date":"2026-11-30","openingHandicap":5,"openingGiver":"老狮王"},{"id":"base-394","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"老狮王","aGames":4,"bGames":2,"date":"2026-12-08","openingHandicap":6,"openingGiver":"老狮王"},{"id":"base-395","source":"base","playerA":"老狮王","playerB":"幼狮","winner":"幼狮","aGames":2,"bGames":4,"date":"2026-12-08","openingHandicap":7,"openingGiver":"老狮王"}];

const storageKey = "lion-multi-player-added-v1";
const deletedStorageKey = "lion-multi-player-deleted-v1";
const originalPairKey = pairKey("老狮王", "幼狮");
const focusPairKey = pairKey("老狮王", "中海猛狮");
const specialInitialPairStates = {
  [originalPairKey]: { round: 0, handicap: 1, giver: "老狮王" },
  [pairKey("老狮王", "幼幼狮")]: { round: 0, handicap: 8, giver: "老狮王" },
  [pairKey("老狮王", "帅狮")]: { round: 0, handicap: 6, giver: "老狮王" },
  [pairKey("幼狮", "幼幼狮")]: { round: 0, handicap: 5, giver: "幼狮" },
  [pairKey("幼幼狮", "中海智狮")]: { round: 0, handicap: 7, giver: "中海智狮" },
};
const useServerDb = false;
let serverRecords = null;
let addedRecords = [];
let deletedBaseIds = new Set();
let matches = buildMatches();
let activeFilter = "all";
let activeMatchDate = "";
let activeMatchPlayer1 = "";
let activeMatchPlayer2 = "";
let activePairKey = "all";
let pairSearchTerm = "";
let ratingSortMode = "date-desc";
let ratingResultFilter = "all";
let topWinMode = "all";
let ratingEstimateCache = null;
let monthlyRatingEstimateCache = null;
let titleBeforePrint = "";

let ratingSourceBatches = [{"id":"2026-12-05-1550","date":"2026/12/5","label":"积分赛记录 01","start":1580,"end":1613,"ratingStatus":"已确认"},{"id":"2026-12-04-open","date":"2026/12/4","label":"积分赛记录 02","start":1596,"end":1580,"ratingStatus":"已确认"},{"id":"2026-12-02-open","date":"2026/12/2","label":"积分赛记录 03","start":1612,"end":1596,"ratingStatus":"已确认"},{"id":"2026-11-29-open","date":"2026/11/29","label":"积分赛记录 04","start":1618,"end":1612,"ratingStatus":"已确认"},{"id":"2026-11-28-open","date":"2026/11/28","label":"积分赛记录 05","start":1583,"end":1612,"ratingStatus":"已确认"},{"id":"2026-11-28-evening","date":"2026/11/28","label":"积分赛记录 06","start":1612,"end":1618,"ratingStatus":"已确认"},{"id":"2026-11-25-yike-exchange","date":"2026/11/25","label":"积分赛记录 07","start":1568,"end":1583,"ratingStatus":"已确认"},{"id":"2026-11-24-yike-exchange","date":"2026/11/24","label":"积分赛记录 08","start":1550,"end":1561,"ratingStatus":"已确认"},{"id":"2026-11-22-sunday-open","date":"2026/11/22","label":"积分赛记录 09","start":1551,"end":1557,"ratingStatus":"已确认"},{"id":"2026-11-21-original","date":"2026/11/21","label":"积分赛记录 10","start":1550,"end":1564,"ratingStatus":"已确认"},{"id":"2026-11-21-additional","date":"2026/11/21","label":"积分赛记录 11","start":1564,"end":1551,"ratingStatus":"已确认"}];

let ratingMatches = [{"date":"2026/12/5","order":1,"opponent":"球友001","opponentRating":1400,"result":"胜","ratingChange":2,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/12/5","order":2,"opponent":"球友002","opponentRating":1329,"result":"胜","ratingChange":0,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/12/5","order":3,"opponent":"球友003","opponentRating":1330,"result":"胜","ratingChange":0,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/12/5","order":4,"opponent":"球友004","opponentRating":1496,"result":"胜","ratingChange":5,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/12/5","order":5,"opponent":"球友005","opponentRating":1496,"result":"胜","ratingChange":4,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/12/5","order":6,"opponent":"球友006","opponentRating":1543,"result":"负","ratingChange":-13,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/12/5","order":7,"opponent":"球友007","opponentRating":1547,"result":"胜","ratingChange":6,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/12/5","order":8,"opponent":"球友008","opponentRating":1511,"result":"胜","ratingChange":6,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/12/5","order":9,"opponent":"球友009","opponentRating":1458,"result":"胜","ratingChange":5,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/12/5","order":10,"opponent":"球友010","opponentRating":1620,"result":"胜","ratingChange":10,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/12/5","order":11,"opponent":"球友011","opponentRating":1577,"result":"胜","ratingChange":8,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/12/4","order":1,"opponent":"球友012","opponentRating":1759,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/12/4","order":2,"opponent":"球友013","opponentRating":1866,"result":"负","ratingChange":0,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/12/4","order":3,"opponent":"球友014","opponentRating":1669,"result":"负","ratingChange":-5,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/12/4","order":4,"opponent":"球友015","opponentRating":1771,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/12/4","order":5,"opponent":"球友016","opponentRating":1615,"result":"负","ratingChange":-6,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/12/4","order":6,"opponent":"球友017","opponentRating":1765,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/12/2","order":1,"opponent":"球友018","opponentRating":1417,"result":"胜","ratingChange":2,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/12/2","order":2,"opponent":"球友019","opponentRating":1446,"result":"胜","ratingChange":2,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/12/2","order":3,"opponent":"球友020","opponentRating":1451,"result":"胜","ratingChange":2,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/12/2","order":4,"opponent":"球友021","opponentRating":1519,"result":"胜","ratingChange":5,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/12/2","order":5,"opponent":"球友022","opponentRating":1521,"result":"负","ratingChange":-16,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/12/2","order":6,"opponent":"球友023","opponentRating":1563,"result":"胜","ratingChange":5,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/12/2","order":7,"opponent":"球友024","opponentRating":1430,"result":"胜","ratingChange":3,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/12/2","order":8,"opponent":"球友025","opponentRating":1513,"result":"胜","ratingChange":4,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/12/2","order":9,"opponent":"球友026","opponentRating":1538,"result":"负","ratingChange":-13,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/12/2","order":10,"opponent":"球友027","opponentRating":1607,"result":"负","ratingChange":-10,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/11/29","order":1,"opponent":"球友028","opponentRating":1714,"result":"负","ratingChange":-4,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/11/29","order":2,"opponent":"球友029","opponentRating":1767,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/11/29","order":3,"opponent":"球友030","opponentRating":1699,"result":"负","ratingChange":-4,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/11/29","order":4,"opponent":"球友031","opponentRating":1758,"result":"负","ratingChange":-3,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/11/29","order":5,"opponent":"球友032","opponentRating":1435,"result":"胜","ratingChange":2,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/11/29","order":6,"opponent":"球友033","opponentRating":1625,"result":"胜","ratingChange":10,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/11/29","order":7,"opponent":"球友034","opponentRating":1660,"result":"负","ratingChange":-5,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/11/28","order":1,"opponent":"球友035","opponentRating":1416,"result":"胜","ratingChange":2,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/11/28","order":2,"opponent":"球友036","opponentRating":1458,"result":"胜","ratingChange":3,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/11/28","order":3,"opponent":"球友037","opponentRating":1547,"result":"胜","ratingChange":7,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/11/28","order":4,"opponent":"球友038","opponentRating":1553,"result":"胜","ratingChange":7,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/11/28","order":5,"opponent":"球友039","opponentRating":1583,"result":"胜","ratingChange":7,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/11/28","order":6,"opponent":"球友040","opponentRating":1554,"result":"胜","ratingChange":6,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/11/28","order":7,"opponent":"球友041","opponentRating":1564,"result":"胜","ratingChange":7,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/11/28","order":8,"opponent":"球友042","opponentRating":1587,"result":"负","ratingChange":-10,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/11/28","order":9,"opponent":"球友042","opponentRating":1616,"result":"负","ratingChange":-8,"score":"0:2","ratingStatus":"已确认","ratingBatch":"2026-11-28-evening","sourceOrder":1},{"date":"2026/11/28","order":10,"opponent":"球友043","opponentRating":1645,"result":"负","ratingChange":-6,"score":"0:2","ratingStatus":"已确认","ratingBatch":"2026-11-28-evening","sourceOrder":2},{"date":"2026/11/28","order":11,"opponent":"球友044","opponentRating":1422,"result":"胜","ratingChange":2,"score":"2:0","ratingStatus":"已确认","ratingBatch":"2026-11-28-evening","sourceOrder":3},{"date":"2026/11/28","order":12,"opponent":"球友045","opponentRating":1702,"result":"负","ratingChange":-4,"score":"0:2","ratingStatus":"已确认","ratingBatch":"2026-11-28-evening","sourceOrder":4},{"date":"2026/11/28","order":13,"opponent":"球友046","opponentRating":1686,"result":"胜","ratingChange":16,"score":"2:1","ratingStatus":"已确认","ratingBatch":"2026-11-28-evening","sourceOrder":5},{"date":"2026/11/28","order":14,"opponent":"球友047","opponentRating":1544,"result":"胜","ratingChange":6,"score":"2:0","ratingStatus":"已确认","ratingBatch":"2026-11-28-evening","sourceOrder":6},{"date":"2026/11/25","order":1,"opponent":"球友048","opponentRating":1550,"result":"胜","ratingChange":7,"score":"4:0","ratingStatus":"已确认"},{"date":"2026/11/25","order":2,"opponent":"球友049","opponentRating":1400,"result":"胜","ratingChange":2,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/11/25","order":3,"opponent":"球友050","opponentRating":1356,"result":"胜","ratingChange":1,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/11/25","order":4,"opponent":"球友051","opponentRating":1382,"result":"胜","ratingChange":2,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/11/25","order":5,"opponent":"球友052","opponentRating":1435,"result":"胜","ratingChange":3,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/11/24","order":1,"opponent":"球友053","opponentRating":1341,"result":"胜","ratingChange":1,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/11/24","order":2,"opponent":"球友050","opponentRating":1363,"result":"胜","ratingChange":1,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/11/24","order":3,"opponent":"球友054","opponentRating":1404,"result":"胜","ratingChange":3,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/11/24","order":4,"opponent":"球友052","opponentRating":1448,"result":"胜","ratingChange":3,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/11/24","order":5,"opponent":"球友055","opponentRating":1452,"result":"胜","ratingChange":3,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/11/22","order":1,"opponent":"球友056","opponentRating":1729,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/11/22","order":2,"opponent":"球友057","opponentRating":1851,"result":"负","ratingChange":0,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/11/22","order":3,"opponent":"球友058","opponentRating":1729,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/11/22","order":4,"opponent":"球友059","opponentRating":1454,"result":"胜","ratingChange":4,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/11/22","order":5,"opponent":"球友060","opponentRating":1584,"result":"胜","ratingChange":10,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/11/22","order":6,"opponent":"球友061","opponentRating":1643,"result":"负","ratingChange":-4,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/11/21","order":1,"opponent":"球友062","opponentRating":1345,"result":"胜","ratingChange":1,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/11/21","order":2,"opponent":"球友038","opponentRating":1485,"result":"负","ratingChange":-13,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/11/21","order":3,"opponent":"球友037","opponentRating":1538,"result":"胜","ratingChange":8,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/11/21","order":4,"opponent":"球友063","opponentRating":1433,"result":"胜","ratingChange":3,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/11/21","order":5,"opponent":"球友064","opponentRating":1491,"result":"胜","ratingChange":6,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/11/21","order":6,"opponent":"球友065","opponentRating":1597,"result":"负","ratingChange":-8,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/11/21","order":7,"opponent":"球友066","opponentRating":1526,"result":"胜","ratingChange":7,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/11/21","order":8,"opponent":"球友067","opponentRating":1554,"result":"胜","ratingChange":10,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/11/21","order":9,"opponent":"球友060","opponentRating":1571,"result":"胜","ratingChange":10,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/11/21","order":10,"opponent":"球友038","opponentRating":1485,"result":"负","ratingChange":-10,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/11/21","order":11,"opponent":"球友068","opponentRating":1686,"result":"负","ratingChange":-3,"score":"0:2","ratingStatus":"已确认","ratingBatch":"2026-11-21-additional","sourceOrder":1},{"date":"2026/11/21","order":12,"opponent":"球友069","opponentRating":1726,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认","ratingBatch":"2026-11-21-additional","sourceOrder":2},{"date":"2026/11/21","order":13,"opponent":"球友070","opponentRating":1702,"result":"负","ratingChange":-2,"score":"1:2","ratingStatus":"已确认","ratingBatch":"2026-11-21-additional","sourceOrder":3},{"date":"2026/11/21","order":14,"opponent":"球友071","opponentRating":1704,"result":"负","ratingChange":-3,"score":"0:2","ratingStatus":"已确认","ratingBatch":"2026-11-21-additional","sourceOrder":4},{"date":"2026/11/21","order":15,"opponent":"球友044","opponentRating":1442,"result":"胜","ratingChange":3,"score":"2:0","ratingStatus":"已确认","ratingBatch":"2026-11-21-additional","sourceOrder":5},{"date":"2026/11/21","order":16,"opponent":"球友039","opponentRating":1608,"result":"负","ratingChange":-6,"score":"1:2","ratingStatus":"已确认","ratingBatch":"2026-11-21-additional","sourceOrder":6},{"date":"2026/11/16","order":1,"opponent":"球友072","opponentRating":1504,"result":"负","ratingChange":-13,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/11/16","order":2,"opponent":"球友073","opponentRating":1532,"result":"胜","ratingChange":8,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/11/16","order":3,"opponent":"球友074","opponentRating":1510,"result":"胜","ratingChange":6,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/11/16","order":4,"opponent":"球友075","opponentRating":1528,"result":"负","ratingChange":-10,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/11/16","order":5,"opponent":"球友076","opponentRating":1496,"result":"胜","ratingChange":6,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/11/16","order":6,"opponent":"球友077","opponentRating":1517,"result":"负","ratingChange":-10,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/11/12","order":1,"opponent":"球友078","opponentRating":1687,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/11/12","order":2,"opponent":"球友079","opponentRating":1753,"result":"负","ratingChange":-1,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/11/12","order":3,"opponent":"球友071","opponentRating":1650,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/11/12","order":4,"opponent":"球友080","opponentRating":1686,"result":"胜","ratingChange":30,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/11/12","order":5,"opponent":"球友042","opponentRating":1507,"result":"胜","ratingChange":6,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/11/12","order":6,"opponent":"球友081","opponentRating":1592,"result":"胜","ratingChange":10,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/11/12","order":7,"opponent":"球友082","opponentRating":1700,"result":"负","ratingChange":-3,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/11/8","order":1,"opponent":"球友083","opponentRating":1628,"result":"负","ratingChange":-4,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/11/8","order":2,"opponent":"球友046","opponentRating":1609,"result":"胜","ratingChange":20,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/11/8","order":3,"opponent":"球友058","opponentRating":1749,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/11/8","order":4,"opponent":"球友084","opponentRating":1573,"result":"负","ratingChange":-6,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/11/8","order":5,"opponent":"球友085","opponentRating":1596,"result":"负","ratingChange":-7,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/11/7","order":1,"opponent":"球友086","opponentRating":1519,"result":"胜","ratingChange":10,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/11/7","order":2,"opponent":"球友087","opponentRating":1584,"result":"胜","ratingChange":16,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/11/7","order":3,"opponent":"球友020","opponentRating":1489,"result":"胜","ratingChange":6,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/11/7","order":4,"opponent":"球友088","opponentRating":1576,"result":"负","ratingChange":-7,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/11/7","order":5,"opponent":"球友036","opponentRating":1423,"result":"胜","ratingChange":6,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/11/7","order":6,"opponent":"球友089","opponentRating":1488,"result":"负","ratingChange":-8,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/11/7","order":7,"opponent":"球友090","opponentRating":1633,"result":"负","ratingChange":-4,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/11/7","order":8,"opponent":"球友091","opponentRating":1756,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/11/7","order":9,"opponent":"球友060","opponentRating":1567,"result":"胜","ratingChange":10,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/11/7","order":10,"opponent":"球友092","opponentRating":1380,"result":"胜","ratingChange":2,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/11/7","order":11,"opponent":"球友039","opponentRating":1505,"result":"负","ratingChange":-10,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/11/7","order":12,"opponent":"球友093","opponentRating":1720,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/11/5","order":1,"opponent":"球友093","opponentRating":1700,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/11/5","order":2,"opponent":"球友094","opponentRating":1861,"result":"负","ratingChange":0,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/11/5","order":3,"opponent":"球友060","opponentRating":1589,"result":"负","ratingChange":-5,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/11/5","order":4,"opponent":"球友043","opponentRating":1711,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/11/5","order":5,"opponent":"球友047","opponentRating":1506,"result":"胜","ratingChange":13,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/11/5","order":6,"opponent":"球友095","opponentRating":1583,"result":"负","ratingChange":-5,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/11/4","order":1,"opponent":"球友096","opponentRating":1776,"result":"负","ratingChange":0,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/11/4","order":2,"opponent":"球友097","opponentRating":1835,"result":"负","ratingChange":0,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/11/4","order":3,"opponent":"球友098","opponentRating":1553,"result":"负","ratingChange":-7,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/11/4","order":4,"opponent":"球友099","opponentRating":1722,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/11/4","order":5,"opponent":"球友100","opponentRating":1743,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/11/4","order":6,"opponent":"球友101","opponentRating":1565,"result":"负","ratingChange":-6,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/11/4","order":7,"opponent":"球友102","opponentRating":1701,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/10/29","order":1,"opponent":"球友103","opponentRating":1508,"result":"胜","ratingChange":8,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/10/29","order":2,"opponent":"球友104","opponentRating":1522,"result":"负","ratingChange":-10,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/10/29","order":3,"opponent":"球友105","opponentRating":1580,"result":"负","ratingChange":-5,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/10/29","order":4,"opponent":"球友005","opponentRating":1482,"result":"胜","ratingChange":6,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/10/29","order":5,"opponent":"球友106","opponentRating":1491,"result":"胜","ratingChange":7,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/10/29","order":6,"opponent":"球友107","opponentRating":1590,"result":"负","ratingChange":-5,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/10/29","order":7,"opponent":"球友108","opponentRating":1520,"result":"负","ratingChange":-13,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/10/29","order":8,"opponent":"球友109","opponentRating":1564,"result":"胜","ratingChange":13,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/10/29","order":9,"opponent":"球友110","opponentRating":1459,"result":"负","ratingChange":-13,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/10/29","order":10,"opponent":"球友111","opponentRating":1489,"result":"胜","ratingChange":5,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/10/29","order":11,"opponent":"球友112","opponentRating":1475,"result":"胜","ratingChange":6,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/10/27","order":1,"opponent":"球友113","opponentRating":1666,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/10/27","order":2,"opponent":"球友114","opponentRating":1839,"result":"负","ratingChange":0,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/10/27","order":3,"opponent":"球友115","opponentRating":1602,"result":"胜","ratingChange":16,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/10/27","order":4,"opponent":"球友116","opponentRating":1669,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/10/27","order":5,"opponent":"球友117","opponentRating":1478,"result":"胜","ratingChange":7,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/10/27","order":6,"opponent":"球友027","opponentRating":1578,"result":"负","ratingChange":-5,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/10/24","order":1,"opponent":"球友043","opponentRating":1659,"result":"负","ratingChange":-3,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/10/24","order":2,"opponent":"球友118","opponentRating":1771,"result":"负","ratingChange":0,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/10/24","order":3,"opponent":"球友119","opponentRating":1615,"result":"负","ratingChange":-5,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/10/24","order":4,"opponent":"球友120","opponentRating":1704,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/10/24","order":5,"opponent":"球友121","opponentRating":1564,"result":"负","ratingChange":-7,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/10/24","order":6,"opponent":"球友046","opponentRating":1629,"result":"负","ratingChange":-3,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/10/23","order":1,"opponent":"球友122","opponentRating":1402,"result":"负","ratingChange":-16,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/10/23","order":2,"opponent":"球友123","opponentRating":1467,"result":"胜","ratingChange":8,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/10/23","order":3,"opponent":"球友124","opponentRating":1486,"result":"胜","ratingChange":8,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/10/23","order":4,"opponent":"球友125","opponentRating":1536,"result":"胜","ratingChange":13,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/10/23","order":5,"opponent":"球友126","opponentRating":1400,"result":"胜","ratingChange":4,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/10/23","order":6,"opponent":"球友127","opponentRating":1425,"result":"胜","ratingChange":5,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/10/23","order":7,"opponent":"球友128","opponentRating":1477,"result":"胜","ratingChange":8,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/10/23","order":8,"opponent":"球友129","opponentRating":1543,"result":"负","ratingChange":-6,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/10/23","order":9,"opponent":"球友130","opponentRating":1435,"result":"胜","ratingChange":7,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/10/23","order":10,"opponent":"球友131","opponentRating":1542,"result":"胜","ratingChange":10,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/10/23","order":11,"opponent":"球友132","opponentRating":1525,"result":"胜","ratingChange":10,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/10/23","order":12,"opponent":"球友133","opponentRating":1550,"result":"负","ratingChange":-7,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/10/22","order":1,"opponent":"球友134","opponentRating":1533,"result":"负","ratingChange":-6,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/10/22","order":2,"opponent":"球友135","opponentRating":1699,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/10/22","order":3,"opponent":"球友136","opponentRating":1516,"result":"负","ratingChange":-6,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/10/22","order":4,"opponent":"球友137","opponentRating":1748,"result":"负","ratingChange":0,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/10/22","order":5,"opponent":"球友138","opponentRating":1598,"result":"胜","ratingChange":25,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/10/22","order":6,"opponent":"球友139","opponentRating":1510,"result":"负","ratingChange":-6,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/10/22","order":7,"opponent":"球友140","opponentRating":1574,"result":"负","ratingChange":-5,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/10/18","order":1,"opponent":"球友078","opponentRating":1616,"result":"负","ratingChange":-3,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/10/18","order":2,"opponent":"球友141","opponentRating":1798,"result":"负","ratingChange":0,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/10/18","order":3,"opponent":"球友142","opponentRating":1622,"result":"负","ratingChange":-3,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/10/18","order":4,"opponent":"球友143","opponentRating":1500,"result":"胜","ratingChange":10,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/10/18","order":5,"opponent":"球友144","opponentRating":1515,"result":"负","ratingChange":-8,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/10/16","order":1,"opponent":"球友145","opponentRating":1592,"result":"负","ratingChange":-5,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/10/16","order":2,"opponent":"球友146","opponentRating":1548,"result":"负","ratingChange":-7,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/10/16","order":3,"opponent":"球友147","opponentRating":1476,"result":"负","ratingChange":-10,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/10/16","order":4,"opponent":"球友148","opponentRating":1548,"result":"负","ratingChange":-5,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/10/12","order":1,"opponent":"球友052","opponentRating":1450,"result":"胜","ratingChange":6,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/10/12","order":2,"opponent":"球友050","opponentRating":1400,"result":"胜","ratingChange":4,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/10/12","order":3,"opponent":"球友055","opponentRating":1450,"result":"胜","ratingChange":6,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/10/12","order":4,"opponent":"球友053","opponentRating":1344,"result":"胜","ratingChange":2,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/10/12","order":5,"opponent":"球友054","opponentRating":1386,"result":"胜","ratingChange":4,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/10/7","order":1,"opponent":"球友149","opponentRating":1712,"result":"负","ratingChange":-1,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/10/7","order":2,"opponent":"球友150","opponentRating":1781,"result":"负","ratingChange":0,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/10/7","order":3,"opponent":"球友151","opponentRating":1633,"result":"负","ratingChange":-3,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/10/7","order":4,"opponent":"球友058","opponentRating":1735,"result":"负","ratingChange":0,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/10/7","order":5,"opponent":"球友117","opponentRating":1480,"result":"胜","ratingChange":8,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/10/7","order":6,"opponent":"球友080","opponentRating":1642,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/10/5","order":1,"opponent":"球友152","opponentRating":1464,"result":"胜","ratingChange":7,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/10/5","order":2,"opponent":"球友153","opponentRating":1481,"result":"胜","ratingChange":8,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/10/5","order":3,"opponent":"球友154","opponentRating":1344,"result":"胜","ratingChange":2,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/10/5","order":4,"opponent":"球友036","opponentRating":1427,"result":"胜","ratingChange":5,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/10/5","order":5,"opponent":"球友155","opponentRating":1593,"result":"负","ratingChange":-4,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/10/5","order":6,"opponent":"球友064","opponentRating":1465,"result":"负","ratingChange":-10,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/10/5","order":7,"opponent":"球友156","opponentRating":1628,"result":"负","ratingChange":-3,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/10/5","order":8,"opponent":"球友157","opponentRating":1728,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/10/5","order":9,"opponent":"球友158","opponentRating":1636,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/10/5","order":10,"opponent":"球友043","opponentRating":1697,"result":"负","ratingChange":-2,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/10/5","order":11,"opponent":"球友159","opponentRating":1424,"result":"胜","ratingChange":5,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/10/5","order":12,"opponent":"球友160","opponentRating":1590,"result":"负","ratingChange":-4,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/10/4","order":1,"opponent":"球友093","opponentRating":1712,"result":"负","ratingChange":-1,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/10/4","order":2,"opponent":"球友161","opponentRating":1716,"result":"负","ratingChange":-1,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/10/4","order":3,"opponent":"球友162","opponentRating":1538,"result":"负","ratingChange":-6,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/10/1","order":7,"opponent":"球友163","opponentRating":1477,"result":"胜","ratingChange":7,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/10/1","order":8,"opponent":"球友164","opponentRating":1502,"result":"胜","ratingChange":8,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/10/1","order":9,"opponent":"球友165","opponentRating":1449,"result":"胜","ratingChange":5,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/10/1","order":10,"opponent":"球友166","opponentRating":1558,"result":"负","ratingChange":-6,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/10/1","order":11,"opponent":"球友023","opponentRating":1482,"result":"负","ratingChange":-8,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/10/1","order":1,"opponent":"球友167","opponentRating":1758,"result":"负","ratingChange":0,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/10/1","order":2,"opponent":"球友168","opponentRating":1780,"result":"负","ratingChange":0,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/10/1","order":3,"opponent":"球友030","opponentRating":1640,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/10/1","order":4,"opponent":"球友169","opponentRating":1723,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/10/1","order":5,"opponent":"球友170","opponentRating":1593,"result":"负","ratingChange":-3,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/10/1","order":6,"opponent":"球友171","opponentRating":1684,"result":"负","ratingChange":-2,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/9/27","order":1,"opponent":"球友172","opponentRating":1614,"result":"负","ratingChange":-3,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/9/27","order":2,"opponent":"球友173","opponentRating":1699,"result":"负","ratingChange":-1,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/9/27","order":3,"opponent":"球友174","opponentRating":1725,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/9/27","order":4,"opponent":"球友161","opponentRating":1741,"result":"负","ratingChange":0,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/9/27","order":5,"opponent":"球友175","opponentRating":1626,"result":"负","ratingChange":-4,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/9/27","order":6,"opponent":"球友176","opponentRating":1538,"result":"胜","ratingChange":13,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/9/26","order":1,"opponent":"球友177","opponentRating":1304,"result":"胜","ratingChange":1,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/9/26","order":2,"opponent":"球友178","opponentRating":1430,"result":"胜","ratingChange":5,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/9/26","order":3,"opponent":"球友085","opponentRating":1523,"result":"负","ratingChange":-8,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/9/26","order":4,"opponent":"球友179","opponentRating":1437,"result":"负","ratingChange":-10,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/9/26","order":5,"opponent":"球友180","opponentRating":1513,"result":"胜","ratingChange":8,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/9/26","order":6,"opponent":"球友181","opponentRating":1583,"result":"负","ratingChange":-6,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/9/26","order":7,"opponent":"球友027","opponentRating":1560,"result":"胜","ratingChange":20,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/9/26","order":8,"opponent":"球友039","opponentRating":1583,"result":"负","ratingChange":-6,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/9/26","order":9,"opponent":"球友181","opponentRating":1583,"result":"负","ratingChange":-6,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/9/26","order":10,"opponent":"球友182","opponentRating":1676,"result":"负","ratingChange":-2,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/9/26","order":11,"opponent":"球友183","opponentRating":1735,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/9/26","order":12,"opponent":"球友119","opponentRating":1630,"result":"负","ratingChange":-3,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/9/26","order":13,"opponent":"球友046","opponentRating":1628,"result":"负","ratingChange":-2,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/9/25","order":1,"opponent":"球友178","opponentRating":1457,"result":"胜","ratingChange":5,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/9/25","order":2,"opponent":"球友184","opponentRating":1477,"result":"胜","ratingChange":5,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/9/25","order":3,"opponent":"球友185","opponentRating":1557,"result":"负","ratingChange":-8,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/9/25","order":4,"opponent":"球友163","opponentRating":1455,"result":"胜","ratingChange":5,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/9/25","order":5,"opponent":"球友180","opponentRating":1463,"result":"负","ratingChange":-20,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/9/25","order":6,"opponent":"球友186","opponentRating":1583,"result":"负","ratingChange":-5,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/9/25","order":7,"opponent":"球友036","opponentRating":1409,"result":"负","ratingChange":-20,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/9/24","order":1,"opponent":"球友187","opponentRating":1270,"result":"胜","ratingChange":0,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/9/24","order":2,"opponent":"球友054","opponentRating":1397,"result":"胜","ratingChange":2,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/9/24","order":3,"opponent":"球友188","opponentRating":1355,"result":"胜","ratingChange":2,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/9/24","order":4,"opponent":"球友189","opponentRating":1719,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/9/19","order":1,"opponent":"球友068","opponentRating":1677,"result":"负","ratingChange":-2,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/9/19","order":2,"opponent":"球友029","opponentRating":1740,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/9/19","order":3,"opponent":"球友190","opponentRating":1371,"result":"胜","ratingChange":2,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/9/19","order":4,"opponent":"球友191","opponentRating":1736,"result":"负","ratingChange":-1,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/9/19","order":5,"opponent":"球友173","opponentRating":1678,"result":"负","ratingChange":-2,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/9/19","order":6,"opponent":"球友115","opponentRating":1498,"result":"胜","ratingChange":6,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/9/15","order":1,"opponent":"球友192","opponentRating":1650,"result":"负","ratingChange":-4,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/9/15","order":2,"opponent":"球友044","opponentRating":1306,"result":"胜","ratingChange":0,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/9/15","order":3,"opponent":"球友058","opponentRating":1706,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/9/15","order":4,"opponent":"球友193","opponentRating":1631,"result":"负","ratingChange":-5,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/9/15","order":5,"opponent":"球友093","opponentRating":1702,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/9/15","order":6,"opponent":"球友194","opponentRating":1433,"result":"胜","ratingChange":4,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/9/15","order":7,"opponent":"球友117","opponentRating":1548,"result":"负","ratingChange":-8,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/9/13","order":1,"opponent":"球友080","opponentRating":1657,"result":"胜","ratingChange":20,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/9/13","order":2,"opponent":"球友195","opponentRating":1792,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/9/13","order":3,"opponent":"球友196","opponentRating":1590,"result":"胜","ratingChange":10,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/9/13","order":4,"opponent":"球友197","opponentRating":1684,"result":"负","ratingChange":-4,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/9/13","order":5,"opponent":"球友198","opponentRating":1512,"result":"负","ratingChange":-13,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/9/13","order":6,"opponent":"球友199","opponentRating":1584,"result":"负","ratingChange":-8,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/9/12","order":1,"opponent":"球友043","opponentRating":1663,"result":"负","ratingChange":-3,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/9/12","order":2,"opponent":"球友200","opponentRating":1753,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/9/12","order":3,"opponent":"球友070","opponentRating":1666,"result":"负","ratingChange":-3,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/9/12","order":4,"opponent":"球友045","opponentRating":1730,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/9/12","order":5,"opponent":"球友036","opponentRating":1422,"result":"胜","ratingChange":3,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/9/12","order":6,"opponent":"球友027","opponentRating":1565,"result":"胜","ratingChange":10,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/9/6","order":1,"opponent":"球友201","opponentRating":1601,"result":"负","ratingChange":-6,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/9/6","order":2,"opponent":"球友156","opponentRating":1687,"result":"负","ratingChange":-3,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/9/6","order":3,"opponent":"球友180","opponentRating":1499,"result":"胜","ratingChange":6,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/9/6","order":4,"opponent":"球友202","opponentRating":1772,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/9/6","order":5,"opponent":"球友197","opponentRating":1681,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/9/6","order":6,"opponent":"球友203","opponentRating":1527,"result":"负","ratingChange":-8,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/9/5","order":1,"opponent":"球友163","opponentRating":1469,"result":"胜","ratingChange":4,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/9/5","order":2,"opponent":"球友204","opponentRating":1532,"result":"胜","ratingChange":6,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/9/5","order":3,"opponent":"球友205","opponentRating":1405,"result":"胜","ratingChange":3,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/9/5","order":4,"opponent":"球友038","opponentRating":1511,"result":"胜","ratingChange":5,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/9/5","order":5,"opponent":"球友027","opponentRating":1579,"result":"负","ratingChange":-10,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/9/5","order":6,"opponent":"球友206","opponentRating":1412,"result":"胜","ratingChange":3,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/9/5","order":7,"opponent":"球友199","opponentRating":1570,"result":"负","ratingChange":-7,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/9/5","order":8,"opponent":"球友038","opponentRating":1507,"result":"胜","ratingChange":6,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/9/5","order":9,"opponent":"球友207","opponentRating":1744,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/9/5","order":10,"opponent":"球友208","opponentRating":1726,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/9/5","order":11,"opponent":"球友209","opponentRating":1634,"result":"负","ratingChange":-5,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/9/5","order":12,"opponent":"球友210","opponentRating":1574,"result":"胜","ratingChange":8,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/9/5","order":13,"opponent":"球友193","opponentRating":1631,"result":"负","ratingChange":-5,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/9/1","order":1,"opponent":"球友211","opponentRating":1674,"result":"负","ratingChange":-4,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/9/1","order":2,"opponent":"球友212","opponentRating":1736,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/9/1","order":3,"opponent":"球友213","opponentRating":1500,"result":"胜","ratingChange":5,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/9/1","order":4,"opponent":"球友214","opponentRating":1788,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/9/1","order":5,"opponent":"球友093","opponentRating":1703,"result":"负","ratingChange":-3,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/9/1","order":6,"opponent":"球友117","opponentRating":1511,"result":"胜","ratingChange":6,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/8/29","order":1,"opponent":"球友163","opponentRating":1483,"result":"胜","ratingChange":4,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/8/29","order":2,"opponent":"球友215","opponentRating":1485,"result":"胜","ratingChange":4,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/8/29","order":3,"opponent":"球友216","opponentRating":1518,"result":"负","ratingChange":-13,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/8/29","order":4,"opponent":"球友217","opponentRating":1536,"result":"负","ratingChange":-10,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/8/29","order":5,"opponent":"球友218","opponentRating":1501,"result":"胜","ratingChange":5,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/8/29","order":6,"opponent":"球友162","opponentRating":1527,"result":"负","ratingChange":-10,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/8/28","order":1,"opponent":"球友219","opponentRating":1440,"result":"胜","ratingChange":3,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/8/28","order":2,"opponent":"球友220","opponentRating":1488,"result":"胜","ratingChange":4,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/8/28","order":3,"opponent":"球友187","opponentRating":1274,"result":"胜","ratingChange":0,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/8/28","order":4,"opponent":"球友221","opponentRating":1484,"result":"胜","ratingChange":5,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/8/28","order":5,"opponent":"球友222","opponentRating":1631,"result":"负","ratingChange":-6,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/8/25","order":1,"opponent":"球友223","opponentRating":1649,"result":"负","ratingChange":-3,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/8/25","order":2,"opponent":"球友224","opponentRating":1774,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/8/25","order":3,"opponent":"球友225","opponentRating":1756,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/8/25","order":4,"opponent":"球友226","opponentRating":1603,"result":"负","ratingChange":-5,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/8/25","order":5,"opponent":"球友046","opponentRating":1677,"result":"胜","ratingChange":30,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/8/25","order":6,"opponent":"球友178","opponentRating":1466,"result":"胜","ratingChange":4,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/8/25","order":7,"opponent":"球友227","opponentRating":1541,"result":"胜","ratingChange":7,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/8/23","order":1,"opponent":"球友228","opponentRating":1400,"result":"胜","ratingChange":3,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/8/23","order":2,"opponent":"球友187","opponentRating":1285,"result":"胜","ratingChange":0,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/8/23","order":3,"opponent":"球友188","opponentRating":1340,"result":"胜","ratingChange":2,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/8/23","order":4,"opponent":"球友229","opponentRating":1504,"result":"胜","ratingChange":7,"score":"4:0","ratingStatus":"已确认"},{"date":"2026/8/23","order":5,"opponent":"球友230","opponentRating":1679,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/8/23","order":6,"opponent":"球友045","opponentRating":1704,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/8/23","order":7,"opponent":"球友231","opponentRating":1586,"result":"负","ratingChange":-5,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/8/23","order":8,"opponent":"球友232","opponentRating":1410,"result":"胜","ratingChange":3,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/8/23","order":9,"opponent":"球友039","opponentRating":1556,"result":"负","ratingChange":-7,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/8/15","order":1,"opponent":"球友153","opponentRating":1496,"result":"负","ratingChange":-8,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/8/15","order":2,"opponent":"球友204","opponentRating":1544,"result":"胜","ratingChange":16,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/8/15","order":3,"opponent":"球友023","opponentRating":1513,"result":"胜","ratingChange":8,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/8/15","order":4,"opponent":"球友233","opponentRating":1606,"result":"胜","ratingChange":20,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/8/15","order":5,"opponent":"球友234","opponentRating":1524,"result":"胜","ratingChange":7,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/8/15","order":6,"opponent":"球友235","opponentRating":1525,"result":"负","ratingChange":-10,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/8/15","order":7,"opponent":"球友205","opponentRating":1396,"result":"胜","ratingChange":2,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/8/15","order":8,"opponent":"球友218","opponentRating":1485,"result":"胜","ratingChange":7,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/8/9","order":1,"opponent":"球友080","opponentRating":1710,"result":"负","ratingChange":-2,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/8/9","order":2,"opponent":"球友236","opponentRating":1714,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/8/9","order":3,"opponent":"球友237","opponentRating":1639,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/8/9","order":4,"opponent":"球友238","opponentRating":1429,"result":"负","ratingChange":-20,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/8/9","order":5,"opponent":"球友226","opponentRating":1596,"result":"负","ratingChange":-5,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/8/8","order":1,"opponent":"球友239","opponentRating":1658,"result":"负","ratingChange":-3,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/8/8","order":2,"opponent":"球友240","opponentRating":1680,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/8/8","order":3,"opponent":"球友201","opponentRating":1625,"result":"负","ratingChange":-5,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/8/8","order":4,"opponent":"球友058","opponentRating":1720,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/8/8","order":5,"opponent":"球友241","opponentRating":1350,"result":"胜","ratingChange":2,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/8/8","order":6,"opponent":"球友242","opponentRating":1557,"result":"负","ratingChange":-7,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/8/2","order":1,"opponent":"球友201","opponentRating":1623,"result":"负","ratingChange":-5,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/8/2","order":2,"opponent":"球友080","opponentRating":1706,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/8/2","order":3,"opponent":"球友243","opponentRating":1713,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/8/2","order":4,"opponent":"球友244","opponentRating":1653,"result":"胜","ratingChange":16,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/8/2","order":5,"opponent":"球友162","opponentRating":1513,"result":"胜","ratingChange":7,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/8/2","order":6,"opponent":"球友056","opponentRating":1720,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/8/1","order":1,"opponent":"球友197","opponentRating":1667,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/8/1","order":2,"opponent":"球友058","opponentRating":1710,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/8/1","order":3,"opponent":"球友071","opponentRating":1678,"result":"负","ratingChange":-2,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/8/1","order":4,"opponent":"球友245","opponentRating":1539,"result":"胜","ratingChange":8,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/8/1","order":5,"opponent":"球友246","opponentRating":1613,"result":"负","ratingChange":-4,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/7/31","order":1,"opponent":"球友187","opponentRating":1270,"result":"胜","ratingChange":0,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/7/31","order":2,"opponent":"球友188","opponentRating":1363,"result":"胜","ratingChange":2,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/7/31","order":3,"opponent":"球友247","opponentRating":1515,"result":"负","ratingChange":-8,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/7/31","order":4,"opponent":"球友248","opponentRating":1519,"result":"负","ratingChange":-10,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/7/31","order":5,"opponent":"球友249","opponentRating":1521,"result":"负","ratingChange":-8,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/7/24","order":1,"opponent":"球友250","opponentRating":1408,"result":"胜","ratingChange":1,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/7/24","order":2,"opponent":"球友251","opponentRating":1497,"result":"胜","ratingChange":4,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/7/24","order":3,"opponent":"球友252","opponentRating":1581,"result":"负","ratingChange":-10,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/7/24","order":4,"opponent":"球友253","opponentRating":1550,"result":"负","ratingChange":-13,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/7/24","order":5,"opponent":"球友254","opponentRating":1492,"result":"负","ratingChange":-20,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/7/24","order":6,"opponent":"球友255","opponentRating":1537,"result":"胜","ratingChange":6,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/7/24","order":7,"opponent":"球友256","opponentRating":1588,"result":"负","ratingChange":-7,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/7/24","order":8,"opponent":"球友257","opponentRating":1538,"result":"负","ratingChange":-13,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/7/21","order":1,"opponent":"球友258","opponentRating":1618,"result":"负","ratingChange":-7,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/7/21","order":2,"opponent":"球友071","opponentRating":1691,"result":"胜","ratingChange":25,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/7/21","order":3,"opponent":"球友238","opponentRating":1458,"result":"胜","ratingChange":2,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/7/21","order":4,"opponent":"球友259","opponentRating":1792,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/7/21","order":5,"opponent":"球友260","opponentRating":1666,"result":"负","ratingChange":-6,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/7/21","order":6,"opponent":"球友060","opponentRating":1502,"result":"胜","ratingChange":4,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/7/18","order":1,"opponent":"球友261","opponentRating":1552,"result":"胜","ratingChange":6,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/7/18","order":2,"opponent":"球友246","opponentRating":1597,"result":"负","ratingChange":-8,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/7/18","order":3,"opponent":"球友262","opponentRating":1532,"result":"胜","ratingChange":5,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/7/18","order":4,"opponent":"球友058","opponentRating":1732,"result":"负","ratingChange":-3,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/7/18","order":5,"opponent":"球友263","opponentRating":1395,"result":"胜","ratingChange":1,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/7/18","order":6,"opponent":"球友234","opponentRating":1491,"result":"负","ratingChange":-25,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/7/9","order":1,"opponent":"球友248","opponentRating":1525,"result":"胜","ratingChange":6,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/7/9","order":2,"opponent":"球友264","opponentRating":1484,"result":"胜","ratingChange":5,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/7/9","order":3,"opponent":"球友249","opponentRating":1519,"result":"胜","ratingChange":6,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/7/9","order":4,"opponent":"球友187","opponentRating":1272,"result":"胜","ratingChange":0,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/7/9","order":5,"opponent":"球友265","opponentRating":1493,"result":"胜","ratingChange":4,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/7/9","order":6,"opponent":"球友266","opponentRating":1672,"result":"胜","ratingChange":20,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/7/5","order":1,"opponent":"球友231","opponentRating":1609,"result":"胜","ratingChange":13,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/7/5","order":2,"opponent":"球友267","opponentRating":1648,"result":"负","ratingChange":-5,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/7/5","order":3,"opponent":"球友268","opponentRating":1650,"result":"负","ratingChange":-6,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/7/5","order":4,"opponent":"球友269","opponentRating":1657,"result":"负","ratingChange":-4,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/7/5","order":5,"opponent":"球友270","opponentRating":1640,"result":"胜","ratingChange":16,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/7/5","order":6,"opponent":"球友271","opponentRating":1541,"result":"负","ratingChange":-13,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/7/4","order":1,"opponent":"球友272","opponentRating":1651,"result":"胜","ratingChange":20,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/7/4","order":2,"opponent":"球友243","opponentRating":1730,"result":"负","ratingChange":-2,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/7/4","order":3,"opponent":"球友090","opponentRating":1624,"result":"负","ratingChange":-6,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/7/4","order":4,"opponent":"球友030","opponentRating":1692,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/7/4","order":5,"opponent":"球友245","opponentRating":1550,"result":"胜","ratingChange":8,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/7/4","order":6,"opponent":"球友078","opponentRating":1610,"result":"负","ratingChange":-6,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/7/3","order":1,"opponent":"球友264","opponentRating":1500,"result":"胜","ratingChange":6,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/7/3","order":2,"opponent":"球友054","opponentRating":1407,"result":"胜","ratingChange":2,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/7/3","order":3,"opponent":"球友249","opponentRating":1515,"result":"负","ratingChange":-13,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/7/3","order":4,"opponent":"球友187","opponentRating":1278,"result":"胜","ratingChange":0,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/7/3","order":5,"opponent":"球友265","opponentRating":1492,"result":"胜","ratingChange":6,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/7/3","order":6,"opponent":"球友273","opponentRating":1729,"result":"负","ratingChange":-2,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/6/27","order":1,"opponent":"球友274","opponentRating":1525,"result":"胜","ratingChange":7,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/6/27","order":2,"opponent":"球友275","opponentRating":1454,"result":"负","ratingChange":-20,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/6/27","order":3,"opponent":"球友276","opponentRating":1466,"result":"胜","ratingChange":5,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/6/27","order":4,"opponent":"球友277","opponentRating":1508,"result":"胜","ratingChange":7,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/6/27","order":5,"opponent":"球友278","opponentRating":1525,"result":"负","ratingChange":-10,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/6/27","order":6,"opponent":"球友279","opponentRating":1404,"result":"胜","ratingChange":2,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/6/27","order":7,"opponent":"球友280","opponentRating":1454,"result":"胜","ratingChange":5,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/6/27","order":8,"opponent":"球友281","opponentRating":1539,"result":"胜","ratingChange":7,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/6/21","order":1,"opponent":"球友156","opponentRating":1676,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/6/21","order":2,"opponent":"球友246","opponentRating":1576,"result":"负","ratingChange":-7,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/6/21","order":3,"opponent":"球友272","opponentRating":1655,"result":"负","ratingChange":-3,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/6/21","order":4,"opponent":"球友027","opponentRating":1537,"result":"胜","ratingChange":13,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/6/21","order":5,"opponent":"球友282","opponentRating":1598,"result":"胜","ratingChange":13,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/6/21","order":6,"opponent":"球友283","opponentRating":1885,"result":"负","ratingChange":0,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/6/19","order":1,"opponent":"球友243","opponentRating":1749,"result":"负","ratingChange":0,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/6/19","order":2,"opponent":"球友246","opponentRating":1561,"result":"负","ratingChange":-2,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/6/19","order":3,"opponent":"球友043","opponentRating":1676,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/6/19","order":4,"opponent":"球友041","opponentRating":1550,"result":"负","ratingChange":-4,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/6/19","order":5,"opponent":"球友058","opponentRating":1680,"result":"负","ratingChange":0,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/6/20","order":1,"opponent":"球友218","opponentRating":1456,"result":"负","ratingChange":-7,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/6/20","order":2,"opponent":"球友284","opponentRating":1459,"result":"胜","ratingChange":10,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/6/20","order":3,"opponent":"球友163","opponentRating":1501,"result":"胜","ratingChange":16,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/6/20","order":4,"opponent":"球友285","opponentRating":1550,"result":"负","ratingChange":-5,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/6/20","order":5,"opponent":"球友286","opponentRating":1367,"result":"胜","ratingChange":7,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/6/20","order":6,"opponent":"球友036","opponentRating":1416,"result":"胜","ratingChange":8,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/6/20","order":7,"opponent":"球友038","opponentRating":1544,"result":"负","ratingChange":-8,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/6/20","order":8,"opponent":"球友287","opponentRating":1537,"result":"胜","ratingChange":20,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/6/20","order":9,"opponent":"球友177","opponentRating":1329,"result":"胜","ratingChange":2,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/6/20","order":10,"opponent":"球友205","opponentRating":1381,"result":"胜","ratingChange":4,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/6/20","order":11,"opponent":"球友030","opponentRating":1719,"result":"负","ratingChange":0,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/6/20","order":12,"opponent":"球友288","opponentRating":1873,"result":"负","ratingChange":0,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/6/20","order":13,"opponent":"球友231","opponentRating":1593,"result":"负","ratingChange":-3,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/6/20","order":14,"opponent":"球友043","opponentRating":1675,"result":"胜","ratingChange":40,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/6/20","order":15,"opponent":"球友289","opponentRating":1519,"result":"胜","ratingChange":8,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/6/20","order":16,"opponent":"球友290","opponentRating":1595,"result":"胜","ratingChange":13,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/6/16","order":1,"opponent":"球友291","opponentRating":1707,"result":"负","ratingChange":0,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/6/16","order":2,"opponent":"球友292","opponentRating":1735,"result":"负","ratingChange":0,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/6/16","order":3,"opponent":"球友293","opponentRating":1487,"result":"负","ratingChange":-7,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/6/16","order":4,"opponent":"球友294","opponentRating":1623,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/6/16","order":5,"opponent":"球友295","opponentRating":1486,"result":"负","ratingChange":-6,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/6/16","order":6,"opponent":"球友296","opponentRating":1626,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/6/14","order":1,"opponent":"球友297","opponentRating":1481,"result":"胜","ratingChange":10,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/6/14","order":2,"opponent":"球友298","opponentRating":1503,"result":"负","ratingChange":-6,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/6/14","order":3,"opponent":"球友299","opponentRating":1512,"result":"负","ratingChange":-6,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/6/14","order":4,"opponent":"球友300","opponentRating":1524,"result":"负","ratingChange":-5,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/6/14","order":5,"opponent":"球友301","opponentRating":1484,"result":"负","ratingChange":-8,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/6/14","order":6,"opponent":"球友302","opponentRating":1471,"result":"胜","ratingChange":8,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/6/14","order":7,"opponent":"球友303","opponentRating":1505,"result":"胜","ratingChange":10,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/6/14","order":8,"opponent":"球友304","opponentRating":1523,"result":"负","ratingChange":-7,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/6/14","order":9,"opponent":"球友305","opponentRating":1533,"result":"负","ratingChange":-5,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/6/13","order":1,"opponent":"球友306","opponentRating":1507,"result":"负","ratingChange":-10,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/6/13","order":2,"opponent":"球友307","opponentRating":1537,"result":"负","ratingChange":-7,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/6/13","order":3,"opponent":"球友308","opponentRating":1557,"result":"负","ratingChange":-6,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/6/13","order":4,"opponent":"球友304","opponentRating":1555,"result":"负","ratingChange":-6,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/6/13","order":5,"opponent":"球友309","opponentRating":1548,"result":"负","ratingChange":-7,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/6/13","order":6,"opponent":"球友310","opponentRating":1566,"result":"负","ratingChange":-5,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/6/13","order":7,"opponent":"球友311","opponentRating":1532,"result":"负","ratingChange":-6,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/6/13","order":8,"opponent":"球友312","opponentRating":1543,"result":"负","ratingChange":-5,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/6/13","order":9,"opponent":"球友313","opponentRating":1517,"result":"负","ratingChange":-6,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/6/13","order":10,"opponent":"球友314","opponentRating":1526,"result":"负","ratingChange":-5,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/6/9","order":1,"opponent":"球友315","opponentRating":1738,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/6/9","order":2,"opponent":"球友243","opponentRating":1742,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/6/9","order":3,"opponent":"球友043","opponentRating":1668,"result":"负","ratingChange":-3,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/6/9","order":4,"opponent":"球友316","opponentRating":1570,"result":"胜","ratingChange":13,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/6/9","order":5,"opponent":"球友131","opponentRating":1669,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/6/7","order":1,"opponent":"球友317","opponentRating":1601,"result":"负","ratingChange":-5,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/6/7","order":2,"opponent":"球友058","opponentRating":1767,"result":"负","ratingChange":0,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/6/7","order":3,"opponent":"球友318","opponentRating":1587,"result":"负","ratingChange":-5,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/6/7","order":4,"opponent":"球友118","opponentRating":1750,"result":"负","ratingChange":0,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/6/7","order":5,"opponent":"球友319","opponentRating":1706,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/6/7","order":6,"opponent":"球友037","opponentRating":1538,"result":"胜","ratingChange":8,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/6/6","order":1,"opponent":"球友208","opponentRating":1734,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/6/6","order":2,"opponent":"球友043","opponentRating":1672,"result":"负","ratingChange":-4,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/6/6","order":3,"opponent":"球友036","opponentRating":1428,"result":"胜","ratingChange":3,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/6/6","order":4,"opponent":"球友270","opponentRating":1553,"result":"负","ratingChange":-7,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/6/6","order":5,"opponent":"球友080","opponentRating":1630,"result":"负","ratingChange":-4,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/6/6","order":6,"opponent":"球友231","opponentRating":1565,"result":"负","ratingChange":-6,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/6/5","order":1,"opponent":"球友320","opponentRating":1400,"result":"胜","ratingChange":3,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/6/5","order":2,"opponent":"球友187","opponentRating":1257,"result":"胜","ratingChange":0,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/6/5","order":3,"opponent":"球友053","opponentRating":1330,"result":"胜","ratingChange":1,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/6/5","order":4,"opponent":"球友054","opponentRating":1407,"result":"胜","ratingChange":3,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/6/5","order":5,"opponent":"球友249","opponentRating":1510,"result":"胜","ratingChange":7,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/6/4","order":1,"opponent":"球友054","opponentRating":1414,"result":"胜","ratingChange":4,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/6/4","order":2,"opponent":"球友321","opponentRating":1759,"result":"负","ratingChange":-1,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/6/4","order":3,"opponent":"球友187","opponentRating":1260,"result":"胜","ratingChange":0,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/6/4","order":4,"opponent":"球友265","opponentRating":1493,"result":"胜","ratingChange":7,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/6/4","order":5,"opponent":"球友189","opponentRating":1777,"result":"负","ratingChange":0,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/5/31","order":1,"opponent":"球友259","opponentRating":1777,"result":"负","ratingChange":0,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/5/31","order":2,"opponent":"球友039","opponentRating":1561,"result":"负","ratingChange":-5,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/5/31","order":3,"opponent":"球友322","opponentRating":1614,"result":"胜","ratingChange":25,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/5/31","order":4,"opponent":"球友243","opponentRating":1735,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/5/31","order":5,"opponent":"球友323","opponentRating":1441,"result":"胜","ratingChange":5,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/5/31","order":6,"opponent":"球友231","opponentRating":1556,"result":"胜","ratingChange":13,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/5/31","order":7,"opponent":"球友045","opponentRating":1677,"result":"负","ratingChange":-2,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/5/31","order":8,"opponent":"球友118","opponentRating":1680,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/5/29","order":1,"opponent":"球友324","opponentRating":1466,"result":"胜","ratingChange":8,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/5/29","order":2,"opponent":"球友325","opponentRating":1573,"result":"负","ratingChange":-4,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/5/29","order":3,"opponent":"球友326","opponentRating":1392,"result":"胜","ratingChange":4,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/5/29","order":4,"opponent":"球友327","opponentRating":1358,"result":"胜","ratingChange":3,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/5/29","order":5,"opponent":"球友328","opponentRating":1641,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/5/29","order":6,"opponent":"球友329","opponentRating":1545,"result":"负","ratingChange":-5,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/5/29","order":7,"opponent":"球友296","opponentRating":1600,"result":"负","ratingChange":-3,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/5/29","order":8,"opponent":"球友330","opponentRating":1412,"result":"胜","ratingChange":5,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/5/29","order":9,"opponent":"球友331","opponentRating":1456,"result":"胜","ratingChange":7,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/5/28","order":1,"opponent":"球友332","opponentRating":1793,"result":"负","ratingChange":0,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/5/28","order":2,"opponent":"球友029","opponentRating":1662,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/5/28","order":3,"opponent":"球友333","opponentRating":1691,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/5/28","order":4,"opponent":"球友334","opponentRating":1565,"result":"负","ratingChange":-5,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/5/28","order":5,"opponent":"球友335","opponentRating":1680,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/5/24","order":1,"opponent":"球友336","opponentRating":1777,"result":"负","ratingChange":0,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/5/24","order":2,"opponent":"球友337","opponentRating":1581,"result":"负","ratingChange":-5,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/5/24","order":3,"opponent":"球友116","opponentRating":1678,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/5/24","order":4,"opponent":"球友156","opponentRating":1686,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/5/23","order":1,"opponent":"球友068","opponentRating":1675,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/5/23","order":2,"opponent":"球友272","opponentRating":1586,"result":"负","ratingChange":-5,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/5/23","order":3,"opponent":"球友060","opponentRating":1524,"result":"负","ratingChange":-6,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/5/23","order":4,"opponent":"球友201","opponentRating":1611,"result":"负","ratingChange":-4,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/5/22","order":1,"opponent":"球友265","opponentRating":1516,"result":"胜","ratingChange":10,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/5/22","order":2,"opponent":"球友220","opponentRating":1498,"result":"胜","ratingChange":8,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/5/22","order":3,"opponent":"球友338","opponentRating":1500,"result":"胜","ratingChange":8,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/5/22","order":4,"opponent":"球友339","opponentRating":1450,"result":"胜","ratingChange":5,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/5/22","order":5,"opponent":"球友340","opponentRating":1497,"result":"负","ratingChange":-10,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/5/17","order":1,"opponent":"球友068","opponentRating":1661,"result":"负","ratingChange":-1,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/5/17","order":2,"opponent":"球友038","opponentRating":1565,"result":"胜","ratingChange":20,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/5/17","order":3,"opponent":"球友341","opponentRating":1629,"result":"负","ratingChange":-2,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/5/17","order":4,"opponent":"球友060","opponentRating":1515,"result":"负","ratingChange":-6,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/5/17","order":5,"opponent":"球友231","opponentRating":1589,"result":"胜","ratingChange":16,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/5/17","order":6,"opponent":"球友156","opponentRating":1611,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/5/16","order":1,"opponent":"球友034","opponentRating":1659,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/5/16","order":2,"opponent":"球友342","opponentRating":1268,"result":"胜","ratingChange":1,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/5/16","order":3,"opponent":"球友284","opponentRating":1504,"result":"负","ratingChange":-7,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/5/16","order":4,"opponent":"球友058","opponentRating":1720,"result":"负","ratingChange":0,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/5/15","order":1,"opponent":"球友187","opponentRating":1273,"result":"胜","ratingChange":2,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/5/15","order":2,"opponent":"球友053","opponentRating":1340,"result":"胜","ratingChange":3,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/5/15","order":3,"opponent":"球友054","opponentRating":1405,"result":"胜","ratingChange":6,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/5/15","order":4,"opponent":"球友343","opponentRating":1410,"result":"胜","ratingChange":6,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/5/4","order":1,"opponent":"球友344","opponentRating":1582,"result":"负","ratingChange":-3,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/5/4","order":2,"opponent":"球友345","opponentRating":1586,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/5/4","order":3,"opponent":"球友346","opponentRating":1329,"result":"胜","ratingChange":3,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/5/4","order":4,"opponent":"球友347","opponentRating":1654,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/5/4","order":5,"opponent":"球友348","opponentRating":1578,"result":"负","ratingChange":-3,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/5/4","order":6,"opponent":"球友349","opponentRating":1488,"result":"胜","ratingChange":10,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/5/1","order":1,"opponent":"球友027","opponentRating":1518,"result":"负","ratingChange":-6,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/5/1","order":2,"opponent":"球友071","opponentRating":1687,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/5/1","order":3,"opponent":"球友039","opponentRating":1498,"result":"负","ratingChange":-6,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/5/1","order":4,"opponent":"球友350","opponentRating":1631,"result":"负","ratingChange":-1,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/5/1","order":5,"opponent":"球友201","opponentRating":1607,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/4/30","order":1,"opponent":"球友351","opponentRating":1500,"result":"负","ratingChange":-6,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/4/30","order":2,"opponent":"球友187","opponentRating":1279,"result":"胜","ratingChange":2,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/4/30","order":3,"opponent":"球友054","opponentRating":1412,"result":"胜","ratingChange":6,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/4/28","order":1,"opponent":"球友141","opponentRating":1752,"result":"负","ratingChange":0,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/4/28","order":2,"opponent":"球友352","opponentRating":1589,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/4/28","order":3,"opponent":"球友093","opponentRating":1676,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/4/28","order":4,"opponent":"球友060","opponentRating":1498,"result":"胜","ratingChange":10,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/4/28","order":5,"opponent":"球友353","opponentRating":1611,"result":"负","ratingChange":-3,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/4/24","order":1,"opponent":"球友187","opponentRating":1270,"result":"胜","ratingChange":2,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/4/24","order":2,"opponent":"球友188","opponentRating":1364,"result":"胜","ratingChange":5,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/4/24","order":3,"opponent":"球友354","opponentRating":1366,"result":"胜","ratingChange":4,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/4/24","order":4,"opponent":"球友343","opponentRating":1405,"result":"胜","ratingChange":6,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/4/22","order":1,"opponent":"球友204","opponentRating":1481,"result":"负","ratingChange":-8,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/4/22","order":2,"opponent":"球友163","opponentRating":1493,"result":"负","ratingChange":-8,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/4/22","order":3,"opponent":"球友037","opponentRating":1536,"result":"负","ratingChange":-5,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/4/22","order":4,"opponent":"球友044","opponentRating":1342,"result":"负","ratingChange":-25,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/4/22","order":5,"opponent":"球友355","opponentRating":1481,"result":"负","ratingChange":-7,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/4/22","order":6,"opponent":"球友356","opponentRating":1604,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/4/22","order":7,"opponent":"球友357","opponentRating":1587,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/4/22","order":8,"opponent":"球友358","opponentRating":1400,"result":"胜","ratingChange":6,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/4/20","order":1,"opponent":"球友047","opponentRating":1534,"result":"胜","ratingChange":8,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/4/20","order":2,"opponent":"球友218","opponentRating":1413,"result":"负","ratingChange":-25,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/4/20","order":3,"opponent":"球友192","opponentRating":1649,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/4/20","order":4,"opponent":"球友359","opponentRating":1532,"result":"负","ratingChange":-6,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/4/20","order":5,"opponent":"球友085","opponentRating":1527,"result":"负","ratingChange":-7,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/4/20","order":6,"opponent":"球友360","opponentRating":1546,"result":"胜","ratingChange":13,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/4/20","order":7,"opponent":"球友361","opponentRating":1449,"result":"胜","ratingChange":5,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/4/20","order":8,"opponent":"球友037","opponentRating":1531,"result":"负","ratingChange":-7,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/4/19","order":1,"opponent":"球友362","opponentRating":1718,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/4/19","order":2,"opponent":"球友071","opponentRating":1653,"result":"胜","ratingChange":30,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/4/19","order":3,"opponent":"球友118","opponentRating":1694,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/4/19","order":4,"opponent":"球友231","opponentRating":1559,"result":"负","ratingChange":-7,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/4/19","order":5,"opponent":"球友156","opponentRating":1642,"result":"负","ratingChange":-4,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/4/18","order":1,"opponent":"球友083","opponentRating":1652,"result":"负","ratingChange":-3,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/4/18","order":2,"opponent":"球友363","opponentRating":1782,"result":"负","ratingChange":0,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/4/18","order":3,"opponent":"球友201","opponentRating":1602,"result":"负","ratingChange":-4,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/4/18","order":4,"opponent":"球友093","opponentRating":1673,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/4/18","order":5,"opponent":"球友364","opponentRating":1420,"result":"胜","ratingChange":4,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/4/18","order":6,"opponent":"球友353","opponentRating":1561,"result":"负","ratingChange":-5,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/4/17","order":1,"opponent":"球友187","opponentRating":1283,"result":"胜","ratingChange":1,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/4/17","order":2,"opponent":"球友343","opponentRating":1397,"result":"胜","ratingChange":4,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/4/17","order":3,"opponent":"球友365","opponentRating":1481,"result":"胜","ratingChange":7,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/4/17","order":4,"opponent":"球友053","opponentRating":1351,"result":"胜","ratingChange":2,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/4/17","order":5,"opponent":"球友054","opponentRating":1426,"result":"胜","ratingChange":4,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/4/17","order":6,"opponent":"球友366","opponentRating":1573,"result":"负","ratingChange":-6,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/4/13","order":1,"opponent":"球友367","opponentRating":1778,"result":"负","ratingChange":0,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/4/13","order":2,"opponent":"球友368","opponentRating":1667,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/4/13","order":3,"opponent":"球友365","opponentRating":1491,"result":"胜","ratingChange":8,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/4/13","order":4,"opponent":"球友189","opponentRating":1734,"result":"负","ratingChange":-1,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/4/12","order":1,"opponent":"球友071","opponentRating":1617,"result":"负","ratingChange":-4,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/4/12","order":2,"opponent":"球友243","opponentRating":1683,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/4/12","order":3,"opponent":"球友318","opponentRating":1593,"result":"负","ratingChange":-4,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/4/12","order":4,"opponent":"球友234","opponentRating":1486,"result":"胜","ratingChange":7,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/4/12","order":5,"opponent":"球友039","opponentRating":1591,"result":"负","ratingChange":-5,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/4/12","order":6,"opponent":"球友316","opponentRating":1549,"result":"负","ratingChange":-6,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/4/6","order":1,"opponent":"球友058","opponentRating":1661,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/4/6","order":2,"opponent":"球友039","opponentRating":1553,"result":"负","ratingChange":-7,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/4/6","order":3,"opponent":"球友080","opponentRating":1653,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/4/6","order":4,"opponent":"球友369","opponentRating":1646,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/4/6","order":5,"opponent":"球友370","opponentRating":1483,"result":"负","ratingChange":-10,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/4/6","order":6,"opponent":"球友201","opponentRating":1622,"result":"胜","ratingChange":20,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/4/6","order":7,"opponent":"球友071","opponentRating":1683,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/4/4","order":1,"opponent":"球友368","opponentRating":1679,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/4/4","order":2,"opponent":"球友371","opponentRating":1760,"result":"负","ratingChange":0,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/4/4","order":3,"opponent":"球友372","opponentRating":1598,"result":"负","ratingChange":-3,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/4/4","order":4,"opponent":"球友046","opponentRating":1679,"result":"负","ratingChange":-1,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/4/4","order":5,"opponent":"球友271","opponentRating":1500,"result":"胜","ratingChange":16,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/4/4","order":6,"opponent":"球友373","opponentRating":1618,"result":"胜","ratingChange":25,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/4/3","order":1,"opponent":"球友187","opponentRating":1270,"result":"胜","ratingChange":1,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/4/3","order":2,"opponent":"球友053","opponentRating":1383,"result":"胜","ratingChange":5,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/4/3","order":3,"opponent":"球友374","opponentRating":1454,"result":"负","ratingChange":-10,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/4/3","order":4,"opponent":"球友188","opponentRating":1366,"result":"胜","ratingChange":4,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/4/3","order":5,"opponent":"球友054","opponentRating":1434,"result":"胜","ratingChange":7,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/4/3","order":6,"opponent":"球友220","opponentRating":1493,"result":"胜","ratingChange":13,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/3/29","order":1,"opponent":"球友375","opponentRating":1385,"result":"胜","ratingChange":4,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/3/29","order":2,"opponent":"球友376","opponentRating":1470,"result":"负","ratingChange":-10,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/3/29","order":3,"opponent":"球友377","opponentRating":1495,"result":"负","ratingChange":-7,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/3/29","order":4,"opponent":"球友378","opponentRating":1343,"result":"胜","ratingChange":3,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/3/29","order":5,"opponent":"球友379","opponentRating":1462,"result":"负","ratingChange":-13,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/3/29","order":6,"opponent":"球友380","opponentRating":1519,"result":"负","ratingChange":-6,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/3/23","order":1,"opponent":"球友354","opponentRating":1400,"result":"胜","ratingChange":4,"score":"4:0","ratingStatus":"已确认"},{"date":"2026/3/23","order":2,"opponent":"球友343","opponentRating":1400,"result":"胜","ratingChange":5,"score":"4:0","ratingStatus":"已确认"},{"date":"2026/3/23","order":3,"opponent":"球友053","opponentRating":1356,"result":"胜","ratingChange":3,"score":"4:0","ratingStatus":"已确认"},{"date":"2026/3/23","order":4,"opponent":"球友381","opponentRating":1357,"result":"胜","ratingChange":3,"score":"4:0","ratingStatus":"已确认"},{"date":"2026/2/14","order":1,"opponent":"球友229","opponentRating":1500,"result":"负","ratingChange":-8,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/2/14","order":2,"opponent":"球友188","opponentRating":1379,"result":"胜","ratingChange":3,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/2/14","order":3,"opponent":"球友382","opponentRating":1387,"result":"胜","ratingChange":4,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/2/14","order":4,"opponent":"球友189","opponentRating":1739,"result":"负","ratingChange":0,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/2/14","order":5,"opponent":"球友054","opponentRating":1422,"result":"胜","ratingChange":5,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/3/21","order":1,"opponent":"球友201","opponentRating":1594,"result":"负","ratingChange":-4,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/3/21","order":2,"opponent":"球友383","opponentRating":1412,"result":"胜","ratingChange":5,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/3/21","order":3,"opponent":"球友384","opponentRating":1691,"result":"负","ratingChange":-1,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/3/21","order":4,"opponent":"球友340","opponentRating":1594,"result":"负","ratingChange":-4,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/3/21","order":5,"opponent":"球友071","opponentRating":1659,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/3/21","order":6,"opponent":"球友385","opponentRating":1423,"result":"胜","ratingChange":6,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/3/21","order":7,"opponent":"球友386","opponentRating":1524,"result":"负","ratingChange":-6,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/3/21","order":8,"opponent":"球友231","opponentRating":1547,"result":"负","ratingChange":-4,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/3/20","order":1,"opponent":"球友220","opponentRating":1468,"result":"负","ratingChange":-13,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/3/20","order":2,"opponent":"球友187","opponentRating":1289,"result":"胜","ratingChange":1,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/3/20","order":3,"opponent":"球友387","opponentRating":1594,"result":"负","ratingChange":-5,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/3/20","order":4,"opponent":"球友374","opponentRating":1402,"result":"胜","ratingChange":5,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/3/20","order":5,"opponent":"球友220","opponentRating":1468,"result":"负","ratingChange":-8,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/3/20","order":6,"opponent":"球友366","opponentRating":1505,"result":"负","ratingChange":-7,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/3/14","order":1,"opponent":"球友388","opponentRating":1563,"result":"负","ratingChange":-5,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/3/14","order":2,"opponent":"球友389","opponentRating":1623,"result":"负","ratingChange":-3,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/3/14","order":3,"opponent":"球友378","opponentRating":1381,"result":"胜","ratingChange":4,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/3/14","order":4,"opponent":"球友390","opponentRating":1634,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/3/14","order":5,"opponent":"球友391","opponentRating":1420,"result":"胜","ratingChange":5,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/3/14","order":6,"opponent":"球友380","opponentRating":1566,"result":"负","ratingChange":-5,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/3/14","order":7,"opponent":"球友392","opponentRating":1475,"result":"胜","ratingChange":5,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/3/14","order":8,"opponent":"球友393","opponentRating":1411,"result":"胜","ratingChange":4,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/3/14","order":9,"opponent":"球友394","opponentRating":1441,"result":"胜","ratingChange":6,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/3/14","order":10,"opponent":"球友395","opponentRating":1377,"result":"胜","ratingChange":4,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/3/8","order":1,"opponent":"球友234","opponentRating":1511,"result":"负","ratingChange":-7,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/3/8","order":2,"opponent":"球友218","opponentRating":1411,"result":"胜","ratingChange":5,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/3/8","order":3,"opponent":"球友396","opponentRating":1614,"result":"负","ratingChange":-3,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/3/8","order":4,"opponent":"球友397","opponentRating":1534,"result":"胜","ratingChange":13,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/3/8","order":5,"opponent":"球友177","opponentRating":1339,"result":"胜","ratingChange":2,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/3/7","order":1,"opponent":"球友271","opponentRating":1508,"result":"负","ratingChange":-7,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/3/7","order":2,"opponent":"球友208","opponentRating":1760,"result":"负","ratingChange":0,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/3/7","order":3,"opponent":"球友398","opponentRating":1750,"result":"负","ratingChange":0,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/3/7","order":4,"opponent":"球友079","opponentRating":1729,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/3/7","order":5,"opponent":"球友068","opponentRating":1703,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/3/7","order":6,"opponent":"球友364","opponentRating":1423,"result":"胜","ratingChange":5,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/3/6","order":1,"opponent":"球友054","opponentRating":1416,"result":"胜","ratingChange":5,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/3/6","order":2,"opponent":"球友365","opponentRating":1494,"result":"胜","ratingChange":8,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/3/6","order":3,"opponent":"球友382","opponentRating":1388,"result":"胜","ratingChange":3,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/3/6","order":4,"opponent":"球友229","opponentRating":1517,"result":"负","ratingChange":-7,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/3/6","order":5,"opponent":"球友053","opponentRating":1371,"result":"胜","ratingChange":3,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/2/23","order":1,"opponent":"球友399","opponentRating":1400,"result":"胜","ratingChange":5,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/2/23","order":2,"opponent":"球友400","opponentRating":1601,"result":"负","ratingChange":-3,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/2/23","order":3,"opponent":"球友187","opponentRating":1325,"result":"胜","ratingChange":2,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/2/23","order":4,"opponent":"球友401","opponentRating":1323,"result":"胜","ratingChange":2,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/2/23","order":5,"opponent":"球友402","opponentRating":1351,"result":"胜","ratingChange":4,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/2/23","order":6,"opponent":"球友403","opponentRating":1681,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/2/23","order":7,"opponent":"球友180","opponentRating":1518,"result":"负","ratingChange":-7,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/2/22","order":1,"opponent":"球友046","opponentRating":1663,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/2/22","order":2,"opponent":"球友167","opponentRating":1767,"result":"负","ratingChange":0,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/2/22","order":3,"opponent":"球友226","opponentRating":1650,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/2/22","order":4,"opponent":"球友030","opponentRating":1725,"result":"负","ratingChange":0,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/2/22","order":5,"opponent":"球友404","opponentRating":1650,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/2/22","order":6,"opponent":"球友405","opponentRating":1629,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/2/16","order":1,"opponent":"球友406","opponentRating":1531,"result":"负","ratingChange":-7,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/2/16","order":2,"opponent":"球友407","opponentRating":1566,"result":"负","ratingChange":-6,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/2/16","order":3,"opponent":"球友408","opponentRating":1638,"result":"负","ratingChange":-2,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/2/16","order":4,"opponent":"球友409","opponentRating":1681,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/2/16","order":5,"opponent":"球友410","opponentRating":1446,"result":"胜","ratingChange":7,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/2/16","order":6,"opponent":"球友411","opponentRating":1783,"result":"负","ratingChange":0,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/2/16","order":7,"opponent":"球友412","opponentRating":1621,"result":"负","ratingChange":-4,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/2/16","order":8,"opponent":"球友230","opponentRating":1647,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/2/16","order":9,"opponent":"球友413","opponentRating":1666,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/2/16","order":10,"opponent":"球友414","opponentRating":1313,"result":"胜","ratingChange":2,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/2/13","order":1,"opponent":"球友415","opponentRating":1477,"result":"负","ratingChange":-10,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/2/13","order":2,"opponent":"球友053","opponentRating":1371,"result":"胜","ratingChange":3,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/2/13","order":3,"opponent":"球友367","opponentRating":1698,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/2/13","order":4,"opponent":"球友416","opponentRating":1607,"result":"负","ratingChange":-4,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/2/13","order":5,"opponent":"球友187","opponentRating":1344,"result":"胜","ratingChange":2,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/2/10","order":1,"opponent":"球友417","opponentRating":1850,"result":"负","ratingChange":0,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/2/10","order":2,"opponent":"球友418","opponentRating":1680,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/2/10","order":3,"opponent":"球友419","opponentRating":1730,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/2/10","order":4,"opponent":"球友420","opponentRating":1809,"result":"负","ratingChange":0,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/2/10","order":5,"opponent":"球友421","opponentRating":1675,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/2/10","order":6,"opponent":"球友422","opponentRating":1671,"result":"负","ratingChange":-3,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/2/10","order":7,"opponent":"球友423","opponentRating":1730,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/2/4","order":1,"opponent":"球友365","opponentRating":1500,"result":"胜","ratingChange":10,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/2/4","order":2,"opponent":"球友188","opponentRating":1400,"result":"胜","ratingChange":4,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/2/4","order":3,"opponent":"球友381","opponentRating":1349,"result":"胜","ratingChange":2,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/2/4","order":4,"opponent":"球友424","opponentRating":1450,"result":"胜","ratingChange":6,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/2/4","order":5,"opponent":"球友365","opponentRating":1500,"result":"胜","ratingChange":8,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/2/3","order":1,"opponent":"球友416","opponentRating":1600,"result":"负","ratingChange":-3,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/2/3","order":2,"opponent":"球友382","opponentRating":1385,"result":"胜","ratingChange":5,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/2/3","order":3,"opponent":"球友053","opponentRating":1384,"result":"胜","ratingChange":4,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/2/3","order":4,"opponent":"球友054","opponentRating":1373,"result":"胜","ratingChange":5,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/2/3","order":5,"opponent":"球友187","opponentRating":1388,"result":"胜","ratingChange":3,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/2/1","order":1,"opponent":"球友425","opponentRating":1450,"result":"负","ratingChange":-13,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/2/1","order":2,"opponent":"球友426","opponentRating":1320,"result":"胜","ratingChange":2,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/2/1","order":3,"opponent":"球友427","opponentRating":1401,"result":"胜","ratingChange":4,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/2/1","order":4,"opponent":"球友066","opponentRating":1419,"result":"胜","ratingChange":6,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/2/1","order":5,"opponent":"球友428","opponentRating":1489,"result":"胜","ratingChange":8,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/2/1","order":6,"opponent":"球友429","opponentRating":1426,"result":"胜","ratingChange":6,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/2/1","order":7,"opponent":"球友180","opponentRating":1423,"result":"负","ratingChange":-16,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/2/1","order":8,"opponent":"球友178","opponentRating":1444,"result":"负","ratingChange":-8,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/1/29","order":1,"opponent":"球友171","opponentRating":1689,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/1/29","order":2,"opponent":"球友430","opponentRating":1507,"result":"负","ratingChange":-7,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/1/29","order":3,"opponent":"球友431","opponentRating":1612,"result":"负","ratingChange":-3,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/1/29","order":4,"opponent":"球友432","opponentRating":1628,"result":"负","ratingChange":-2,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/1/29","order":5,"opponent":"球友433","opponentRating":1687,"result":"负","ratingChange":0,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/1/29","order":6,"opponent":"球友434","opponentRating":1500,"result":"胜","ratingChange":10,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/1/29","order":7,"opponent":"球友435","opponentRating":1517,"result":"胜","ratingChange":13,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/1/29","order":8,"opponent":"球友119","opponentRating":1606,"result":"负","ratingChange":-3,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/1/29","order":9,"opponent":"球友240","opponentRating":1618,"result":"负","ratingChange":-5,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/1/29","order":10,"opponent":"球友436","opponentRating":1673,"result":"负","ratingChange":-1,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/1/27","order":1,"opponent":"球友437","opponentRating":1781,"result":"负","ratingChange":0,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/1/27","order":2,"opponent":"球友438","opponentRating":1643,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/1/27","order":3,"opponent":"球友439","opponentRating":1766,"result":"负","ratingChange":0,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/1/27","order":4,"opponent":"球友387","opponentRating":1554,"result":"负","ratingChange":-5,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/1/27","order":5,"opponent":"球友031","opponentRating":1744,"result":"负","ratingChange":0,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/1/24","order":1,"opponent":"球友429","opponentRating":1440,"result":"胜","ratingChange":7,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/1/24","order":2,"opponent":"球友440","opponentRating":1476,"result":"胜","ratingChange":7,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/1/24","order":3,"opponent":"球友441","opponentRating":1499,"result":"负","ratingChange":-7,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/1/24","order":4,"opponent":"球友442","opponentRating":1410,"result":"胜","ratingChange":5,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/1/24","order":5,"opponent":"球友443","opponentRating":1437,"result":"胜","ratingChange":6,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/1/24","order":6,"opponent":"球友435","opponentRating":1507,"result":"负","ratingChange":-7,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/1/24","order":7,"opponent":"球友444","opponentRating":1546,"result":"负","ratingChange":-5,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/1/24","order":8,"opponent":"球友445","opponentRating":1524,"result":"负","ratingChange":-7,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/1/24","order":9,"opponent":"球友446","opponentRating":1385,"result":"胜","ratingChange":4,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/1/24","order":10,"opponent":"球友447","opponentRating":1460,"result":"胜","ratingChange":13,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/1/17","order":1,"opponent":"球友448","opponentRating":1274,"result":"胜","ratingChange":2,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/1/17","order":2,"opponent":"球友449","opponentRating":1362,"result":"胜","ratingChange":4,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/1/17","order":3,"opponent":"球友450","opponentRating":1428,"result":"负","ratingChange":-13,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/1/17","order":4,"opponent":"球友451","opponentRating":1450,"result":"胜","ratingChange":7,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/1/17","order":5,"opponent":"球友452","opponentRating":1371,"result":"胜","ratingChange":4,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/1/17","order":6,"opponent":"球友378","opponentRating":1288,"result":"胜","ratingChange":4,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/1/17","order":7,"opponent":"球友453","opponentRating":1483,"result":"胜","ratingChange":13,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/1/17","order":8,"opponent":"球友380","opponentRating":1526,"result":"负","ratingChange":-5,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/1/17","order":9,"opponent":"球友454","opponentRating":1450,"result":"胜","ratingChange":6,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/1/11","order":1,"opponent":"球友455","opponentRating":1595,"result":"负","ratingChange":-3,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/1/11","order":2,"opponent":"球友456","opponentRating":1572,"result":"负","ratingChange":-3,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/1/11","order":3,"opponent":"球友457","opponentRating":1509,"result":"负","ratingChange":-7,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/1/11","order":4,"opponent":"球友340","opponentRating":1584,"result":"胜","ratingChange":20,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/1/11","order":5,"opponent":"球友458","opponentRating":1550,"result":"负","ratingChange":-4,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/1/11","order":6,"opponent":"球友065","opponentRating":1576,"result":"负","ratingChange":-4,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/1/11","order":7,"opponent":"球友459","opponentRating":1471,"result":"负","ratingChange":-6,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/1/11","order":8,"opponent":"球友258","opponentRating":1529,"result":"负","ratingChange":-5,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/1/11","order":9,"opponent":"球友444","opponentRating":1536,"result":"负","ratingChange":-5,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/1/5","order":1,"opponent":"球友460","opponentRating":1528,"result":"胜","ratingChange":20,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/1/5","order":2,"opponent":"球友461","opponentRating":1682,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/1/5","order":3,"opponent":"球友462","opponentRating":1389,"result":"胜","ratingChange":5,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/1/5","order":4,"opponent":"球友463","opponentRating":1608,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/1/5","order":5,"opponent":"球友464","opponentRating":1524,"result":"负","ratingChange":-5,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/1/5","order":6,"opponent":"球友465","opponentRating":1500,"result":"胜","ratingChange":10,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/1/5","order":7,"opponent":"球友466","opponentRating":1395,"result":"胜","ratingChange":6,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/1/3","order":1,"opponent":"球友467","opponentRating":1509,"result":"负","ratingChange":-10,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/1/3","order":2,"opponent":"球友468","opponentRating":1457,"result":"胜","ratingChange":5,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/1/3","order":3,"opponent":"球友469","opponentRating":1442,"result":"负","ratingChange":-7,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/1/3","order":4,"opponent":"球友470","opponentRating":1441,"result":"负","ratingChange":-7,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/1/3","order":5,"opponent":"球友471","opponentRating":1450,"result":"胜","ratingChange":5,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/1/3","order":6,"opponent":"球友430","opponentRating":1491,"result":"胜","ratingChange":16,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/1/3","order":7,"opponent":"球友472","opponentRating":1440,"result":"负","ratingChange":-7,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/1/1","order":1,"opponent":"球友402","opponentRating":1415,"result":"胜","ratingChange":8,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/1/1","order":2,"opponent":"球友473","opponentRating":1457,"result":"胜","ratingChange":10,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/1/1","order":3,"opponent":"球友474","opponentRating":1450,"result":"胜","ratingChange":8,"score":"2:0","ratingStatus":"已确认"},{"date":"2026/1/1","order":4,"opponent":"球友475","opponentRating":1497,"result":"负","ratingChange":-7,"score":"0:2","ratingStatus":"已确认"},{"date":"2026/1/1","order":5,"opponent":"球友476","opponentRating":1464,"result":"胜","ratingChange":10,"score":"2:1","ratingStatus":"已确认"},{"date":"2026/1/1","order":6,"opponent":"球友477","opponentRating":1509,"result":"负","ratingChange":-5,"score":"1:2","ratingStatus":"已确认"},{"date":"2026/1/1","order":7,"opponent":"球友478","opponentRating":1421,"result":"负","ratingChange":-10,"score":"1:2","ratingStatus":"已确认"},{"date":"2025/12/29","order":1,"opponent":"球友479","opponentRating":1465,"result":"胜","ratingChange":13,"score":"2:1","ratingStatus":"已确认"},{"date":"2025/12/29","order":2,"opponent":"球友480","opponentRating":1530,"result":"负","ratingChange":-3,"score":"1:2","ratingStatus":"已确认"},{"date":"2025/12/29","order":3,"opponent":"球友481","opponentRating":1450,"result":"负","ratingChange":-7,"score":"0:2","ratingStatus":"已确认"},{"date":"2025/12/29","order":4,"opponent":"球友482","opponentRating":1490,"result":"负","ratingChange":-5,"score":"1:2","ratingStatus":"已确认"},{"date":"2025/12/29","order":5,"opponent":"球友483","opponentRating":1472,"result":"胜","ratingChange":16,"score":"2:0","ratingStatus":"已确认"},{"date":"2025/12/29","order":6,"opponent":"球友484","opponentRating":1489,"result":"负","ratingChange":-5,"score":"0:2","ratingStatus":"已确认"},{"date":"2025/12/29","order":7,"opponent":"球友485","opponentRating":1600,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2025/12/29","order":8,"opponent":"球友486","opponentRating":1408,"result":"胜","ratingChange":10,"score":"2:0","ratingStatus":"已确认"},{"date":"2025/12/20","order":1,"opponent":"球友246","opponentRating":1558,"result":"负","ratingChange":-3,"score":"0:2","ratingStatus":"已确认"},{"date":"2025/12/20","order":2,"opponent":"球友487","opponentRating":1559,"result":"负","ratingChange":-3,"score":"0:2","ratingStatus":"已确认"},{"date":"2025/12/20","order":3,"opponent":"球友258","opponentRating":1536,"result":"负","ratingChange":-4,"score":"1:2","ratingStatus":"已确认"},{"date":"2025/12/20","order":4,"opponent":"球友032","opponentRating":1418,"result":"负","ratingChange":-8,"score":"0:2","ratingStatus":"已确认"},{"date":"2025/12/20","order":5,"opponent":"球友488","opponentRating":1498,"result":"负","ratingChange":-4,"score":"0:2","ratingStatus":"已确认"},{"date":"2025/12/18","order":1,"opponent":"球友489","opponentRating":1490,"result":"负","ratingChange":-6,"score":"1:3","ratingStatus":"已确认"},{"date":"2025/12/18","order":2,"opponent":"球友490","opponentRating":1286,"result":"胜","ratingChange":2,"score":"3:0","ratingStatus":"已确认"},{"date":"2025/12/18","order":3,"opponent":"球友491","opponentRating":1787,"result":"负","ratingChange":0,"score":"0:3","ratingStatus":"已确认"},{"date":"2025/12/18","order":4,"opponent":"球友492","opponentRating":1530,"result":"负","ratingChange":-4,"score":"0:3","ratingStatus":"已确认"},{"date":"2025/12/18","order":5,"opponent":"球友493","opponentRating":1394,"result":"胜","ratingChange":6,"score":"3:1","ratingStatus":"已确认"},{"date":"2025/12/13","order":1,"opponent":"球友494","opponentRating":1316,"result":"胜","ratingChange":5,"score":"2:0","ratingStatus":"已确认"},{"date":"2025/12/13","order":2,"opponent":"球友495","opponentRating":1338,"result":"胜","ratingChange":6,"score":"2:0","ratingStatus":"已确认"},{"date":"2025/12/13","order":3,"opponent":"球友496","opponentRating":1367,"result":"胜","ratingChange":5,"score":"2:1","ratingStatus":"已确认"},{"date":"2025/12/13","order":4,"opponent":"球友497","opponentRating":1393,"result":"胜","ratingChange":6,"score":"2:0","ratingStatus":"已确认"},{"date":"2025/12/13","order":5,"opponent":"球友470","opponentRating":1400,"result":"胜","ratingChange":8,"score":"2:1","ratingStatus":"已确认"},{"date":"2025/12/13","order":6,"opponent":"球友498","opponentRating":1285,"result":"负","ratingChange":-25,"score":"1:2","ratingStatus":"已确认"},{"date":"2025/12/13","order":7,"opponent":"球友499","opponentRating":1322,"result":"胜","ratingChange":6,"score":"2:1","ratingStatus":"已确认"},{"date":"2025/12/13","order":8,"opponent":"球友500","opponentRating":1357,"result":"胜","ratingChange":5,"score":"2:0","ratingStatus":"已确认"},{"date":"2025/12/13","order":9,"opponent":"球友054","opponentRating":1398,"result":"胜","ratingChange":6,"score":"2:0","ratingStatus":"已确认"},{"date":"2025/12/13","order":10,"opponent":"球友501","opponentRating":1398,"result":"胜","ratingChange":7,"score":"2:0","ratingStatus":"已确认"},{"date":"2025/12/13","order":11,"opponent":"球友180","opponentRating":1250,"result":"胜","ratingChange":2,"score":"2:0","ratingStatus":"已确认"},{"date":"2025/12/5","order":1,"opponent":"球友053","opponentRating":1400,"result":"负","ratingChange":-7,"score":"1:2","ratingStatus":"已确认"},{"date":"2025/12/5","order":2,"opponent":"球友502","opponentRating":1379,"result":"胜","ratingChange":8,"score":"2:1","ratingStatus":"已确认"},{"date":"2025/12/5","order":3,"opponent":"球友503","opponentRating":1415,"result":"胜","ratingChange":13,"score":"2:0","ratingStatus":"已确认"},{"date":"2025/12/5","order":4,"opponent":"球友381","opponentRating":1400,"result":"负","ratingChange":-8,"score":"0:2","ratingStatus":"已确认"},{"date":"2025/12/5","order":5,"opponent":"球友504","opponentRating":1450,"result":"胜","ratingChange":20,"score":"2:1","ratingStatus":"已确认"},{"date":"2025/12/5","order":6,"opponent":"球友505","opponentRating":1426,"result":"胜","ratingChange":10,"score":"2:0","ratingStatus":"已确认"},{"date":"2025/12/5","order":7,"opponent":"球友506","opponentRating":1418,"result":"负","ratingChange":-8,"score":"0:2","ratingStatus":"已确认"},{"date":"2025/11/29","order":1,"opponent":"球友234","opponentRating":1517,"result":"负","ratingChange":-3,"score":"0:2","ratingStatus":"已确认"},{"date":"2025/11/29","order":2,"opponent":"球友507","opponentRating":1657,"result":"负","ratingChange":0,"score":"0:2","ratingStatus":"已确认"},{"date":"2025/11/29","order":3,"opponent":"球友508","opponentRating":1631,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2025/11/29","order":4,"opponent":"球友071","opponentRating":1663,"result":"负","ratingChange":0,"score":"0:2","ratingStatus":"已确认"},{"date":"2025/11/29","order":5,"opponent":"球友210","opponentRating":1533,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2025/11/29","order":6,"opponent":"球友039","opponentRating":1573,"result":"负","ratingChange":-2,"score":"0:2","ratingStatus":"已确认"},{"date":"2025/11/29","order":7,"opponent":"球友230","opponentRating":1599,"result":"负","ratingChange":-1,"score":"0:2","ratingStatus":"已确认"},{"date":"2025/11/29","order":8,"opponent":"球友043","opponentRating":1632,"result":"负","ratingChange":0,"score":"0:2","ratingStatus":"已确认"},{"date":"2025/11/15","order":1,"opponent":"球友503","opponentRating":1415,"result":"负","ratingChange":-7,"score":"0:2","ratingStatus":"已确认"},{"date":"2025/11/15","order":2,"opponent":"球友472","opponentRating":1406,"result":"胜","ratingChange":10,"score":"2:0","ratingStatus":"已确认"},{"date":"2025/11/15","order":3,"opponent":"球友509","opponentRating":1268,"result":"胜","ratingChange":3,"score":"2:0","ratingStatus":"已确认"},{"date":"2025/11/15","order":4,"opponent":"球友497","opponentRating":1410,"result":"胜","ratingChange":8,"score":"2:0","ratingStatus":"已确认"},{"date":"2025/11/15","order":5,"opponent":"球友510","opponentRating":1450,"result":"负","ratingChange":-5,"score":"0:2","ratingStatus":"已确认"},{"date":"2025/11/15","order":6,"opponent":"球友500","opponentRating":1335,"result":"负","ratingChange":-13,"score":"1:2","ratingStatus":"已确认"},{"date":"2025/10/25","order":1,"opponent":"球友509","opponentRating":1300,"result":"胜","ratingChange":5,"score":"2:0","ratingStatus":"已确认"},{"date":"2025/10/25","order":2,"opponent":"球友511","opponentRating":1406,"result":"负","ratingChange":-7,"score":"0:2","ratingStatus":"已确认"},{"date":"2025/10/25","order":3,"opponent":"球友506","opponentRating":1351,"result":"胜","ratingChange":6,"score":"2:0","ratingStatus":"已确认"},{"date":"2025/10/25","order":4,"opponent":"球友512","opponentRating":1450,"result":"负","ratingChange":-5,"score":"0:2","ratingStatus":"已确认"},{"date":"2025/10/25","order":5,"opponent":"球友513","opponentRating":1400,"result":"胜","ratingChange":10,"score":"2:0","ratingStatus":"已确认"},{"date":"2025/10/25","order":6,"opponent":"球友514","opponentRating":1289,"result":"胜","ratingChange":5,"score":"2:1","ratingStatus":"已确认"},{"date":"2025/10/25","order":7,"opponent":"球友515","opponentRating":1368,"result":"胜","ratingChange":8,"score":"2:1","ratingStatus":"已确认"},{"date":"2025/10/25","order":8,"opponent":"球友516","opponentRating":1387,"result":"负","ratingChange":-7,"score":"0:2","ratingStatus":"已确认"},{"date":"2025/10/18","order":1,"opponent":"球友514","opponentRating":1169,"result":"胜","ratingChange":1,"score":"2:1","ratingStatus":"已确认"},{"date":"2025/10/18","order":2,"opponent":"球友516","opponentRating":1413,"result":"负","ratingChange":-6,"score":"0:2","ratingStatus":"已确认"},{"date":"2025/10/18","order":3,"opponent":"球友180","opponentRating":1319,"result":"胜","ratingChange":6,"score":"2:1","ratingStatus":"已确认"},{"date":"2025/10/18","order":4,"opponent":"球友444","opponentRating":1474,"result":"负","ratingChange":-4,"score":"0:2","ratingStatus":"已确认"},{"date":"2025/10/18","order":5,"opponent":"球友517","opponentRating":1477,"result":"负","ratingChange":-3,"score":"0:2","ratingStatus":"已确认"},{"date":"2025/10/1","order":1,"opponent":"球友518","opponentRating":1406,"result":"负","ratingChange":-8,"score":"0:2","ratingStatus":"已确认"},{"date":"2025/10/1","order":2,"opponent":"球友519","opponentRating":1385,"result":"负","ratingChange":-8,"score":"0:2","ratingStatus":"已确认"},{"date":"2025/10/1","order":3,"opponent":"球友284","opponentRating":1410,"result":"负","ratingChange":-7,"score":"0:2","ratingStatus":"已确认"},{"date":"2025/10/1","order":4,"opponent":"球友517","opponentRating":1397,"result":"负","ratingChange":-6,"score":"0:2","ratingStatus":"已确认"},{"date":"2025/10/1","order":5,"opponent":"球友520","opponentRating":1379,"result":"胜","ratingChange":7,"score":"2:1","ratingStatus":"已确认"}];

const cnNums = ["零", "一", "二", "三", "四", "五", "六", "七", "八", "九"];

function pairKey(a, b) {
  return [a, b].sort().join("__");
}

function pairLabelFromKey(key) {
  if (key === "all") return "全部对阵";
  const meta = pairMeta(key);
  return `${meta.playerA} vs ${meta.playerB}`;
}

function pairMeta(key) {
  const match = matches.find((m) => m.pairKey === key);
  if (match) return { playerA: match.playerA, playerB: match.playerB };
  if (key === focusPairKey) return { playerA: "老狮王", playerB: "中海猛狮" };
  const [playerA, playerB] = key.split("__");
  return { playerA, playerB };
}

function normalizePairOrder(playerA, playerB) {
  const key = pairKey(playerA, playerB);
  const existing = matches.find((m) => m.pairKey === key);
  if (existing) return { playerA: existing.playerA, playerB: existing.playerB, key };
  return { playerA, playerB, key };
}

function getPairOptions() {
  const keys = new Set();
  matches.forEach((match) => {
    if (canFaceEachOther(match.playerA, match.playerB)) keys.add(match.pairKey);
  });
  keys.add(focusPairKey);
  return Array.from(keys).sort();
}

function allKnownPairKeys() {
  const keys = new Set(getPairOptions());
  players.forEach((playerA, index) => {
    players.slice(index + 1).forEach((playerB) => {
      if (canFaceEachOther(playerA, playerB)) keys.add(pairKey(playerA, playerB));
    });
  });
  return Array.from(keys).sort((a, b) => pairLabelFromKey(a).localeCompare(pairLabelFromKey(b), "zh-CN"));
}

function pairMatches(key) {
  return matches.filter((match) => match.pairKey === key);
}

function latestPairMatch(key) {
  return pairMatches(key).reduce(
    (latest, match) => (!latest || match.globalRound > latest.globalRound ? match : latest),
    null,
  );
}

function pairStatsForKey(key) {
  const meta = pairMeta(key);
  const data = pairMatches(key);
  const winsA = data.filter((match) => match.winner === meta.playerA).length;
  const winsB = data.filter((match) => match.winner === meta.playerB).length;
  const last = latestPairMatch(key);
  const next = nextMatchInfo(key);
  return {
    key,
    ...meta,
    total: data.length,
    winsA,
    winsB,
    last,
    next,
    lastRound: last?.pairRound || 0,
    activeAt: last ? last.globalRound : 0,
  };
}

function displayPlayerName(player) {
  return identityGroupFor(player)?.members[0] || player;
}

function displayPlayers() {
  const seen = new Set();
  return players.filter((player) => {
    const displayName = displayPlayerName(player);
    if (seen.has(displayName)) return false;
    seen.add(displayName);
    return true;
  });
}

function playerLeagueStats() {
  return displayPlayers()
    .map((player) => {
      const data = matches.filter((match) => displayPlayerName(match.playerA) === player || displayPlayerName(match.playerB) === player);
      const wins = data.filter((match) => displayPlayerName(match.winner) === player).length;
      const opponents = new Map();
      data.forEach((match) => {
        const opponent = displayPlayerName(displayPlayerName(match.playerA) === player ? match.playerB : match.playerA);
        if (opponent === player) return;
        if (!opponent) return;
        const group = opponents.get(opponent) || { opponent, total: 0, wins: 0 };
        group.total += 1;
        group.wins += displayPlayerName(match.winner) === player ? 1 : 0;
        opponents.set(opponent, group);
      });
      const mainOpponent = Array.from(opponents.values()).sort((a, b) => b.total - a.total || b.wins - a.wins)[0];
      const recent = data.slice(-5);
      return {
        player,
        total: data.length,
        wins,
        losses: data.length - wins,
        rate: data.length ? wins / data.length : 0,
        mainOpponent,
        recentText: recent.length ? recent.map((match) => (displayPlayerName(match.winner) === player ? "胜" : "负")).join("") : "待战",
      };
    })
    .sort((a, b) => b.wins - a.wins || b.total - a.total || b.rate - a.rate || a.player.localeCompare(b.player, "zh-Hans-CN"));
}

function bestMergedIdentityPairStats(opponent) {
  const group = identityGroupFor("老狮王");
  const candidates = (group?.members || ["老狮王"]).map((identity, identityOrder) => {
    const rawKey = pairKey(identity, opponent);
    const data = pairMatches(rawKey);
    const winsIdentity = data.filter((match) => match.winner === identity).length;
    const winsOpponent = data.filter((match) => match.winner === opponent).length;
    const next = nextMatchInfo(rawKey);
    return {
      total: data.length,
      winsA: winsIdentity,
      winsB: winsOpponent,
      next: { ...next, giver: next?.giver ? displayPlayerName(next.giver) : null },
      rawKey,
      bestIdentity: identity,
      winRate: data.length ? winsIdentity / data.length : -1,
      identityOrder,
    };
  });

  return candidates.sort(
    (a, b) =>
      b.winRate - a.winRate ||
      b.winsA - a.winsA ||
      b.total - a.total ||
      a.identityOrder - b.identityOrder,
  )[0];
}

function displayPairStats(playerA, playerB) {
  const mergedPlayer = identityGroupFor("老狮王")?.members[0] || "老狮王";
  if (playerA === mergedPlayer && playerB !== mergedPlayer) {
    return bestMergedIdentityPairStats(playerB);
  }
  if (playerB === mergedPlayer && playerA !== mergedPlayer) {
    const best = bestMergedIdentityPairStats(playerA);
    return { ...best, winsA: best.winsB, winsB: best.winsA };
  }

  const data = matches.filter((match) => {
    const matchA = displayPlayerName(match.playerA);
    const matchB = displayPlayerName(match.playerB);
    return (matchA === playerA && matchB === playerB) || (matchA === playerB && matchB === playerA);
  });
  const latest = data.reduce(
    (current, match) => (!current || match.globalRound > current.globalRound ? match : current),
    null,
  );
  const rawKey = latest?.pairKey || pairKey(playerA, playerB);
  const next = nextMatchInfo(rawKey);
  return {
    total: data.length,
    winsA: data.filter((match) => displayPlayerName(match.winner) === playerA).length,
    winsB: data.filter((match) => displayPlayerName(match.winner) === playerB).length,
    next: { ...next, giver: next?.giver ? displayPlayerName(next.giver) : null },
    rawKey,
    bestIdentity: null,
  };
}

function initialPairState(key) {
  return specialInitialPairStates[key] || { round: 0, handicap: 0, giver: null };
}

function oppositePlayer(match, player) {
  if (!player) return null;
  return match.playerA === player ? match.playerB : match.playerA;
}

function nextHandicapState(current, winner) {
  if (!current.giver || current.handicap === 0) {
    return { handicap: 1, giver: winner };
  }
  if (winner === current.giver) {
    return { handicap: current.handicap + 1, giver: current.giver };
  }
  if (current.handicap > 1) {
    return { handicap: current.handicap - 1, giver: current.giver };
  }
  return { handicap: 0, giver: null };
}

function nextHandicapStateAfterManualOpening(defaultState, openingState, record) {
  return nextHandicapState(openingState, record.winner);
}

function formatHandicap(handicap, giver) {
  return handicap > 0 && giver ? `${giver}让${handicap}分` : "分先";
}

function formatHandicapShort(handicap) {
  return handicap > 0 ? `${handicap}分` : "分先";
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function opponentHistoryButton(opponent, className = "") {
  return `<button class="rating-opponent-btn ${className}" type="button" data-rating-opponent="${escapeHtml(opponent)}">${escapeHtml(opponent)}</button>`;
}

function matchResultText(match) {
  const score = match.winner === match.playerA ? `${match.playerA} ${match.aGames}:${match.bGames} ${match.playerB}` : `${match.playerB} ${match.bGames}:${match.aGames} ${match.playerA}`;
  return `${score}，${match.winner}胜`;
}

function trendPointTitle(match) {
  return [
    `${pairLabelFromKey(match.pairKey)} ${toChineseRound(match.pairRound)}`,
    `开打：${formatHandicap(match.handicap, match.handicapGiver)}`,
    `结果：${matchResultText(match)}`,
    `赛后：${formatHandicap(match.after, match.afterGiver)}`,
  ].join("\n");
}

function toChineseInteger(number) {
  if (!Number.isInteger(number) || number < 0) return String(number);
  if (number < 10) return cnNums[number];
  if (number < 20) return `十${number % 10 ? cnNums[number % 10] : ""}`;
  if (number < 100) {
    const tens = Math.floor(number / 10);
    const ones = number % 10;
    return `${cnNums[tens]}十${ones ? cnNums[ones] : ""}`;
  }
  if (number < 1000) {
    const hundreds = Math.floor(number / 100);
    const remainder = number % 100;
    if (!remainder) return `${cnNums[hundreds]}百`;
    if (remainder < 10) return `${cnNums[hundreds]}百零${toChineseInteger(remainder)}`;
    if (remainder < 20) return `${cnNums[hundreds]}百一${toChineseInteger(remainder)}`;
    return `${cnNums[hundreds]}百${toChineseInteger(remainder)}`;
  }
  if (number < 10000) {
    const thousands = Math.floor(number / 1000);
    const remainder = number % 1000;
    if (!remainder) return `${cnNums[thousands]}千`;
    if (remainder < 10) return `${cnNums[thousands]}千零${toChineseInteger(remainder)}`;
    if (remainder < 20) return `${cnNums[thousands]}千零一${toChineseInteger(remainder)}`;
    return `${cnNums[thousands]}千${remainder < 100 ? "零" : ""}${toChineseInteger(remainder)}`;
  }
  return String(number);
}

function toChineseRound(number) {
  return `第${toChineseInteger(number)}届`;
}

function pct(value, digits = 1) {
  return `${(value * 100).toFixed(digits)}%`;
}

function loadAddedMatches() {
  try {
    const parsed = JSON.parse(localStorage.getItem(storageKey) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadDeletedBaseIds() {
  try {
    const parsed = JSON.parse(localStorage.getItem(deletedStorageKey) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveAddedMatches() {
  localStorage.setItem(storageKey, JSON.stringify(addedRecords));
}

function saveDeletedBaseIds() {
  localStorage.setItem(deletedStorageKey, JSON.stringify(Array.from(deletedBaseIds)));
}

function buildMatches() {
  const raw = serverRecords
    ? serverRecords
    : [...initialRecords.filter((m) => !deletedBaseIds.has(m.id)), ...addedRecords.map((m) => ({ source: "added", ...m }))];
  const stateByPair = new Map();
  return raw.map((record, index) => {
    const key = pairKey(record.playerA, record.playerB);
    const state = stateByPair.get(key) || initialPairState(key);
    const openingState = {
      round: state.round,
      handicap: Number.isFinite(record.openingHandicap) ? record.openingHandicap : state.handicap,
      giver: record.openingGiver !== undefined ? record.openingGiver : state.giver,
    };
    const hasManualOpening = Number.isFinite(record.openingHandicap) || record.openingGiver !== undefined;
    const computedNextState = hasManualOpening ? nextHandicapStateAfterManualOpening(state, openingState, record) : nextHandicapState(openingState, record.winner);
    const nextState =
      Number.isFinite(record.closingHandicap) || record.closingGiver !== undefined
        ? {
            handicap: Number.isFinite(record.closingHandicap) ? record.closingHandicap : computedNextState.handicap,
            giver: record.closingGiver !== undefined ? record.closingGiver : computedNextState.giver,
          }
        : computedNextState;
    const match = {
      ...record,
      globalRound: index + 1,
      pairRound: state.round + 1,
      pairKey: key,
      handicap: openingState.handicap,
      handicapGiver: openingState.giver,
      handicapReceiver: oppositePlayer(record, openingState.giver),
      after: nextState.handicap,
      afterGiver: nextState.giver,
    };
    stateByPair.set(key, { round: state.round + 1, ...nextState });
    return match;
  });
}

async function loadServerRecords() {
  if (!useServerDb) return false;
  const response = await fetch("/api/records");
  if (!response.ok) throw new Error("读取本地数据库失败");
  const data = await response.json();
  if (Array.isArray(data.players) && data.players.length) players = data.players;
  if (Array.isArray(data.ratingMatches)) ratingMatches = data.ratingMatches;
  if (Array.isArray(data.ratingSourceBatches)) ratingSourceBatches = data.ratingSourceBatches;
  serverRecords = Array.isArray(data.records) ? data.records : [];
  if (addedRecords.length || deletedBaseIds.size) {
    const importResponse = await fetch("/api/records/import-local", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        addedRecords,
        deletedBaseIds: Array.from(deletedBaseIds),
      }),
    });
    if (!importResponse.ok) throw new Error("迁移浏览器本地战绩到项目库失败");
    const importData = await importResponse.json();
    if (Array.isArray(importData.players) && importData.players.length) players = importData.players;
    serverRecords = Array.isArray(importData.records) ? importData.records : serverRecords;
    addedRecords = [];
    deletedBaseIds = new Set();
    saveAddedMatches();
    saveDeletedBaseIds();
    const imported = Number(importData.imported || 0);
    const deleted = Number(importData.deleted || 0);
    if (imported || deleted) {
      document.querySelector("#formMessage").textContent = `已同步浏览器本地战绩到项目库：新增 ${imported} 条，删除标记 ${deleted} 条。`;
    }
  }
  matches = buildMatches();
  return true;
}

function normalizeMatchDateValue(value) {
  const parts = String(value || "").trim().replaceAll("/", "-").split("-");
  if (parts.length !== 3 || parts.some((part) => !part)) return "";
  return `${parts[0]}-${parts[1].padStart(2, "0")}-${parts[2].padStart(2, "0")}`;
}

function matchTablePlayers(match) {
  return {
    player1: match.handicapGiver || match.playerA,
    player2: match.handicapGiver ? match.handicapReceiver : match.playerB,
  };
}

function hasMatchTableFilters() {
  return Boolean(activeMatchDate || activeMatchPlayer1 || activeMatchPlayer2);
}

function renderMatchFilterOptions() {
  [
    { selector: "#matchPlayer1FilterInput", placeholder: "全部选手1", value: activeMatchPlayer1 },
    { selector: "#matchPlayer2FilterInput", placeholder: "全部选手2", value: activeMatchPlayer2 },
  ].forEach(({ selector, placeholder, value }) => {
    const select = document.querySelector(selector);
    if (!select) return;
    select.innerHTML = [`<option value="">${placeholder}</option>`, ...players.map((player) => `<option value="${player}">${player}</option>`)].join("");
    select.value = value;
  });
}

function selectedMatches() {
  if (hasMatchTableFilters()) {
    return matches.filter((match) => {
      const { player1, player2 } = matchTablePlayers(match);
      if (activeMatchDate && normalizeMatchDateValue(match.date || match.matchDate) !== activeMatchDate) return false;
      if (activeMatchPlayer1 && player1 !== activeMatchPlayer1) return false;
      if (activeMatchPlayer2 && player2 !== activeMatchPlayer2) return false;
      return true;
    });
  }
  const pairData = activePairKey === "all" ? matches : matches.filter((m) => m.pairKey === activePairKey);
  if (activeFilter === "recent12") return pairData.slice(-12);
  if (activeFilter === "close") return pairData.filter((m) => Math.abs(m.aGames - m.bGames) === 1);
  return pairData;
}

function summarize(data) {
  const wins = Object.fromEntries(players.map((p) => [p, 0]));
  data.forEach((m) => {
    wins[m.winner] = (wins[m.winner] || 0) + 1;
  });
  return { wins, total: data.length };
}

function pairParticipants() {
  if (activePairKey !== "all") {
    const meta = pairMeta(activePairKey);
    return [meta.playerA, meta.playerB];
  }
  return ["老狮王", "对手"];
}

function byHandicap(data) {
  const [aName, bName] = pairParticipants();
  const groups = new Map();
  data.forEach((m) => {
    if (!groups.has(m.handicap)) {
      groups.set(m.handicap, { handicap: m.handicap, total: 0, aWins: 0, bWins: 0, marginSum: 0 });
    }
    const g = groups.get(m.handicap);
    g.total += 1;
    g.aWins += m.winner === m.playerA ? 1 : 0;
    g.bWins += m.winner === m.playerB ? 1 : 0;
    g.marginSum += m.aGames - m.bGames;
  });
  return Array.from(groups.values())
    .sort((a, b) => a.handicap - b.handicap)
    .map((g) => ({
      ...g,
      aName,
      bName,
      aRate: g.aWins / g.total,
      bRate: g.bWins / g.total,
      averageMargin: g.marginSum / g.total,
    }));
}

function scoreDistribution(data) {
  const map = new Map();
  data.forEach((m) => {
    const score = `${Math.max(m.aGames, m.bGames)}:${Math.min(m.aGames, m.bGames)}`;
    const key = `${m.winner}-${score}`;
    if (!map.has(key)) map.set(key, { winner: m.winner, score, count: 0 });
    map.get(key).count += 1;
  });
  return Array.from(map.values()).sort((a, b) => b.count - a.count || a.score.localeCompare(b.score));
}

function nextMatchInfo(key = activePairKey) {
  if (key === "all") return null;
  const meta = pairMeta(key);
  const last = latestPairMatch(key);
  const initial = initialPairState(key);
  const giver = last ? last.afterGiver : initial.giver;
  const handicap = last ? last.after : initial.handicap;
  return {
    playerA: last ? last.playerA : meta.playerA,
    playerB: last ? last.playerB : meta.playerB,
    round: last ? last.pairRound + 1 : 1,
    handicap,
    giver,
    receiver: giver ? (last ? oppositePlayer(last, giver) : meta.playerA === giver ? meta.playerB : meta.playerA) : null,
  };
}

function renderPairSelectors() {
  const tabs = [
    { key: "all", label: "联赛总览" },
    { key: focusPairKey, label: "老狮王 vs 中海猛狮" },
  ];
  document.querySelector("#pairTabs").innerHTML = tabs
    .map(
      ({ key, label }) => `
        <button
          class="pair-tab ${key === activePairKey ? "active" : ""}"
          type="button"
          role="tab"
          aria-selected="${key === activePairKey ? "true" : "false"}"
          data-pair-key="${key}"
        >${label}</button>
      `,
    )
    .join("");
}

function renderIdentityGroupCard() {
  const group = IDENTITY_GROUPS[0];
  const anomalousMatches = matches.filter((match) => isSamePersonPair(match.playerA, match.playerB));
  document.querySelector("#identityGroupCard").innerHTML = `
    <div class="identity-group-copy">
      <span>参赛身份关系</span>
      <strong>${escapeHtml(group.label)}</strong>
      <p>选手榜将三个身份合并显示为老狮王；原始记录仍按身份保留，彼此之间永久不设置对阵。</p>
    </div>
    <div class="identity-member-list" aria-label="${escapeHtml(group.label)}">
      ${group.members.map((member) => `<span class="identity-member-chip">${escapeHtml(member)}</span>`).join("")}
    </div>
    ${
      anomalousMatches.length
        ? `<p class="identity-anomaly" role="note">发现${anomalousMatches.length}条同一真人身份对阵记录，原始记录已保留，请人工核对。</p>`
        : ""
    }
  `;
}

function renderLeagueDashboard() {
  const pairStats = allKnownPairKeys().map(pairStatsForKey);
  const activePairs = pairStats.filter((pair) => pair.total > 0);
  const focus = pairStatsForKey(focusPairKey);
  const latest = matches[matches.length - 1];
  const mostActive = activePairs.slice().sort((a, b) => b.total - a.total || b.activeAt - a.activeAt)[0];
  const overviewCards = [
    { label: "展示选手", value: `${displayPlayers().length}人`, hint: `${players.length}个参赛身份 · 同真人已合并` },
    { label: "对阵组合", value: `${activePairs.length}组`, hint: `待战焦点：老狮王 vs 中海猛狮` },
    { label: "总场次", value: `${matches.length}场`, hint: latest ? `最新：${pairLabelFromKey(latest.pairKey)} ${matchResultText(latest)}` : "暂无战绩" },
    { label: "最活跃对阵", value: mostActive ? `${mostActive.total}场` : "待战", hint: mostActive ? pairLabelFromKey(mostActive.key) : "录入第一场后出现" },
  ];

  document.querySelector("#leagueOverviewCards").innerHTML = overviewCards
    .map(
      (card) => `
        <article class="league-stat-card">
          <span>${card.label}</span>
          <strong>${card.value}</strong>
          <em>${card.hint}</em>
        </article>
      `,
    )
    .join("");

  renderIdentityGroupCard();

  document.querySelector("#leagueFocus").innerHTML = `
    <div class="focus-kicker">${focus.total ? "焦点对阵" : "即将开战"}</div>
    <h3>老狮王 vs 中海猛狮</h3>
    <p>${focus.total ? `已经完成 ${focus.total} 场，当前下一届${formatHandicap(focus.next.handicap, focus.next.giver)}。` : "双方暂无历史交手，第一场默认分先开打。录入后会自动生成独立让球轨迹。"}</p>
    <div class="focus-scoreline">
      <span><strong>${focus.winsA}</strong><em>${focus.playerA}胜</em></span>
      <span><strong>${focus.winsB}</strong><em>${focus.playerB}胜</em></span>
      <span><strong>${formatHandicapShort(focus.next.handicap)}</strong><em>${focus.next.giver ? `${focus.next.giver}让球` : "分先"}</em></span>
    </div>
    <button class="submit-btn focus-action" type="button" data-pair-key="${focusPairKey}">进入焦点对阵</button>
  `;

  renderPairSelectorList(pairStats);
  renderPlayerStandings();
  renderPairMatrix();
}

function renderPairSelectorList(pairStats = allKnownPairKeys().map(pairStatsForKey)) {
  const keyword = pairSearchTerm.trim().toLowerCase();
  const sorted = pairStats
    .slice()
    .sort((a, b) => Number(b.key === focusPairKey) - Number(a.key === focusPairKey) || b.activeAt - a.activeAt || b.total - a.total || pairLabelFromKey(a.key).localeCompare(pairLabelFromKey(b.key), "zh-Hans-CN"))
    .filter((pair) => !keyword || pairLabelFromKey(pair.key).toLowerCase().includes(keyword));
  document.querySelector("#pairSelectorList").innerHTML = sorted.length
    ? sorted
        .map(
          (pair) => `
            <button class="pair-card ${pair.key === activePairKey ? "active" : ""} ${pair.total ? "" : "pending"}" type="button" data-pair-key="${pair.key}">
              <span>${pair.key === focusPairKey ? "焦点" : pair.total ? "已开战" : "待战"}</span>
              <strong>${pairLabelFromKey(pair.key)}</strong>
              <em>${pair.total ? `${pair.winsA}:${pair.winsB}，下一届${formatHandicap(pair.next.handicap, pair.next.giver)}` : `暂无交手，首场${formatHandicap(pair.next.handicap, pair.next.giver)}`}</em>
            </button>
          `,
        )
        .join("")
    : `<p class="note">没有找到匹配的对阵。</p>`;
}

function renderPlayerStandings() {
  document.querySelector("#playerStandings").innerHTML = playerLeagueStats()
    .map(
      (row) => `
        <div class="player-standing-row">
          <strong class="player-standing-name">
            <span>${escapeHtml(row.player)}</span>
            ${row.player === "老狮王" && identityGroupFor(row.player) ? `<span class="identity-badge">长胶、铁拍已合并</span>` : ""}
          </strong>
          <span>${row.total ? `${row.wins}胜${row.losses}负` : "待战"}</span>
          <span>${row.total ? pct(row.rate, 0) : "-"}</span>
          <em>${row.mainOpponent ? `常战 ${row.mainOpponent.opponent} ${row.mainOpponent.total}场` : "暂无对手"}</em>
          <small>${row.recentText}</small>
        </div>
      `,
    )
    .join("");
}

function renderPairMatrix() {
  const matrixPlayers = displayPlayers();
  const header = matrixPlayers.map((player) => `<th>${player}</th>`).join("");
  const body = matrixPlayers
    .map((rowPlayer) => {
      const cells = matrixPlayers
        .map((colPlayer) => {
          if (rowPlayer === colPlayer) return `<td class="matrix-empty">-</td>`;
          const stats = displayPairStats(rowPlayer, colPlayer);
          const handicapText = stats.next.giver ? `${stats.next.giver}让${stats.next.handicap}分` : "分先";
          const displayKey = pairKey(rowPlayer, colPlayer);
          const opponent = rowPlayer === "老狮王" ? colPlayer : rowPlayer;
          const bestIdentityLabel = stats.bestIdentity && stats.total ? `<small class="matrix-note">最佳：${escapeHtml(stats.bestIdentity)}</small>` : "";
          const matrixTitle = stats.bestIdentity
            ? `显示${stats.bestIdentity}与${opponent}的最佳成绩`
            : "点击进入最近原始对阵";
          return `
            <td>
              <button class="matrix-cell ${stats.total ? "" : "pending"}" type="button" data-pair-key="${escapeHtml(stats.rawKey)}" data-display-pair-key="${escapeHtml(displayKey)}" title="${escapeHtml(matrixTitle)}">
                <strong>${stats.total ? `${stats.winsA}:${stats.winsB}` : "待战"}</strong>
                <em>${handicapText}</em>
                <span>${stats.total ? `${stats.total}场` : "0场"}</span>
                ${bestIdentityLabel}
              </button>
            </td>
          `;
        })
        .join("");
      return `<tr><th>${rowPlayer}</th>${cells}</tr>`;
    })
    .join("");
  document.querySelector("#pairMatrix").innerHTML = `
    <table class="pair-matrix">
      <thead><tr><th></th>${header}</tr></thead>
      <tbody>${body}</tbody>
    </table>
  `;
}

function entryPlayersForActivePair() {
  return players;
}

function renderOpponentOptions(preferredOpponent = "") {
  const playerA = document.querySelector("#playerAInput")?.value || "老狮王";
  const opponentInput = document.querySelector("#opponentInput");
  const opponents = players.filter((player) => canFaceEachOther(playerA, player));
  opponentInput.innerHTML = opponents
    .map((player) => `<option value="${escapeHtml(player)}">${escapeHtml(player)}</option>`)
    .join("");
  opponentInput.value = opponents.includes(preferredOpponent) ? preferredOpponent : opponents[0] || "";
}

function renderEntrySelectors() {
  const opponentInput = document.querySelector("#opponentInput");
  const playerAInput = document.querySelector("#playerAInput");
  const allPlayers = entryPlayersForActivePair();
  const pairDefaults = activePairKey === "all" ? [] : [pairMeta(activePairKey).playerA, pairMeta(activePairKey).playerB];
  const playerOptions = allPlayers.map((p) => `<option value="${escapeHtml(p)}">${escapeHtml(p)}</option>`).join("");
  const previousA = playerAInput?.value;
  const previousB = opponentInput.value;
  if (playerAInput) playerAInput.innerHTML = playerOptions;
  if (activePairKey !== "all") {
    if (playerAInput) playerAInput.value = allPlayers.includes(pairDefaults[0]) ? pairDefaults[0] : allPlayers[0] || "";
  } else {
    if (playerAInput) playerAInput.value = allPlayers.includes(previousA) ? previousA : "老狮王";
  }
  renderOpponentOptions(activePairKey !== "all" ? pairDefaults[1] : previousB);
  renderWinnerOptions();
  renderOpeningHandicapOptions();
}

function renderWinnerOptions() {
  const playerA = document.querySelector("#playerAInput")?.value || "老狮王";
  const opponentInput = document.querySelector("#opponentInput");
  const playerB = opponentInput.value;
  document.querySelector("#winnerInput").innerHTML = [playerA, playerB]
    .filter(Boolean)
    .map((p) => `<option value="${escapeHtml(p)}">${escapeHtml(p)}</option>`)
    .join("");
}

function renderOpeningHandicapOptions() {
  const selectedA = document.querySelector("#playerAInput")?.value || "老狮王";
  const selectedB = document.querySelector("#opponentInput")?.value || "";
  const giverInput = document.querySelector("#openingGiverInput");
  const handicapInput = document.querySelector("#openingHandicapInput");
  if (!giverInput || !handicapInput || !selectedA || !selectedB || selectedA === selectedB || !canFaceEachOther(selectedA, selectedB)) return;
  const normalized = normalizePairOrder(selectedA, selectedB);
  const next = nextMatchInfo(normalized.key);
  giverInput.innerHTML = [
    `<option value="">分先</option>`,
    ...[normalized.playerA, normalized.playerB].map((player) => `<option value="${escapeHtml(player)}">${escapeHtml(player)}</option>`),
  ].join("");
  handicapInput.innerHTML = Array.from({ length: 10 }, (_, value) => `<option value="${value}">${value}分</option>`).join("");
  giverInput.value = next.giver || "";
  handicapInput.value = String(next.handicap || 0);
}

function renderMetrics(data) {
  const summary = summarize(data);
  const [aName, bName] = pairParticipants();
  const next = activePairKey === "all" ? null : nextMatchInfo();
  const current = activePairKey === "all" ? "多组" : formatHandicap(next.handicap, next.giver);
  document.querySelector("#currentHandicap").textContent = current;
  document.querySelector("#overallRecord").textContent =
    activePairKey === "all" ? players.map((p) => `${p}${summary.wins[p] || 0}`).join(" / ") : `${summary.wins[aName] || 0}:${summary.wins[bName] || 0}`;
  document.querySelector("#recordHint").textContent = activePairKey === "all" ? "各选手胜场" : `${aName} - ${bName}`;
  document.querySelector("#lionRate").textContent = data.length && activePairKey !== "all" ? pct((summary.wins[aName] || 0) / data.length) : `${data.length}场`;
  document.querySelector("#recentCubRate").textContent = data.length && activePairKey !== "all" ? pct((summary.wins[bName] || 0) / data.length) : `${getPairOptions().length}组`;
  document.querySelector("#opponentRateLabel").textContent = activePairKey === "all" ? "对阵组合数" : `所选${bName}胜率`;
  document.querySelector("#sampleHint").textContent = `${data.length}届样本`;
}

function renderHandicapTable(data) {
  const [aName, bName] = pairParticipants();
  document.querySelector("#handicapAName").textContent = aName;
  document.querySelector("#handicapBName").textContent = bName;
  document.querySelector("#handicapARateName").textContent = `${aName}胜率`;
  document.querySelector("#handicapBRateName").textContent = `${bName}胜率`;
  document.querySelector("#legendAName").textContent = aName;
  document.querySelector("#legendBName").textContent = bName;
  const tbody = document.querySelector("#handicapTable");
  tbody.innerHTML = byHandicap(data)
    .map(
      (g) => `
        <tr>
          <td>${formatHandicapShort(g.handicap)}</td>
          <td>${g.total}</td>
          <td>${g.aWins}胜</td>
          <td>${g.bWins}胜</td>
          <td>${pct(g.aRate)}</td>
          <td>${pct(g.bRate)}</td>
          <td>${g.averageMargin > 0 ? "+" : ""}${g.averageMargin.toFixed(2)}</td>
        </tr>
      `,
    )
    .join("");
  document.querySelectorAll("[data-player-a-label]").forEach((node) => (node.textContent = aName));
  document.querySelectorAll("[data-player-b-label]").forEach((node) => (node.textContent = bName));
}

function renderMatchTable(data) {
  document.querySelector("#matchTable").innerHTML = [...data]
    .sort((a, b) => b.globalRound - a.globalRound)
    .map((m) => {
      const winnerClass = m.winner === m.playerA ? "lion" : "cub";
      const shownScore = m.winner === m.playerA ? `${m.aGames}:${m.bGames}` : `${m.bGames}:${m.aGames}`;
      const leftPlayer = m.handicapGiver || m.playerA;
      const rightPlayer = m.handicapGiver ? m.handicapReceiver : m.playerB;
      return `
        <tr>
          <td>${formatMatchDate(m.date || m.matchDate)}</td>
          <td>${toChineseRound(m.pairRound)}</td>
          <td>${leftPlayer}</td>
          <td>${rightPlayer}</td>
          <td>${formatHandicap(m.handicap, m.handicapGiver)}</td>
          <td>${m.winner} ${shownScore}</td>
          <td><span class="tag ${winnerClass}">${m.winner}</span></td>
          <td>${formatHandicap(m.after, m.afterGiver)}</td>
          <td><button class="delete-btn" type="button" data-delete-id="${m.id}">删除</button></td>
        </tr>
      `;
    })
    .join("");
  const status = document.querySelector("#matchDateFilterStatus");
  if (status) {
    const conditions = [
      activeMatchDate ? `日期：${formatMatchDate(activeMatchDate)}` : "",
      activeMatchPlayer1 ? `选手1：${activeMatchPlayer1}` : "",
      activeMatchPlayer2 ? `选手2：${activeMatchPlayer2}` : "",
    ].filter(Boolean);
    status.textContent = conditions.length ? `${conditions.join(" · ")}，共${data.length}场对局` : "未设置筛选条件";
  }
}

function formatMatchDate(value) {
  if (!value) return "-";
  return String(value).replaceAll("-", "/");
}

function parseMatchDate(date) {
  const [year, month, day] = date.split("/").map(Number);
  return new Date(year, month - 1, day).getTime();
}

function ratingMonthKey(date) {
  return date.split("/").slice(0, 2).join("/");
}

function ratingHalfYearKey(date) {
  const [year, month] = date.split("/").map(Number);
  return `${year}-H${month <= 6 ? 1 : 2}`;
}

function ratingHalfYearLabel(key) {
  const [year, half] = key.split("-H");
  return `${year}${half === "1" ? "上半年" : "下半年"}`;
}

function parseMonthStart(monthKey) {
  const [year, month] = monthKey.split("/").map(Number);
  return new Date(year, month - 1, 1).getTime();
}

function parseNextMonthStart(monthKey) {
  const [year, month] = monthKey.split("/").map(Number);
  return new Date(year, month, 1).getTime();
}

function formatSigned(value) {
  return value > 0 ? `+${value}` : String(value);
}

function opponentKey(name) {
  return String(name || "").normalize("NFKC").replace(/\s+/g, " ").trim();
}

function compareTopWinMatch(a, b) {
  return (
    b.opponentRating - a.opponentRating ||
    parseMatchDate(b.date) - parseMatchDate(a.date) ||
    b.ratingChange - a.ratingChange ||
    a.order - b.order
  );
}

function ratingBandStart(rating) {
  return Math.floor(rating / 50) * 50;
}

function ratingBandLabel(start) {
  return `${start}-${start + 49}`;
}

function ratingBandDefinitions() {
  return [
    { label: "1400以下", test: (rating) => rating < 1400 },
    { label: "1400-1449", test: (rating) => rating >= 1400 && rating <= 1449 },
    { label: "1450-1499", test: (rating) => rating >= 1450 && rating <= 1499 },
    { label: "1500-1549", test: (rating) => rating >= 1500 && rating <= 1549 },
    { label: "1550-1599", test: (rating) => rating >= 1550 && rating <= 1599 },
    { label: "1600-1649", test: (rating) => rating >= 1600 && rating <= 1649 },
    { label: "1650-1699", test: (rating) => rating >= 1650 && rating <= 1699 },
    { label: "1700以上", test: (rating) => rating >= 1700 },
  ];
}

function summarizeRatingRows(rows) {
  const total = rows.length;
  const wins = rows.filter((match) => match.result === "胜").length;
  const net = rows.reduce((sum, match) => sum + match.ratingChange, 0);
  const averageOpponent = total ? rows.reduce((sum, match) => sum + match.opponentRating, 0) / total : 0;
  return { total, wins, losses: total - wins, net, averageOpponent, winRate: total ? wins / total : 0 };
}

function recentRatingRows(limit) {
  return [...ratingMatches]
    .sort((a, b) => parseMatchDate(b.date) - parseMatchDate(a.date) || a.order - b.order)
    .slice(0, limit);
}

function splitRatingBatches(date) {
  return ratingSourceBatches.filter((batch) => batch.date === date);
}

function hasUnresolvedRatingBatches(date) {
  const batches = splitRatingBatches(date);
  return batches.length > 1 && !batches.every((batch, index) =>
    batch.ratingStatus === "已确认" && (index === 0 || batches[index - 1].end === batch.start));
}

function sourceBatchNotes(date, rows) {
  const batches = splitRatingBatches(date);
  if (!batches.length) return "";
  if (batches.length === 1) {
    const batch = batches[0];
    return `<p class="note">${batch.label}：截图 ${batch.start} → ${batch.end}（${formatSigned(batch.end - batch.start)}，积分变化${batch.ratingStatus}）。</p>`;
  }
  return batches.map((batch) => {
    const group = rows.filter((row) => (row.ratingBatch || batches[0].id) === batch.id);
    const stats = summarizeRatingRows(group);
    return `<p class="note">${batch.label}：${stats.total} 场 ${stats.wins} 胜 ${stats.losses} 负，截图 ${batch.start} → ${batch.end}（${formatSigned(batch.end - batch.start)}，${batch.ratingStatus}）。</p>`;
  }).join("") + (hasUnresolvedRatingBatches(date)
    ? '<p class="note">同日批次未确认连续，分开记录，不合并推算当日净积分或官方当前积分。</p>'
    : `<p class="note">两批积分已确认衔接：${batches[0].start} → ${batches[batches.length - 1].end}（${formatSigned(batches[batches.length - 1].end - batches[0].start)}）。</p>`);
}

function sourceMatchOrder(match) {
  if (match.ratingBatch) return "新增 " + match.sourceOrder;
  return splitRatingBatches(match.date).length > 1 ? "原录 " + match.order : match.order;
}

function groupRatingMatchesByDate() {
  const groups = new Map();
  ratingMatches.forEach((match) => {
    if (!groups.has(match.date)) groups.set(match.date, []);
    groups.get(match.date).push(match);
  });
  return Array.from(groups.entries())
    .map(([date, matchesOnDate]) => ({ date, matches: matchesOnDate }))
    .sort((a, b) => parseMatchDate(a.date) - parseMatchDate(b.date));
}

function renderTopWinMatches() {
  const winRows = ratingMatches
    .filter((match) => match.result === "胜")
    .sort(compareTopWinMatch);
  const rows = (topWinMode === "unique" ? uniqueBestWinsByOpponent(winRows) : winRows)
    .slice(0, 100);

  document.querySelector("#topWinMatches").innerHTML = rows
    .map(
      (match, index) => `
        <div class="top-win-card">
          <span class="top-win-rank">${index + 1}</span>
          <div class="top-win-main">
            ${opponentHistoryButton(match.opponent, "top-win-name")}
            <strong>${match.opponentRating}</strong>
          </div>
          <div class="top-win-meta">
            <span>${match.date}</span>
            <span>${match.score}</span>
            <span class="${match.ratingChange > 0 ? "score-up" : ""}">${formatSigned(match.ratingChange)}</span>
          </div>
        </div>
      `,
    )
    .join("");
}

function uniqueBestWinsByOpponent(rows) {
  const bestByOpponent = new Map();
  rows.forEach((match) => {
    const key = opponentKey(match.opponent);
    const existing = bestByOpponent.get(key);
    if (!existing || compareTopWinMatch(match, existing) < 0) {
      bestByOpponent.set(key, match);
    }
  });
  return Array.from(bestByOpponent.values()).sort(compareTopWinMatch);
}

function renderRatingStatusPanel() {
  const recent20 = summarizeRatingRows(recentRatingRows(20));
  const recent60 = summarizeRatingRows(recentRatingRows(60));
  const previous20 = summarizeRatingRows(
    [...ratingMatches]
      .sort((a, b) => parseMatchDate(b.date) - parseMatchDate(a.date) || a.order - b.order)
      .slice(20, 40),
  );
  const highRows = recentRatingRows(80).filter((match) => match.opponentRating >= 1550);
  const highStats = summarizeRatingRows(highRows);
  const expectedNet = recent20.total ? recent20.total * 0.8 : 0;
  const statusScore = Math.max(
    0,
    Math.min(
      100,
      Math.round(
        52 +
          (recent20.winRate - 0.5) * 44 +
          (recent60.winRate - 0.5) * 22 +
          (recent20.net - expectedNet) * 0.55 +
          Math.max(-8, Math.min(12, (recent20.averageOpponent - 1500) / 12)) +
          Math.max(-8, Math.min(10, highStats.winRate * 14 - 5)),
      ),
    ),
  );
  const statusLabel =
    statusScore >= 78 ? "手感升温" : statusScore >= 64 ? "稳定上行" : statusScore >= 50 ? "高压测试中" : "低分失血预警";
  const statusTone = statusScore >= 64 ? "positive" : statusScore >= 50 ? "neutral" : "negative";
  const momentumDelta = recent20.winRate - previous20.winRate;
  const momentumLabel = previous20.total
    ? `${momentumDelta >= 0 ? "较前20场提升" : "较前20场回落"} ${Math.abs(momentumDelta * 100).toFixed(0)}%`
    : "暂无前段样本";
  const focus =
    recent20.net < 0
      ? "先止住低分段失血，优先把该赢的 1450-1500 稳住。"
      : highStats.total >= 6 && highStats.winRate >= 0.35
        ? "可以继续多约 1550+，高分区已经有突破信号。"
        : "保持当前节奏，下一步重点提高 1500+ 对手胜率。";

  document.querySelector("#ratingStatusPanel").innerHTML = `
    <div class="status-score ${statusTone}">
      <div class="status-ring" style="--score:${statusScore}">
        <strong>${statusScore}</strong>
        <span>状态分</span>
      </div>
      <div>
        <span>当前标签</span>
        <h4>${statusLabel}</h4>
        <p>${focus}</p>
      </div>
    </div>
    <div class="status-metrics">
      <span><strong>${recent20.wins}/${recent20.total}</strong>近20场，${pct(recent20.winRate, 0)}，净 ${formatSigned(recent20.net)}</span>
      <span><strong>${recent60.wins}/${recent60.total}</strong>近60场，${pct(recent60.winRate, 0)}，净 ${formatSigned(recent60.net)}</span>
      <span><strong>${highStats.wins}/${highStats.total || 0}</strong>近80场 1550+，${highStats.total ? pct(highStats.winRate, 0) : "无样本"}</span>
      <span><strong>${recent20.averageOpponent.toFixed(0)}</strong>近20场对手均分，${momentumLabel}</span>
    </div>
  `;
}

function renderRatingBandChart() {
  const bands = ratingBandDefinitions();
  const periods = Array.from(new Set(ratingMatches.map((match) => ratingHalfYearKey(match.date)))).sort((a, b) => b.localeCompare(a));
  const groups = new Map(
    bands.flatMap((band) => periods.map((period) => [`${period}|${band.label}`, { period, label: band.label, total: 0, wins: 0 }])),
  );
  ratingMatches.forEach((match) => {
    const period = ratingHalfYearKey(match.date);
    const band = bands.find((item) => item.test(match.opponentRating));
    const group = groups.get(`${period}|${band.label}`);
    group.total += 1;
    group.wins += match.result === "胜" ? 1 : 0;
  });
  document.querySelector("#ratingBandChart").innerHTML = bands
    .map((band) => {
      const bandTotal = periods.reduce((sum, period) => sum + groups.get(`${period}|${band.label}`).total, 0);
      return `
        <div class="rating-band-card">
          <div class="rating-band-head">
            <strong>${band.label}</strong>
            <span>${bandTotal}场</span>
          </div>
          <div>
            ${periods
              .map((period) => {
                const group = groups.get(`${period}|${band.label}`);
                const rate = group.total ? group.wins / group.total : 0;
                return `
                  <div class="rating-bar-row band-period-row">
                    <span>${ratingHalfYearLabel(period)}</span>
                    <div class="rating-bar-track">
                      <i style="width:${rate * 100}%"></i>
                    </div>
                    <strong>${group.total ? pct(rate, 0) : "-"}</strong>
                    <em>${group.total ? `${group.wins}/${group.total}` : "无"}</em>
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>
      `;
    })
    .join("");
}

function renderRatingHeatmap() {
  const bands = ratingBandDefinitions();
  const months = Array.from(new Set(ratingMatches.map((match) => ratingMonthKey(match.date))))
    .sort((a, b) => parseMonthStart(a) - parseMonthStart(b))
    .slice(-12);
  const groups = new Map();
  months.forEach((month) => {
    bands.forEach((band) => {
      groups.set(`${month}-${band.label}`, { month, band: band.label, total: 0, wins: 0, net: 0 });
    });
  });
  ratingMatches.forEach((match) => {
    const month = ratingMonthKey(match.date);
    if (!months.includes(month)) return;
    const band = bands.find((item) => item.test(match.opponentRating));
    const group = groups.get(`${month}-${band.label}`);
    group.total += 1;
    group.wins += match.result === "胜" ? 1 : 0;
    group.net += match.ratingChange;
  });
  const maxTotal = Math.max(...Array.from(groups.values()).map((group) => group.total), 1);
  const cells = bands
    .map((band) => {
      const rowCells = months
        .map((month) => {
          const group = groups.get(`${month}-${band.label}`);
          const rate = group.total ? group.wins / group.total : 0;
          const activity = group.total ? Math.max(0.24, group.total / maxTotal) : 0;
          const tone = !group.total ? "empty" : group.net >= 0 ? "positive" : "negative";
          const title = `${month} ${band.label}：${group.total ? `${group.wins}/${group.total}，胜率 ${pct(rate, 0)}，净 ${formatSigned(group.net)}` : "无比赛"}`;
          return `
            <button class="heat-cell ${tone}" type="button" style="--heat:${activity.toFixed(2)}" title="${title}" data-heatmap-month="${month}" data-heatmap-band="${band.label}" ${group.total ? "" : "disabled"}>
              ${group.total ? `<strong>${pct(rate, 0)}</strong><em>${formatSigned(group.net)}</em>` : ""}
            </button>
          `;
        })
        .join("");
      return `
        <div class="heat-row">
          <span class="heat-label">${band.label}</span>
          ${rowCells}
        </div>
      `;
    })
    .join("");

  document.querySelector("#ratingHeatmap").innerHTML = `
    <div class="heat-head" style="--heat-months:${months.length}">
      <span></span>
      ${months.map((month) => `<strong>${month.slice(5)}月</strong>`).join("")}
    </div>
    <div style="--heat-months:${months.length}">
      ${cells}
    </div>
    <div class="heat-legend" style="--heat-months:${months.length}">
      <span><i class="positive"></i>净涨分</span>
      <span><i class="negative"></i>净失分</span>
      <em>颜色深浅代表该月该分段场次密度</em>
    </div>
  `;
}

function ratingHeatmapRows(month, bandLabel) {
  const band = ratingBandDefinitions().find((item) => item.label === bandLabel);
  if (!band) return [];
  return ratingMatches
    .filter((match) => ratingMonthKey(match.date) === month && band.test(match.opponentRating))
    .sort((a, b) => parseMatchDate(b.date) - parseMatchDate(a.date) || b.opponentRating - a.opponentRating || a.order - b.order);
}

function closeRatingHeatmapModal() {
  document.querySelector("#ratingHeatmapModal").hidden = true;
}

function openRatingHeatmapModal(month, bandLabel) {
  const rows = ratingHeatmapRows(month, bandLabel);
  if (!rows.length) return;
  const stats = summarizeRatingRows(rows);
  const bestWin = rows.filter((match) => match.result === "胜").sort(compareTopWinMatch)[0];
  const worstLoss = rows
    .filter((match) => match.result === "负")
    .sort((a, b) => a.ratingChange - b.ratingChange || b.opponentRating - a.opponentRating || parseMatchDate(b.date) - parseMatchDate(a.date))[0];

  document.querySelector("#ratingHeatmapModalContent").innerHTML = `
    <div class="rating-modal-head">
      <h3 id="ratingHeatmapModalTitle">${month} · ${bandLabel} 明细</h3>
      <p>这一个热力色块对应 ${stats.total} 场比赛，按时间倒序列出原始记录。</p>
    </div>
    <div class="rating-modal-summary">
      <span>战绩<strong>${stats.wins}胜${stats.losses}负</strong></span>
      <span>胜率<strong>${pct(stats.winRate)}</strong></span>
      <span>净积分<strong class="${stats.net >= 0 ? "score-up" : "score-down"}">${formatSigned(stats.net)}</strong></span>
      <span>对手均分<strong>${stats.averageOpponent.toFixed(0)}</strong></span>
    </div>
    <div class="heatmap-modal-notes">
      ${bestWin ? `<p>最佳胜局：${bestWin.date} 击败 ${bestWin.opponent}，赛前 ${bestWin.opponentRating} 分，${bestWin.score}，${formatSigned(bestWin.ratingChange)}。</p>` : `<p>这个格子暂无胜局，适合复盘失分来源。</p>`}
      ${worstLoss ? `<p>最大失血：${worstLoss.date} 负于 ${worstLoss.opponent}，赛前 ${worstLoss.opponentRating} 分，${worstLoss.score}，${formatSigned(worstLoss.ratingChange)}。</p>` : `<p>这个格子没有负局，是稳定收益区。</p>`}
    </div>
    <div class="table-wrap rating-modal-table">
      <table>
        <thead>
          <tr>
            <th>比赛时间</th>
            <th>序号</th>
            <th>对手姓名</th>
            <th>赛前积分</th>
            <th>胜负</th>
            <th>积分变化</th>
            <th>比分</th>
          </tr>
        </thead>
        <tbody>
          ${rows
            .map(
              (match) => `
                <tr>
                  <td>${match.date}</td>
                  <td>${match.order}</td>
                  <td>${opponentHistoryButton(match.opponent)}</td>
                  <td><span class="rating-number">${match.opponentRating}</span></td>
                  <td><span class="tag ${match.result === "胜" ? "win" : "loss"}">${match.result}</span></td>
                  <td><span class="${match.ratingChange > 0 ? "score-up" : "score-down"}">${formatSigned(match.ratingChange)}</span></td>
                  <td>${match.score}</td>
                </tr>
              `,
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;
  document.querySelector("#ratingHeatmapModal").hidden = false;
}

function ratingRowsByDate(date) {
  return ratingMatches
    .filter((match) => match.date === date)
    .sort((a, b) => a.order - b.order);
}

function closeDailyPointModal() {
  document.querySelector("#dailyPointModal").hidden = true;
}

function openDailyPointModal(date) {
  const rows = ratingRowsByDate(date);
  if (!rows.length) return;
  const stats = summarizeRatingRows(rows);
  const split = hasUnresolvedRatingBatches(date);
  const bestWin = rows.filter((match) => match.result === "胜").sort(compareTopWinMatch)[0];
  const worstLoss = rows
    .filter((match) => match.result === "负")
    .sort((a, b) => a.ratingChange - b.ratingChange || b.opponentRating - a.opponentRating || a.order - b.order)[0];

  document.querySelector("#dailyPointModalContent").innerHTML = `
    <div class="rating-modal-head">
      <h3 id="dailyPointModalTitle">${date} 每日净积分明细</h3>
      <p>这一天共 ${stats.total} 场比赛，${split ? '按批次及原图序号列出。' : '按当日顺序列出原始记录。'}</p>
      ${splitRatingBatches(date).length > 1 ? sourceBatchNotes(date, rows) : ''}
      ${rows.some((match) => match.ratingStatus === "待确认") ? `<p class="note">截图标注：积分变化待确认，暂按截图数值记录。</p>` : ""}
    </div>
    <div class="rating-modal-summary">
      <span>战绩<strong>${stats.wins}胜${stats.losses}负</strong></span>
      <span>胜率<strong>${pct(stats.winRate)}</strong></span>
      <span>积分<strong class="${split ? "" : (stats.net >= 0 ? "score-up" : "score-down")}">${split ? "分批记录" : formatSigned(stats.net)}</strong></span>
      <span>对手均分<strong>${stats.averageOpponent.toFixed(0)}</strong></span>
    </div>
    <div class="heatmap-modal-notes">
      ${bestWin ? `<p>最佳胜局：击败 ${bestWin.opponent}，赛前 ${bestWin.opponentRating} 分，${bestWin.score}，${formatSigned(bestWin.ratingChange)}。</p>` : `<p>这一天暂无胜局，适合重点复盘失分点。</p>`}
      ${worstLoss ? `<p>最大失血：负于 ${worstLoss.opponent}，赛前 ${worstLoss.opponentRating} 分，${worstLoss.score}，${formatSigned(worstLoss.ratingChange)}。</p>` : `<p>这一天没有负局，是稳定收益日。</p>`}
    </div>
    <div class="table-wrap rating-modal-table">
      <table>
        <thead>
          <tr>
            <th>序号</th>
            <th>对手姓名</th>
            <th>赛前积分</th>
            <th>胜负</th>
            <th>积分变化</th>
            <th>比分</th>
          </tr>
        </thead>
        <tbody>
          ${rows
            .map(
              (match) => `
                <tr>
                  <td>${sourceMatchOrder(match)}</td>
                  <td>${opponentHistoryButton(match.opponent)}</td>
                  <td><span class="rating-number">${match.opponentRating}</span></td>
                  <td><span class="tag ${match.result === "胜" ? "win" : "loss"}">${match.result}</span></td>
                  <td><span class="${match.ratingChange > 0 ? "score-up" : "score-down"}">${formatSigned(match.ratingChange)}</span></td>
                  <td>${match.score}</td>
                </tr>
              `,
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;
  document.querySelector("#dailyPointModal").hidden = false;
}

function dailyRecapTitle(row) {
  if (row.net >= 30) return "强势涨分日";
  if (row.net >= 10) return "稳步上行日";
  if (row.net <= -30) return "重点复盘日";
  if (row.net < 0) return "小幅失血日";
  return "均衡测试日";
}

function dailyRecapSentence(row) {
  const bestWin = row.matches.filter((match) => match.result === "胜").sort(compareTopWinMatch)[0];
  const worstLoss = row.matches
    .filter((match) => match.result === "负")
    .sort((a, b) => a.ratingChange - b.ratingChange || b.opponentRating - a.opponentRating)[0];
  if (row.net > 0 && bestWin) {
    return `主要收益来自击败 ${bestWin.opponent}（${bestWin.opponentRating} 分，${bestWin.score}，${formatSigned(bestWin.ratingChange)}）。`;
  }
  if (row.net < 0 && worstLoss) {
    return `主要失血来自负于 ${worstLoss.opponent}（${worstLoss.opponentRating} 分，${worstLoss.score}，${formatSigned(worstLoss.ratingChange)}）。`;
  }
  if (bestWin && worstLoss) {
    return `有 ${bestWin.opponentRating} 分胜局，也经历 ${worstLoss.opponentRating} 分负局，样本价值很高。`;
  }
  return "当天波动较小，适合作为稳定性样本观察。";
}

function renderDailyRecapCards() {
  const rows = groupRatingMatchesByDate()
    .map(({ date, matches }) => {
      const stats = summarizeRatingRows(matches);
      const bestWin = matches.filter((match) => match.result === "胜").sort(compareTopWinMatch)[0];
      const highestOpponent = matches.slice().sort((a, b) => b.opponentRating - a.opponentRating)[0];
      return { date, matches, ...stats, bestWin, highestOpponent };
    })
    .sort((a, b) => parseMatchDate(b.date) - parseMatchDate(a.date));
  const highlightRows = rows
    .filter((row, index) => index < 5 || Math.abs(row.net) >= 25 || row.averageOpponent >= 1580)
    .slice(0, 8);

  document.querySelector("#dailyRecapCards").innerHTML = highlightRows
    .map((row) => {
      const split = hasUnresolvedRatingBatches(row.date);
      const tone = split ? "" : (row.net >= 0 ? "positive" : "negative");
      return `
        <article class="daily-recap-card ${tone}">
          <div>
            <span>${row.date}</span>
            <h4>${split ? "同日两批，积分分开" : dailyRecapTitle(row)}</h4>
          </div>
          <strong>${split ? "分批" : formatSigned(row.net)}</strong>
          <p>${row.wins}胜${row.losses}负，胜率 ${pct(row.winRate, 0)}，对手均分 ${row.averageOpponent.toFixed(0)}。${split ? "" : dailyRecapSentence(row)}</p>
          ${splitRatingBatches(row.date).length > 1 ? sourceBatchNotes(row.date, row.matches) : ""}
          <small>最高对手 ${row.highestOpponent.opponent} ${row.highestOpponent.opponentRating} 分${row.bestWin ? `；最佳胜局 ${row.bestWin.opponent} ${row.bestWin.opponentRating} 分` : ""}</small>
        </article>
      `;
    })
    .join("");
}

function highRatingStats(rows, minRating) {
  const filtered = rows.filter((match) => match.opponentRating >= minRating);
  const wins = filtered.filter((match) => match.result === "胜").length;
  return {
    total: filtered.length,
    wins,
    label: filtered.length ? `${wins}/${filtered.length} ${pct(wins / filtered.length, 0)}` : "无",
  };
}

function renderHighRatingBreakthrough() {
  const thresholds = [1500, 1550, 1600];
  const years = Array.from(new Set(ratingMatches.map((match) => match.date.split("/")[0]))).sort((a, b) => b.localeCompare(a));
  const months = Array.from(new Set(ratingMatches.map((match) => match.date.split("/").slice(0, 2).join("/")))).sort(
    (a, b) => parseMatchDate(`${b}/1`) - parseMatchDate(`${a}/1`),
  );

  const renderRows = (keys, keyOf) =>
    keys
      .map((key) => {
        const rows = ratingMatches.filter((match) => keyOf(match) === key);
        return `
          <div class="breakthrough-row">
            <strong>${key}</strong>
            ${thresholds.map((threshold) => `<span>${threshold}+：${highRatingStats(rows, threshold).label}</span>`).join("")}
          </div>
        `;
      })
      .join("");

  document.querySelector("#highRatingBreakthrough").innerHTML = `
    <section class="breakthrough-section">
      <h4>年度突破</h4>
      ${renderRows(years, (match) => match.date.split("/")[0])}
    </section>
    <section class="breakthrough-section">
      <h4>月度走势</h4>
      ${renderRows(months, (match) => match.date.split("/").slice(0, 2).join("/"))}
    </section>
  `;
}

function isCloseLoss(match) {
  const [myGames, opponentGames] = match.score.split(":").map(Number);
  return match.result === "负" && match.opponentRating >= 1600 && opponentGames - myGames === 1;
}

function renderCloseLossOpportunities() {
  const rows = ratingMatches
    .filter(isCloseLoss)
    .sort((a, b) => b.opponentRating - a.opponentRating || parseMatchDate(b.date) - parseMatchDate(a.date) || a.order - b.order)
    .slice(0, 12);

  document.querySelector("#closeLossOpportunities").innerHTML = `
    <div class="close-loss-header">
      <span>对手</span>
      <span>赛前分</span>
      <span>时间</span>
      <span class="match-score">比分</span>
      <span>积分</span>
    </div>
    ${rows
      .map(
        (match) => `
        <div class="close-loss-row">
          ${opponentHistoryButton(match.opponent, "close-loss-name")}
          <span class="rating-number">${match.opponentRating}</span>
          <span>${match.date}</span>
          <span class="match-score">${match.score}</span>
          <span class="score-down">${formatSigned(match.ratingChange)}</span>
        </div>
      `,
      )
      .join("")}
  `;
}

function renderDailyPointChart() {
  const rows = groupRatingMatchesByDate().map(({ date, matches: matchesOnDate }) => ({
    date,
    total: matchesOnDate.length,
    wins: matchesOnDate.filter((match) => match.result === "胜").length,
    net: hasUnresolvedRatingBatches(date) ? null : matchesOnDate.reduce((sum, match) => sum + match.ratingChange, 0),
  }));
  const maxAbs = Math.max(...rows.map((row) => Math.abs(row.net)), 1);
  const renderRows = (items) =>
    items
      .map((row) => {
      const width = row.net === null ? 0 : Math.max((Math.abs(row.net) / maxAbs) * 100, row.net === 0 ? 2 : 6);
      const title = `${row.date}：${row.wins}胜${row.total - row.wins}负，${row.net === null ? '积分分批记录' : '净积分' + formatSigned(row.net)}，点击查看明细`;
      return `
        <button class="daily-point-row" type="button" data-daily-point-date="${row.date}" title="${title}" aria-label="${title}">
          <span>${row.date.slice(5)}</span>
          <div class="daily-track ${row.net >= 0 ? "positive" : "negative"}">
            <i style="width:${width}%"></i>
          </div>
          <strong>${row.net === null ? '分批' : formatSigned(row.net)}</strong>
          <em>${row.wins}/${row.total}</em>
        </button>
      `;
    })
      .join("");
  const recentRows = rows.slice().reverse().slice(0, 8);
  const bestRows = rows
    .filter((row) => row.net > 0)
    .slice()
    .sort((a, b) => b.net - a.net || parseMatchDate(b.date) - parseMatchDate(a.date))
    .slice(0, 3);
  const worstRows = rows
    .filter((row) => row.net < 0)
    .slice()
    .sort((a, b) => a.net - b.net || parseMatchDate(b.date) - parseMatchDate(a.date))
    .slice(0, 3);

  document.querySelector("#dailyPointChart").innerHTML = `
    <section class="daily-point-section">
      <h4>近期8日</h4>
      ${renderRows(recentRows)}
    </section>
    <div class="daily-point-highlights">
      <section class="daily-point-section">
        <h4>涨分日</h4>
        ${renderRows(bestRows)}
      </section>
      <section class="daily-point-section">
        <h4>失分日</h4>
        ${renderRows(worstRows)}
      </section>
    </div>
  `;
}

function buildMonthlyRatingEstimateRows() {
  if (monthlyRatingEstimateCache) return monthlyRatingEstimateCache;

  const sortedMatches = [...ratingMatches].sort((a, b) => parseMatchDate(a.date) - parseMatchDate(b.date) || a.order - b.order);
  const months = Array.from(new Set(sortedMatches.map((match) => ratingMonthKey(match.date)))).sort((a, b) => parseMonthStart(a) - parseMonthStart(b));
  let cursor = 0;

  monthlyRatingEstimateCache = months.map((month) => {
    const nextMonthStart = parseNextMonthStart(month);
    while (cursor < sortedMatches.length && parseMatchDate(sortedMatches[cursor].date) < nextMonthStart) cursor += 1;

    const historyRows = sortedMatches.slice(0, cursor);
    const monthRows = sortedMatches.filter((match) => ratingMonthKey(match.date) === month);
    const wins = historyRows.filter((match) => match.result === "胜").length;
    const monthWins = monthRows.filter((match) => match.result === "胜").length;
    const monthNet = monthRows.reduce((sum, match) => sum + match.ratingChange, 0);
    const opponentAverage = monthRows.reduce((sum, match) => sum + match.opponentRating, 0) / monthRows.length;
    const estimate = estimateRatingFromRows(historyRows);

    return {
      month,
      total: historyRows.length,
      wins,
      monthTotal: monthRows.length,
      monthWins,
      monthNet,
      opponentAverage,
      ...estimate,
    };
  });

  return monthlyRatingEstimateCache;
}

function renderMonthlyPredictionChart() {
  const rows = buildMonthlyRatingEstimateRows();
  if (!rows.length) {
    document.querySelector("#ratingPredictionChart").innerHTML = `<p class="note">暂无积分赛数据。</p>`;
    return;
  }

  const start = rows[0];
  const end = rows[rows.length - 1];
  const peak = rows.reduce((best, row) => (row.rating > best.rating ? row : best), start);
  const recentBase = rows[Math.max(0, rows.length - 3)];
  const totalDelta = end.rating - start.rating;
  const recentDelta = end.rating - recentBase.rating;
  const opponentAverageDelta = Math.round(end.opponentAverage - start.opponentAverage);
  const width = 760;
  const height = 250;
  const pad = { top: 20, right: 24, bottom: 44, left: 48 };
  const minRating = Math.min(...rows.flatMap((row) => [row.low, row.opponentAverage]));
  const maxRating = Math.max(...rows.flatMap((row) => [row.high, row.opponentAverage]));
  let yMin = Math.floor((minRating - 20) / 25) * 25;
  let yMax = Math.ceil((maxRating + 20) / 25) * 25;
  if (yMin === yMax) {
    yMin -= 25;
    yMax += 25;
  }
  const sx = (index) => pad.left + (index / Math.max(rows.length - 1, 1)) * (width - pad.left - pad.right);
  const sy = (value) => height - pad.bottom - ((value - yMin) / (yMax - yMin)) * (height - pad.top - pad.bottom);
  const estimatePath = rows.map((row, index) => `${index ? "L" : "M"} ${sx(index).toFixed(1)} ${sy(row.rating).toFixed(1)}`).join(" ");
  const opponentAveragePath = rows
    .map((row, index) => `${index ? "L" : "M"} ${sx(index).toFixed(1)} ${sy(row.opponentAverage).toFixed(1)}`)
    .join(" ");
  const bandTop = rows.map((row, index) => `${index ? "L" : "M"} ${sx(index).toFixed(1)} ${sy(row.high).toFixed(1)}`).join(" ");
  const bandBottom = rows
    .slice()
    .reverse()
    .map((row, reverseIndex) => {
      const index = rows.length - 1 - reverseIndex;
      return `L ${sx(index).toFixed(1)} ${sy(row.low).toFixed(1)}`;
    })
    .join(" ");
  const bandPath = `${bandTop} ${bandBottom} Z`;
  const labels = rows
    .map((row, index) => {
      const showLabel = rows.length <= 12 || index % 2 === 0 || index === rows.length - 1;
      return showLabel
        ? `<text x="${sx(index).toFixed(1)}" y="${height - 12}" text-anchor="${index === rows.length - 1 ? "end" : "middle"}">${row.month.slice(2)}</text>`
        : "";
    })
    .join("");
  const dots = rows
    .map((row, index) => {
      const previous = rows[index - 1];
      const delta = previous ? row.rating - previous.rating : 0;
      return `
        <g>
          <circle cx="${sx(index).toFixed(1)}" cy="${sy(row.rating).toFixed(1)}" r="5"></circle>
          <title>${row.month}：预测≈${row.rating}，对手均分${row.opponentAverage.toFixed(0)}，区间${row.low}-${row.high}，较上月${index ? formatSigned(delta) : "起点"}，累计${row.total}场</title>
        </g>
      `;
    })
    .join("");
  const opponentAverageDots = rows
    .map(
      (row, index) => `
        <g>
          <circle cx="${sx(index).toFixed(1)}" cy="${sy(row.opponentAverage).toFixed(1)}" r="4.5"></circle>
          <title>${row.month}：当月对手平均积分 ${row.opponentAverage.toFixed(0)}，${row.monthTotal}场</title>
        </g>
      `,
    )
    .join("");
  const monthCards = rows
    .map((row, index) => {
      const previous = rows[index - 1];
      const delta = previous ? row.rating - previous.rating : 0;
      return `
        <div class="prediction-month-card ${delta < 0 ? "down" : "up"}">
          <span>${row.month}</span>
          <strong>≈${row.rating}</strong>
          <em>${index ? formatSigned(delta) : "起点"}｜累计${row.total}场</em>
          <small class="prediction-confidence">置信区间 ${row.low}–${row.high}</small>
          <small>对手均${row.opponentAverage.toFixed(0)}｜当月${row.monthWins}/${row.monthTotal}，净${formatSigned(row.monthNet)}</small>
        </div>
      `;
    })
    .join("");

  document.querySelector("#ratingPredictionChart").innerHTML = `
    <div class="prediction-summary-strip">
      <span>
        起点
        <strong>≈${start.rating}</strong>
        <em>${start.month}，${start.total}场</em>
      </span>
      <span>
        当前
        <strong>≈${end.rating}</strong>
        <em>${end.month}，对手均${end.opponentAverage.toFixed(0)}</em>
      </span>
      <span class="${totalDelta >= 0 ? "up" : "down"}">
        总变化
        <strong>${formatSigned(totalDelta)}</strong>
        <em>${totalDelta >= 0 ? "整体提高" : "整体回落"}</em>
      </span>
      <span class="${recentDelta >= 0 ? "up" : "down"}">
        近三个月
        <strong>${formatSigned(recentDelta)}</strong>
        <em>最高 ${peak.month}≈${peak.rating}</em>
      </span>
    </div>
    <div class="prediction-legend" aria-label="图例">
      <span><i class="legend-prediction"></i>预测等级分</span>
      <span><i class="legend-opponent-average"></i>月度对手平均积分</span>
      <span><i class="legend-band"></i>预测置信区间</span>
      <em>对手均分变化：${formatSigned(opponentAverageDelta)}</em>
    </div>
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="月度预测等级分变化趋势">
      <line class="grid" x1="${pad.left}" x2="${width - pad.right}" y1="${sy(yMin)}" y2="${sy(yMin)}"></line>
      <line class="grid" x1="${pad.left}" x2="${width - pad.right}" y1="${sy(yMax)}" y2="${sy(yMax)}"></line>
      <text x="4" y="${sy(yMax) + 4}">${yMax}</text>
      <text x="4" y="${sy(yMin) + 4}">${yMin}</text>
      <text x="${width - pad.right}" y="${pad.top + 2}" text-anchor="end">灰带为置信区间</text>
      <line class="axis" x1="${pad.left}" x2="${width - pad.right}" y1="${height - pad.bottom}" y2="${height - pad.bottom}"></line>
      <line class="axis" x1="${pad.left}" x2="${pad.left}" y1="${pad.top}" y2="${height - pad.bottom}"></line>
      <path class="estimate-band" d="${bandPath}"></path>
      <path class="opponent-average-line" d="${opponentAveragePath}"></path>
      <path class="estimate-line" d="${estimatePath}"></path>
      <g class="opponent-average-dots">${opponentAverageDots}</g>
      <g class="prediction-dots">${dots}</g>
      <g class="trend-labels">${labels}</g>
    </svg>
    <div class="prediction-month-grid">${monthCards}</div>
  `;
}

function renderMonthlyRatingChart() {
  const groups = new Map();
  ratingMatches.forEach((match) => {
    const month = ratingMonthKey(match.date);
    if (!groups.has(month)) groups.set(month, { month, total: 0, ratingSum: 0 });
    const group = groups.get(month);
    group.total += 1;
    group.ratingSum += match.opponentRating;
  });
  const rows = Array.from(groups.values())
    .map((group) => ({ ...group, average: group.ratingSum / group.total }))
    .sort((a, b) => parseMonthStart(a.month) - parseMonthStart(b.month));

  const width = 560;
  const height = 220;
  const pad = { top: 18, right: 18, bottom: 42, left: 46 };
  const minAverage = Math.min(...rows.map((row) => row.average));
  const maxAverage = Math.max(...rows.map((row) => row.average));
  const yMin = Math.floor((minAverage - 20) / 50) * 50;
  const yMax = Math.ceil((maxAverage + 20) / 50) * 50;
  const sx = (index) => pad.left + (index / Math.max(rows.length - 1, 1)) * (width - pad.left - pad.right);
  const sy = (value) => height - pad.bottom - ((value - yMin) / (yMax - yMin || 1)) * (height - pad.top - pad.bottom);
  const path = rows.map((row, index) => `${index ? "L" : "M"} ${sx(index).toFixed(1)} ${sy(row.average).toFixed(1)}`).join(" ");
  const dots = rows
    .map((row, index) => {
      const x = sx(index).toFixed(1);
      const y = sy(row.average).toFixed(1);
      return `
        <circle cx="${x}" cy="${y}" r="4.5"></circle>
        <title>${row.month}：平均${row.average.toFixed(0)}，${row.total}场</title>
      `;
    })
    .join("");
  const labels = rows
    .map((row, index) => `<text x="${sx(index).toFixed(1)}" y="${height - 12}" text-anchor="${index === rows.length - 1 ? "end" : "middle"}">${row.month.slice(2)}</text>`)
    .join("");

  document.querySelector("#monthlyRatingChart").innerHTML = `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="月度对手平均积分走势">
      <line class="grid" x1="${pad.left}" x2="${width - pad.right}" y1="${sy(yMin)}" y2="${sy(yMin)}"></line>
      <line class="grid" x1="${pad.left}" x2="${width - pad.right}" y1="${sy(yMax)}" y2="${sy(yMax)}"></line>
      <text x="4" y="${sy(yMax) + 4}">${yMax}</text>
      <text x="4" y="${sy(yMin) + 4}">${yMin}</text>
      <line class="axis" x1="${pad.left}" x2="${width - pad.right}" y1="${height - pad.bottom}" y2="${height - pad.bottom}"></line>
      <line class="axis" x1="${pad.left}" x2="${pad.left}" y1="${pad.top}" y2="${height - pad.bottom}"></line>
      <path d="${path}" fill="none" stroke="#d29d2e" stroke-width="3"></path>
      <g class="trend-dots">${dots}</g>
      <g class="trend-labels">${labels}</g>
    </svg>
  `;
}

function renderYearlyWinChart() {
  const groups = new Map();
  ratingMatches.forEach((match) => {
    const year = match.date.split("/")[0];
    if (!groups.has(year)) groups.set(year, { year, total: 0, wins: 0, net: 0 });
    const group = groups.get(year);
    group.total += 1;
    group.wins += match.result === "胜" ? 1 : 0;
    group.net += match.ratingChange;
  });
  document.querySelector("#yearlyWinChart").innerHTML = Array.from(groups.values())
    .sort((a, b) => b.year.localeCompare(a.year))
    .map((group) => {
      const rate = group.total ? group.wins / group.total : 0;
      return `
        <div class="rating-bar-row yearly-row">
          <span>${group.year}</span>
          <div class="rating-bar-track">
            <i style="width:${rate * 100}%"></i>
          </div>
          <strong>${pct(rate, 0)}</strong>
          <em>${group.wins}/${group.total}，${formatSigned(group.net)}</em>
        </div>
      `;
    })
    .join("");
}

function renderRatingAnalytics() {
  renderRatingStatusPanel();
  renderRatingHeatmap();
  renderDailyRecapCards();
  renderMonthlyPredictionChart();
  renderTopWinMatches();
  renderRatingBandChart();
  renderYearlyWinChart();
  renderHighRatingBreakthrough();
  renderCloseLossOpportunities();
  renderDailyPointChart();
}

function opponentSearchMatches(query) {
  const keyword = opponentKey(query).toLowerCase();
  if (!keyword) return [];
  return ratingMatches
    .filter((match) => opponentKey(match.opponent).toLowerCase().includes(keyword))
    .sort((a, b) => parseMatchDate(b.date) - parseMatchDate(a.date) || a.order - b.order);
}

function opponentExactMatches(opponent) {
  const key = opponentKey(opponent);
  return ratingMatches
    .filter((match) => opponentKey(match.opponent) === key)
    .sort((a, b) => parseMatchDate(b.date) - parseMatchDate(a.date) || a.order - b.order);
}

function renderOpponentSearch(query = "") {
  const resultBox = document.querySelector("#opponentSearchResult");
  const keyword = query.trim();
  const uniqueOpponents = new Set(ratingMatches.map((match) => match.opponent));
  if (!keyword) {
    resultBox.innerHTML = `<p class="note">已记录 ${uniqueOpponents.size} 名对手。输入姓名后，可查看历史交手明细。</p>`;
    return;
  }
  const rows = opponentSearchMatches(keyword);
  if (!rows.length) {
    resultBox.innerHTML = `<p class="note">没有找到包含“${escapeHtml(keyword)}”的对手。</p>`;
    return;
  }
  const wins = rows.filter((match) => match.result === "胜").length;
  const losses = rows.length - wins;
  const net = rows.reduce((sum, match) => sum + match.ratingChange, 0);
  const averageRating = rows.reduce((sum, match) => sum + match.opponentRating, 0) / rows.length;
  resultBox.innerHTML = `
    <div class="opponent-result-summary">
      <strong>${escapeHtml(keyword)}：${wins}胜${losses}负</strong>
      <span>共 ${rows.length} 场，胜率 ${pct(wins / rows.length)}，净积分 ${formatSigned(net)}，对手平均积分 ${averageRating.toFixed(0)}</span>
    </div>
    <div class="table-wrap opponent-result-table">
      <table>
        <thead>
          <tr>
            <th>比赛时间</th>
            <th>对手姓名</th>
            <th>赛前积分</th>
            <th>胜负</th>
            <th>积分变化</th>
            <th>比分</th>
          </tr>
        </thead>
        <tbody>
          ${rows
            .map(
              (match) => `
                <tr>
                  <td>${match.date}</td>
                  <td>${opponentHistoryButton(match.opponent)}</td>
                  <td><span class="rating-number">${match.opponentRating}</span></td>
                  <td><span class="tag ${match.result === "胜" ? "win" : "loss"}">${match.result}</span></td>
                  <td><span class="${match.ratingChange > 0 ? "score-up" : "score-down"}">${formatSigned(match.ratingChange)}</span></td>
                  <td>${match.score}</td>
                </tr>
              `,
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;
}

function closeRatingOpponentModal() {
  document.querySelector("#ratingOpponentModal").hidden = true;
}

function openRatingOpponentModal(opponent) {
  const rows = opponentExactMatches(opponent);
  if (!rows.length) return;
  const wins = rows.filter((match) => match.result === "胜").length;
  const losses = rows.length - wins;
  const net = rows.reduce((sum, match) => sum + match.ratingChange, 0);
  const averageRating = rows.reduce((sum, match) => sum + match.opponentRating, 0) / rows.length;
  const bestWin = rows
    .filter((match) => match.result === "胜")
    .sort(compareTopWinMatch)[0];

  document.querySelector("#ratingOpponentModalContent").innerHTML = `
    <div class="rating-modal-head">
      <h3 id="ratingOpponentModalTitle">${escapeHtml(opponent)} 对局明细</h3>
      <p>按比赛时间倒序展示我和该选手的所有积分赛记录。</p>
    </div>
    <div class="rating-modal-summary">
      <span>交手战绩<strong>${wins}胜${losses}负</strong></span>
      <span>胜率<strong>${pct(wins / rows.length)}</strong></span>
      <span>净积分<strong class="${net >= 0 ? "score-up" : "score-down"}">${formatSigned(net)}</strong></span>
      <span>平均赛前分<strong>${averageRating.toFixed(0)}</strong></span>
    </div>
    ${bestWin ? `<p class="note">最佳胜局：${bestWin.date} 击败赛前 ${bestWin.opponentRating} 分，比分 ${bestWin.score}，积分 ${formatSigned(bestWin.ratingChange)}。</p>` : `<p class="note">暂时还没有战胜该选手的记录。</p>`}
    <div class="table-wrap rating-modal-table">
      <table>
        <thead>
          <tr>
            <th>比赛时间</th>
            <th>序号</th>
            <th>赛前积分</th>
            <th>胜负</th>
            <th>积分变化</th>
            <th>比分</th>
          </tr>
        </thead>
        <tbody>
          ${rows
            .map(
              (match) => `
                <tr>
                  <td>${match.date}</td>
                  <td>${match.order}</td>
                  <td><span class="rating-number">${match.opponentRating}</span></td>
                  <td><span class="tag ${match.result === "胜" ? "win" : "loss"}">${match.result}</span></td>
                  <td><span class="${match.ratingChange > 0 ? "score-up" : "score-down"}">${formatSigned(match.ratingChange)}</span></td>
                  <td>${match.score}</td>
                </tr>
              `,
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;
  document.querySelector("#ratingOpponentModal").hidden = false;
}

function sortedRatingMatches() {
  const visibleMatches = ratingResultFilter === "wins" ? ratingMatches.filter((match) => match.result === "胜") : ratingMatches;

  return [...visibleMatches].sort((a, b) => {
    if (ratingSortMode === "rating-desc") {
      return b.ratingChange - a.ratingChange || parseMatchDate(b.date) - parseMatchDate(a.date) || a.order - b.order;
    }
    if (ratingSortMode === "rating-asc") {
      return a.ratingChange - b.ratingChange || parseMatchDate(b.date) - parseMatchDate(a.date) || a.order - b.order;
    }
    if (ratingSortMode === "opponent-rating-desc") {
      return b.opponentRating - a.opponentRating || parseMatchDate(b.date) - parseMatchDate(a.date) || a.order - b.order;
    }
    return parseMatchDate(b.date) - parseMatchDate(a.date) || a.order - b.order;
  });
}

function expectedWinRate(playerRating, opponentRating, scale) {
  return 1 / (1 + Math.pow(10, (opponentRating - playerRating) / scale));
}

function fitPerformanceRating(rows, weightFn = () => 1) {
  const scales = [70, 80, 90, 100, 110, 120, 140, 160, 200];
  let best = { rating: 0, scale: 100, likelihood: -Infinity, weight: 0 };

  for (const scale of scales) {
    for (let rating = 1200; rating <= 1700; rating += 1) {
      let likelihood = 0;
      let weightSum = 0;
      rows.forEach((match) => {
        const weight = weightFn(match);
        const actual = match.result === "胜" ? 1 : 0;
        const expected = Math.min(0.999, Math.max(0.001, expectedWinRate(rating, match.opponentRating, scale)));
        likelihood += weight * (actual * Math.log(expected) + (1 - actual) * Math.log(1 - expected));
        weightSum += weight;
      });
      if (likelihood > best.likelihood) best = { rating, scale, likelihood, weight: weightSum };
    }
  }

  return best;
}

function estimateRatingFromRows(rows) {
  if (!rows.length) {
    return {
      rating: 0,
      low: 0,
      high: 0,
      detail: "暂无样本",
      raw: 0,
    };
  }
  const dayMs = 24 * 60 * 60 * 1000;
  const latestTime = Math.max(...rows.map((match) => parseMatchDate(match.date)));
  const recentMatches = [...rows].sort((a, b) => parseMatchDate(b.date) - parseMatchDate(a.date) || a.order - b.order);
  const decayFit = fitPerformanceRating(rows, (match) => Math.pow(0.5, (latestTime - parseMatchDate(match.date)) / dayMs / 60));
  const recent100Fit = fitPerformanceRating(recentMatches.slice(0, 100));
  const recent60Fit = fitPerformanceRating(recentMatches.slice(0, 60));
  const allTimeFit = fitPerformanceRating(rows);
  const components = [
    { name: "近期权重", fit: decayFit, weight: 0.45 },
    { name: "近100场", fit: recent100Fit, weight: 0.3 },
    { name: "近60场", fit: recent60Fit, weight: 0.15 },
    { name: "全量", fit: allTimeFit, weight: 0.1 },
  ];
  const weightTotal = components.reduce((sum, item) => sum + item.weight, 0);
  const estimate = components.reduce((sum, item) => sum + item.fit.rating * item.weight, 0) / weightTotal;
  const variance = components.reduce((sum, item) => sum + item.weight * Math.pow(item.fit.rating - estimate, 2), 0) / weightTotal;
  const spread = Math.max(20, Math.min(45, Math.sqrt(variance) * 1.8));
  const rounded = Math.round(estimate);
  const low = Math.round(estimate - spread);
  const high = Math.round(estimate + spread);

  return {
    rating: rounded,
    low,
    high,
    detail: components.map((item) => `${item.name}${item.fit.rating}`).join(" / "),
    raw: estimate,
  };
}

function estimateCurrentRating() {
  if (ratingEstimateCache) return ratingEstimateCache;
  ratingEstimateCache = estimateRatingFromRows(ratingMatches);
  return ratingEstimateCache;
}

function ratingConfirmationTag(match) {
  const status = match.ratingStatus;
  const confirmed = status === "已确认";
  const pending = status === "待确认";
  return `<span class="tag rating-confirmation ${confirmed ? "confirmed" : pending ? "unconfirmed" : "unknown"}">${confirmed ? "已确认" : pending ? "待确认" : "未标注"}</span>`;
}

function renderRatingMatches() {
  const total = ratingMatches.length;
  const wins = ratingMatches.filter((m) => m.result === "胜").length;
  const losses = ratingMatches.filter((m) => m.result === "负").length;
  const netChange = ratingMatches.reduce((sum, m) => sum + m.ratingChange, 0);
  const averageOpponent = ratingMatches.reduce((sum, m) => sum + m.opponentRating, 0) / total;
  const latestDate = ratingMatches.reduce((latest, m) => (parseMatchDate(m.date) > parseMatchDate(latest) ? m.date : latest), ratingMatches[0]?.date || "-");
  const ratingEstimate = estimateCurrentRating();

  document.querySelector("#ratingSummary").innerHTML = [
    { label: "总场次", value: `${total}场`, hint: `${wins}胜${losses}负` },
    {
      label: "预测等级分",
      value: `≈${ratingEstimate.rating}`,
      hint: `置信区间 ${ratingEstimate.low}-${ratingEstimate.high}`,
      detail: `自适应Elo：${ratingEstimate.detail}`,
      className: "predict-card",
    },
    { label: "胜率", value: pct(wins / total), hint: "我方视角" },
    { label: "记录分差合计", value: formatSigned(netChange), hint: ratingMatches.some((m) => m.ratingStatus === "待确认") ? "逐场记录相加（含待确认），非官方积分" : "逐场记录相加，非官方积分" },
    { label: "对手平均积分", value: averageOpponent.toFixed(0), hint: `最新 ${latestDate}` },
  ]
    .map(
      (item) => `
        <div class="rating-card ${item.className || ""}">
          <span>${item.label}</span>
          <strong>${item.value}</strong>
          <em>${item.hint}</em>
          ${item.detail ? `<small>${item.detail}</small>` : ""}
        </div>
      `,
    )
    .join("");

  document.querySelector("#ratingMatchTable").innerHTML = sortedRatingMatches()
    .map(
      (m) => `
        <tr>
          <td>${m.date}</td>
          <td>${sourceMatchOrder(m)}</td>
          <td>${opponentHistoryButton(m.opponent)}</td>
          <td><span class="rating-number">${m.opponentRating}</span></td>
          <td><span class="tag ${m.result === "胜" ? "win" : "loss"}">${m.result}</span></td>
          <td><span class="${m.ratingChange > 0 ? "score-up" : "score-down"}">${formatSigned(m.ratingChange)}</span></td>
          <td>${m.score}</td>
          <td>${ratingConfirmationTag(m)}</td>
        </tr>
      `,
    )
    .join("");
  renderRatingAnalytics();
  renderOpponentSearch(document.querySelector("#opponentSearchInput")?.value || "");
}

function lineChart(container, series, options) {
  const width = 620;
  const height = 280;
  const pad = { top: 22, right: 22, bottom: 36, left: 42 };
  const points = series.flatMap((s) => s.points);
  if (!points.length) {
    container.innerHTML = `<p class="note">暂无走势。</p>`;
    return;
  }
  const xMin = Math.min(...points.map((p) => p.x));
  const xMax = Math.max(...points.map((p) => p.x));
  const yMin = options.yMin;
  const yMax = options.yMax;
  const sx = (x) => pad.left + ((x - xMin) / (xMax - xMin || 1)) * (width - pad.left - pad.right);
  const sy = (y) => height - pad.bottom - ((y - yMin) / (yMax - yMin || 1)) * (height - pad.top - pad.bottom);
  const grid = options.grid.map((y) => `<line class="grid" x1="${pad.left}" x2="${width - pad.right}" y1="${sy(y)}" y2="${sy(y)}"></line><text x="8" y="${sy(y) + 4}" font-size="11" fill="#667074">${options.label(y)}</text>`).join("");
  const paths = series
    .map((s) => {
      const d = s.points.map((p, i) => `${i ? "L" : "M"} ${sx(p.x).toFixed(1)} ${sy(p.y).toFixed(1)}`).join(" ");
      const dots = s.points
        .map((p) => {
          const x = sx(p.x).toFixed(1);
          const y = sy(p.y).toFixed(1);
          return `
            <circle cx="${x}" cy="${y}" r="4.2" fill="${s.color}"></circle>
            <circle class="chart-hit" cx="${x}" cy="${y}" r="11" data-title="${escapeHtml(p.title)}"></circle>
          `;
        })
        .join("");
      return `<path d="${d}" fill="none" stroke="${s.color}" stroke-width="3"></path>${dots}`;
    })
    .join("");
  container.innerHTML = `
    <svg viewBox="0 0 ${width} ${height}" aria-label="赛后让球走势">
      ${grid}
      <line class="axis" x1="${pad.left}" x2="${width - pad.right}" y1="${height - pad.bottom}" y2="${height - pad.bottom}"></line>
      <line class="axis" x1="${pad.left}" x2="${pad.left}" y1="${pad.top}" y2="${height - pad.bottom}"></line>
      ${paths}
    </svg>
    <div class="chart-tooltip" role="status"></div>
  `;
  attachChartTooltip(container);
}

function attachChartTooltip(container) {
  const tooltip = container.querySelector(".chart-tooltip");
  if (!tooltip) return;
  container.querySelectorAll(".chart-hit").forEach((dot) => {
    dot.addEventListener("mouseenter", () => {
      tooltip.innerHTML = dot.dataset.title
        .split("\n")
        .map((line, index) => `<span class="${index === 0 ? "tooltip-title" : ""}">${line}</span>`)
        .join("");
      tooltip.classList.add("show");
    });
    dot.addEventListener("mousemove", (event) => {
      const box = container.getBoundingClientRect();
      const x = event.clientX - box.left;
      const y = event.clientY - box.top;
      tooltip.style.left = `${Math.min(Math.max(x + 14, 8), box.width - tooltip.offsetWidth - 8)}px`;
      tooltip.style.top = `${Math.max(y - tooltip.offsetHeight - 12, 8)}px`;
    });
    dot.addEventListener("mouseleave", () => {
      tooltip.classList.remove("show");
    });
  });
}

function renderHandicapBalanceChart(data) {
  const rows = byHandicap(data);
  document.querySelector("#handicapBalanceChart").innerHTML = rows.length
    ? rows
        .map(
          (g) => `
        <div class="stacked-row">
          <span class="stacked-label">${formatHandicapShort(g.handicap)}</span>
          <span class="stacked-track">
            <span class="stacked-lion" style="width:${g.aRate * 100}%">${g.aWins ? g.aWins : ""}</span>
            <span class="stacked-cub" style="width:${g.bRate * 100}%">${g.bWins ? g.bWins : ""}</span>
          </span>
          <span class="sample-pill">${g.total}场</span>
        </div>
      `,
        )
        .join("")
    : `<p class="note">请选择或录入这个对阵的战绩。</p>`;
}

function renderCharts(data) {
  renderHandicapBalanceChart(data);
  lineChart(
    document.querySelector("#trendChart"),
    [
      {
        color: "#d29d2e",
        points: data.map((m) => ({ x: m.pairRound, y: m.after, title: trendPointTitle(m) })),
      },
    ],
    { yMin: 0, yMax: 9, grid: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], label: (v) => `${v}分` },
  );

  const scores = scoreDistribution(data);
  const max = Math.max(...scores.map((s) => s.count), 1);
  document.querySelector("#scoreChart").innerHTML = scores.length
    ? scores
        .map(
          (s) => `
        <div class="bar-row">
          <span>${s.winner} ${s.score}</span>
          <span class="track"><span class="fill ${s.winner === "老狮王" ? "lion-fill" : ""}" style="width:${(s.count / max) * 100}%"></span></span>
          <strong>${s.count}</strong>
        </div>
      `,
        )
        .join("")
    : `<p class="note">暂无战绩。</p>`;
}

function renderForecast() {
  if (activePairKey === "all") {
    document.querySelector("#forecast").innerHTML = `<div class="forecast-card"><strong>请选择一组对阵</strong><p>多选手模式下，每组对阵的让球和趋势独立计算。请选择具体对阵查看平分秋色点和下一届预测。</p></div>`;
    return;
  }
  const [aName, bName] = pairParticipants();
  const next = nextMatchInfo();
  const pairMatches = matches.filter((match) => match.pairKey === activePairKey);
  const forecast = LionForecast.estimatePairForecast(pairMatches, aName, bName, next);
  const nextLabel = formatHandicap(next.handicap, next.giver);
  if (forecast.status !== "ok") {
    document.querySelector("#forecast").innerHTML = `
      <div class="forecast-card">
        <strong>下一届：暂不预测胜率</strong>
        <p>${toChineseRound(next.round)}按${escapeHtml(nextLabel)}开打；本组已有${forecast.sampleSize}局，${escapeHtml(forecast.reason)}。</p>
      </div>
      <div class="forecast-card">
        <strong>平分秋色点：暂不估计</strong>
        <p>待双方在更多让分档积累赛果后再估计，避免小样本给出误导性的单点数字。</p>
      </div>
    `;
    return;
  }
  const sameGrade = forecast.sameHandicap.total
    ? `同档历史${forecast.sameHandicap.total}局，${escapeHtml(bName)}赢${forecast.sameHandicap.bWins}局。`
    : "该让分档暂无历史赛果，预测参考相邻档。";
  const pointRange = `${Math.round(forecast.pointInterval[0])}–${Math.round(forecast.pointInterval[1])}分`;
  document.querySelector("#forecast").innerHTML = `
    <div class="forecast-card">
      <strong>下一届：${escapeHtml(bName)}模型胜率约${pct(forecast.nextProbability, 0)}</strong>
      <p>${toChineseRound(next.round)}按${escapeHtml(nextLabel)}开打；模型参考范围${pct(forecast.nextInterval[0], 0)}–${pct(forecast.nextInterval[1], 0)}。${sameGrade}</p>
    </div>
    <div class="forecast-card">
      <strong>平分秋色点：约${Math.round(forecast.point)}分</strong>
      <p>基于本组全部${forecast.sampleSize}局，模型参考范围约${pointRange}；这是双方胜率接近各半的估计，不代表下一局必然接近。</p>
    </div>
    <div class="forecast-card">
      <strong>估计方法</strong>
      <p>同组历史赛果按让分方向建模，用逻辑回归平滑各档胜率，并纳入比赛顺序趋势。参考范围为模型内约95%的近似区间，依赖模型假设，不是赛果保证；下一届让分仍按原升降规则决定。</p>
    </div>
  `;
}

function applyFilter(kind = activeFilter) {
  activeFilter = kind;
  const data = selectedMatches();
  renderEntrySelectors();
  renderLeagueDashboard();
  renderMetrics(data);
  renderHandicapTable(data);
  renderMatchTable(data);
  renderCharts(data);
  renderForecast();
  renderNextMatchHint();
}

function renderNextMatchHint() {
  const selectedA = document.querySelector("#playerAInput")?.value || "老狮王";
  const selectedB = document.querySelector("#opponentInput").value;
  if (isSamePersonPair(selectedA, selectedB)) {
    document.querySelector("#nextMatchHint").textContent = "同一真人的不同参赛身份不能互相对阵。";
    return;
  }
  if (selectedA === selectedB) {
    document.querySelector("#nextMatchHint").textContent = "请选择两名不同选手。";
    return;
  }
  const normalized = normalizePairOrder(selectedA, selectedB);
  const next = nextMatchInfo(normalized.key);
  const giver = document.querySelector("#openingGiverInput")?.value || null;
  const handicap = Number(document.querySelector("#openingHandicapInput")?.value || 0);
  const actual = handicap > 0 && giver ? formatHandicap(handicap, giver) : "分先";
  const defaultText = formatHandicap(next.handicap, next.giver);
  const suffix = actual === defaultText ? "" : ` 本场已临时改为${actual}。`;
  document.querySelector("#nextMatchHint").textContent = `${pairLabelFromKey(normalized.key)}：${toChineseRound(next.round)}默认${defaultText}。${suffix}`;
}

function rerenderAll() {
  renderPairSelectors();
  renderMatchFilterOptions();
  applyFilter(activeFilter);
}

async function addMatch(selectedA, selectedB, winner, loserGames, matchDate, openingGiver, openingHandicap) {
  throw new Error("公开版仅供查看，请在本地原版维护战绩。");
  if (!canFaceEachOther(selectedA, selectedB)) {
    throw new Error("同一真人的不同参赛身份不能互相对阵。");
  }
  const { playerA, playerB } = normalizePairOrder(selectedA, selectedB);
  const aGames = winner === playerA ? 4 : loserGames;
  const bGames = winner === playerB ? 4 : loserGames;
  if (useServerDb) {
    const response = await fetch("/api/records", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ date: matchDate, playerA, playerB, winner, aGames, bGames, openingGiver, openingHandicap }),
    });
    if (!response.ok) throw new Error("写入本地数据库失败");
    await response.json();
    await loadServerRecords();
    return;
  }
  addedRecords.push({
    id: `added-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    playerA,
    playerB,
    winner,
    aGames,
    bGames,
    date: matchDate,
    openingGiver,
    openingHandicap,
  });
  saveAddedMatches();
  matches = buildMatches();
}

async function deleteMatch(matchId) {
  return; // Public snapshot is read-only.
  const match = matches.find((m) => m.id === matchId);
  if (!match) return;
  if (useServerDb) {
    const response = await fetch(`/api/records/${encodeURIComponent(matchId)}`, { method: "DELETE" });
    if (!response.ok) throw new Error("删除本地数据库记录失败");
    await response.json();
    await loadServerRecords();
    document.querySelector("#formMessage").textContent = `已删除${pairLabelFromKey(match.pairKey)} ${toChineseRound(match.pairRound)}，该组后续让球已重新计算。`;
    rerenderAll();
    return;
  }
  if (match.source === "base") {
    deletedBaseIds.add(matchId);
    saveDeletedBaseIds();
  } else {
    addedRecords = addedRecords.filter((m) => m.id !== matchId);
    saveAddedMatches();
  }
  matches = buildMatches();
  document.querySelector("#formMessage").textContent = `已删除${pairLabelFromKey(match.pairKey)} ${toChineseRound(match.pairRound)}，该组后续让球已重新计算。`;
  rerenderAll();
}

document.querySelectorAll(".seg").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".seg").forEach((b) => b.classList.remove("active"));
    button.classList.add("active");
    applyFilter(button.dataset.filter);
  });
});

document.querySelector("#pairTabs").addEventListener("click", (event) => {
  const button = event.target.closest("[data-pair-key]");
  if (!button) return;
  activePairKey = button.dataset.pairKey;
  renderPairSelectors();
  applyFilter(activeFilter);
});

document.querySelector("#leagueDashboard").addEventListener("click", (event) => {
  const button = event.target.closest("[data-pair-key]");
  if (!button) return;
  activePairKey = button.dataset.pairKey;
  renderPairSelectors();
  applyFilter(activeFilter);
  document.querySelector(".score-grid")?.scrollIntoView({ behavior: "smooth", block: "start" });
});

document.querySelector("#pairSearchInput").addEventListener("input", (event) => {
  pairSearchTerm = event.target.value;
  renderPairSelectorList();
});

document.querySelector("#matchDateFilterInput").addEventListener("change", (event) => {
  activeMatchDate = normalizeMatchDateValue(event.target.value);
  if (hasMatchTableFilters()) {
    activePairKey = "all";
    activeFilter = "all";
    document.querySelectorAll(".seg").forEach((button) => button.classList.toggle("active", button.dataset.filter === "all"));
    renderPairSelectors();
  }
  applyFilter(activeFilter);
});

document.querySelector("#matchPlayer1FilterInput").addEventListener("change", (event) => {
  activeMatchPlayer1 = event.target.value;
  if (hasMatchTableFilters()) {
    activePairKey = "all";
    activeFilter = "all";
    document.querySelectorAll(".seg").forEach((button) => button.classList.toggle("active", button.dataset.filter === "all"));
    renderPairSelectors();
  }
  applyFilter(activeFilter);
});

document.querySelector("#matchPlayer2FilterInput").addEventListener("change", (event) => {
  activeMatchPlayer2 = event.target.value;
  if (hasMatchTableFilters()) {
    activePairKey = "all";
    activeFilter = "all";
    document.querySelectorAll(".seg").forEach((button) => button.classList.toggle("active", button.dataset.filter === "all"));
    renderPairSelectors();
  }
  applyFilter(activeFilter);
});

document.querySelector("#clearMatchDateFilter").addEventListener("click", () => {
  activeMatchDate = "";
  activeMatchPlayer1 = "";
  activeMatchPlayer2 = "";
  document.querySelector("#matchDateFilterInput").value = "";
  document.querySelector("#matchPlayer1FilterInput").value = "";
  document.querySelector("#matchPlayer2FilterInput").value = "";
  applyFilter(activeFilter);
});

document.querySelector("#matchForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const matchDate = document.querySelector("#matchDateInput")?.value || "";
  const playerA = document.querySelector("#playerAInput")?.value || "老狮王";
  const playerB = document.querySelector("#opponentInput").value;
  if (playerA === playerB) {
    document.querySelector("#formMessage").textContent = "请选择两名不同选手。";
    return;
  }
  if (isSamePersonPair(playerA, playerB)) {
    document.querySelector("#formMessage").textContent = "同一真人的不同参赛身份不能互相对阵。";
    return;
  }
  const winner = document.querySelector("#winnerInput").value;
  const loserGames = Number(document.querySelector("#loserGamesInput").value);
  const openingGiver = document.querySelector("#openingGiverInput")?.value || "";
  const openingHandicap = Number(document.querySelector("#openingHandicapInput")?.value || 0);
  if (openingHandicap > 0 && openingGiver !== playerA && openingGiver !== playerB) {
    document.querySelector("#formMessage").textContent = "让球方必须是本场两名选手之一。";
    return;
  }
  await addMatch(playerA, playerB, winner, loserGames, matchDate, openingGiver, openingHandicap);
  const latest = matches[matches.length - 1];
  activePairKey = latest.pairKey;
  document.querySelector("#formMessage").textContent = `已加入${pairLabelFromKey(latest.pairKey)} ${toChineseRound(latest.pairRound)}：${latest.winner} 4:${loserGames}，赛后${formatHandicap(latest.after, latest.afterGiver)}。`;
  rerenderAll();
});

document.querySelector("#clearAdded").addEventListener("click", async () => {
  if (useServerDb) {
    const response = await fetch("/api/reset", { method: "POST" });
    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      document.querySelector("#formMessage").textContent = data.message || "服务端数据库已作为正式库，请逐条删除需要撤销的记录。";
      return;
    }
    await loadServerRecords();
  } else {
    addedRecords = [];
    deletedBaseIds = new Set();
    matches = buildMatches();
    saveAddedMatches();
    saveDeletedBaseIds();
  }
  document.querySelector("#formMessage").textContent = "已恢复内置战绩。";
  rerenderAll();
});

document.querySelector("#matchTable").addEventListener("click", async (event) => {
  const button = event.target.closest("[data-delete-id]");
  if (!button) return;
  await deleteMatch(button.dataset.deleteId);
});

document.querySelector("#opponentInput").addEventListener("change", () => {
  renderWinnerOptions();
  renderOpeningHandicapOptions();
  renderNextMatchHint();
});

document.querySelector("#playerAInput").addEventListener("change", () => {
  const previousOpponent = document.querySelector("#opponentInput").value;
  renderOpponentOptions(previousOpponent);
  renderWinnerOptions();
  renderOpeningHandicapOptions();
  renderNextMatchHint();
});

document.querySelector("#openingGiverInput").addEventListener("change", () => {
  const giver = document.querySelector("#openingGiverInput").value;
  const handicapInput = document.querySelector("#openingHandicapInput");
  if (!giver && handicapInput) handicapInput.value = "0";
  if (giver && handicapInput?.value === "0") handicapInput.value = "1";
  renderNextMatchHint();
});

document.querySelector("#openingHandicapInput").addEventListener("change", () => {
  const handicap = Number(document.querySelector("#openingHandicapInput").value || 0);
  const giverInput = document.querySelector("#openingGiverInput");
  if (handicap === 0 && giverInput) giverInput.value = "";
  if (handicap > 0 && !giverInput.value) giverInput.value = document.querySelector("#playerAInput")?.value || "";
  renderNextMatchHint();
});

document.querySelector("#opponentSearchInput").addEventListener("input", (event) => {
  renderOpponentSearch(event.target.value);
});

document.addEventListener("click", (event) => {
  const heatmapButton = event.target.closest("[data-heatmap-month][data-heatmap-band]");
  if (heatmapButton && !heatmapButton.disabled) {
    openRatingHeatmapModal(heatmapButton.dataset.heatmapMonth, heatmapButton.dataset.heatmapBand);
    return;
  }

  const dailyPointButton = event.target.closest("[data-daily-point-date]");
  if (dailyPointButton) {
    openDailyPointModal(dailyPointButton.dataset.dailyPointDate);
    return;
  }

  const button = event.target.closest("[data-rating-opponent]");
  if (!button) return;
  if (!document.querySelector("#dailyPointModal").hidden) closeDailyPointModal();
  if (!document.querySelector("#ratingHeatmapModal").hidden) closeRatingHeatmapModal();
  openRatingOpponentModal(button.dataset.ratingOpponent);
});

document.querySelector("#ratingOpponentModal").addEventListener("click", (event) => {
  if (!event.target.closest("[data-modal-close]")) return;
  closeRatingOpponentModal();
});

document.querySelector("#ratingHeatmapModal").addEventListener("click", (event) => {
  if (!event.target.closest("[data-heatmap-modal-close]")) return;
  closeRatingHeatmapModal();
});

document.querySelector("#dailyPointModal").addEventListener("click", (event) => {
  if (!event.target.closest("[data-daily-point-modal-close]")) return;
  closeDailyPointModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (!document.querySelector("#dailyPointModal").hidden) {
    closeDailyPointModal();
    return;
  }
  if (!document.querySelector("#ratingHeatmapModal").hidden) {
    closeRatingHeatmapModal();
    return;
  }
  if (!document.querySelector("#ratingOpponentModal").hidden) closeRatingOpponentModal();
});

document.querySelector("#ratingSortSelect").addEventListener("change", (event) => {
  ratingSortMode = event.target.value;
  renderRatingMatches();
});

document.querySelector("#ratingWinOnlyInput").addEventListener("change", (event) => {
  ratingResultFilter = event.target.checked ? "wins" : "all";
  renderRatingMatches();
});

document.querySelector(".top-win-toggle").addEventListener("click", (event) => {
  const button = event.target.closest("[data-top-win-mode]");
  if (!button) return;
  topWinMode = button.dataset.topWinMode;
  document.querySelectorAll("[data-top-win-mode]").forEach((item) => item.classList.toggle("active", item === button));
  renderTopWinMatches();
});

document.querySelector("#rivalryPdfButton").addEventListener("click", () => {
  titleBeforePrint = document.title;
  document.body.classList.remove("rating-print");
  document.body.classList.add("rivalry-print");
  document.title = "狮王争霸赛战绩";
  window.print();
});

document.querySelector("#ratingPdfButton").addEventListener("click", () => {
  titleBeforePrint = document.title;
  document.body.classList.remove("rivalry-print");
  document.body.classList.add("rating-print");
  document.title = "个人积分赛战绩";
  window.print();
});

window.addEventListener("afterprint", () => {
  document.body.classList.remove("rivalry-print", "rating-print");
  if (!titleBeforePrint) return;
  document.title = titleBeforePrint;
  titleBeforePrint = "";
});

function todayInputDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

async function initApp() {
  const matchDateInput = document.querySelector("#matchDateInput");
  if (matchDateInput && !matchDateInput.value) matchDateInput.value = todayInputDate();
  try {
    await loadServerRecords();
  } catch (error) {
    document.querySelector("#formMessage").textContent = error.message;
  }
  renderRatingMatches();
  renderPairSelectors();
  renderEntrySelectors();
  rerenderAll();
}

initApp();
