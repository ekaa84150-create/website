// Credential hardcode
const validUsername = "luizzz";
const validPassword = "rahasia123";

// Login function
function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const output = document.getElementById("loginOutput");

    if(username === validUsername && password === validPassword) {
        sessionStorage.setItem("isLoggedIn", "true");
        output.style.color = "green";
        output.textContent = "Login berhasil! Redirecting...";
        setTimeout(() => window.location.href = "index.html", 1000);
    } else {
        output.style.color = "red";
        output.textContent = "Username atau password salah!";
    }
}

// Block login page jika sudah login
window.onload = function() {
    if(sessionStorage.getItem("isLoggedIn") === "true") {
        window.location.href = "index.html";
    }
}