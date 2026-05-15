//MySQL
const { DataTypes } = require('sequelize');
const sequelize = require('../database/connection')

const User = sequelize.define('User', {
    nombre: { type: DataTypes.STRING, allowNull: false},
    apellido: { type: DataTypes.STRING },
    email: { type: DataTypes.STRING, unique: true},
    telefono: { type: DataTypes.STRING}
});
module.exports = User;


//MongoDB
/*
const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    nombre: String,
    apellido: String,
    email: String,
    telefono: String
});

const User = mongoose.model('User', UserSchema);
module.exports = User;*/
