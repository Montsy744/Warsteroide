import Ennemi from './entite/Ennemi';
import { EnnemiType } from './entite/EnnemiType';
import type GameView from './view/GameView';

export default class Partie {
	view: GameView;
	score_total: number;
	coef_difficulte: number;
	ennemis_possible: Ennemi[] = [];
	ennemis: Ennemi[] = [];
	ENEMI_COUNT: number = 10;
	background_path?: string;
	isAlive: boolean = true;
	temps_avant_boss?: number;
	boss?: Ennemi;

	ennemis_spawned: number = 0;
	spawn_interval: number = 350;
	last_spawn_time: number = 0;

	constructor(view: GameView) {
		this.view = view;
		this.score_total = 0;
		this.coef_difficulte = 1.0;

		this.ennemis_possible = Object.values(EnnemiType).map(
			type => new Ennemi(type, 0, 0)
		);
	}

	getRandomEnnemi() {
		// requiert la liste d'ennemis d'être trié par l'ordre de poids décroissant
		let sommePoids = 0;
		for (const ennemi of this.ennemis_possible) {
			sommePoids += ennemi.poids;
		}

		const tirage = Math.random() * sommePoids;

		let cumul = 0;
		for (const ennemi of this.ennemis_possible) {
			cumul += ennemi.poids;
			if (tirage <= cumul) {
				return ennemi;
			}
		}

		// Si probleme quelconque : tirage sans le poids
		return this.ennemis_possible[
			Math.floor(Math.random() * this.ennemis_possible.length)
		];
	}

	respawnEnnemi() {
		const ennemiTemplate = this.getRandomEnnemi();
		const nouvelEnnemi = new Ennemi(
			ennemiTemplate.type,
			window.innerWidth,
			Math.random() * window.innerHeight
		);
		this.ennemis.push(nouvelEnnemi);
	}

	spawnEnemi(timestamp: number) {
		if (this.ennemis_spawned < this.ENEMI_COUNT) {
			if (timestamp - this.last_spawn_time >= this.spawn_interval) {
				this.respawnEnnemi();
				this.ennemis_spawned++;
				this.last_spawn_time = timestamp;
			}
		}
	}

	destroyEnnemi() {
		let nbDetruit = 0;

		this.ennemis = this.ennemis.filter(ennemi => {
			ennemi.deplacer();
			if (ennemi.estSorti()) {
				nbDetruit++;
				return false;
			}
			return true;
		});

		for (let i = 0; i < nbDetruit; i++) {
			this.respawnEnnemi();
		}
	}

    dessineEnnemi() {
        for (const ennemi of this.ennemis) {
				this.view.ctx.drawImage(
					ennemi.image,
					ennemi.pos_x,
					ennemi.pos_y,
					50,
					50
				);
			}
    }

	play() {
		const loop = (timestamp: number) => {
			// timestamp représente le temps écoulé en ms depuis le lancement de la page (il est donner par requestAnimationFrame)
			this.view.ctx.clearRect(
				0,
				0,
				this.view.canvas.width,
				this.view.canvas.height
			);
			this.view.deplacerJoueur();
			this.view.dessinerInterface();

			this.spawnEnemi(timestamp);
			this.destroyEnnemi();
            this.dessineEnnemi();
			

			if (this.isAlive) {
				//vérif si le joueur est en vie
				requestAnimationFrame(loop);
			} else {
				//code pour lancer la page de mort
			}
		};

		requestAnimationFrame(loop);
	}
}
