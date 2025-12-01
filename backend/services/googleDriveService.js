const GoogleService = require('./googleService');

class GoogleDriveService {
    constructor(accessToken) {
        this.googleService = new GoogleService(accessToken);
    }

    async exportToDrive(todos, filename = 'todos-export.json') {
        try {
            const driveClient = await this.googleService.getDriveClient();

            const fileMetadata = {
                name: filename,
                mimeType: 'application/json',
            };

            const fileContent = JSON.stringify(todos, null, 2);
            const media = {
                mimeType: 'application/json',
                body: fileContent,
            };

            const createFileBody = {
                requestBody: fileMetadata,
                media: media,
                fields: 'id, name, webViewLink',
            };

            const response = await driveClient.files.create(createFileBody);

            return response.data;
        } catch (error) {
            console.error('Error exporting to Drive:', error);
            throw new Error('Failed to export to Google Drive');
        }
    }
}

module.exports = GoogleDriveService;