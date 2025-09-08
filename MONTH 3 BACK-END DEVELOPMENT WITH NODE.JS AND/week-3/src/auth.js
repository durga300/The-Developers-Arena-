const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// In-memory user store for simplicity
// In production, replace with a database
const users = [];

let nextUserId = 1;

function generateJwt(userId, username) {
	const secret = process.env.JWT_SECRET;
	return jwt.sign({ userId, username }, secret, { expiresIn: '2h' });
}

async function registerUser(username, password) {
	if (!username || !password) {
		const error = new Error('Username and password are required');
		error.status = 400;
		throw error;
	}

	const existing = users.find(u => u.username.toLowerCase() === username.toLowerCase());
	if (existing) {
		const error = new Error('Username already taken');
		error.status = 409;
		throw error;
	}

	const passwordHash = await bcrypt.hash(password, 10);
	const user = { id: String(nextUserId++), username, passwordHash };
	users.push(user);
	const token = generateJwt(user.id, user.username);
	return { id: user.id, username: user.username, token };
}

async function loginUser(username, password) {
	if (!username || !password) {
		const error = new Error('Username and password are required');
		error.status = 400;
		throw error;
	}
	const user = users.find(u => u.username.toLowerCase() === username.toLowerCase());
	if (!user) {
		const error = new Error('Invalid credentials');
		error.status = 401;
		throw error;
	}
	const ok = await bcrypt.compare(password, user.passwordHash);
	if (!ok) {
		const error = new Error('Invalid credentials');
		error.status = 401;
		throw error;
	}
	const token = generateJwt(user.id, user.username);
	return { id: user.id, username: user.username, token };
}

function getUserById(userId) {
	return users.find(u => u.id === String(userId));
}

module.exports = {
	registerUser,
	loginUser,
	getUserById,
};


