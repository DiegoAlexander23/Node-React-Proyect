const UserAUth = require('../models/authModel');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

class AuthService {
    constructor() {}
    
    async register(data) {
        data.password = await bcrypt.hash(data.password, 10);
        
        // --- DESCOMENTAR PARA MONGO DB ---
        // const usertAuth = new UserAUth(data);
        // return await usertAuth.save();
        
        // ACTIVO PARA MYSQL
        return await UserAUth.create(data); 
    }
    
    async filterByEmail(email) { 
        // PARA MONGO DB
        // return await UserAUth.findOne({ email });
        
        //PARA MYSQL 
        return await UserAUth.findOne({ where: { email } });
    }

    generateToken(payload) {
        return jwt.sign(payload, 'secret-key');
    }
}

module.exports = AuthService;
