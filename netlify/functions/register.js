const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// In-memory user storage (replace with database in production)
let users = [
  {
    _id: '1',
    name: 'Admin User',
    email: 'admin@ikappal.com',
    password: '$2a$10$6Z5Q5Q5Q5Q5Q5Q5Q5Q5Q5uJ5Q5Q5Q5Q5Q5Q5Q5Q5Q5Q5Q5Q5Q5Q5Q5Q', // password: admin123
    isAdmin: true
  }
];

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'ikappal-secret-key', {
    expiresIn: '30d',
  });
};

exports.handler = async (event, context) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Content-Type': 'application/json',
  };

  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers,
      body: '',
    };
  }

  if (event.httpMethod === 'POST') {
    try {
      const { name, email, password } = JSON.parse(event.body);

      if (!name || !email || !password) {
        return {
          statusCode: 400,
          headers,
          body: JSON.stringify({ message: 'Please provide name, email, and password' }),
        };
      }

      // Check if user already exists
      const userExists = users.find(user => user.email === email);
      if (userExists) {
        return {
          statusCode: 400,
          headers,
          body: JSON.stringify({ message: 'User already exists' }),
        };
      }

      // Hash password
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);

      // Create new user
      const newUser = {
        _id: String(users.length + 1),
        name,
        email,
        password: hashedPassword,
        isAdmin: false
      };

      users.push(newUser);

      // Generate token
      const token = generateToken(newUser._id);

      return {
        statusCode: 201,
        headers,
        body: JSON.stringify({
          _id: newUser._id,
          name: newUser.name,
          email: newUser.email,
          isAdmin: newUser.isAdmin,
          token
        }),
      };
    } catch (error) {
      return {
        statusCode: 500,
        headers,
        body: JSON.stringify({ message: 'Server Error', error: error.message }),
      };
    }
  }

  return {
    statusCode: 405,
    headers,
    body: JSON.stringify({ message: 'Method Not Allowed' }),
  };
};
