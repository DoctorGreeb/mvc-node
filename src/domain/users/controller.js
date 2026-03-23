const userModel = require('./model');

module.exports = {
    getAll: (req, res) => {
        return res.render('users.hbs', { users: userModel.getAll() });
    },
    create: (req, res) => {
        try {
            const { username, age } = req.body;

            if (!age || !username) {
                throw new Error('Поля не заполнены');
            }

            userModel.create({ username, age });
            return res.redirect('/users');
        } catch (e) {
            return res.render('users-error.hbs', {
                message: e.message,
            });
        }
    },
    removeById: (req, res) => {
        try {
            const id = req.query.id;

            if (!id) {
                throw new Error('id не заполнен');
            }

            userModel.removeById({ id });
            res.render('users-view.hbs', {
                message: e.message,
            });
        } catch (e) {
            return res.render('users-view.hbs', {
                message: e.message,
            });
        }
    },
};