const AuthService = require('../services/authService');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken'); // No olvides importar esto para el middleware
const authService = new AuthService();

// El diccionario para el "Jojolete"
let sesionesActivas = {}; 

exports.register = async (req, res) => {
    try {
        await authService.register(req.body);
        res.status(201).json({ "message": "Usuario del Administrador Registrado" });
    } catch (error) {
        res.status(500).json({ 'error': error.message });
    }
};

// --- AQUÍ ESTABA EL ERROR: Agregamos "async" antes de (req, res) ---
exports.login = async (req, res) => { 
    try {
        const { email, password } = req.body;
        
        // Ahora el await sí va a funcionar porque la función es async
        const UserAuth = await authService.filterByEmail(email);
        
        if (!UserAuth) {
            return res.status(401).json({ "message": "Usuario administrador no encontrado" });
        }
        
        // Ojo: comparamos con UserAuth.password
        const passwordMatch = bcrypt.compareSync(password, UserAuth.password);
        
        if (!passwordMatch) {
            return res.status(401).json({ "message": "contraseña incorrecta" });
        }
        
        const payload = { email: UserAuth.email };
        const tokenReal = authService.generateToken(payload);

        // CREAMOS EL JOJOLETE (Token Opaco)
        const tokenDisfrazado = "jojolete_" + Math.random().toString(36).substring(7);
        
        // Guardamos la relación secreta
        sesionesActivas[tokenDisfrazado] = tokenReal;

        // Enviamos la palabra random al navegador
        res.status(200).send(tokenDisfrazado);
        
    } catch (error) {
        res.status(500).json({ "error": error.message });
    }
};

// El Middleware que el profe quiere ver
exports.verificarJojolete = (req, res, next) => {
    const authHeader = req.header('Authorization');
    const palabraRecibida = authHeader ? authHeader.replace('Bearer ', '') : null;

    const tokenReal = sesionesActivas[palabraRecibida];

    if (!tokenReal) {
        return res.status(401).send("No tienes permiso. xd");
    }

    try {
        // Usa la misma clave secreta que tengas en tu authService
        const verificado = jwt.verify(tokenReal, 'secretKey'); 
        req.user = verificado;
        next(); 
    } catch (error) {
        res.status(400).send("Sesión expirada");
    }
};