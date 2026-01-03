const form = document.getElementById("registrationForm");

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePhone(phone) {
    const phoneRegex = /^\d{10}$/;
    return phoneRegex.test(phone);
}

form.addEventListener("submit", function (e) {
    e.preventDefault();
    
    const firstName = document.getElementById("firstname").value.trim();
    const lastName = document.getElementById("lastname").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const dob = document.getElementById("dob").value;
    const gender = document.querySelector('input[name="gender"]:checked');

    if (!firstName || !lastName) {
        alert("Please enter your name!");
        return;
    }

    if (!validateEmail(email)) {
        alert("Please enter a valid email address!");
        return;
    }

    if (!validatePhone(phone)) {
        alert("Please enter a valid 10-digit phone number!");
        return;
    }

    if (!dob) {
        alert("Please enter your date of birth!");
        return;
    }

    if (!gender) {
        alert("Please select your gender!");
        return;
    }

    alert("Registration successful!");
});