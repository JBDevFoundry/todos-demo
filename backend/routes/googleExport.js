const express = require('express');
const router = express.Router();
const Todo = require('../models/Todo');
const GoogleDriveService = require('../services/googleDriveService');
const GoogleSheetService = require('../services/googleSheetService');
const { authenticateGoogle } = require('../middleware/googleAuth');

router.post('/drive', authenticateGoogle, async (req, res) => {
    try {
        if (!req.googleAccessToken) {
            return res.status(401).json({ error: 'Google authentication required' });
        }

        const todos = await Todo.find().sort({ createdAt: -1 });
        const driveService = new GoogleDriveService(req.googleAccessToken);
        const file = await driveService.exportToDrive(todos);

        res.json({
            message: 'Todos exported to Google Drive',
            fileId: file.id,
            fileUrl: file.webViewLink,
        });
    } catch (error) {
        console.error('Error exporting to Drive:', error);
        res.status(500).json({ error: error.message });
    }
});

router.post('/sheets', authenticateGoogle, async (req, res) => {
    try {
        if (!req.googleAccessToken) {
            return res.status(401).json({ error: 'Google authentication required' });
        }

        const todos = await Todo.find().sort({ createdAt: -1 });
        const sheetService = new GoogleSheetService(req.googleAccessToken);
        const result = await sheetService.exportToSheets(todos);

        res.json({
            message: 'Todos exported to Google Sheets',
            spreadsheetId: result.spreadsheetId,
            url: result.url,
        });
    } catch (error) {
        console.error('Error exporting to Sheets:', error);
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;