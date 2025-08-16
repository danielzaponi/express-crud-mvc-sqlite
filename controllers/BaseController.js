// controllers/BaseController.js
class BaseController {
    success(res, data = {}, status = 200) {
        return res.status(status).json({ success: true, ...data });
    }

    error(res, message = 'Erro interno', status = 500) {
        return res.status(status).json({ success: false, error: message });
    }

    notFound(res, message = 'Não encontrado') {
        return res.status(404).json({ success: false, error: message });
    }

    datatable(res, rows) {
        return res.json({ data: rows });
    }
}

module.exports = BaseController;