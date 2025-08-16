const { fakerPT_BR } = require('@faker-js/faker');
const faker = fakerPT_BR;

const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'database.sqlite');
console.log('📂 Usando banco de dados em:', dbPath);

const db = new sqlite3.Database(dbPath);
const TOTAL = 100;

db.serialize(() => {
    // Cria a tabela se não existir
    db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      phone TEXT
    )
  `);

    // Limpa a tabela antes de inserir
    db.run(`DELETE FROM users`, (err) => {
        if (err) {
            console.error('❌ Erro ao limpar tabela:', err.message);
            return;
        }

        console.log('🧹 Tabela "users" limpa com sucesso.');

        const stmt = db.prepare(`INSERT INTO users (name, email, phone) VALUES (?, ?, ?)`);

        for (let i = 0; i < TOTAL; i++) {
            const firstName = faker.person.firstName();
            const lastName = faker.person.lastName();
            const fullName = `${firstName} ${lastName}`;
            const email = faker.internet.email({ firstName, lastName }).toLowerCase();
            const phone = faker.phone.number('(##) ####-####');

            stmt.run(fullName, email, phone, function (err) {
                if (err) {
                    console.error(`❌ Erro ao inserir (${fullName}):`, err.message);
                }
            });
        }

        stmt.finalize(() => {
            console.log(`✅ ${TOTAL} usuários inseridos com sucesso.`);
            db.close();
        });
    });
});