// Add an event handler to the form with the ID "feedback-form", which is called when the form is submitted
document.getElementById("feedback-form").addEventListener("submit", function (event) {
    // Get values from form fields
    const firstname = document.getElementById("firstname").value;
    const lastname = document.getElementById("lastname").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;

    // Clear previous errors
    clearErrors();

    let formIsValid = true;

    // First and last name validation
    if (!validateNameSurname(firstname, "firstname", "Ім'я")) formIsValid = false;
    if (!validateNameSurname(lastname, "lastname", "Прізвище")) formIsValid = false;

    // Email validation
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (email === "") {
        showError("email", "Поле Email обов'язкове");
        formIsValid = false;
    } else if (!emailRegex.test(email)) {
        showError("email", "Введіть коректний email");
        formIsValid = false;
    }

    // Phone validation
    const phoneRegex = /^(\+38)?0\d{9}$/;

    if (phone === "") {
        showError("phone", "Поле Телефон обов'язкове");
        formIsValid = false;
    } else if (!phoneRegex.test(phone)) {
        showError("phone", "Введіть коректний телефон");
        formIsValid = false;
    }

    // If form has errors, prevent submission
    if (!formIsValid) {
        event.preventDefault();
    } else {
        // If form is valid, show success message and reset
        alert('Дякуємо! Ваше повідомлення успішно надіслано.');
        this.reset();
        event.preventDefault(); // Prevent actual form submission
    }

    // Function to check first or last name
    function validateNameSurname(nameOrSurname, fieldId, fieldName) {
        const nameSurnameRegex = /^[A-Za-zА-Яа-яҐґЄєІіЇї\'-]{3,}$/;

        if (nameOrSurname === "") {
            showError(fieldId, `Поле ${fieldName} обов'язкове`);
            return false;
        } else if (!nameSurnameRegex.test(nameOrSurname)) {
            showError(fieldId, `Введіть коректне ${fieldName.toLowerCase()}`);
            return false;
        }
        return true;
    }

    // Function to show error under specific field
    function showError(fieldId, message) {
        const errorElement = document.getElementById(fieldId + '-error');
        errorElement.textContent = message;
    }

    // Function to clear all errors
    function clearErrors() {
        const errorElements = document.querySelectorAll('[id$="-error"]');
        errorElements.forEach(element => {
            element.textContent = '';
        });
    }
});