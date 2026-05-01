    // const loginForm = document.querySelector('form');

    // loginForm.addEventListener('submit', function(e) {
    //     e.preventDefault(); // Stops the page from refreshing

    //     // Simple validation check
    //     const email = document.getElementById('email').value;
    //     const password = document.getElementById('password').value;

    //     if (email && password) {
    //         // Redirect to your Thank You / Success page
    //         // Make sure the filename matches your actual file
    //         window.location.href = 'thankyou.html'; 
    //     } else {
    //         alert("Please fill in all fields protocol.");
    //     }
    // });


    // document.getElementById('loginProtocolForm').addEventListener('submit', function(e) {
    //     e.preventDefault(); // Prevents the page from refreshing
        
    //     // This line redirects to your success page
    //     // Make sure the filename matches exactly (e.g., success.html)
    //     window.location.href = "success.html"; 
    // });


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

const loginForm = document.getElementById('loginForm');

loginForm.addEventListener('submit', function(event) {
    // Prevent the default form submission (refreshing the page)
    event.preventDefault();

    // You can add logic here (e.g., check if password length > 8)
    
    // Redirect to the new page
    window.location.href = 'thankyou.html';
});
