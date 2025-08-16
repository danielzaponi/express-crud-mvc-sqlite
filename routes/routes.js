// routes/users.js
const express = require('express');
const router = express.Router();
const user = require('../controllers/UserController');

// API endpoints para DataTables / AJAX
router.get('/users', user.index);
router.get('/users/api', user.apiAll);
router.get('/users/api/:id', user.apiShow);
router.post('/users/api', user.apiCreate);
router.put('/users/api/:id', user.apiUpdate);
router.delete('/users/api/:id', user.apiDelete);

module.exports = router;