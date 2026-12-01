const ADMIN_UID = "WcNBgIcjZyPRB943IlAxDbbZ0KX2";

const loginForm = document.getElementById("admin-login-form");
const loginMessage = document.getElementById("login-message");
const loginButton = document.getElementById("login-btn");

loginForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const email = document.getElementById("admin-email").value.trim();
    const password = document.getElementById("admin-password").value;

    loginButton.disabled = true;
    loginButton.textContent = "Logging in...";

    try {
        await auth.setPersistence(firebase.auth.Auth.Persistence.SESSION);

        const result = await auth.signInWithEmailAndPassword(email, password);

        if (result.user.uid !== ADMIN_UID) {
            await auth.signOut();
            throw new Error("You are not authorized as an admin.");
        }

        // Allow only the first admin page load after login
        sessionStorage.setItem("adminLoginJustCompleted", "true");

        window.location.replace("admin.html");

    } catch (error) {
        loginMessage.textContent = error.message;
        loginMessage.style.color = "red";

        loginButton.disabled = false;
        loginButton.textContent = "Login to Dashboard";
    }
});