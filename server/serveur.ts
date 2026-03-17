import http from 'http';
import dotenv from 'dotenv';

import { Server as IOServer } from 'socket.io';
import LobbyManager from './LobbyManager.ts';
import Joueur from '../common/entite/Joueur.ts';
import type { Lobby } from '../common/Lobby.ts';

dotenv.config();
const PORT = process.env.PORT || '8080';

const lobbies: Lobby[] = [];


const httpServer = http.createServer((_req, res) => {
	res.statusCode = 200;
	res.setHeader('Content-Type', 'text/plain');
});

const io = new IOServer(httpServer, { cors: { origin: true } });
const lobbyManager = new LobbyManager(io);

io.on('connection', socket => {
	console.log(`Nouvelle connexion du client ${socket.id}`);

	// --- LOGIQUE DES LOBBY ---
	socket.on('getLobbies', () => {
        socket.emit('listLobbies', lobbyManager.getLobbiesList());
    });

	socket.on('createGame', () => {
        const roomId = lobbyManager.créerPartie();
        // On renvoie l'ID au créateur pour qu'il sache où aller
        socket.emit('gameCreated', roomId); 
    });

	socket.on('joinRoom', (roomId) => {
        const partie = lobbyManager.getPartie(roomId);
        if (partie) {
            socket.join(roomId);
            console.log(`Joueur ${socket.id} a rejoint le lobby ${roomId}`);
        }
    });

	// // --- LOGIQUE EN JEU ---
	socket.on('newPlayer', ( {nom, img, vie, vitesse, roomId}) => {
		const partie = lobbyManager.getPartie(roomId);
        if (partie) {
            const joueur = new Joueur(socket.id, nom, img, vie, vitesse);
            partie.addJoueur(socket.id, joueur);
        }
	});

	socket.on('startGame', (data) => {
    const partie = lobbyManager.getPartie(data.roomId);
    if (partie) {
        console.log(`Lancement de la partie : ${data.roomId}`);
        partie.start();
    } else {
        console.error("Impossible de lancer la partie : ID introuvable", data.roomId);
    }
});

	socket.on('input', ({ roomId, touches }) => {
        const partie = lobbyManager.getPartie(roomId);
        if (partie) {
            partie.setInput(socket.id, touches);
        }
    });

    socket.on('disconnect', () => {
		console.log(`Déconnexion : ${socket.id}`);
		// TODO : Stocker dans quel lobby était le joueur
	});
});

httpServer.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}/`);
});
