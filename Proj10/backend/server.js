import http from 'http';
import cors from 'cors';
import dotenv from 'dotenv'
import connect from 'connect';
import { connectDB } from './db.js';
import {routes} from './routes/studentRoutes.js'

const app = connect();
app.use(cors());
dotenv.config()
const PORT = process.env.PORT
connectDB();

app.use(http.createServer(routes))

app.listen(PORT, ()=>console.log(`Server running on ${PORT}`));
