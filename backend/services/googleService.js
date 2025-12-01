const { google } = require('googleapis');

class GoogleService {
    
    constructor(accessToken) {
        this.accessToken = accessToken;
    }

    getAuthClient() {
        const oauth2Client = new google.auth.OAuth2(
            process.env.GOOGLE_CLIENT_ID,
            process.env.GOOGLE_CLIENT_SECRET,
            process.env.GOOGLE_REDIRECT_URI
        );

        if (this.accessToken) {
            oauth2Client.setCredentials({ access_token: this.accessToken });
        }

        return oauth2Client;
    }

    async getTasksClient() {
        const auth = this.getAuthClient();
        return google.tasks({ version: 'v1', auth });
    }

    async getCalendarClient() {
        const auth = this.getAuthClient();
        return google.calendar({ version: 'v3', auth });
    }

    async getDriveClient() {
        const auth = this.getAuthClient();
        return google.drive({ version: 'v3', auth });
    }

    async getSheetsClient() {
        const auth = this.getAuthClient();
        return google.sheets({ version: 'v4', auth });
    }
}

module.exports = GoogleService;