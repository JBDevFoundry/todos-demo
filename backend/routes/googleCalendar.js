const express = require('express');
const router = express.Router();
const Todo = require('../models/Todo');
const GoogleCalendarService = require('../services/googleCalendarService');
const { authenticateGoogle } = require('../middleware/googleAuth');


router.post('/event/:todoId', authenticateGoogle, async (req, res) => {
    try {
        const { todoId } = req.params;
        const todo = await Todo.findById(todoId);

        if (!todo) {
            return res.status(404).json({ error: 'Todo not found' });
        }

        if (!todo.dueDate) {
            return res.status(400).json({ error: 'Todo must have a due date' });
        }

        if (!req.googleAccessToken) {
            return res.status(401).json({ error: 'Google authentication required' });
        }

        const calendarService = new GoogleCalendarService(req.googleAccessToken);
        let event;

        if (todo.googleCalendarEventId) {
            event = await calendarService.updateEvent(todo.googleCalendarEventId, todo);
        } else {
            event = await calendarService.createEvent(todo);
            todo.googleCalendarEventId = event.id;
            await todo.save();
        }
        
        res.json({
            message: 'Calendar event created/updated',
            eventId: event.id
        });
    } catch (error) {
        console.error('Error with calendar event:', error);
        res.status(500).json({ error: error.message });
    }
});

router.delete('/event/:todoId', authenticateGoogle, async (req, res) => {
    try {
        const { todoId } = req.params;
        const todo = await Todo.findById(todoId);

        if (!todo || !todo.googleCalendarEventId) {
            return res.json({ message: 'No calendar event to delete' });
        }

        if (!req.googleAccessToken) {
            return res.status(401).json({ error: 'Google authentication required' });
        }

        const calendarService = new GoogleCalendarService(req.googleAccessToken);
        await calendarService.deleteEvent(todo.googleCalendarEventId);

        todo.googleCalendarEventId = null;
        await todo.save();

        res.json({ message: 'Calendar event deleted'});
    } catch (error) {
        console.error('Error deleting calendar event:', error);
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;