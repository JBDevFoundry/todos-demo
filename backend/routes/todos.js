const express = require('express');
const router = express.Router();
const Todo = require('../models/Todo');

router.get('/', async(req, res) => {
    try {
        const todos = await Todo.find().sort({ createdAt: -1 });
        return res.json(todos);
    } catch(error) {
        return res.status(500).json({ error: error.message });
    }
});

router.post('/', async (req, res) => {
    try{
        const { text, dueDate } = req.body;

        if (!text || text.trim() === '') {
            return res.status(400).json({ error: 'Text is required' });
        }

        const todoData = { text: text.trim() };
        if (dueDate) {
            todoData.dueDate = new Date(dueDate);
        }

        const todo = new Todo(todoData);
        const savedTodo = await todo.save();
        return res.status(201).json(savedTodo);
    } catch(error){
        return res.status(500).json({ error: error.message });
    }
})

router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const todo = await Todo.findById(id);

        if (!todo) {
            return res.status(404).json({ error: 'Todo not found' });
        }

        todo.completed = !todo.completed;
        const updatedTodo = await todo.save();
        return res.json(updatedTodo);
    } catch(error) {
        return res.status(500).json({ error: error.message });
    }
})

router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const todo = await Todo.findByIdAndDelete(id);

        if (!todo) {
            return res.status(404).json({ error: 'Todo not found' });
        }

        return res.json({ message: 'Todo deleted successfully' });
    } catch(error) {
        return res.status(500).json({ error: error.message });
    }
})

module.exports = router;