// ================= BASIC ELEMENTS =================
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

const countrySelect = document.getElementById("country");
const stateSelect = document.getElementById("state");
const citySelect = document.getElementById("city");

// ================= LOCATION DATA =================
const locationData = {
    India: {
        Maharashtra: ["Mumbai", "Pune"],
        Karnataka: ["Bangalore", "Mysore"]
    },
    USA: {
        California: ["Los Angeles", "San Francisco"],
        Texas: ["Houston", "Dallas"]
    }
};

// ================= HELPER FUNCTIONS =================
function showError(input, message) {
    const error = input.nextElementSibling;
    if (error) error.innerText = message;
    input.classList.add("error-border");
}

function clearError(input) {
    const error = input.nextElementSibling;
    if (error) error.innerText = "";
    input.classList.remove("error-border");
}

function validateEmail(value) {
    if (value.includes("@tempmail.com")) return false;
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function validatePasswordStrength(value) {
    const strengthText = document.getElementById("passwordStrength");

    if (value.length < 6) {
        strengthText.innerText = "Weak";
        strengthText.style.color = "red";
        return false;
    } 
    else if (/[A-Z]/.test(value) && /[0-9]/.test(value)) {
        strengthText.innerText = "Strong";
        strengthText.style.color = "green";
        return true;
    } 
    else {
        strengthText.innerText = "Medium";
        strengthText.style.color = "orange";
        return true;
    }
}

// ================= DROPDOWN LOGIC =================
countrySelect.addEventListener("change", function () {
    stateSelect.innerHTML = `<option value="">Select State</option>`;
    citySelect.innerHTML = `<option value="">Select City</option>`;

    const selectedCountry = countrySelect.value;
    if (!selectedCountry) return;

    Object.keys(locationData[selectedCountry]).forEach(state => {
        const option = document.createElement("option");
        option.value = state;
        option.textContent = state;
        stateSelect.appendChild(option);
    });

    validateForm();
});

stateSelect.addEventListener("change", function () {
    citySelect.innerHTML = `<option value="">Select City</option>`;

    const selectedCountry = countrySelect.value;
    const selectedState = stateSelect.value;
    if (!selectedState) return;

    locationData[selectedCountry][selectedState].forEach(city => {
        const option = document.createElement("option");
        option.value = city;
        option.textContent = city;
        citySelect.appendChild(option);
    });

    validateForm();
});

// ================= FORM VALIDATION =================
function validateForm() {
    let isValid = true;
    formMessage.innerText = "";

    if (firstName.value.trim() === "") {
        showError(firstName, "First Name is required");
        isValid = false;
    } else clearError(firstName);

    if (lastName.value.trim() === "") {
        showError(lastName, "Last Name is required");
        isValid = false;
    } else clearError(lastName);

    if (!validateEmail(email.value.trim())) {
        showError(email, "Enter valid email (no disposable)");
        isValid = false;
    } else clearError(email);

    if (phone.value.trim() === "") {
        showError(phone, "Phone number is required");
        isValid = false;
    } else clearError(phone);

    if (!validatePasswordStrength(password.value.trim())) {
        showError(password, "Weak password");
        isValid = false;
    } else clearError(password);

    if (password.value !== confirmPassword.value) {
        showError(confirmPassword, "Passwords do not match");
        isValid = false;
    } else clearError(confirmPassword);

    if (!terms.checked) {
        formMessage.innerText = "Please accept Terms & Conditions";
        formMessage.className = "failure";
        isValid = false;
    }

    submitBtn.disabled = !isValid;
    return isValid;
}

// ================= EVENT LISTENERS =================
form.addEventListener("input", validateForm);

form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (validateForm()) {
        formMessage.innerText = "Registration Successful!";
        formMessage.className = "success";
        form.reset();
        submitBtn.disabled = true;
        document.getElementById("passwordStrength").innerText = "";
        stateSelect.innerHTML = `<option value="">Select State</option>`;
        citySelect.innerHTML = `<option value="">Select City</option>`;
    }
});
