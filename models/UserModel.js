// models/UserModel.js
const db = require('../db');

class UserModel {
    static all(callback) {
        db.all('SELECT * FROM users ORDER BY id DESC', [], (err, rows) => callback(err, rows));
    }

    static findById(id, callback) {
        db.get('SELECT * FROM users WHERE id = ?', [id], (err, row) => callback(err, row));
    }

    static create(data, callback) {
        const { name, email, phone } = data;
        db.run(
            'INSERT INTO users (name, email, phone) VALUES (?, ?, ?)', [name, email, phone],
            function(err) { callback(err, { id: this ? this.lastID : null }); }
        );
    }

    static update(id, data, callback) {
        const { name, email, phone } = data;
        db.run(
            'UPDATE users SET name = ?, email = ?, phone = ? WHERE id = ?', [name, email, phone, id],
            function(err) { callback(err, { changes: this ? this.changes : 0 }); }
        );
    }

    static delete(id, callback) {
        db.run('DELETE FROM users WHERE id = ?', [id], function(err) { callback(err, { changes: this ? this.changes : 0 }); });
    }
}

module.exports = UserModel;