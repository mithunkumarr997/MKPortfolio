console.log("Login JS Loaded");
async function login() {

const email = document.getElementById("email").value;
const password = document.getElementById("password").value;

document.getElementById("status").innerHTML = "Logging in...";

const { error } = await client.auth.signInWithPassword({
email: email,
password: password
});

if (error) {
document.getElementById("status").innerHTML = error.message;
} else {
document.getElementById("status").innerHTML = "✅ Login Successful";
window.location.href = "admin.html";
}

}