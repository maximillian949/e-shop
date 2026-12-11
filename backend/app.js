import express from 'express';
import 'dotenv/config'
import bodyParser from 'body-parser';
import morgan from 'morgan';
import mongoose from 'mongoose';


import productsRouter from './routers/products.js'
import categoriesRouter from './routers/categories.js'


const app = express();
const api = process.env.API_URL;


//Middleware
app.use(bodyParser.json());
app.use(morgan('dev'));


//Routers
app.use(`${api}/products`, productsRouter)
app.use(`${api}/categories`, categoriesRouter);




mongoose.connect(process.env.CONNECTION_STRING, {
    //useNewUrlParser: true,
    //useUnifiedTopology: true,
    dbName: 'eshop-database'
})
.then(() => {
    console.log('Database connection is ready...');
})
.catch((err) => {
    console.log(err);
})

app.listen(3000, () => {
    console.log(api);
    console.log('server is running on http://localhost:3000');
})