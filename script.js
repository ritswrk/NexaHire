
// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";
});

// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
        menuToggle.textContent = "☰";
    });
});


// JOB VACANCY FILTER

const searchInput = document.getElementById("searchInput");
const locationFilter = document.getElementById("locationFilter");
const categoryFilter = document.getElementById("categoryFilter");
const resetFilters = document.getElementById("resetFilters");

const jobCards = document.querySelectorAll(".job-card");
const resultsCount = document.getElementById("resultsCount");
const noResults = document.getElementById("noResults");

function filterJobs() {

    const searchValue = searchInput.value.toLowerCase().trim();
    const selectedLocation = locationFilter.value;
    const selectedCategory = categoryFilter.value;

    let visibleJobs = 0;

    jobCards.forEach(function (card) {

        const title = card.dataset.title.toLowerCase();
        const location = card.dataset.location;
        const category = card.dataset.category;

        const matchesSearch = title.includes(searchValue);
        const matchesLocation =
            selectedLocation === "" || location === selectedLocation;

        const matchesCategory =
            selectedCategory === "" || category === selectedCategory;

        const showJob =
            matchesSearch && matchesLocation && matchesCategory;

        card.hidden = !showJob;

        if (showJob) {
            visibleJobs++;
        }
    });

    resultsCount.textContent =
        `Showing ${visibleJobs} of ${jobCards.length} available positions`;

    noResults.hidden = visibleJobs !== 0;
}

// FILTER WHEN USER CHANGES INPUT

searchInput.addEventListener("input", filterJobs);
locationFilter.addEventListener("change", filterJobs);
categoryFilter.addEventListener("change", filterJobs);


// RESET ALL FILTERS

resetFilters.addEventListener("click", function () {

    searchInput.value = "";
    locationFilter.value = "";
    categoryFilter.value = "";

    filterJobs();
});


// APPLY NOW BUTTONS

document.querySelectorAll(".apply-btn").forEach(function (button) {

    button.addEventListener("click", function () {

        const selectedJob = button.dataset.job;

        document.getElementById("message").value =
            "I am interested in applying for the " +
            selectedJob + " position.";

        document.getElementById("interest").value =
            button.closest(".job-card").dataset.category;

        document.getElementById("contact").scrollIntoView({
            behavior: "smooth"
        });

        document.getElementById("fullName").focus({
            preventScroll: true
        });
    });
});


// ENQUIRY FORM VALIDATION

const enquiryForm = document.getElementById("enquiryForm");
const formFeedback = document.getElementById("formFeedback");

function showError(fieldId, errorId, message) {

    document.getElementById(errorId).textContent = message;

    document.getElementById(fieldId).classList.toggle(
        "invalid",
        message !== ""
    );
}

function clearErrors() {

    showError("fullName", "nameError", "");
    showError("email", "emailError", "");
    showError("phone", "phoneError", "");
    showError("interest", "interestError", "");
    showError("message", "messageError", "");

    formFeedback.textContent = "";
    formFeedback.className = "form-feedback";
}


// SUBMIT AND VALIDATE

enquiryForm.addEventListener("submit", function (event) {

    event.preventDefault();

    clearErrors();

    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const interest = document.getElementById("interest").value;
    const message = document.getElementById("message").value.trim();

    let isValid = true;

    // NAME VALIDATION

    if (name.length < 2 || !/^[\p{L}][\p{L}\s'-]*$/u.test(name)) {
        showError(
            "fullName",
            "nameError",
            "Please enter a valid name (minimum 2 characters)."
        );
        isValid = false;
    }

    // EMAIL VALIDATION

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        showError(
            "email",
            "emailError",
            "Please enter a valid email address."
        );
        isValid = false;
    }

    // PHONE VALIDATION

    const phonePattern = /^[6-9]\d{9}$/;

    if (!phonePattern.test(phone)) {
        showError(
            "phone",
            "phoneError",
            "Enter a valid 10-digit Indian mobile number."
        );
        isValid = false;
    }

    // INTEREST VALIDATION

    if (interest === "") {
        showError(
            "interest",
            "interestError",
            "Please select your area of interest."
        );
        isValid = false;
    }

    // MESSAGE VALIDATION

    if (message.length < 10) {
        showError(
            "message",
            "messageError",
            "Message must contain at least 10 characters."
        );
        isValid = false;
    }

    // INVALID FORM FEEDBACK

    if (!isValid) {

        formFeedback.textContent =
            "Please correct the errors and try again.";

        formFeedback.classList.add("failure");

        const firstInvalid = enquiryForm.querySelector(".invalid");

        if (firstInvalid) {
            firstInvalid.focus();
        }

        return;
    }

    // SUCCESSFUL DEMONSTRATION SUBMISSION

    formFeedback.textContent =
        "Thank you! Your enquiry has been validated successfully. This is a demonstration; no information was sent or stored.";

    formFeedback.classList.add("success");

    enquiryForm.reset();

});


// REMOVE FIELD ERROR WHEN USER EDITS IT

document.querySelectorAll(
    "#enquiryForm input, #enquiryForm select, #enquiryForm textarea"
).forEach(function (field) {

    field.addEventListener("input", function () {
        field.classList.remove("invalid");

        const error = field.parentElement.querySelector(".error");

        if (error) {
            error.textContent = "";
        }
    });

    field.addEventListener("change", function () {
        field.classList.remove("invalid");

        const error = field.parentElement.querySelector(".error");

        if (error) {
            error.textContent = "";
        }
    });

});
