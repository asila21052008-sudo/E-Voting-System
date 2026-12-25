
// E-Voting System JavaScript

// Signup
function signupUser() {
    const name = document.getElementById("name")?.value;
    const email = document.getElementById("email")?.value;
    const password = document.getElementById("password")?.value;

    if (!name || !email || !password) {
        alert("Please fill all details!");
        return;
    }

    localStorage.setItem("voterName", name);
    localStorage.setItem("voterEmail", email);
    localStorage.setItem("voterPassword", password);

    alert("Signup Successful!");
    window.location.href = "index.html";
}

// Login
function loginUser() {
    const email = document.getElementById("email")?.value;
    const password = document.getElementById("password")?.value;

    if (
        email === localStorage.getItem("voterEmail") &&
        password === localStorage.getItem("voterPassword")
    ) {
        alert("Login Successful!");
        window.location.href = "home.html";
    } else {
        alert("Invalid Email or Password!");
    }
}

// Show / Hide Password
function togglePassword() {
    const password = document.getElementById("password");

    if (password) {
        password.type =
            password.type === "password" ? "text" : "password";
    }
}

// Voting
function castVote(candidate) {
    if (localStorage.getItem("hasVoted") === "yes") {
        alert("You have already voted!");
        return;
    }

    let votes = JSON.parse(localStorage.getItem("votes")) || {};

    votes[candidate] = (votes[candidate] || 0) + 1;

    localStorage.setItem("votes", JSON.stringify(votes));
    localStorage.setItem("hasVoted", "yes");

    alert("Your vote has been submitted successfully!");
    window.location.href = "results.html";
}

// Admin Dashboard
function loadAdminDashboard() {
    const votes = JSON.parse(localStorage.getItem("votes")) || {};

    const total = Object.values(votes).reduce(
        (sum, value) => sum + value, 0
    );

    const totalElement = document.getElementById("totalVotes");

    if (totalElement) {
        totalElement.textContent = total;
    }
}

// Logout
function logout() {
    window.location.href = "index.html";
}
