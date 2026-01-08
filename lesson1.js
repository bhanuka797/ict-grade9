/*******************************
 ICT Grade 9 – Lesson 1 Script
 Data vs Information
 Author: Bhanuka Hewawasam
********************************/

/* 🔗 GOOGLE SHEET WEB APP URL */
const API_URL = "https://script.google.com/macros/s/AKfycbw2yYAKFI2lFvA_eu7-gKCsQK7ZfqrrSHK39qE-fRknccfOl7XqfY7deq_jD4KCsMJaSw/exec";

/* ---------------------------
   QUESTIONS
----------------------------*/
let questions = [
  {
    q: {
      en: "What is data?",
      si: "දත්ත කියන්නේ මොනවාද?"
    },
    options: [
      { en: "Processed meaningful facts", si: "සකස් කරන ලද වැදගත් තොරතුරු" },
      { en: "Raw facts and figures", si: "අමු දත්ත සහ අංක" },
      { en: "Final report", si: "අවසාන වාර්තාව" }
    ],
    answer: 1
  },
  {
    q: {
      en: "What is information?",
      si: "තොරතුරු කියන්නේ මොනවාද?"
    },
    options: [
      { en: "Random numbers", si: "අහඹු අංක" },
      { en: "Unprocessed data", si: "සකස් නොකළ දත්ත" },
      { en: "Processed meaningful data", si: "සකස් කළ වැදගත් දත්ත" }
    ],
    answer: 2
  },
  {
    q: {
      en: "Which is an example of data?",
      si: "දත්ත සඳහා උදාහරණයක් කුමක්ද?"
    },
    options: [
      { en: "Exam result sheet", si: "විභාග ප්‍රතිඵල වාර්තාව" },
      { en: "Marks: 45, 67, 80", si: "ලකුණු: 45, 67, 80" },
      { en: "Student report", si: "ශිෂ්‍ය වාර්තාව" }
    ],
    answer: 1
  },
  {
    q: {
      en: "Information is used for?",
      si: "තොරතුරු භාවිතා කරන්නේ?"
    },
    options: [
      { en: "Decision making", si: "තීරණ ගැනීම සඳහා" },
      { en: "Typing numbers", si: "අංක ටයිප් කිරීමට" },
      { en: "Storing data only", si: "දත්ත ගබඩා කිරීම පමණක්" }
    ],
    answer: 0
  },
  {
    q: {
      en: "Data becomes information when?",
      si: "දත්ත තොරතුරු වන්නේ කවදාද?"
    },
    options: [
      { en: "It is deleted", si: "එය මකා දැමූ විට" },
      { en: "It is processed", si: "එය සකස් කළ විට" },
      { en: "It is random", si: "එය අහඹු වූ විට" }
    ],
    answer: 1
  }
];

/* ---------------------------
   VARIABLES
----------------------------*/
let index = 0;
let score = 0;
let points = 0;
let lang = localStorage.getItem("lang") || "en";

/* ---------------------------
   LOAD QUESTION
----------------------------*/
function showQuestion() {
  let q = questions[index];
  document.getElementById("question").innerText = q.q[lang];

  let optionsBox = document.getElementById("options");
  optionsBox.innerHTML = "";

  q.options.forEach((opt, i) => {
    let btn = document.createElement("button");
    btn.className = "option";
    btn.innerText = opt[lang];
    btn.onclick = () => checkAnswer(i);
    optionsBox.appendChild(btn);
  });

  document.getElementById("count").innerText =
    "Question " + (index + 1) + " of " + questions.length;
}

/* ---------------------------
   CHECK ANSWER
----------------------------*/
function checkAnswer(selected) {
  if (selected === questions[index].answer) {
    score++;
    points += 10;
  }

  index++;
  if (index < questions.length) {
    showQuestion();
  } else {
    finishLesson();
  }
}

/* ---------------------------
   FINISH LESSON
----------------------------*/
function finishLesson() {
  let student = localStorage.getItem("studentName") || "Student";
  let phone = localStorage.getItem("studentPhone") || "";

  /* SAVE TO GOOGLE SHEET */
  fetch(API_URL, {
    method: "POST",
    body: JSON.stringify({
      name: student,
      phone: phone,
      lesson: "Lesson 1 – Data vs Information",
      score: score + "/" + questions.length,
      points: points
    })
  });

  if (score >= 3) {
    localStorage.setItem("lesson1Passed", "yes");
    alert(
      "🎉 PASSED!\n" +
      "Score: " + score + "/" + questions.length +
      "\nPoints: " + points
    );
  } else {
    alert(
      "❌ Try again\n" +
      "Score: " + score + "/" + questions.length +
      "\n(Need at least 3 correct)"
    );
  }

  window.location.href = "menu.html";
}

/* ---------------------------
   LANGUAGE TOGGLE
----------------------------*/
function toggleLang() {
  lang = lang === "en" ? "si" : "en";
  localStorage.setItem("lang", lang);
  showQuestion();
}

/* ---------------------------
   START
----------------------------*/
window.onload = showQuestion;

