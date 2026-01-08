/* ===============================
   LANGUAGE SETUP
================================ */
let lang = localStorage.getItem("lang") || "en";

/* ===============================
   QUESTIONS (BILINGUAL)
================================ */
let questions = [
  {
    en: {
      q: "What is data?",
      options: [
        "Processed meaningful facts",
        "Raw facts and figures",
        "Final report"
      ]
    },
    si: {
      q: "දත්ත (Data) යනු කුමක්ද?",
      options: [
        "අර්ථවත් ලෙස සැකසූ තොරතුරු",
        "අමු දත්ත හා අංක",
        "අවසාන වාර්තාව"
      ]
    },
    answer: 1
  },
  {
    en: {
      q: "What is information?",
      options: [
        "Unprocessed data",
        "Random numbers",
        "Processed meaningful data"
      ]
    },
    si: {
      q: "තොරතුරු (Information) යනු කුමක්ද?",
      options: [
        "සැකසූ නැති දත්ත",
        "අහඹු අංක",
        "අර්ථවත් ලෙස සැකසූ දත්ත"
      ]
    },
    answer: 2
  },
  {
    en: {
      q: "Marks list before calculating average is?",
      options: [
        "Information",
        "Data",
        "Knowledge"
      ]
    },
    si: {
      q: "සාමාන්‍යය ගණනය කිරීමට පෙර ලකුණු ලැයිස්තුව කුමක්ද?",
      options: [
        "තොරතුරු",
        "දත්ත",
        "දැනුම"
      ]
    },
    answer: 1
  },
  {
    en: {
      q: "Which one is INFORMATION?",
      options: [
        "80, 75, 90",
        "Marks list",
        "Average = 82"
      ]
    },
    si: {
      q: "තොරතුරු (Information) වන එක කුමක්ද?",
      options: [
        "80, 75, 90",
        "ලකුණු ලැයිස්තුව",
        "සාමාන්‍යය = 82"
      ]
    },
    answer: 2
  }
];

/* ===============================
   VARIABLES
================================ */
let index = 0;
let score = 0;
let points = 0;

let student = localStorage.getItem("studentName");
let phone = localStorage.getItem("studentPhone");

if (!student || !phone) {
  window.location.href = "index.html";
}

/* ===============================
   SHOW QUESTION
================================ */
showQuestion();

function showQuestion() {
  let q = questions[index][lang];

  document.getElementById("question").innerText = q.q;

  let html = "";
  q.options.forEach((opt, i) => {
    html += `<button onclick="answer(${i})">${opt}</button>`;
  });

  document.getElementById("options").innerHTML = html;

  document.getElementById("progress").innerText =
    `Question ${index + 1} of ${questions.length}`;
}

/* ===============================
   ANSWER CHECK
================================ */
function answer(selected) {
  if (selected === questions[index].answer) {
    score++;
    points += 2;
  }

  index++;

  if (index < questions.length) {
    showQuestion();
  } else {
    finishLesson();
  }
}

/* ===============================
   FINISH LESSON
================================ */
function finishLesson() {
  let totalPoints = localStorage.getItem("totalPoints");
  totalPoints = totalPoints ? parseInt(totalPoints) : 0;
  totalPoints += points;

  localStorage.setItem("totalPoints", totalPoints);
  localStorage.setItem("lesson1Score", score);

  if (score >= 3) {
    localStorage.setItem("lesson1Passed", "yes");
    alert(
      student +
      " ✔ PASSED Lesson 1\nScore: " +
      score +
      "/" +
      questions.length +
      "\nPoints: " +
      points
    );
  } else {
    alert(
      student +
      " ✖ Try again\nScore: " +
      score +
      "/" +
      questions.length +
      "\nPoints: " +
      points
    );
  }

  window.location.href = "menu.html";
}

/* ===============================
   LANGUAGE TOGGLE
================================ */
function toggleLang() {
  lang = lang === "en" ? "si" : "en";
  localStorage.setItem("lang", lang);
  showQuestion();
}
