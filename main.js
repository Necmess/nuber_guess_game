let computerNum = 0;

let playButton = document.getElementById("playButton");

let userInput = document.getElementById("user");

let resultArea = document.getElementById("result");

let resetButton = document.getElementById("resetButton");

let chances = 3;

let chanceArea = document.getElementById("chances");

let history = [];

const bgm = new Audio("data/music/보노보노 오프닝 - 지름길로 가고파.mp3");
bgm.loop = true;

const guessSound = new Audio("data/music/보노보노 땀 소리.mp3");

const failSound = new Audio("data/music/unknown-bonobono-heossorihajimaimma.mp3");

// 브라우저 자동재생 정책 때문에 첫 클릭 시 BGM 시작
bgm.play().catch(() => {
  document.addEventListener("click", () => bgm.play(), { once: true });
});

const BG_DEFAULT = "url('data/image/4f319bd9-20ad-4a19-9dd3-242002c0ab78.png')";
const BG_FAIL    = "url('data/image/6cc1ff74-f860-48e0-82a3-1e1207887897.png')";
const BG_SUCCESS = "url('data/image/317608db-382c-4fe7-bde9-57cbfe12fa6f.png')";

playButton.addEventListener("click", play);

resetButton.addEventListener("click", reset);

userInput.addEventListener("focus", function () {
  userInput.value = "";
});

function pickRandomNum() {
  computerNum = Math.floor(Math.random() * 100) + 1;
  console.log("정답", computerNum);
}

function play() {
  let userValue = Number(userInput.value);

  if (userValue < 1 || userValue > 100) {
    resultArea.textContent = "1과 100사이 숫자를 입력해주세요";
    return;
  }

  if (history.includes(userValue)) {
    resultArea.textContent = "이미 입력한 숫자입니다. 다른 숫자를 입력해주세요.";
    return;
  }

  guessSound.currentTime = 0;
  guessSound.play();

  history.push(userValue);
  chances--;
  chanceArea.textContent = `남은기회:${chances}번`;

  if (userValue < computerNum) {
    resultArea.textContent = "Up!!";
  } else if (userValue > computerNum) {
    resultArea.textContent = "Down!!";
  } else {
    resultArea.textContent = `맞췄습니다! 정답: ${computerNum}`;
    document.body.style.backgroundImage = BG_SUCCESS;
    playButton.disabled = true;
    return;
  }

  if (chances === 0) {
    resultArea.textContent = `게임오버! 정답: ${computerNum}`;
    document.body.style.backgroundImage = BG_FAIL;
    playButton.disabled = true;
    bgm.pause();
    failSound.currentTime = 0;
    failSound.play();
  }
}

function reset() {
  userInput.value = "";
  chances = 3;
  history = [];
  chanceArea.textContent = "남은기회:3번";
  resultArea.textContent = "결과가 나온다";
  playButton.disabled = false;
  document.body.style.backgroundImage = BG_DEFAULT;
  failSound.pause();
  failSound.currentTime = 0;
  bgm.play();
  pickRandomNum();
}

pickRandomNum();
