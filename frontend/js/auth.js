
const loginForm = document.getElementById("login-form");

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const loginMessage = document.getElementById("login-message");

    if (email === "admin@nexussms.com" && password === "123456") {
        loginMessage.textContent = "Login successful!";
        loginMessage.style.color = "green";
    } else {
    
        loginMessage.textContent = "Invalid email or password";
        loginMessage.style.color = "red";
    }
});
const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", function () {

    if (password.type === "password") {
        password.type = "text";
        togglePassword.textContent = "🙈";
    } else {
        password.type = "password";
        togglePassword.textContent = "👁️";
    }

});




const forgotPassword = document.getElementById("forgot-password");

forgotPassword.addEventListener("click", function(event) {
    event.preventDefault();

    alert("Password reset feature coming soon.");
});



const forgotPasswordForm = document.getElementById("forgot-password-form");

if (forgotPasswordForm) {

    forgotPasswordForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("reset-email").value;
        const resetMessage = document.getElementById("reset-message");

        if (email === "admin@nexussms.com") {

            resetMessage.textContent =
               "✓ Password reset instructions have been sent to your email.";
            resetMessage.className = "success";

        } else {

            resetMessage.textContent =
                "✕ Email address not found.";

            resetMessage.className = "error"; }
    });

}
