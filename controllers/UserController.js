// controllers/UserController.js
const User = require('../models/UserModel');

exports.index = (req, res) => {
    let params = {
        title: 'Lista de Usuários',
        controller: 'users',
        scripts: ['users.js']
    };
    res.render('users/index', params); // view traz o DataTable que faz AJAX para /api/users
};

exports.apiAll = (req, res) => {
    User.all((err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        // DataTables espera { data: [...] } no carregamento via ajax
        res.json({ data: rows });
    });
};

exports.apiShow = (req, res) => {
    User.findById(req.params.id, (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(row || {});
    });
};

exports.apiCreate = (req, res) => {
    User.create(req.body, (err, info) => {
        if (err) return res.status(400).json({ error: err.message });
        res.json({ success: true, id: info.id });
    });
};

exports.apiUpdate = (req, res) => {
    User.update(req.params.id, req.body, (err, info) => {
        if (err) return res.status(400).json({ error: err.message });
        res.json({ success: true });
    });
};

exports.apiDelete = (req, res) => {
    User.delete(req.params.id, (err, info) => {
        if (err) return res.status(400).json({ error: err.message });
        res.json({ success: true });
    });
};