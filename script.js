// Wait for the HTML document to be fully loaded before running the script
document.addEventListener('DOMContentLoaded', () => {

    // Get references to the display screen and the button container
    const display = document.getElementById('display');
    const buttonsContainer = document.querySelector('.buttons');

    // Add a single event listener to the parent container
    buttonsContainer.addEventListener('click', (event) => {
        // Check if the clicked element is a button
        if (!event.target.matches('button')) {
            return;
        }

        // Get the value from the button's data-value attribute
        const value = event.target.dataset.value;

        // Use a switch statement to handle different button types
        switch (value) {
            case 'C':
                // Clear the display
                display.value = '';
                break;
            
            case '=':
                // Calculate the result
                try {
                    // Use eval() to evaluate the mathematical expression
                    // It's generally unsafe for user input from the web,
                    // but it's simple and acceptable for this controlled calculator.
                    display.value = eval(display.value.replace('×', '*').replace('÷', '/'));
                } catch (error) {
                    // If the expression is invalid (e.g., "5++2"), show "Error"
                    display.value = 'Error';
                }
                break;

            default:
                // For all other buttons (numbers, operators), append the value
                display.value += value;
                break;
        }
    });
});