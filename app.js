
function getEmployees() {
    return [
        { id: 1, name: "John", department: "IT" },
        { id: 2, name: "David", department: "HR" }
    ];
}

// New login functionality
function login(username, password) {

    if (username === "admin" && password === "admin123") {
        return "Login successful";
    }

    return "Invalid credentials";
}

// Export both functions
module.exports = {
    getEmployees,
    login
};
