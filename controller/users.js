import db from "../config/db.js";

// Fetch users and members
const getAllUsersAndMembers = (req, res) => {
  // Query users table
  const usersQuery = `SELECT username, email FROM users`;
  // Query members table
  const membersQuery = `SELECT username, phone, email FROM members`;

  db.query(usersQuery, (err, usersResults) => {
    if (err) {
      console.error('❌ Error fetching users:', err.sqlMessage);
      return res.status(500).json({ error: 'Failed to fetch users' });
    }

    db.query(membersQuery, (err, membersResults) => {
      if (err) {
        console.error('❌ Error fetching members:', err.sqlMessage);
        return res.status(500).json({ error: 'Failed to fetch members' });
      }

      // Combine results in one response
      res.status(200).json({
        users: usersResults,
        members: membersResults,
      });
    });
  });
};

export default getAllUsersAndMembers;
