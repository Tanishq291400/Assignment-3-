document.getElementById('registrationForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // Clear previous messages
    document.getElementById('successMsg').textContent = "";
    document.getElementById('usernameError').textContent = "";
    document.getElementById('emailError').textContent = "";
    document.getElementById('phoneError').textContent = "";
    document.getElementById('passwordError').textContent = "";
    document.getElementById('confirmPasswordError').textContent = "";

    // Fetch form values
    let username = document.getElementById('username').value.trim();
    let email = document.getElementById('email').value.trim();
    let phone = document.getElementById('phone').value.trim();
    let password = document.getElementById('password').value.trim();
    let confirmPassword = document.getElementById('confirmPassword').value.trim();

    let valid = true;

    // Username validation
    if (username === "") {
        document.getElementById('usernameError').textContent = "Username cannot be empty.";
        valid = false;
    }

    // Email validation
    let emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z]{3}\.[a-zA-Z]{2,3}$/;
    if (!emailPattern.test(email)) {
        document.getElementById('emailError').textContent = "Invalid email format.";
        valid = false;
    }

    // Phone validation
    let phonePattern = /^\d{10}$/;
    if (!phonePattern.test(phone)) {
        document.getElementById('phoneError').textContent = "Phone number must be 10 digits.";
        valid = false;
    }

    // Password validation
    let passwordPattern = /^(?=.*[A-Z])(?=.*\d)(?=.*[&$#@]).{7,}$/;
    if (!passwordPattern.test(password)) {
        document.getElementById('passwordError').textContent = "Password must be at least 7 characters, contain one capital letter, one digit, and one special character (&,$,#,@).";
        valid = false;
    }

    // Confirm password
    if (password !== confirmPassword) {
        document.getElementById('confirmPasswordError').textContent = "Passwords do not match.";
        valid = false;
    }

    // If all validations pass
    if (valid) {
        document.getElementById('successMsg').textContent = "Registration successful! Welcome, " + username + "!";
        // Optionally, clear form fields
        document.getElementById('registrationForm').reset();
    }
});
