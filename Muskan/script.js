// Select the main container that holds both login and registration forms
const container = document.querySelector('.container');

// Select the Register and Login buttons used for toggling the forms
const registerBtn = document.querySelector('.register-btn');
const loginBtn = document.querySelector('.login-btn');

// When the Register button is clicked, add the "active" class to the container
// This triggers a CSS transition to show the registration form
registerBtn.addEventListener('click', () => {
    container.classList.add('active');
});

// When the Login button is clicked, remove the "active" class from the container
// This switches back to the login form view
loginBtn.addEventListener('click', () => {
    container.classList.remove('active');
});
