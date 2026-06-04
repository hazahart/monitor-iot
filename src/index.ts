import express, {Request, Response} from 'express';
import {createServer} from 'http';
import {Server} from 'socket.io';
import cors from 'cors';

import {pool} from './config/database';

const app = express();
app.use(cors());

const server = createServer(app);
const io = new Server(server, {
    cors: {
        origin: '*',
        methods: ['GET', 'POST']
    }
});

pool.query('SELECT NOW()', (err, res) => {
    if (err) {
        console.error('Database connection error:', err);
        process.exit(-1);
    } else {
        console.log('Database connected:', res.rows[0]);
    }
});

app.get('/', (req: Request, res: Response) => {
    res.send('IoT Monitoring Server is running');
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});