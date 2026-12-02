const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    const message = document.getElementById("message");

    if (password !== confirmPassword) {

        message.textContent = "Passwords do not match.";
        message.style.color = "red";

        return;
    }

    const user = {
        name: name,
        email: email,
        password: password
    };

    localStorage.setItem("ultimateUser", JSON.stringify(user));

    message.textContent = "Account created successfully!";
    message.style.color = "green";

    setTimeout(function() {

        window.location.href = "login.html";

    }, 1000);

});