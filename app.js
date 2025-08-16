// app.js
const express = require('express');
const bodyParser = require('body-parser');
const methodOverride = require('method-override');
const path = require('path');
const routes = require('./routes/routes');

const app = express();

app.locals.appName = 'CRUD MVC';

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', routes);
app.use((req, res) => {
    res.status(404).render('error/index', {
        title: 'Página não encontrada',
        url: req.originalUrl,
        controller: 'erro',
        appName: app.locals.appName,
        scripts: []
    });
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server started on http://localhost:${PORT}`));