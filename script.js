const form = document.getElementById("regForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    let valid = true;

    valid &= checkLength("name", 3, "Name must be at least 3 characters");
    valid &= checkEmail("email");
    valid &= checkLength("password", 6, "Password must be at least 6 characters");
    valid &= checkMobile("mobile");

    if (valid) {
        alert("Registration successful for Tejas Dandwate!");
        form.reset();
    }
});

function showError(id, message) {
    const input = document.getElementById(id);
    input.nextElementSibling.textContent = message;
}

function clearError(id) {
    const input = document.getElementById(id);
    input.nextElementSibling.textContent = "";
}

function checkLength(id, min, message) {
    const value = document.getElementById(id).value.trim();
    if (value.length < min) {
        showError(id, message);
        return false;
    }
    clearError(id);
    return true;
}

function checkEmail(id) {
    const value = document.getElementById(id).value.trim();
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!pattern.test(value)) {
        showError(id, "Enter valid email");
        return false;
    }
    clearError(id);
    return true;
}

function checkMobile(id) {
    const value = document.getElementById(id).value.trim();

    if (!/^\d{10}$/.test(value)) {
        showError(id, "Enter valid 10-digit mobile");
        return false;
    }
    clearError(id);
    return true;
}