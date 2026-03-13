import http from 'http';
import dotenv from 'dotenv';

import { Server as IOServer } from 'socket.io';

dotenv.config();
const PORT = process.env.PORT || '8080';

const httpServer = http.createServer((_req, res) => {
	res.statusCode = 200;
	res.setHeader('Content-Type', 'text/plain');
});

const io = new IOServer(httpServer, { cors: { origin: true } });
io.on('connection', socket => {
	console.log(`Nouvelle connexion du client ${socket.id}`);

    socket.on('')

});

httpServer.listen(PORT, () => {
	console.log(`Server running at http://localhost:${PORT}/`);
});