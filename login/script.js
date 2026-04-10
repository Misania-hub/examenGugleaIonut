function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;
    let message = document.getElementById("message");

    if (user === "admin" && pass === "password") {
        message.style.color = "green";
        message.innerText = "Autentificare reușită!";
    } else {
        message.style.color = "red";
        message.innerText = "Date incorecte!";
    }
}