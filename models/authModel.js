//Para Mongo
/*
const mongoose=require('mongoose');
const Schema= mongoose.Schema
const UserAuthScema= new Schema({
    email:String,
    password:String
})

const UserAuth=mongoose.model('UserAuth',UserAuthScema)
module.exports=UserAuth*/
    
//Para MySQL

const { DataTypes } = require('sequelize');
const sequelize = require('../database/connection');
const UserAuth = sequelize.define('UserAuth', {
    email: { type: DataTypes.STRING, allowNull: false },
    password: { type: DataTypes.STRING, allowNull: false }
}, { tableName: 'auth_users', timestamps: false });
module.exports = UserAuth;