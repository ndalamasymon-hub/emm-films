
const loginButton = document.getElementById("google-login");

loginButton.addEventListener("click", async () => {
    const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
            redirectTo: window.location.origin + "/gallery.html"
        }
    });

    if (error) {
        alert("Login failed: " + error.message);
    }
});
