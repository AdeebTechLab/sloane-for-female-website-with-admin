const ADMIN_UID = "WcNBgIcjZyPRB943IlAxDbbZ0KX2";

const allowFirstLoad =
    sessionStorage.getItem("adminLoginJustCompleted") === "true";

sessionStorage.removeItem("adminLoginJustCompleted");

// Refresh ya direct access par foran login page
if (!allowFirstLoad) {
    window.location.replace("admin-login.html");
} else {
    auth.onAuthStateChanged(function(user) {
        if (!user || user.uid !== ADMIN_UID) {
            auth.signOut().finally(function() {
                window.location.replace("admin-login.html");
            });
        }
    });
}