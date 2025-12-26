function signup() {
let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let password = document.getElementById("password").value;


if (name === "" || email === "" || password === "") {
alert("All fields are required");
return;
}


let user = { name, email, password };
localStorage.setItem("user", JSON.stringify(user));
alert("Signup successful");
window.location.href = "login.html";
}


function login() {
let email = document.getElementById("loginEmail").value;
let password = document.getElementById("loginPassword").value;


let storedUser = JSON.parse(localStorage.getItem("user"));


if (!storedUser) {
alert("No account found");
return;
}


if (email === storedUser.email && password === storedUser.password) {
localStorage.setItem("loggedIn", true);
window.location.href = "home.html";
} else {
alert("Invalid credentials. If you are a new user create an account first.");
}
}


function checkLogin() {
let loggedIn = localStorage.getItem("loggedIn");
let user = JSON.parse(localStorage.getItem("user"));


if (!loggedIn) {
window.location.href = "login.html";
} else {
document.getElementById("username").innerText = user.name;
}
}


function logout() {
localStorage.removeItem("loggedIn");
window.location.href = "login.html";
}

