
const passwordInput = document.getElementById("password");
const checkButton = document.getElementById("checkBtn");
const result = document.getElementById("result");

checkButton.addEventListener("click", function () {

    const password = passwordInput.value;

    if (password.length === 0) {
        result.textContent = "Please enter a password";
        result.style.color = "orange";
        return;
    }

    let score = 0;

    if (password.length >= 8) {
        score++;
    }

    if (/[A-Z]/.test(password)) {
        score++;
    }

    if (/[a-z]/.test(password)) {
        score++;
    }

    if (/[0-9]/.test(password)) {
        score++;
    }

    if (/[^A-Za-z0-9]/.test(password)) {
        score++;
    }

    if (score <= 2) {
        result.textContent = "Weak Password";
        result.style.color = "#ff5555";
    } 
    else if (score <= 4) {
        result.textContent = "Medium Password";
        result.style.color = "orange";
    } 
    else {
        result.textContent = "Strong Password";
        result.style.color = "#00ff99";
    }

});
