import db from "../config/db.js";

const install = (req, res) => {
  const createUsersTable = `
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      username VARCHAR(191) NOT NULL UNIQUE,
      password VARCHAR(191) NOT NULL,
      email VARCHAR(191) NOT NULL UNIQUE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;

  const createMembersTable = `
    CREATE TABLE IF NOT EXISTS members (
      id INT AUTO_INCREMENT PRIMARY KEY,
      username VARCHAR(191) NOT NULL UNIQUE,
      phone VARCHAR(20) NOT NULL,
      email VARCHAR(191) NOT NULL UNIQUE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;

  db.query(createUsersTable, (err) => {
    if (err) {
      console.error('❌ Error creating users table:', err.sqlMessage);
      return res.status(500).json({ error: 'Failed to create users table' });
    }
    console.log('✅ Users table created successfully');

    db.query(createMembersTable, (err) => {
      if (err) {
        console.error('❌ Error creating members table:', err.sqlMessage);
        return res.status(500).json({ error: 'Failed to create members table' });
      }
      console.log('✅ Members table created successfully');
      res.send('🎉 Database setup completed successfully');
    });
  });
};

export default install;
