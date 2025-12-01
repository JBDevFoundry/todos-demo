const GoogleService = require('./googleService');

class GoogleTasksService {

    constructor(accessToken) {
        this.googleService = new GoogleService(accessToken);
    }

    async getTaskList() {
        try {
            const tasksClient = await this.googleService.getTasksClient();
            const response = await tasksClient.tasklists.list();
            
            // @default should always exist, but if not, use the first list
            const defaultList = response.data.items?.find(list => list.id === '@default');
            
            if (defaultList) {
                return '@default';
            }
            
            // Fallback: use first available list
            if (response.data.items && response.data.items.length > 0) {
                return response.data.items[0].id;
            }
            
            // Last resort: create a new list
            const newList = await this.createTaskList('My Todos');
            return newList.id;
        } catch (error) {
            console.error('Error getting task list:', error);
            console.error('Error details:', error.response?.data || error.message);
            throw new Error(`Failed to get Google Tasks list: ${error.message}`);
        }
    }

    async createTaskList(title) {
        try {
            const tasksClient = await this.googleService.getTasksClient();
            const response = await tasksClient.tasklists.insert({
                requestBody: {
                    title: title
                }
            });
            return response.data;
        } catch (error) {
            console.error('Error creating task list:', error);
            throw new Error('Failed to create Google Tasks list');
        }
    }

    async createTask(taskListId, todo) {
        try {
            const tasksClient = await this.googleService.getTasksClient();
            const response = await tasksClient.tasks.insert({
                tasklist: taskListId,
                requestBody: {
                    title: todo.text,
                    status: todo.completed ? 'completed' : 'needsAction',
                    due: todo.dueDate ? new Date(todo.dueDate).toISOString() : undefined
                }
            });
            return response.data;
        } catch (error) {
            console.error('Error creating task:', error);
            console.error('Error details:', error.response?.data || error.message);
            throw new Error(`Failed to create Google Task: ${error.message}`);
        }
    }

    async updateTask(taskListId, googleTaskId, todo) {
        try {
            const tasksClient = await this.googleService.getTasksClient();
            const response = await tasksClient.tasks.update({
                tasklist: taskListId,
                task: googleTaskId,
                requestBody: {
                    title: todo.text,
                    status: todo.completed ? 'completed' : 'needsAction',
                    due: todo.dueDate ? new Date(todo.dueDate).toISOString() : undefined
                }
            });
            return response.data;
        } catch (error) {
            console.error('Error updating task:', error);
            throw new Error('Failed to update Google Task');
        }
    }

    async deleteTask(taskListId, googleTaskId) {
        try {
            const tasksClient = await this.googleService.getTasksClient();
            await tasksClient.tasks.delete({
                tasklist: taskListId,
                task: googleTaskId
            });
            return true;
        } catch (error) {
            console.error('Error deleting task:', error);
            throw new Error('Failed to delete Google Task');
        }
    }
}

module.exports = GoogleTasksService;