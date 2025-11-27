// Test login function
test('login with valid credentials', () => {
expect(login('user', 'pass')).toBe(true);
});
