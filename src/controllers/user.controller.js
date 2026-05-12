import userService from '../services/user.service.js';
class UserController {
   async getAllUsers(req, res) {
      try {
         const users = await userService.getUsers();
         res.status(200).json({
            success: true,
            data: users,
            message: 'Users retrieved successfully'
         });
      } catch (error) {
         res.status(500).json({
            success: false,
            message: error.message || 'Failed to retrieve users'
         });
      }
   }

   // Create user endpoint
   async createUser(req, res) {
      try {
         const { name, email } = req.body;
         
         if (!name || !email) {
            return res.status(400).json({
               success: false,
               message: 'Name and email are required'
            });
         }

         const user = await userService.createUser({ name, email });
         res.status(201).json({
            success: true,
            data: user,
            message: 'User created successfully'
         });
      } catch (error) {
         res.status(500).json({
            success: false,
            message: error.message || 'Failed to create user'
         });
      }
   }

   // Get user by ID endpoint
   async getUserById(req, res) {
      try {
         const { id } = req.params;
         const user = await userService.getUserById(id);
         res.status(200).json({
            success: true,
            data: user,
            message: 'User retrieved successfully'
         });
      } catch (error) {
         const statusCode = error.message === 'User not found' ? 404 : 500;
         res.status(statusCode).json({
            success: false,
            message: error.message || 'Failed to retrieve user'
         });
      }
   }

   // Update user endpoint
   async updateUser(req, res) {
      try {
         const { id } = req.params;
         const { name, email } = req.body;

         if (!name || !email) {
            return res.status(400).json({
               success: false,
               message: 'Name and email are required'
            });
         }

         const user = await userService.updateUser(id, { name, email });
         res.status(200).json({
            success: true,
            data: user,
            message: 'User updated successfully'
         });
      } catch (error) {
         const statusCode = error.message === 'User not found' ? 404 : 500;
         res.status(statusCode).json({
            success: false,
            message: error.message || 'Failed to update user'
         });
      }
   }

   // Delete user endpoint
   async deleteUser(req, res) {
      try {
         const { id } = req.params;
         await userService.deleteUser(id);
         res.status(200).json({
            success: true,
            message: 'User deleted successfully'
         });
      } catch (error) {
         const statusCode = error.message === 'User not found' ? 404 : 500;
         res.status(statusCode).json({
            success: false,
            message: error.message || 'Failed to delete user'
         });
      }
   }
}

export default new UserController();