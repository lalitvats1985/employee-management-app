const { test } = require('node:test');
const assert = require('node:assert');
const { getEmployees } = require('../app');

test('should return employee list', () => {
    const employees = getEmployees();

    assert.equal(employees.length, 2);
    assert.equal(employees[0].name, 'John');
});