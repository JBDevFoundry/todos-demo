const express = require('express');
const router = express.Router();
const Todo = require('../models/Todo');
const GoogleTasksService = require('../services/googleTasksService');
const { authenticateGoogle } = require('../middleware/googleAuth');


const getTaskListId = async (accessToken) => {
    const tasksService = new GoogleTasksService(accessToken);
    return await tasksService.getTaskList();
}

router.post('/sync/:todoId', authenticateGoogle, async (req, res) => {
    try {
        const { todoId } = req.params;
        const todo = await Todo.findById(todoId);

        if (!todo) {
            return res.status(404).json({ error: 'Todo not found' });
        }

        if (!req.googleAccessToken) {
            return res.status(401).json({ error: 'Google authentication required' });
        }

        const tasksService = new GoogleTasksService(req.googleAccessToken);
        const taskListId = await getTaskListId(req.googleAccessToken);

        let googleTask;
        if (todo.googleTaskId) {
            googleTask = await tasksService.updateTask(taskListId, todo.googleTaskId, todo);
        } else {
            googleTask = await tasksService.createTask(taskListId, todo);
            todo.googleTaskId = googleTask.id;
            await todo.save();
        }

        res.json({
            message: 'Todo synced with Google Tasks',
            googleTaskId: googleTask.id
        });
    } catch (error) {
        console.error('Error syncing with Google Tasks:', error);
        res.status(500).json({ error: error.message });
    }
});

router.delete('/sync/:todoId', authenticateGoogle, async (req, res) => {
    try {
        const { todoId } = req.params;
        const todo = await Todo.findById(todoId);

        if (!todo || !todo.googleTaskId) {
            return res.json({ message: 'No Google Task to delete' });
        }

        if (!req.googleAccessToken) {
            return res.status(401).json({ error: 'Google authentication required' });
        }

        const tasksService = new GoogleTasksService(req.googleAccessToken);
        const taskListId = await getTaskListId(req.googleAccessToken);

        await tasksService.deleteTask(taskListId, todo.googleTaskId);

        todo.googleTaskId = null;
        await todo.save();

        res.json({ message: 'Google Task deleted' });
    } catch (error) {
        console.error('Error deleting Google Task:', error);
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;