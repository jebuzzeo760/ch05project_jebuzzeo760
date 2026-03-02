// Function to check that required fields are not blank
function checkMissing() {
    
    // Load all required fields into a constant
    const requiredInputs = document.querySelectorAll('input.required, select.required');

    // Set the default return value to true
    let result = true;

    // Get the missing-count <span> and initialize the value to 0
    const missingCountSpan = document.getElementById('missing-count');
    let missingCount = 0;

    // Loop through each required field. If we find a blank one, set the return value to false and add 1 to the count
    for (const input of requiredInputs) {
        
        if (input.value.trim() === '') {
            result = false;
        
            missingCount++;
        } 
    }

    // Update the span with the current count value and return function result
    if (missingCountSpan) {
        missingCountSpan.textContent = missingCount.toString();
    }

    return result;
}

// Functino to validate that email field is at least 8 characters
function validateEmail() {
    // Get the email input
    let element = document.getElementById('email');
    if (element.value.length >= 8) {
        // entered value is greater than 8, remove the 'invalidEmail' class if it exists and return true
        element.classList.remove('invalidEmail');
        return true;
    } else {
        // entered value is less than 8, add the 'invalidEmail' class if it exists and return false
        element.classList.add('invalidEmail');
        return false;
    }
}

// Wrapper function to validate required fields and email length
function isValid() {

    if(!checkMissing()) {
        // Required field check returned false. Form is not valid
        alert('Please fill in required fields \n');
        return false;
    }

    if (!validateEmail()) {
        // Valid Email check returned false. Form is not valid.
        alert('Email must be at least 8 characters \n');
        return false;
    }

    // Email is good and all required fields contain data. Okay to submit form.

    return true;

}


