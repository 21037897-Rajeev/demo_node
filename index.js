/**
 * Demo Node.js Application
 * 
 * This is a basic Node.js project template with placeholder functionality.
 * Add your application logic here as needed.
 */

/**
 * A simple placeholder function that greets a user
 * @param {string} name - The name of the person to greet
 * @returns {string} A greeting message
 */
function greetUser(name = 'World') {
    return `Hello, ${name}! Welcome to the demo Node.js application.`;
}

/**
 * Main application entry point
 * This function demonstrates basic functionality
 */
function main() {
    console.log('Starting Demo Node.js Application...');
    console.log(greetUser());
    console.log(greetUser('Developer'));
    
    // TODO: Add your application logic here
    console.log('Application is ready for development!');
}

// Export functions for potential use as a module
module.exports = {
    greetUser,
    main
};

// Run the application if this file is executed directly
if (require.main === module) {
    main();
}