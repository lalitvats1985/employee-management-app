
const { test } = require('node:test');
const assert = require('node:assert');

const { getEmployees, login } = require('../app');

// Existing employee test
test('should return employee list', () => {
    const employees = getEmployees();

    assert.equal(employees.length, 2);
    assert.equal(employees[0].name, 'John');
});

// New login test - valid credentials
test('should login with valid credentials', () => {
    assert.equal(
        login('admin', 'admin123'),
        'Login successful'
    );
});

// New login test - invalid credentials
test('should reject invalid credentials', () => {
    assert.equal(
        login('admin', 'wrong'),
        'Invalid credentials'
    );
});
