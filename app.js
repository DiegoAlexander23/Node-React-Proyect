const express = require('express');
const app = express();
const cors = require('cors');
const DashboardRouter=require("./routers/dashboardRouther")

// Carga la conexión configurada (sea Mongo o MySQL)
require('./database/connection'); 

const usersRouter = require('./routers/userRouters');
const authRouter = require('./routers/authRouters');

app.use(cors()); 
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Servidor funcionando');
});

app.use('/users', usersRouter); 
app.use('/auth', authRouter);
app.use('/dashboard', DashboardRouter)

// CONFIGURACIÓN PARA MONGO DB 
/*
app.listen(3000, () => {
    console.log('Servidor corriendo en puerto 3000 con MONGODB');
});
*/

// CONFIGURACIÓN PARA MYSQL 
const sequelize = require('./database/connection');
sequelize.sync({ alter: true }) 
  .then(() => {
    app.listen(3000, () => {
      console.log('Servidor corriendo en puerto 3000 con MYSQL (XAMPP)');
    });
  })
  .catch(err => console.log('Error al sincronizar MySQL:', err));
