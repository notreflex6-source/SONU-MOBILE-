import { auth, onAuthStateChanged, signOut } from "./firebase-auth.js";

document.addEventListener('DOMContentLoaded', () => {
    onAuthStateChanged(auth, (user) => {
        const currentPage = window.location.pathname.split('/').pop();
        const loginLink = document.querySelector('.nav-login');
        
        if (user) {
            // If logged in and on login page, redirect to home
            if (currentPage === "login.html") {
                window.location.href = "index.html";
            }

            // User is signed in
            if (loginLink) {
                loginLink.textContent = "Logout";
                loginLink.href = "#"; // Prevent navigation
                loginLink.classList.add('logged-in');
                
                // Add click event for logout
                loginLink.onclick = async (e) => {
                    e.preventDefault();
                    try {
                        await signOut(auth);
                        alert("You have been signed out.");
                        window.location.reload();
                    } catch (error) {
                        console.error("Sign Out Error", error);
                    }
                };
            }
        } else {
            // User is signed out
            if (loginLink) {
                loginLink.textContent = "Login";
                loginLink.href = "login.html";
                loginLink.classList.remove('logged-in');
                loginLink.onclick = null; // Clear previous event
            }
        }
    });
});
