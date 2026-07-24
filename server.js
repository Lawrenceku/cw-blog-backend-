const express = require('express');
const cors = require('cors');
const pool = require('./db');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes

// 1. Create a blog
app.post('/api/blogs', async (req, res) => {
  try {
    const { title, content, author_name } = req.body;
    
    if (!title || !content || !author_name) {
      return res.status(400).json({ error: 'Title, content, and author_name are required' });
    }
    
    const newBlog = await pool.query(
      'INSERT INTO blogs (title, content, author_name) VALUES ($1, $2, $3) RETURNING *',
      [title, content, author_name]
    );
    
    res.status(201).json(newBlog.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// 2. Get all blogs
app.get('/api/blogs', async (req, res) => {
  try {
    const allBlogs = await pool.query('SELECT * FROM blogs ORDER BY created_at DESC');
    res.json(allBlogs.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// 3. Get a specific blog
app.get('/api/blogs/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const blog = await pool.query('SELECT * FROM blogs WHERE id = $1', [id]);
    
    if (blog.rows.length === 0) {
      return res.status(404).json({ error: 'Blog not found' });
    }
    
    res.json(blog.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// 4. Update a blog
app.put('/api/blogs/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content } = req.body;
    
    // Check if blog exists
    const blogCheck = await pool.query('SELECT * FROM blogs WHERE id = $1', [id]);
    if (blogCheck.rows.length === 0) {
      return res.status(404).json({ error: 'Blog not found' });
    }
    
    // Only update provided fields
    const currentBlog = blogCheck.rows[0];
    const updatedTitle = title || currentBlog.title;
    const updatedContent = content || currentBlog.content;
    
    const updateBlog = await pool.query(
      'UPDATE blogs SET title = $1, content = $2 WHERE id = $3 RETURNING *',
      [updatedTitle, updatedContent, id]
    );
    
    res.json(updateBlog.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// 5. Delete a blog
app.delete('/api/blogs/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const deleteBlog = await pool.query('DELETE FROM blogs WHERE id = $1 RETURNING *', [id]);
    
    if (deleteBlog.rows.length === 0) {
      return res.status(404).json({ error: 'Blog not found' });
    }
    
    res.json({ message: 'Blog was deleted successfully', deletedBlog: deleteBlog.rows[0] });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// Start Server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
