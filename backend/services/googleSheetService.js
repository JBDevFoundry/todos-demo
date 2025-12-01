const GoogleService = require('./googleService');

class GoogleSheetService {
    constructor(accessToken) {
        this.googleService = new GoogleService(accessToken);
    }

    async exportToSheets(todos) {
        try {
            const sheetsClient = await this.googleService.getSheetsClient();

            // create spreadsheet
            const spreadsheetBody = {
                properties: {
                    title: `Todos Export - ${new Date().toLocaleDateString()}`
                },
            };

            const spreadsheet = await sheetsClient.spreadsheets.create({
                requestBody: spreadsheetBody,
            });

            // populate spreadsheet data
            const spreadsheetId = spreadsheet.data.spreadsheetId;
            const sheetId = spreadsheet.data.sheets?.[0]?.properties?.sheetId ?? 0;

            const values = [
                ['Text', 'Completed', 'Due Date', 'Created At'],
                ...todos.map((todo) => [
                    todo.text,
                    todo.completed ? 'Yes' : 'No',
                    todo.dueDate ? new Date(todo.dueDate).toLocaleString() : '',
                    todo.createdAt ? new Date(todo.createdAt).toLocaleString() : '',
                ]),
            ];

            await sheetsClient.spreadsheets.values.update({
                spreadsheetId,
                range: `Sheet1!A1:D${values.length}`,
                valueInputOption: 'RAW',
                requestBody: {
                    values: values
                },
            });

            // format spreadsheet
            const formatRequest = {
                repeatCell: {
                    range: {
                        sheetId,
                        startRowIndex: 0,
                        endRowIndex: 1,
                    },
                    cell: {
                        userEnteredFormat: {
                            backgroundColor: { red: 0.2, green: 0.6, blue: 0.9 },
                            textFormat: { bold: true },
                        },
                    },
                    fields: 'userEnteredFormat(backgroundColor,textFormat)',
                },
            };

            const batchUpdateBody = {
                requests: [formatRequest],
            };

            await sheetsClient.spreadsheets.batchUpdate({
                spreadsheetId,
                requestBody: batchUpdateBody,
            });


            // generate direct link for user access 
            return {
                spreadsheetId,
                url: `https://docs.google.com/spreadsheets/d/${spreadsheetId}`,
            };
        } catch (error) {
            console.error('Error exporting to Google Sheets', error);
            throw new Error('Failed to export to Google Sheets');
        }
    }
}

module.exports = GoogleSheetService;