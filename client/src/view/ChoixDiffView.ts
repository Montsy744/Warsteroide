import type { Socket } from 'socket.io-client';
import Router from '../Router/Router';
import View from './View';
import type GameView from './GameView';

export default class ChoixDiffView extends View {
    socket: Socket;
    gameView: GameView;

    constructor(element: HTMLElement, socket: Socket, gameView: GameView) {
		super(element);
        this.socket = socket;
        this.gameView = gameView;

		this.element
            .querySelector('.facile')?.addEventListener('click', e => {
                e.preventDefault();
                localStorage.setItem('difficulte', 'facile');
                this.creerEtRejoindrePartie();
            });

        this.element
            .querySelector('.moyen')?.addEventListener('click', e => {
                e.preventDefault();
                localStorage.setItem('difficulte', 'moyen');
                this.creerEtRejoindrePartie();
            });

        this.element
            .querySelector('.difficile')?.addEventListener('click', e => {
                e.preventDefault();
                localStorage.setItem('difficulte', 'difficile');
                this.creerEtRejoindrePartie();
            });

        this.socket.on('gameCreated', (roomId: string) => {
            console.log("Succès : Lobby créé sur le serveur avec l'ID :", roomId);
            
            // 1. On donne l'ID à la vue de jeu
            this.gameView.setRoomId(roomId);
            
            // 2. On rejoint la room socket.io
            this.socket.emit('joinRoom', roomId);
            
            // 3. On change de vue
            Router.navigate('/game');
        });
	}
    

    private creerEtRejoindrePartie() {
        console.log("Demande de création de partie au serveur...");
        this.socket.emit('createGame', {
            difficulte: localStorage.getItem('difficulte'),
            canvas_width: window.innerWidth,
            canvas_height: window.innerHeight
        });
    }

	show() {
		super.show();
	}

	hide() {
		super.hide();
	}
}
