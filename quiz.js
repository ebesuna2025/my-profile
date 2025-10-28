const quizData = [
  {
    question: "はせがわさんが住んでいる場所は？",
    options: ["東京都", "大阪府", "北海道江別市", "福岡県"],
    answer: 2
  },
  {
    question: "はせがわさんの年齢は？",
    options: ["4歳", "60歳くらい", "100歳", "250歳"],
    answer: 1
  },
  {
    question: "はせがわさんの趣味は？",
    options: ["読書", "料理", "スポーツ観戦", "映画鑑賞"],
    answer: 2
  },
  {
    question: "はせがわさんの好きなたべものは？",
    options: ["カレーライス", "ポテトサラダ", "ラーメン", "お寿司"],
    answer: 1
  }
];

function startQuiz() {
  const container = document.getElementById("quiz-container");
  container.innerHTML = "";
  quizData.forEach((q, index) => {
    const div = document.createElement("div");
    div.innerHTML = `<p>${q.question}</p>`;
    q.options.forEach((opt, i) => {
      div.innerHTML += `<label><input type="radio" name="q${index}" value="${i}"> ${opt}</label><br>`;
    });
    container.appendChild(div);
  });

  const submitBtn = document.createElement("button");
  submitBtn.textContent = "答え合わせ";
  submitBtn.onclick = checkAnswers;
  container.appendChild(submitBtn);
}

function checkAnswers() {
  let score = 0;
  quizData.forEach((q, index) => {
    const selected = document.querySelector(`input[name="q${index}"]:checked`);
    if (selected && parseInt(selected.value) === q.answer) {
      score++;
    }
  });
  alert(`あなたの正解数は ${score} / ${quizData.length} です！`);

}

