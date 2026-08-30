// ===========================
// LOGIN PAGE
// login.js
// ===========================

// ---------------------------
// SHOW / HIDE PASSWORD
// ---------------------------

const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

if (togglePassword && passwordInput) {

    togglePassword.addEventListener("click", () => {

        if (passwordInput.type === "password") {

            passwordInput.type = "text";

            togglePassword.classList.remove("fa-eye");
            togglePassword.classList.add("fa-eye-slash");

        } else {

            passwordInput.type = "password";

            togglePassword.classList.remove("fa-eye-slash");
            togglePassword.classList.add("fa-eye");

        }

    });

}

// ---------------------------
// LOGIN VALIDATION
// ---------------------------

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = passwordInput.value.trim();

        if (email === "") {

            alert("Please enter your email.");

            return;

        }

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            alert("Please enter a valid email address.");

            return;

        }

        if (password === "") {

            alert("Please enter your password.");

            return;

        }

        if (password.length < 6) {

            alert("Password must contain at least 6 characters.");

            return;

        }

        // ---------------------------
// CHECK USER FROM LOCAL STORAGE
// ---------------------------

const storedUser =
    JSON.parse(localStorage.getItem("aiJobAssistantUser"));

if (!storedUser) {

    alert("No account found. Please register first.");

    return;

}

if (
    storedUser.email !== email ||
    storedUser.password !== password
) {

    alert("Invalid email or password.");

    return;

}

alert("Login Successful!");

window.location.href = "dashboard.html";

    });

}

// ---------------------------
// GOOGLE LOGIN
// ---------------------------

const googleBtn = document.querySelector(".google-btn");

if (googleBtn) {

    googleBtn.addEventListener("click", () => {

        alert("Google Login will be added in the backend module.");

    });

}

// ---------------------------
// INPUT ANIMATION
// ---------------------------

const inputs = document.querySelectorAll(".input-field input");

inputs.forEach(input => {

    input.addEventListener("focus", () => {

        input.parentElement.style.borderColor = "#2563EB";

    });

    input.addEventListener("blur", () => {

        input.parentElement.style.borderColor = "#E2E8F0";

    });

});

console.log("Login Page Loaded Successfully ✅");