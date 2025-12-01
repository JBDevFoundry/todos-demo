const GoogleService = require('./googleService');

class GoogleCalendarService {

    constructor(accessToken) {
        this.googleService = new GoogleService(accessToken);
    }

    async createEvent(todo) {
        try {
            if (!todo.dueDate) {
                throw new Error('Todo must have a due date to create calendar event');
            }

            const calendarClient = await this.googleService.getCalendarClient();
            const event = {
                summary: todo.text,
                description: `Todo: ${todo.text}`,
                start: {
                    dateTime: new Date(todo.dueDate).toISOString(),
                    timeZone: 'America/New_York'
                },
                end: {
                    dateTime: new Date(new Date(todo.dueDate).getTime() + 60 * 60 * 1000).toISOString(),
                    timeZone: 'America/New_York'
                },
                reminders: {
                    useDefault: false,
                    overrides: [
                        { method: 'email', minutes: 24 * 60 },
                        { method: 'popup', minutes: 60 },
                    ],
                }
            }
            
            const response = await calendarClient.events.insert({
                calendarId: 'primary',
                requestBody: event,
            })

            return response.data;
        } catch (error) {
            console.error('Error creating calendar event:', error);
            throw new Error('Failed to create calendar event');
        }
    }

    async updateEvent(eventId, todo) {
        try {
            if (!todo.dueDate) {
                throw new Error('Todo must have a due date to update calendar event');
            }

            const calendarClient = await this.googleService.getCalendarClient();
            const event = {
                summary: todo.text,
                description: `Todo: ${todo.text}`,
                start: {
                    dateTime: new Date(todo.dueDate).toISOString(),
                    timeZone: 'America/New_York'
                },
                end: {
                    dateTime: new Date(new Date(todo.dueDate).getTime() + 60 * 60 * 1000).toISOString(),
                    timeZone: 'America/New_York'
                }
            }

            const response = await calendarClient.events.update({
                calendarId: 'primary',
                eventId: eventId,
                requestBody: event
            });

            return response.data;
        } catch (error) {
            console.error('Error updating calendar event:', error);
            throw new Error('Failed to update calendar event');
        }
    }

    async deleteEvent(eventId) {
        try {
            const calendarClient = await this.googleService.getCalendarClient();
            await calendarClient.events.delete({
                calendarId: 'primary',
                eventId: eventId
            })
            return true;
        } catch (error) {
            console.error('Error deleting calendar event:', error);
            throw new Error('Failed to delete calendar event');
        }
    }
}

module.exports = GoogleCalendarService;
