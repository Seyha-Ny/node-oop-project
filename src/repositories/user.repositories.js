import database from '../config/db.js';
import User from '../models/user.model.js';

// Repository layer - handles database operations
// Separates data access logic from business logic
class UserRepository {
   async getAllUsers() {
      try {
         const sql = 'SELECT * FROM users';
         const results = await database.query(sql);
         return results.map(row => User.fromArray(row));
      } catch (error) {
         console.error('Error in UserRepository.getAllUsers:', error.message);
         throw error;
      }
   }

   // Create user in database
   async createUser({ name, email }) {
      try {
         const sql = 'INSERT INTO users (name, email) VALUES (?, ?)';
         const result = await database.query(sql, [name, email]);
         return { id: result.insertId, name, email };
      } catch (error) {
         console.error('Error in UserRepository.createUser:', error.message);
         throw error;
      }
   }

   // Get user by ID from database
   async getUserById(id) {
      try {
         const sql = 'SELECT * FROM users WHERE id = ?';
         const results = await database.query(sql, [id]);
         if (results.length === 0) return null;
         return User.fromArray(results[0]);
      } catch (error) {
         console.error('Error in UserRepository.getUserById:', error.message);
         throw error;
      }
   }

   // Update user in database
   async updateUser(id, { name, email }) {
      try {
         const sql = 'UPDATE users SET name = ?, email = ? WHERE id = ?';
         const result = await database.query(sql, [name, email, id]);
         if (result.affectedRows === 0) return null;
         return { id, name, email };
      } catch (error) {
         console.error('Error in UserRepository.updateUser:', error.message);
         throw error;
      }
   }

   // Delete user from database
   async deleteUser(id) {
      try {
         const sql = 'DELETE FROM users WHERE id = ?';
         const result = await database.query(sql, [id]);
         if (result.affectedRows === 0) return null;
         return { id };
      } catch (error) {
         console.error('Error in UserRepository.deleteUser:', error.message);
         throw error;
      }
   }
}

export default new UserRepository();