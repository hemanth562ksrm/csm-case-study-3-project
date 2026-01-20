// ---------- SIGNUP ----------
function signup() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let pass = document.getElementById("password").value;
  let cpass = document.getElementById("cpassword").value;
  let phone = document.getElementById("phone").value;

  if (!name || !email || !pass || !cpass || !phone) {
    alert("All fields are required");
    return;
  }

  if (pass !== cpass) {
    alert("Passwords do not match");
    return;
  }

  let user = { name, email, pass, phone };
  localStorage.setItem("user", JSON.stringify(user));
  alert("Signup successful!");
  window.location.href = "login.html";
}

// ---------- LOGIN ----------
function login() {
  let email = document.getElementById("email").value;
  let pass = document.getElementById("password").value;
  let user = JSON.parse(localStorage.getItem("user"));

  if (!user || email !== user.email || pass !== user.pass) {
    alert("Invalid login details");
    return;
  }

  localStorage.setItem("loggedIn", "true");
  alert("Login successful!");
  window.location.href = "index.html";
}

// ---------- LOGOUT ----------
function logout() {
  localStorage.removeItem("loggedIn");
  alert("Logged out");
  window.location.href = "login.html";
}

// ---------- APPOINTMENT ----------
function bookAppointment() {
  let doctor = document.getElementById("doctor").value;
  let date = document.getElementById("date").value;
  let reason = document.getElementById("reason").value;

  if (!doctor || !date || !reason) {
    alert("Fill all fields");
    return;
  }

  let appointments = JSON.parse(localStorage.getItem("appointments")) || [];
  appointments.push({ doctor, date, reason });
  localStorage.setItem("appointments", JSON.stringify(appointments));

  alert("Appointment booked!");
  displayAppointments();
}

// ---------- DISPLAY APPOINTMENTS ----------
function displayAppointments() {
  let table = document.getElementById("appointmentsTable");
  if (!table) return;

  table.innerHTML = "";
  let appointments = JSON.parse(localStorage.getItem("appointments")) || [];

  appointments.forEach((a, index) => {
    table.innerHTML += `
      <tr>
        <td>${a.doctor}</td>
        <td>${a.date}</td>
        <td>${a.reason}</td>
        <td><button onclick="cancel(${index})">Cancel</button></td>
      </tr>
    `;
  });
}

function cancel(index) {
  let appointments = JSON.parse(localStorage.getItem("appointments"));
  appointments.splice(index, 1);
  localStorage.setItem("appointments", JSON.stringify(appointments));
  displayAppointments();
}
