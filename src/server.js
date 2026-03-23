const express = require('express');
const path = require('path');
const usersController = require('./domain/users/controller');

const PORT = 5000;

const app = express();

app.set('view engine', 'hbs');
app.set('views', path.resolve(__dirname, 'views'));
app.use(express.urlencoded({ extended: false }));

app.get('/users', usersController.getAll);
app.post('/users/create', usersController.create);
app.delete('/users/remove', usersController.removeById);

app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));