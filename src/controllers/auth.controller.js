const authService = require('../services/auth.service');

class AuthController {

    async login(req, res, next) {

        try {

            const { username, password } = req.body;

            const token = await authService.login(
                username,
                password
            );

            res.json({
                success: true,
                token
            });

        } catch (error) {
            next(error);
        }
    }
}

module.exports = new AuthController();