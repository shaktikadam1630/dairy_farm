const express = require('express');
const router = express.Router();
const ForumPost = require('../models/forumPost');
const Authentication = require('../jwt');

router.post('/create', Authentication, async (req, res) => {
  try {
    const { title, body } = req.body;
    if (!title || !body) return res.status(400).json({ message: 'Title and body required' });

    const post = new ForumPost({ author: req.userid, title, body });
    await post.save();
    res.status(201).json({ message: 'Forum post created', post });
  } catch (err) {
    console.error('Forum create error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/list', async (req, res) => {
  try {
    const posts = await ForumPost.find()
      .populate('author', 'name email mobile state')
      .sort({ createdAt: -1 });
    res.status(200).json(posts);
  } catch (err) {
    console.error('Forum list error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
