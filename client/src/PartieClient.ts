import type { Socket } from 'socket.io';
import Ennemi from '../../common/entite/Ennemi';
import type Entite from '../../common/entite/Entite';
import type GameView from './view/GameView';
import { io } from 'socket.io-client';

export default class Partie {
	view: GameView;

	constructor(view: GameView) {
		this.view = view;
	}

	dessineEnnemi(ennemis: Ennemi[]) {
		for (const ennemi of ennemis) {
			this.view.ctx.drawImage(ennemi.image, ennemi.pos_x, ennemi.pos_y, 50, 50);
		}
	}

	drawTirs(tirs: Entite[]) {
		//this.deplacerTirs();
		for (const tir of tirs) {
			this.view.ctx.fillStyle = 'RED';
			this.view.ctx.fillRect(tir.pos_x, tir.pos_y, 10, 10);
			this.view.ctx.fillStyle = 'WHITE';
		}
	}
}
