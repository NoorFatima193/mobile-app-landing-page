// ======================================================
// NAVBAR SCROLL EFFECT (BLUE THEME FIXED)
// ======================================================
window.addEventListener("scroll", function () {
    let nav = document.querySelector(".navbar");

    if (nav) {
        if (window.scrollY > 50) {
            nav.style.backgroundColor = "#357abd"; // darker blue on scroll
        } else {
            nav.style.backgroundColor = "#4a90e2"; // main blue
        }
    }
});

// ======================================================
// DOWNLOAD BUTTON
// ======================================================
function downloadApp() {
    alert("Download Started Successfully 🚀");
}

// ======================================================
// PAGE LOAD MESSAGE
// ======================================================
function showMessage() {
    console.log("Mobile App Landing Page Loaded 🚀");
}

// ======================================================
// LOGIN VALIDATION
// ======================================================
function validateLogin() {
    let email = document.getElementById("email");
    let password = document.getElementById("password");

    if (!email || !password) {
        alert("Input fields not found ❌");
        return false;
    }

    if (email.value.trim() === "" || password.value.trim() === "") {
        alert("Please fill all fields ❌");
        return false;
    }

    alert("Login Successful ✅");
    return true;
}

// ======================================================
// SIGNUP VALIDATION
// ======================================================
function validateSignup() {
    let name = document.getElementById("name");
    let email = document.getElementById("loginEmail");
    let password = document.getElementById("loginPassword");
    let confirmPassword = document.getElementById("confirmPassword");

    if (!name || !email || !password || !confirmPassword) {
        alert("Input fields missing ❌");
        return false;
    }

    if (
        name.value.trim() === "" ||
        email.value.trim() === "" ||
        password.value.trim() === "" ||
        confirmPassword.value.trim() === ""
    ) {
        alert("Please fill all fields ❌");
        return false;
    }

    if (password.value !== confirmPassword.value) {
        alert("Passwords do not match ❌");
        return false;
    }

    alert("Account Created Successfully ✅");
    return true;
}

// ======================================================
// CONTACT VALIDATION
// ======================================================
function validateContact() {
    let name = document.getElementById("name");
    let email = document.getElementById("email");
    let message = document.getElementById("message");

    if (!name || !email || !message) {
        alert("Input fields missing ❌");
        return false;
    }

    if (
        name.value.trim() === "" ||
        email.value.trim() === "" ||
        message.value.trim() === ""
    ) {
        alert("Please fill all fields ❌");
        return false;
    }

    alert("Message Sent Successfully ✅");
    return true;
}

// ======================================================
// NAV LINK CLICK LOG (OPTIONAL FEATURE)
// ======================================================
document.addEventListener("DOMContentLoaded", function () {
    let links = document.querySelectorAll(".nav-link");

    links.forEach(function (link) {
        link.addEventListener("click", function () {
            console.log("Navigating to: " + this.getAttribute("href"));
        });
    });
});