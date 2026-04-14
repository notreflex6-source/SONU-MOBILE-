import { 
    auth, 
    googleProvider, 
    facebookProvider, 
    signInWithEmailAndPassword, 
    signInWithPopup 
} from "./firebase-auth.js";

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.querySelector('form');
    const googleBtn = document.querySelector('.google-btn');
    const fbBtn = document.querySelector('.fb-btn');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');

    // Email/Password Login
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = emailInput.value;
        const password = passwordInput.value;

        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            console.log("Logged in:", userCredential.user);
            alert("Login Successful! Welcome to Sonu Mobile Care.");
            window.location.href = "index.html"; // Redirect to home
        } catch (error) {
            console.error("Login Error:", error.code, error.message);
            alert("Error: " + error.message);
        }
    });

    // Google Login
    googleBtn.addEventListener('click', async () => {
        try {
            const result = await signInWithPopup(auth, googleProvider);
            console.log("Google User:", result.user);
            alert("Google Login Successful!");
            window.location.href = "index.html";
        } catch (error) {
            console.error("Google Auth Error:", error.message);
            alert("Google Login Failed: " + error.message);
        }
    });

    // Facebook Login
    fbBtn.addEventListener('click', async () => {
        try {
            const result = await signInWithPopup(auth, facebookProvider);
            console.log("FB User:", result.user);
            alert("Facebook Login Successful!");
            window.location.href = "index.html";
        } catch (error) {
            console.error("Facebook Auth Error:", error.message);
            alert("Facebook Login Failed. Ensure Facebook login is correctly configured in Firebase.");
        }
    });
});
