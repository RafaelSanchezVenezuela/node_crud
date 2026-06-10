const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

class AuthService {

    async login(username, password) {

        const fakeUser = {
            id: 1,
            username: 'admin',
            password: await bcrypt.hash('123456', 10)
        };

        const passwordMatch = await bcrypt.compare(
            password,
            fakeUser.password
        );

        if (!passwordMatch || username !== fakeUser.username) {
            throw new Error('Invalid credentials');
        }

        const token = jwt.sign(
            {
                userId: fakeUser.id,
                username: fakeUser.username
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '1h'
            }
        );

        return token;
    }
}

module.exports = new AuthService();