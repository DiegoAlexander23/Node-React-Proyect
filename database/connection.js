//MySQL DB
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('diegodb_relacional', 'root', '', {
    host: 'localhost',
    dialect: 'mysql',
    logging: false
});

sequelize.authenticate()
    .then(() => console.log('Conexión exitosa a MySQL'))
    .catch(err => {
        console.error('Error al conectar a MySQL:');
        console.error(err.message); 
    });

module.exports = sequelize;

//Mongo DB
/*
const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/diegodb_no_relacional')
    .then(() => console.log('Conexión exitosa a MongoDB desde connection.js'))
    .catch(err => {
        console.error('Error al conectar a MongoDB:');
        console.error(err.message);
    });

module.exports = mongoose;
*/
