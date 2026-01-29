
const form = document.getElementById("registrationForm");
const submitBtn = document.getElementById("submitBtn");
const formMessage = document.getElementById("formMessage");

const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const terms = document.getElementById("terms");

const country = document.getElementById("country");
const state = document.getElementById("state");
const city = document.getElementById("city");

const passwordStrength = document.getElementById("passwordStrength");


const locationData = {
    India: {
        Maharashtra: ["Pune", "Mumbai"],
        Gujarat: ["Ahmedabad", "Vadodara"]
    },
    USA: {
        California: ["Los Angeles", "San Francisco"]
    }
};


function showError(input, message) {
    const group = input.closest(".form-group");
    group.classList.add("invalid");
    group.querySelector(".error-text").innerText = message;
}

function clearError(input) {
    const group = input.closest(".form-group");
    group.classList.remove("invalid");
    const error = group.querySelector(".error-text");
    if (error) error.innerText = "";
}

function isEmailValid(value) {
    const disposableDomains = ["tempmail.com", "mailinator.com", "yopmail.com"];
    const domain = value.split("@")[1];
    if (!domain) return false;
    return !disposableDomains.includes(domain.toLowerCase());
}


// ================================
function validateRequired(input) {
    if (input.value.trim() === "") {
        showError(input, "This field is required");
        return false;
    }
    clearError(input);
    return true;
}

function validateEmail() {
    if (!validateRequired(email)) return false;

    if (!email.value.includes("@") || !isEmailValid(email.value)) {
        showError(email, "Enter a valid non-disposable email");
        return false;
    }
    clearError(email);
    return true;
}

function validatePasswordMatch() {
    if (password.value !== confirmPassword.value) {
        showError(confirmPassword, "Passwords do not match");
        return false;
    }
    clearError(confirmPassword);
    return true;
}

password.addEventListener("input", () => {
    const value = password.value;
    passwordStrength.innerHTML = "<span></span>";
    const bar = passwordStrength.querySelector("span");

    if (value.length < 6) {
        bar.className = "strength-weak";
    } else if (/[0-9]/.test(value) && /[a-zA-Z]/.test(value)) {
        bar.className = "strength-medium";
    } else if (/[0-9]/.test(value) && /[a-zA-Z]/.test(value) && /[^a-zA-Z0-9]/.test(value)) {
        bar.className = "strength-strong";
    }
});

country.addEventListener("change", () => {
    state.innerHTML = "<option value=''>Select State</option>";
    city.innerHTML = "<option value=''>Select City</option>";
    city.disabled = true;

    if (country.value) {
        state.disabled = false;
        Object.keys(locationData[country.value]).forEach(st => {
            state.innerHTML += `<option value="${st}">${st}</option>`;
        });
    } else {
        state.disabled = true;
    }
});

state.addEventListener("change", () => {
    city.innerHTML = "<option value=''>Select City</option>";
    if (state.value) {
        city.disabled = false;
        locationData[country.value][state.value].forEach(ct => {
            city.innerHTML += `<option value="${ct}">${ct}</option>`;
        });
    }
});

form.addEventListener("input", () => {
    const isValid =
        validateRequired(firstName) &&
        validateRequired(lastName) &&
        validateEmail() &&
        validateRequired(phone) &&
        validateRequired(password) &&
        validateRequired(confirmPassword) &&
        validatePasswordMatch() &&
        terms.checked;

    submitBtn.disabled = !isValid;
});


form.addEventListener("submit", (e) => {
    e.preventDefault();

    formMessage.className = "form-message error";
    formMessage.innerText = "";

    if (submitBtn.disabled) {
        formMessage.innerText = "Please fix the errors before submitting.";
        return;
    }

    formMessage.className = "form-message success";
    formMessage.innerText = "✅ Registration Successful! Your profile has been submitted successfully.";

    form.reset();
    submitBtn.disabled = true;
    passwordStrength.innerHTML = "";
});
