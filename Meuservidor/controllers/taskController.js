const taskService = require('../services/taskService');

const getRequestBody = (req) => {
    return new Promise((resolve, reject) => {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        req.on('end', () => {
            try {
                resolve(body ? JSON.parse(body) : {});
            } catch (error) {
                reject(error);
            }
        });
    });
};

const taskController = {
    listTasks: (req, res) => {
        const tasks = taskService.getAllTasks();
        res.statusCode = 200;
        res.end(JSON.stringify(tasks));
    },

    createTask: async (req, res) => {
        try {
            const body = await getRequestBody(req);
            
            if (!body.title) {
                res.statusCode = 400;
                return res.end(JSON.stringify({ message: 'Título é obrigatório' }));
            }

            const newTask = taskService.addTask(body.title);
            res.statusCode = 201;
            res.end(JSON.stringify(newTask));
        } catch (error) {
            res.statusCode = 500;
            res.end(JSON.stringify({ message: 'Erro interno no servidor' }));
        }
    },

    updateTask: async (req, res, id) => {
        try {
            const body = await getRequestBody(req);
            const updatedTask = taskService.updateTask(id, body);
            
            if (!updatedTask) {
                res.statusCode = 404;
                return res.end(JSON.stringify({ message: 'Tarefa não encontrada' }));
            }
            
            res.statusCode = 200;
            res.end(JSON.stringify(updatedTask));
        } catch (error) {
            res.statusCode = 500;
            res.end(JSON.stringify({ message: 'Erro interno' }));
        }
    },

    deleteTask: (req, res, id) => {
        const deleted = taskService.deleteTask(id);
        
        if (!deleted) {
            res.statusCode = 404;
            return res.end(JSON.stringify({ message: 'Tarefa não encontrada' }));
        }
        
        res.statusCode = 200;
        res.end(JSON.stringify({ message: 'Removida' }));
    }
};

module.exports = taskController;