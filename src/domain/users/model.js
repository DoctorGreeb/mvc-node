let users = [
    { id: 1, username: 'admin', age: 30 },
];

module.exports = {
    create: ({ username, age }) => {
        const newUser = {
            username,
            age,
            id: String(Date.now()),
        }

        if(!users.find((user) => user.username === users)) {
            users.push(newUser);
        } else {
            throw new Error('Пользователь с таким именем уже существует');
        }
        return newUser;
    },
    removeById: ({ id }) => {
        const userIndex = users.findIndex(user => user.id === String(id));
        if(userIndex === -1) {
            throw new Error('Пользователь с таким id не существует');
        }
        users.splice(userIndex, 1);
        return id;
    },
    removeByUsername: ({ username }) => {},
    getAll: () => {
        return users;
    },
    getById: ({ id }) => {
        return users.find((user) => user.id === id);
    },
};