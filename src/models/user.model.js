class User {
   constructor(id, name, email) {
      this.id = id;
      this.name = name;
      this.email = email;
   }

   // Static method to create User instance from database row
   static fromArray({ id, name, email }) {
      return new User(id, name, email);
   }

   // Static method to create User instance from request body
   static fromRequestBody({ name, email }) {
      return new User(null, name, email);
   }

   // Method to convert User to JSON object
   toJSON() {
      return {
         id: this.id,
         name: this.name,
         email: this.email
      };
   }
}

export default User;