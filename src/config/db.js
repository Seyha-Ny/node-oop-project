import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

// Database configuration
// Handles MySQL connection pooling and queries

dotenv.config();

const { DB_HOST, DB_USER, DB_PASSWORD, DB_NAME } = process.env;

// Database class for handling MySQL connections
class Database {
   constructor() {
      this.pool = mysql.createPool({
         host: DB_HOST,
         user: DB_USER,
         password: DB_PASSWORD,
         database: DB_NAME,
         waitForConnections: true,
         connectionLimit: 10,
         queueLimit: 0
      });
   }

   // Get a connection from the pool
   async getConnection() {
      try {
         const connection = await this.pool.getConnection();
         console.log('Database Connected');
         return connection;
      } catch (error) {
         console.error(`${error.message}: Database Connection Failed`);
         throw error;
      }
   }

   // Execute a query
   async query(sql, params) {
      try {
         const [results] = await this.pool.execute(sql, params);
         return results;
      } catch (error) {
         console.error('Database Query Error:', error.message);
         throw error;
      }
   }
}

const database = new Database();
export default database;