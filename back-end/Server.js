// const express = require('express')
// const mongoose=require('mongoose')
// const cors=require('cors')


// const routes = require('./routes/projectRoute')

// require('dotenv').config()

// const app= express()
// const port =process.env.PORT || 5000;

// app.use(express.json())
// app.use(cors())

// mongoose
//     .connect(process.env.MONGODB_URL)
//     .then(()=> console.log('Connected to MongoDB...'))
//     .catch((err) => console.log(err))

// app.use(routes)

// app.listen(port, () => console.log(`App is running on port ${port}`))

const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const routes = require('./routes/projectRoute');

require('dotenv').config()
const port =process.env.PORT || 5000;

const app = express();

// Middlewares
app.use(bodyParser.json());
app.use(cors());

// // Routes
// app.use('/api', projectRoutes);

// Connexion à MongoDB
mongoose
    .connect(process.env.MONGODB_URL)
    .then(()=> console.log('Connected to MongoDB...'))
    .catch((err) => console.log(err))

app.use(routes)
// Lancer le serveur

app.listen(port, () => console.log(`Serveur lancé sur le port ${port}`));
