import db from "../config/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const register = (req, res) => {
  const { username, password, email } = req.body;

  if (!username || !password || !email) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  const hashedPassword = bcrypt.hashSync(password, 10);

  const query = `
    INSERT INTO users (username, password, email)
    VALUES (?, ?, ?)
  `;

  db.query(query, [username, hashedPassword, email], (err) => {
    if (err) {
      console.error('❌ Error registering user:', err.sqlMessage);
      return res.status(500).json({ error: 'Failed to register user' });
    }
    console.log('✅ User registered successfully');
    res.status(201).json({ message: 'User registered successfully' });
  });
}

const members = (req, res) => {
  const { username, phone, email } = req.body;

  if (!username || !phone || !email) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  const query = `
    INSERT INTO members (username, phone, email)
    VALUES (?, ?, ?)
  `;

  db.query(query, [username, phone, email], (err) => {
    if (err) {
      console.error('❌ Error adding member:', err.sqlMessage);
      return res.status(500).json({ error: 'Failed to add member' });
    }
    console.log('✅ Member added successfully');
    res.status(201).json({ message: 'Member added successfully' });
  });
}   

const login = (req, res) => {
    const { username, password } = req.body;
    
    if (!username || !password) {
        return res.status(400).json({ error: 'Username and password are required' });
    }
    
    const query = `
        SELECT * FROM users WHERE username = ?
    `;
    
    db.query(query, [username], (err, results) => {
        if (err) {
        console.error('❌ Error logging in:', err.sqlMessage);
        return res.status(500).json({ error: 'Failed to log in' });
        }
    
        if (results.length === 0) {
        return res.status(401).json({ error: 'Invalid username or password' });
        }
    
        const user = results[0];
        const isPasswordValid = bcrypt.compareSync(password, user.password);
    
        if (!isPasswordValid) {
        return res.status(401).json({ error: 'Invalid username or password' });
        }
    
        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.json({ message: 'Login successful', token });
    });
    }

export { register, members, login };