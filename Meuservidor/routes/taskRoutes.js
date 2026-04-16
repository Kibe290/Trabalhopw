const taskController = require('../controllers/taskController');

const taskRoutes = (req, res) => {
    const url = req.url;
    const method = req.method;

    if (url === '/tasks') {
        if (method === 'GET') {
            return taskController.listTasks(req, res);
        }
        if (method === 'POST') {
            return taskController.createTask(req, res);
        }
    }

    const idMatch = url.match(/^\/tasks\/([0-9]+)$/);
    if (idMatch) {
        const id = parseInt(idMatch[1]);
        
        if (method === 'PUT') {
            return taskController.updateTask(req, res, id);
        }
        if (method === 'DELETE') {
            return taskController.deleteTask(req, res, id);
        }
    }

    res.statusCode = 404;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ message: 'Rota não encontrada' }));
};

module.exports = taskRoutes;