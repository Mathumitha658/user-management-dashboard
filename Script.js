const addUserBtn = document.getElementById("addUserBtn");
const showUsersBtn = document.getElementById("showUsersBtn");
const dashboard = document.getElementById("dashboard");
const userForm = document.getElementById("userForm");
const saveUserBtn = document.getElementById("saveUserBtn");

const tableBox = document.getElementById("tableBox");
const tableBody = document.getElementById("tableBody");
const backBtn = document.getElementById("backBtn");

let users = [];

// Show Add User Form
addUserBtn.onclick = () => {
  userForm.classList.toggle("d-none");
};

// Save User
saveUserBtn.onclick = () => {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const role = document.getElementById("role").value.trim();
  const dept = document.getElementById("dept").value.trim();
  const status = document.getElementById("status").value;
  const doj = document.getElementById("doj").value;

  if(!name || !email || !phone || !role || !dept || !status || !doj){
    alert("Please fill all fields!");
    return;
  }

  users.push({name, email, phone, role, department: dept, status, doj});
  alert("User saved successfully!");
  
  // Clear form
  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("phone").value = "";
  document.getElementById("role").value = "";
  document.getElementById("dept").value = "";
  document.getElementById("status").value = "";
  document.getElementById("doj").value = "";

  userForm.classList.add("d-none"); // hide form
};

// Show Users Table
showUsersBtn.onclick = () => {
  dashboard.classList.add("d-none"); // hide dashboard
  tableBox.classList.remove("d-none"); // show table
  renderTable();
};

// Back to Dashboard
backBtn.onclick = () => {
  tableBox.classList.add("d-none");
  dashboard.classList.remove("d-none");
};

// Render Table Function
function renderTable() {
  tableBody.innerHTML = "";
  if(users.length === 0){
    tableBody.innerHTML = `<tr><td colspan="7">No users saved yet</td></tr>`;
    return;
  }

  users.forEach(u => {
    tableBody.innerHTML += `
      <tr>
        <td>${u.name}</td>
        <td>${u.email}</td>
        <td>${u.phone}</td>
        <td>${u.role}</td>
        <td>${u.department}</td>
        <td>${u.status}</td>
        <td>${u.doj}</td>
      </tr>
    `;
  });
}
