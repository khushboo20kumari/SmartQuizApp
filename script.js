
const quizData = [
    {
      question: "What does HTML stand for?",
      options: ["HyperText Markup Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language", "Hyperlinking Text Management Language"],
      answer: "HyperText Markup Language"
    },
    {
      question: "Which language is used for styling web pages?",
      options: ["HTML", "CSS", "Python", "Java"],
      answer: "CSS"
    },
  
  ];
  
  let currentQuestion = 0;
  let score = 0;
  let selectedAnswer = "";
  
  const questionEl = document.getElementById("question");
  const optionsEl = document.getElementById("options");
  const feedback = document.getElementById("feedback");
  const saveBtn = document.getElementById("save-btn");
  
  function loadQuestion() {
    const q = quizData[currentQuestion];
    questionEl.textContent = `${currentQuestion + 1}. ${q.question}`;
    optionsEl.innerHTML = "";
  
    q.options.forEach(option => {
      const button = document.createElement("button");
      button.textContent = option;
      button.classList.add("option-btn");
      button.addEventListener("click", () => selectAnswer(button, option));
      optionsEl.appendChild(button);
    });
  
    feedback.textContent = "";
    saveBtn.disabled = true;
  }
  
  function selectAnswer(button, answer) {
    const buttons = document.querySelectorAll(".option-btn");
    buttons.forEach(btn => btn.style.backgroundColor = "");
  
    button.style.backgroundColor = "#d0e0ff";
    selectedAnswer = answer;
    saveBtn.disabled = false;
  }
  
  saveBtn.addEventListener("click", () => {
    const correct = quizData[currentQuestion].answer;
    if (selectedAnswer === correct) {
      score++;
      feedback.textContent = "✅ Correct Answer! Congratulations!";
      feedback.style.color = "green";
    } else {
      feedback.textContent = `❌ Wrong! Correct answer is "${correct}".`;
      feedback.style.color = "red";
    }
  
    setTimeout(() => {
      currentQuestion++;
      if (currentQuestion < quizData.length) {
        loadQuestion();
      } else {
        localStorage.setItem("quizScore", score);
        localStorage.setItem("quizTotal", quizData.length);
        window.location.href = "results.html";
      }
    }, 1000);
  });
  
  loadQuestion();
  