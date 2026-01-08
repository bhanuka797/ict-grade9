function startApp() {
  let name = document.getElementById("name").value.trim();
  let phone = document.getElementById("phone").value.trim();
  let grade = document.getElementById("grade").value;

  if (name === "" || phone === "" || grade === "") {
    document.getElementById("error").innerText =
      "Please fill all fields";
    return;
  }

  if (phone.length < 10) {
    document.getElementById("error").innerText =
      "Enter a valid phone number";
    return;
  }

  // Save student data (offline safe)
  localStorage.setItem("studentName", name);
  localStorage.setItem("studentPhone", phone);
  localStorage.setItem("studentGrade", grade);

  window.location.href = "menu.html";
}
