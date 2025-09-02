// User service for handling user data persistence using localStorage
// This simulates a database by storing user data in the browser's localStorage

const STORAGE_KEY = 'smart_attendance_users';

// Initialize with default users if localStorage is empty
const initializeDefaultUsers = () => {
  const defaultUsers = [
    { "id": 1, "username": "admin", "email": "admin@university.edu", "password": "1234", "fullName": "Administrator" },
    { "id": 2, "username": "sham", "email": "sham@university.edu", "password": "abcd", "fullName": "Sham Kumar" }
  ];
  
  const existingUsers = getUsers();
  if (existingUsers.length === 0) {
    saveUsers(defaultUsers);
  }
};

// Get all users from localStorage
export const getUsers = () => {
  try {
    const users = localStorage.getItem(STORAGE_KEY);
    return users ? JSON.parse(users) : [];
  } catch (error) {
    console.error('Error getting users from localStorage:', error);
    return [];
  }
};

// Save users to localStorage
const saveUsers = (users) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  } catch (error) {
    console.error('Error saving users to localStorage:', error);
    throw new Error('Failed to save user data');
  }
};

// Add a new user
export const addUser = (userData) => {
  const users = getUsers();
  
  // Check if email already exists
  const existingUser = users.find(user => user.email === userData.email);
  if (existingUser) {
    throw new Error('Email already exists. Please use a different email.');
  }
  
  // Generate new ID
  const newId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
  
  const newUser = {
    id: newId,
    email: userData.email,
    password: userData.password,
    fullName: userData.fullName,
    username: userData.email.split('@')[0] // Use email prefix as username
  };
  
  users.push(newUser);
  saveUsers(users);
  
  return newUser;
};

// Find user by email or username
export const findUser = (emailOrUsername) => {
  const users = getUsers();
  return users.find(user => 
    user.email === emailOrUsername || user.username === emailOrUsername
  );
};

// Validate user credentials
export const validateUser = (emailOrUsername, password) => {
  const user = findUser(emailOrUsername);
  if (user && user.password === password) {
    return user;
  }
  return null;
};

// Initialize default users when the service is imported
initializeDefaultUsers();
