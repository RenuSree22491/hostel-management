const API_URL = "https://hostel-management-production-a046.up.railway.app";

// Load students when page loads
window.onload = getStudents;

function addStudent() {
  const name = document.getElementById("name").value;
  const age = document.getElementById("age").value;
  const department = document.getElementById("department").value;

  fetch(`${API_URL}/students`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: name,
      age: age,
      department: department,
    }),
  })
    .then((res) => res.json())
    .then(() => {
      getStudents();
      document.getElementById("name").value = "";
      document.getElementById("age").value = "";
      document.getElementById("department").value = "";
    })
    .catch((err) => console.error(err));
}

function getStudents() {
  fetch(`${API_URL}/students`)
    .then((res) => res.json())
    .then((data) => {
      const list = document.getElementById("students");
      list.innerHTML = "";

      data.forEach((student) => {
        const li = document.createElement("li");
        li.textContent = `${student.name} - ${student.age} - ${student.department}`;
        list.appendChild(li);
      });
    })
    .catch((err) => console.error(err));
}
