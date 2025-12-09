const Idea = require('../models/Idea');
const mongoose = require('mongoose');
const { generateIdeaTags } = require('../services/aiService');


const tempIdeas = [];

exports.addIdea = async (req, res) => {
  try {
    let { title, description, tags, category } = req.body;
    
   
    if ((!tags || tags.length === 0) || !category) {
      console.log('🤖 Generating AI suggestions...');
      const aiSuggestions = await generateIdeaTags(title, description);
      
      if (!tags || tags.length === 0) {
        tags = aiSuggestions.tags;
        console.log('✨ AI suggested tags:', tags);
      }
      
      if (!category) {
        category = aiSuggestions.category;
        console.log('✨ AI suggested category:', category);
      }
    }
    
    const isMongoConnected = mongoose.connection.readyState === 1;
    
    if (isMongoConnected) {
      const idea = new Idea({
        user: req.user.id,
        title,
        description,
        category: category || 'General',
        tags: Array.isArray(tags) ? tags : (tags ? tags.split(',').map(t => t.trim()) : [])
      });
      await idea.save();
      console.log('💾 Idea saved to MongoDB:', idea._id);
      res.json(idea);
    } else {
  
      const newIdea = {
        _id: Date.now().toString(),
        user: { _id: req.user.id, name: req.user.name || 'User' },
        title,
        description,
        category: category || 'General',
        tags: Array.isArray(tags) ? tags : (tags ? tags.split(',').map(t => t.trim()) : []),
        likes: [],
        comments: [],
        createdAt: new Date()
      };
      tempIdeas.unshift(newIdea);
      console.log('💾 Idea saved to memory:', newIdea._id);
      res.json(newIdea);
    }
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.getAllIdeas = async (req, res) => {
  try {
    const isMongoConnected = mongoose.connection.readyState === 1;
    
    if (isMongoConnected) {
      const ideas = await Idea.find().populate('user', ['name']).sort({ createdAt: -1 });
      res.json(ideas);
    } else {
   
      res.json(tempIdeas);
    }
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.getMyIdeas = async (req, res) => {
  try {
    const isMongoConnected = mongoose.connection.readyState === 1;
    
    if (isMongoConnected) {
      const ideas = await Idea.find({ user: req.user.id }).sort({ createdAt: -1 });
      res.json(ideas);
    } else {
   
      const myIdeas = tempIdeas.filter(idea => idea.user._id === req.user.id);
      res.json(myIdeas);
    }
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.updateIdea = async (req, res) => {
  try {
    const isMongoConnected = mongoose.connection.readyState === 1;
    
    if (isMongoConnected) {
      const idea = await Idea.findById(req.params.id);
      if (!idea) return res.status(404).json({ msg: 'Idea not found' });
      if (idea.user.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });

      const { title, description, tags, category } = req.body;
      idea.title = title || idea.title;
      idea.description = description || idea.description;
      idea.category = category || idea.category;
      idea.tags = Array.isArray(tags) ? tags : (tags ? tags.split(',').map(t => t.trim()) : idea.tags);

      await idea.save();
      res.json(idea);
    } else {
     
      const idea = tempIdeas.find(i => i._id === req.params.id);
      if (!idea) return res.status(404).json({ msg: 'Idea not found' });
      if (idea.user._id !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });
      
      const { title, description, tags, category } = req.body;
      idea.title = title || idea.title;
      idea.description = description || idea.description;
      idea.category = category || idea.category;
      idea.tags = Array.isArray(tags) ? tags : (tags ? tags.split(',').map(t => t.trim()) : idea.tags);
      
      res.json(idea);
    }
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.deleteIdea = async (req, res) => {
  try {
    const isMongoConnected = mongoose.connection.readyState === 1;
    
    if (isMongoConnected) {
      const idea = await Idea.findById(req.params.id);
      if (!idea) return res.status(404).json({ msg: 'Idea not found' });
      if (idea.user.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });
      await Idea.findByIdAndDelete(req.params.id);
      res.json({ msg: 'Idea removed' });
    } else {
  
      const ideaIndex = tempIdeas.findIndex(i => i._id === req.params.id);
      if (ideaIndex === -1) return res.status(404).json({ msg: 'Idea not found' });
      
      const idea = tempIdeas[ideaIndex];
      if (idea.user._id !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });
      
      tempIdeas.splice(ideaIndex, 1);
      res.json({ msg: 'Idea removed' });
    }
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.likeIdea = async (req, res) => {
  try {
    const isMongoConnected = mongoose.connection.readyState === 1;
    
    if (isMongoConnected) {
      const idea = await Idea.findById(req.params.id);
      if (!idea) return res.status(404).json({ msg: 'Idea not found' });

      const liked = idea.likes.find(l => l.toString() === req.user.id);
      if (liked) {
        idea.likes = idea.likes.filter(l => l.toString() !== req.user.id);
      } else {
        idea.likes.unshift(req.user.id);
      }
      await idea.save();
      res.json(idea.likes);
    } else {
   
      const idea = tempIdeas.find(i => i._id === req.params.id);
      if (!idea) return res.status(404).json({ msg: 'Idea not found' });
      
      const likedIndex = idea.likes.findIndex(l => l === req.user.id);
      if (likedIndex > -1) {
        idea.likes.splice(likedIndex, 1);
      } else {
        idea.likes.push(req.user.id);
      }
      res.json(idea.likes);
    }
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.commentIdea = async (req, res) => {
  try {
    const isMongoConnected = mongoose.connection.readyState === 1;
    
    if (isMongoConnected) {
      const idea = await Idea.findById(req.params.id);
      if (!idea) return res.status(404).json({ msg: 'Idea not found' });

      const comment = {
        user: req.user.id,
        text: req.body.text,
        name: req.user.name || 'User'
      };
      idea.comments.unshift(comment);
      await idea.save();
      res.json(idea.comments);
    } else {
    
      const idea = tempIdeas.find(i => i._id === req.params.id);
      if (!idea) return res.status(404).json({ msg: 'Idea not found' });
      
      const comment = {
        user: req.user.id,
        text: req.body.text,
        name: req.user.name || 'User',
        createdAt: new Date()
      };
      idea.comments.unshift(comment);
      res.json(idea.comments);
    }
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};
