/**
 * 초등학교 6학년 관용표현 퀴즈 애플리케이션 (app.js)
 */

// 1. 관용표현 퀴즈 데이터 (5문항)
const quizData = [
  {
    id: 1,
    idiom: "발이 넓다",
    question: "다음 문장에서 <span class='highlight-idiom'>'발이 넓다'</span>의 바른 뜻은 무엇일까요?<br><br>\"김 선생님은 <strong>발이 넓어서</strong> 어디를 가나 아는 사람이 많다.\"",
    options: [
      "발 크기가 매우 커서 신발 구하기가 어렵다.",
      "사교성이 좋아 아는 사람이 많고 활동 범위가 넓다.",
      "걸음걸이가 매우 빠르고 멀리 뛰어다닌다.",
      "먼 거리를 쉬지 않고 잘 걸어다닌다."
    ],
    answerIndex: 1,
    explanation: "'발이 넓다'는 사교성이 뛰어나고 활동하는 범위가 넓어 아는 사람이 많다는 뜻입니다."
  },
  {
    id: 2,
    idiom: "귀가 얇다",
    question: "다음 문장에서 <span class='highlight-idiom'>'귀가 얇다'</span>의 바른 뜻은 무엇일까요?<br><br>\"민수는 <strong>귀가 얇아서</strong> 남의 말에 쉽게 마음이 흔들린다.\"",
    options: [
      "다른 사람의 꼬임이나 말을 쉽게 믿고 흔들린다.",
      "신체 부위인 귀의 두께가 매우 얇고 가볍다.",
      "청력이 약해서 남의 말을 잘 듣지 못한다.",
      "작은 소리도 잘 들을 만큼 귀가 매우 예민하다."
    ],
    answerIndex: 0,
    explanation: "'귀가 얇다'는 주관이 뚜렷하지 않아 남의 말이나 꼬임에 쉽게 넘어가고 마음이 쏠린다는 뜻입니다."
  },
  {
    id: 3,
    idiom: "손을 씻다",
    question: "다음 문장에서 <span class='highlight-idiom'>'손을 씻다'</span>의 바른 뜻은 무엇일까요?<br><br>\"그는 나쁜 행실에서 <strong>손을 씻고</strong> 새로운 사람이 되었다.\"",
    options: [
      "외출 후 돌아와서 비누로 손의 먼지를 씻다.",
      "따뜻한 물에 손을 담그고 휴식을 취하다.",
      "이전에 하던 나쁜 일이나 나쁜 관계를 완전히 끊다.",
      "새로운 일이나 공부를 시작하기 전 준비를 하다."
    ],
    answerIndex: 2,
    explanation: "'손을 씻다'는 부정적인 일, 나쁜 행실, 또는 부정직한 관계를 완전히 끊고 그만둔다는 뜻입니다."
  },
  {
    id: 4,
    idiom: "입이 가볍다",
    question: "다음 문장에서 <span class='highlight-idiom'>'입이 가볍다'</span>의 바른 뜻은 무엇일까요?<br><br>\"동호는 <strong>입이 가벼우니</strong> 비밀을 말할 때 조심해야 한다.\"",
    options: [
      "말할 때 목소리가 매우 맑고 청아하다.",
      "비밀을 지키지 못하고 남에게 쉽게 말해 버린다.",
      "음식을 많이 먹지 않고 조금만 먹는다.",
      "상대방에게 말을 정중하고 예의 바르게 잘한다."
    ],
    answerIndex: 1,
    explanation: "'입이 가볍다'는 비밀이나 신중해야 할 이야기를 참지 못하고 다른 사람에게 쉽게 퍼뜨린다는 뜻입니다."
  },
  {
    id: 5,
    idiom: "눈길을 끌다",
    question: "다음 문장에서 <span class='highlight-idiom'>'눈길을 끌다'</span>의 바른 뜻은 무엇일까요?<br><br>\"새로 나온 화려한 학용품이 아이들의 <strong>눈길을 끌었다</strong>.\"",
    options: [
      "눈으로 다른 사람의 손을 잡아당기다.",
      "눈을 감은 채로 길을 걷다.",
      "사람들의 시선이나 주의, 관심을 사다.",
      "눈이 많이 쌓인 길에서 썰매를 끌다."
    ],
    answerIndex: 2,
    explanation: "'눈길을 끌다'는 사람들의 시선이나 마음, 관심을 자극하여 모으다라는 뜻입니다."
  }
];

// 2. 상태 변수
let currentStep = 0;
const totalSteps = quizData.length;
let userAnswers = new Array(totalSteps).fill(null);

// 3. DOM 요소 참조
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');

const startBtn = document.getElementById('start-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');

const progressIndicator = document.getElementById('progress-indicator');
const progressBarFill = document.getElementById('progress-bar-fill');

const questionNum = document.getElementById('question-num');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');

const finalScore = document.getElementById('final-score');
const resultEmoji = document.getElementById('result-emoji');
const resultMsg = document.getElementById('result-msg');
const reviewContainer = document.getElementById('review-container');

// 4. 이벤트 리스너 등록
startBtn.addEventListener('click', startQuiz);
prevBtn.addEventListener('click', goToPrevQuestion);
nextBtn.addEventListener('click', handleNextOrCreateSubmit);
restartBtn.addEventListener('click', resetQuiz);

