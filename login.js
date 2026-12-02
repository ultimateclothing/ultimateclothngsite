const loginForm = document.getElementById("loginForm");
const password = document.getElementById("password");
const showPassword = document.getElementById("showPassword");
const message = document.getElementById("message");


// SHOW / HIDE PASSWORD
showPassword.addEventListener("click", function () {

    if (password.type === "password") {
        password.type = "text";
        showPassword.textContent = "🙈";
    } else {
        password.type = "password";
        showPassword.textContent = "👁";
    }

});


// LOGIN
loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const email = document.getElementById("email").value;
    const userPassword = password.value;

    const savedUser = JSON.parse(
        localStorage.getItem("ultimateUser")
    );

    if (
        savedUser &&
        email === savedUser.email &&
        userPassword === savedUser.password
    ) {

        message.textContent = "Login successful!";
        message.style.color = "green";

        setTimeout(function () {

            window.location.href = "PRESENTATION 2.html";

        }, 1000);

    } else {

        message.textContent = "Incorrect email or password.";
        message.style.color = "red";

    }

});