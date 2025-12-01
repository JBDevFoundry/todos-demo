const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

const todosRouter = require('./routes/todos');
const googleTasksRouter = require('./routes/googleTasks');
const googleCalendarRouter = require('./routes/googleCalendar');
const googleExportRouter = require('./routes/googleExport');
const authRouter = require('./routes/auth');

app.use('/api/todos', todosRouter);
app.use('/api/google/tasks', googleTasksRouter);
app.use('/api/google/calendar', googleCalendarRouter);
app.use('/api/google/export', googleExportRouter);
app.use('/api/google/auth', authRouter);

app.get('/', (req, res) => {
    res.json({ message: 'Todo API is running!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => console.log('Connected to MongoDB'))
    .catch((error) => console.error('MongoDB connection error:', error));