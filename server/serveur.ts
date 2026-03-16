import http from 'http';
import dotenv from 'dotenv';

import { Server as IOServer } from 'socket.io';
import PartieServeur from './Partie/PartieServeur.ts';
import Joueur from '../common/entite/Joueur.ts';

dotenv.config();
const PORT = process.env.PORT || '8080';


const httpServer = http.createServer((_req, res) => {
	res.statusCode = 200;
	res.setHeader('Content-Type', 'text/plain');
});

const io = new IOServer(httpServer, { cors: { origin: true } });
const ps = new PartieServeur(io);

io.on('connection', socket => {
	console.log(`Nouvelle connexion du client ${socket.id}`);

	socket.on('newPlayer', ( {nom, img, vie, vitesse}) => {
		const joueur = new Joueur(socket.id, nom, img, vie, vitesse);
		ps.addJoueur(socket.id, joueur);
	});
	/* 
    socket.on('message', (data : Message) => {
		ch.addMessage(data.text, data.author);
		io.emit('transmition', ch.messageHistory);
	});
    */
	socket.on('startGame', (data) => {
		console.log(`Lancement de la partie en difficulté : ${data.difficulte}`);
		ps.start(); // C'est ICI que la boucle setInterval se lance
	});

    socket.on('disconnect', () => {
		console.log(`Déconnexion : ${socket.id}`);
		ps.removeJoueur(socket.id);
	});
});

httpServer.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}/`);
});
