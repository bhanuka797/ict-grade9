let name = localStorage.getItem("studentName");
let phone = localStorage.getItem("studentPhone");

if (!name || !phone) {
  window.location.href = "index.html";
}

document.getElementById("student").innerText =
  "Student: " + name + " (" + phone + ")";

function openLesson(lesson) {
  alert("Lesson " + lesson + " coming soon!");
}
