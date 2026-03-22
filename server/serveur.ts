import http from 'http';
import dotenv from 'dotenv';

import { Server as IOServer } from 'socket.io';
import LobbyManager from './LobbyManager.ts';
import Joueur from '../common/entite/Joueur.ts';
/*import type { Lobby } from '../common/Lobby.ts';*/

dotenv.config();
const PORT = process.env.PORT || '8080';

/*const lobbies: Lobby[] = [];*/
const joueurs: Joueur[] = [];

const httpServer = http.createServer((_req, res) => {
	res.statusCode = 200;
	res.setHeader('Content-Type', 'text/plain');
});

const io = new IOServer(httpServer, { cors: { origin: true } });
const lobbyManager = new LobbyManager(io);

io.on('connection', socket => {
	console.log(`Nouvelle connexion du client ${socket.id}`);

	socket.on('getBestJoueur', () => {
		socket.emit('listBestJoueur', getBestJoueur());
	});

	// --- LOGIQUE DES LOBBY ---
	socket.on('getLobbies', () => {
		socket.emit('listLobbies', lobbyManager.getLobbiesList());
	});

	socket.on(
		'createGame',
		({ nom, maxJoueur, difficulte, canvas_width, canvas_height }) => {
			const roomId = lobbyManager.créerPartie(
				nom,
				maxJoueur,
				difficulte,
				canvas_width,
				canvas_height
			);
			// On renvoie l'ID au créateur pour qu'il sache où aller
			socket.emit('gameCreated', roomId);
		}
	);

	socket.on('joinRoom', roomId => {
		const partie = lobbyManager.getPartie(roomId);
		if (partie) {
			const joueur = joueurs.filter(e => e.id === socket.id);
			if (joueur[0]) {
				partie.addJoueur(socket.id, joueur[0]);
			}

			socket.join(roomId);
			console.log(`Joueur ${socket.id} a rejoint le lobby ${roomId}`);
		}
	});

	// // --- LOGIQUE EN JEU ---
	/*socket.on('newPlayer', ( {nom, img, vie, vitesse, roomId}) => {
		const partie = lobbyManager.getPartie(roomId);
        if (partie) {
            const joueur = new Joueur(socket.id, nom, img, vie, vitesse);
            partie.addJoueur(socket.id, joueur);
        }
	});*/

	socket.on(
		'basePlayer',
		(a: { nom: string; img: string; vie: number; vitesse: number }) => {
			joueurs.push(new Joueur(socket.id, a.nom, a.img, a.vie, a.vitesse));
		}
	);

	socket.on('startGame', data => {
		const partie = lobbyManager.getPartie(data.roomId);
		if (partie) {
			console.log(`Lancement de la partie : ${data.roomId}`);
			partie.start();
		} else {
			console.error(
				'Impossible de lancer la partie : ID introuvable',
				data.roomId
			);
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
		// On parcourt les parties pour trouver celle où se trouve le joueur déconnecté
		for (const partie of lobbyManager['parties'].values()) {
			if (partie['joueurs'].has(socket.id)) {
				partie.removeJoueur(socket.id);
				break; // On peut s'arrêter une fois la partie trouvée
			}
		}
		// TODO : Stocker dans quel lobby était le joueur
	});

	socket.on('leaveGame', ({ roomId }) => {
		// On récupère l'instance de la partie correspondante au roomId
		const partie = lobbyManager.getPartie(roomId);
		if (partie) {
			partie.removeJoueur(socket.id);
		}
	});
});

const getBestJoueur = () => {
	return [...joueurs].sort((a, b) => b.score - a.score).slice(0, 10);
};

httpServer.listen(PORT, () => {
	console.log(`Serveur démarré sur http://localhost:${PORT}/`);
});
