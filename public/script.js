const apiUrl = "http://localhost:3000/students";

// Load students when page opens
window.onload = loadStudents;

// Add student
async function addStudent() {
  const name = document.getElementById("name").value;
  const age = document.getElementById("age").value;
  const department = document.getElementById("department").value;

  if (!name || !age || !department) {
    alert("Fill all fields");
    return;
  }

  await fetch(apiUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name, age, department }),
  });

  document.getElementById("name").value = "";
  document.getElementById("age").value = "";
  document.getElementById("department").value = "";

  loadStudents();
}

// Get students
async function loadStudents() {
  const res = await fetch(apiUrl);
  const students = await res.json();

  const list = document.getElementById("students");
  list.innerHTML = "";

  students.forEach((s) => {
    const li = document.createElement("li");
    li.innerText = `${s.name} (${s.age}) - ${s.department}`;
    list.appendChild(li);
  });
}