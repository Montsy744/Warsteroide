import http from 'http';
import dotenv from 'dotenv';

const httpServer = http.createServer((_req, res) => {
	res.statusCode = 200;
	res.setHeader('Content-Type', 'text/plain');
});

dotenv.config();
const PORT = process.env.PORT || '8080';
