//랜덤번호 지정

let computerNum = 0;

let palyButton = document.getElementById("playButton");

let userInput = document.getElementById("user");

let resultArea = document.getElementById("result");

let resetButton = document.getElementById("resetButton");

let chances = 3;

let gameOver = false;

let chanceArea = document.getElementById("chances");

let history = [];

palyButton.addEventListener("click", play); //함수를 변수처럼 넘김. 함수도 변수처럼 넘길 수 있다. ()넣으면 바로 실행되기 때문에 ()를 넣지않는다.

resetButton.addEventListener("click", reset);

userInput.addEventListener("focus", function () {
  //focus는 클릭했을때 다른데 클릭하면 사라지는 이벤트. blur는 반대로 다른데 클릭하면 사라지는 이벤트
  userInput.value = "";
});

function pickRandomNum() {
  computerNum = Math.floor(Math.random() * 100) + 1;
  console.log("정답", computerNum);
}

function play() {
  let userValue = userInput.value;

  if (userValue < 1 || userValue > 100) {
    resultArea.textContent = "1과 100사이 숫자를 입력해주세요";
    return;
  }

  if (history.includes(userValue)) {
    resultArea.textContent =
      "이미 입력한 숫자입니다. 다른 숫자를 입력해주세요.";
    return;
  }
  chances--;
  chanceArea.textContent = `남은기회:${chances}번`; //""는 정적값 ₩ 벡틱. 동적과 정적을 섞어서 쓸 수 있다. ${}안에 변수를 넣으면 된다.
  console.log("남은기회", chances);

  if (userValue < computerNum) {
    resultArea.textContent = "Up!!";
  } else if (userValue > computerNum) {
    resultArea.textContent = "Down!!";
  } else {
    resultArea.textContent = "맞췄습니다!";
  }

  history.push(userValue);
  console.log(history);

  if (chances === 0) {
    resultArea.textContent = "게임오버!";
    playButton.disabled = true;
  }
}

function reset() {
  //유저 인풋창이 께끗하게 정리되고
  userInput.value = "";

  //새로운 번호가 생성된다.
  pickRandomNum();

  resultArea.textContent = "결과값이 나오는 death!";
}

pickRandomNum();

//유저가 번호를 입력한다. 그ㅜ리고 고러는 버튼을 누른

//만약에 유3저가 랜덤번호를 맞추면, 맞췄습니다!
//랜덤번호가 < 유저번호 Down!!
//랜덤번호가 > 유저번호 Up!!
//Reset버튼을 누르면 게임이 리셋된다.
//3번의 기회를 다쓰면 게임이 끝난다. (더이상 추측불가, 버튼이 disable)
//유저가 1~100범위 밖에 숫자를 입력하면 알려준다. 기회를 깍지 않는다.
//유저가 이미 입력한 숫자를 또 입력하면, 알려준다. 기회를 깍지 않는다.
