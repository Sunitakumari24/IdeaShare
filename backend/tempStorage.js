// Temporary in-memory storage (for testing without MongoDB)
const users = [];
const ideas = [];

// Generate simple ID
const generateId = () => Math.random().toString(36).substr(2, 9);

module.exports = {
  users,
  ideas,
  generateId
};
