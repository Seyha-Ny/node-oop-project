import userRepository from '../repositories/user.repositories.js';
import User from '../models/user.model.js';

class UserService {
   async getUsers() {
      try {
         const users = await userRepository.getAllUsers();
         return users.map(user => user.toJSON());
      } catch (error) {
         console.error('Error in UserService.getUsers:', error.message);
         throw new Error('Failed to retrieve users');
      }
   }

   async createUser({ name, email }) {
      try {
         const user = User.fromRequestBody({ name, email });
         const createdUser = await userRepository.createUser({ name, email });
         return createdUser;
      } catch (error) {
         console.error('Error in UserService.createUser:', error.message);
         throw new Error('Failed to create user');
      }
   }

   async getUserById(id) {
      try {
         const user = await userRepository.getUserById(id);
         if (!user) {
            throw new Error('User not found');
         }
         return user.toJSON();
      } catch (error) {
         console.error('Error in UserService.getUserById:', error.message);
         throw error;
      }
   }

   async updateUser(id, { name, email }) {
      try {
         const existingUser = await userRepository.getUserById(id);
         if (!existingUser) {
            throw new Error('User not found');
         }
         const updatedUser = await userRepository.updateUser(id, { name, email });
         return updatedUser;
      } catch (error) {
         console.error('Error in UserService.updateUser:', error.message);
         throw error;
      }
   }

   async deleteUser(id) {
      try {
         const existingUser = await userRepository.getUserById(id);
         if (!existingUser) {
            throw new Error('User not found');
         }
         await userRepository.deleteUser(id);
         return { id };
      } catch (error) {
         console.error('Error in UserService.deleteUser:', error.message);
         throw error;
      }
   }
}

export default new UserService();