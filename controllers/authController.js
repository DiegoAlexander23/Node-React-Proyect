const AuthService = require('../services/authService');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const authService = new AuthService();

exports.register = async (req, res) => {
    try {
        await authService.register(req.body);
        res.status(201).json({ "message": "Usuario del Administrador Registrado" });
    } catch (error) {
        res.status(500).json({ 'error': error.message });
    }
};

// Corrección: Se agregó 'async' aquí abajo
exports.login = async (req, res) => { 
    try {
        const { email, password } = req.body;
        const UserAuth = await authService.filterByEmail(email);
        
        if (!UserAuth) {
            return res.status(401).json({ "message": "Usuario administrador no encontrado" });
        }
        
        // Corrección de seguridad:bcrypt necesita comparar el password con el hash guardado (UserAuth.password)
        const passwordMatch = bcrypt.compareSync(password, UserAuth.password);
        
        if (!passwordMatch) {
            return res.status(401).json({ "message": "contraseña incorrecta" });
        }
        
        const payload = {
            email: UserAuth.email
        };
        
        const token = authService.generateToken(payload);
        res.status(201).send(token);
        
    } catch (error) {
        res.status(500).json({ "error": error.message });
    }
};
