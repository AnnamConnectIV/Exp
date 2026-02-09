document.getElementById("safetyForm").addEventListener("submit", function (e) {
    e.preventDefault(); // Stop form submission

    // Get DOM elements
    const restaurant = document.getElementById("restaurant").value.trim();
    const inspector = document.getElementById("inspector").value.trim();
    const date = document.getElementById("date").value;
    const temperature = document.getElementById("temperature").value;
    const rating = document.getElementById("rating").value;

    // Error elements
    const restaurantError = document.getElementById("restaurantError");
    const inspectorError = document.getElementById("inspectorError");
    const dateError = document.getElementById("dateError");
    const tempError = document.getElementById("tempError");
    const ratingError = document.getElementById("ratingError");
    const successMsg = document.getElementById("successMsg");

    // Clear previous messages
    restaurantError.textContent = "";
    inspectorError.textContent = "";
    dateError.textContent = "";
    tempError.textContent = "";
    ratingError.textContent = "";
    successMsg.textContent = "";

    let isValid = true;

    // Validation rules
    if (restaurant === "") {
        restaurantError.textContent = "Restaurant name is required";
        isValid = false;
    }

    if (inspector === "") {
        inspectorError.textContent = "Inspector name is required";
        isValid = false;
    }

    if (date === "") {
        dateError.textContent = "Inspection date is required";
        isValid = false;
    }

    if (temperature === "" || temperature < 0 || temperature > 100) {
        tempError.textContent = "Temperature must be between 0 and 100°C";
        isValid = false;
    }

    if (rating === "") {
        ratingError.textContent = "Please select a hygiene rating";
        isValid = false;
    }

    // Final result
    if (isValid) {
        successMsg.textContent = "Inspection submitted successfully!";
        document.getElementById("safetyForm").reset();
    }
});
