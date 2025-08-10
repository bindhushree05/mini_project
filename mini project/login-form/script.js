document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let username = document.getElementById("username");
    let password = document.getElementById("password");
    let feedback = document.getElementById("feedback");

    let valid = true;

    // Username validation
    if (username.value.trim() === "") {
        setError(username, "Username cannot be empty");
        valid = false;
    } else {
        clearError(username);
    }

    // Password validation
    if (password.value.trim() === "") {
        setError(password, "Password cannot be empty");
        valid = false;
    } else {
        clearError(password);
    }

    // If inputs are valid, always redirect to success page
    if (valid) {
        feedback.style.color = "green";
        feedback.textContent = "Login successful!";
        setTimeout(() => {
            window.location.href = "success.html";
        }, 500);
    }
});

// Show error message
function setError(input, message) {
    let errorMsg = input.nextElementSibling;
    errorMsg.textContent = message;
    errorMsg.style.display = "block";
    input.style.borderColor = "red";
}

// Clear error message
function clearError(input) {
    let errorMsg = input.nextElementSibling;
    errorMsg.textContent = "";
    errorMsg.style.display = "none";
    input.style.borderColor = "#ccc";
}