// 5. 퀴즈 시작 함수
function startQuiz() {
  currentStep = 0;
  userAnswers.fill(null);
  
  startScreen.classList.remove('active');
  resultScreen.classList.remove('active');
  quizScreen.classList.add('active');
  
  renderQuestion();
}

// 6. 문제 출력 함수
function renderQuestion() {
  const currentQ = quizData[currentStep];

  // 진행 상태 업데이트
  progressIndicator.textContent = `문제 ${currentStep + 1} / ${totalSteps}`;
  const progressPercent = ((currentStep + 1) / totalSteps) * 100;
  progressBarFill.style.width = `${progressPercent}%`;

  // 질문 번호 및 내용
  questionNum.textContent = `Q${currentStep + 1}. [관용표현: ${currentQ.idiom}]`;
  questionText.innerHTML = currentQ.question;

  // 옵션 리스트 생성
  optionsContainer.innerHTML = '';
  currentQ.options.forEach((optText, index) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'option-btn';
    if (userAnswers[currentStep] === index) {
      btn.classList.add('selected');
    }

    const numberBadge = document.createElement('span');
    numberBadge.className = 'option-number';
    numberBadge.textContent = index + 1;

    const textSpan = document.createElement('span');
    textSpan.className = 'option-text';
    textSpan.textContent = optText;

    btn.appendChild(numberBadge);
    btn.appendChild(textSpan);

    btn.addEventListener('click', () => selectOption(index));
    optionsContainer.appendChild(btn);
  });

  // 버튼 상태제어
  prevBtn.disabled = currentStep === 0;

  if (currentStep === totalSteps - 1) {
    nextBtn.textContent = '최종 제출하기 🏆';
  } else {
    nextBtn.textContent = '다음 문제 ▶';
  }

  // 현재 답 선택 여부에 따른 다음 버튼 활성화
  nextBtn.disabled = userAnswers[currentStep] === null;
}

// 7. 보기 선택 처리
function selectOption(index) {
  userAnswers[currentStep] = index;
  renderQuestion();
}

// 8. 이전 문제 이동
function goToPrevQuestion() {
  if (currentStep > 0) {
    currentStep--;
    renderQuestion();
  }
}

// 9. 다음 문제 이동 또는 제출
function handleNextOrCreateSubmit() {
  if (userAnswers[currentStep] === null) return;

  if (currentStep < totalSteps - 1) {
    currentStep++;
    renderQuestion();
  } else {
    submitQuiz();
  }
}

// 10. 퀴즈 제출 및 점수 계산
function submitQuiz() {
  quizScreen.classList.remove('active');
  resultScreen.classList.add('active');

  let correctCount = 0;
  quizData.forEach((q, idx) => {
    if (userAnswers[idx] === q.answerIndex) {
      correctCount++;
    }
  });

  const score = (correctCount / totalSteps) * 100;
  finalScore.textContent = score;

  // 점수에 따른 메시지 및 이모지 설정
  if (score === 100) {
    resultEmoji.textContent = '👑🎉';
    resultMsg.textContent = '대단해요! 100점 만점! 관용표현 최고 박사님입니다!';
  } else if (score >= 80) {
    resultEmoji.textContent = '🌟👍';
    resultMsg.textContent = '우수한 성적이에요! 조금만 더 하면 만점 문제없어요!';
  } else if (score >= 60) {
    resultEmoji.textContent = '😃💪';
    resultMsg.textContent = '잘하셨어요! 아래 오답노트를 읽어보고 복습해보세요!';
  } else {
    resultEmoji.textContent = '🌱📖';
    resultMsg.textContent = '다시 한 번 도전해서 관용표현의 뜻을 완성해보세요!';
  }

  // 오답 노트 및 문제 결과 렌더링
  renderReviewSection();
}

// 11. 오답 노트 및 결과 상세 출력
function renderReviewSection() {
  reviewContainer.innerHTML = '';

  let wrongAnswersExist = false;

  quizData.forEach((q, idx) => {
    const isCorrect = userAnswers[idx] === q.answerIndex;
    const userSelectedText = q.options[userAnswers[idx]];
    const correctText = q.options[q.answerIndex];

    const card = document.createElement('div');
    card.className = `review-card ${isCorrect ? 'correct' : ''}`;

    if (!isCorrect) wrongAnswersExist = true;

    card.innerHTML = `
      <div class="review-q-num">${isCorrect ? '⭕ 정답' : '❌ 틀림'} - 문제 ${idx + 1} [관용표현: ${q.idiom}]</div>
      <div class="review-q-text">${q.idiom}</div>
      <div class="review-ans-info">
        ${!isCorrect ? `<div><span class="user-ans">내가 선택한 답:</span> ${userAnswers[idx] + 1}번 - ${userSelectedText}</div>` : ''}
        <div><span class="correct-ans">정답:</span> ${q.answerIndex + 1}번 - ${correctText}</div>
        <div class="ans-explanation">💡 <strong>관용표현 뜻풀이:</strong> ${q.explanation}</div>
      </div>
    `;

    reviewContainer.appendChild(card);
  });
}

// 12. 퀴즈 재시작
function resetQuiz() {
  resultScreen.classList.remove('active');
  startScreen.classList.add('active');
}
