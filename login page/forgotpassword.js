    const forgotForm = document.querySelector('form');

    forgotForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const email = document.querySelector('input[type="email"]').value;

        if (email) {
            alert("Recovery protocol initiated. Check your inbox.");
            // Send them back to login after they click OK
            window.location.href = 'login.html';
        }
    });

document.addEventListener('DOMContentLoaded', () => {
    const signupForm = document.getElementById('signupForm');

    signupForm.addEventListener('submit', function(event) {
        // Get values from the inputs
        const email = document.getElementById('email').value;
        const password = document.getElementById('pass').value;
        const confirmPassword = document.getElementById('confirmpass').value;

        // 1. Check if it's a Gmail address
        if (!email.toLowerCase().endsWith('@gmail.com')) {
            event.preventDefault(); // Stop redirection
            alert("SECURITY ALERT: Only @gmail.com neural links are authorized.");
            return;
        }

        // 2. Check if passwords match
        if (password !== confirmPassword) {
            event.preventDefault(); // Stop redirection
            alert("ACCESS ERROR: Codes do not match. Re-verify identity.");
            return;
        }

        // If everything is correct, it will naturally go to thankyou.html
        console.log("Protocol Initialized...");
    });
});