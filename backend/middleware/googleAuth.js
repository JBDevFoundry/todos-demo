const { google } = require('googleapis');

const authenticateGoogle = async (req, res, next) => {

    // mock impl
    // const mockToken = process.env.MOCK_GOOGLE_TOKEN || null;
    // if (mockToken) {
    //     req.googleAccessToken = mockToken;
    // }
    //next();

    try {
        // Get token from Authorization header
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ error: 'Google authentication required' });
        }

        const accessToken = authHeader.split(' ')[1];

        // Verify token is valid (optional - Google APIs will reject invalid tokens)
        const oauth2Client = new google.auth.OAuth2();
        oauth2Client.setCredentials({ access_token: accessToken });

        // Store token for use in routes
        req.googleAccessToken = accessToken;

        next();
    } catch (error) {
        console.error('Auth error:', error);
        res.status(401).json({ error: 'Invalid authentication token' });
    }
};

module.exports = { authenticateGoogle };