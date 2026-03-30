'use strict';
const { v4: uuidv4 } = require('uuid');

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert('Users', [{
      id: uuidv4(),
      email: 'demo@example.com',
      password: 'hashed_password_here', // In a real scenario, use a real bcrypt hash
      phone: '1234567890',
      fullName: 'Demo User',
      isVerified: true,
      createdAt: new Date(),
      updatedAt: new Date()
    }], {});
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('Users', null, {});
  }
};
