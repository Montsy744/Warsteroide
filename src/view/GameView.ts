import type { Space } from '../backgroundCanva/Space';
import Joueur from '../entite/Joueur';
import View from './View';

export default class GameView extends View {
	canvas: HTMLCanvasElement;
	space: Space;
	ctx: CanvasRenderingContext2D;
	imgJoueur: HTMLImageElement = new Image();
	joueur: Joueur;

	constructor(element: HTMLElement, space: Space) {
		super(element);
		this.space = space;
		this.joueur = new Joueur('temp', '/assets/temp.jpg', 1, 1); // Joueur temporaire pour éviter problèmes de compilation
		this.canvas = this.element.querySelector('#game') as HTMLCanvasElement;
		this.ctx = this.canvas.getContext('2d')!;
		this.canvas.width = window.innerWidth;
		this.canvas.height = window.innerHeight;
		const btnLancerPartie = this.element.querySelector(
			'#contentViewGame .lanceGame'
		) as HTMLButtonElement;

		btnLancerPartie.addEventListener('click', e => {
			e.preventDefault();
			btnLancerPartie.style.display = 'none';
			this.decompte();
		});
	}

	decompte() {
		this.initJoueur();
		const sequence = [
			'/assets/3-removebg-preview.png',
			'/assets/2-removebg-preview.png',
			'/assets/1-removebg-preview.png',
			'/assets/go-removebg-preview.png',
		];

		let index = 0;

		const afficherSuivant = () => {
			if (index >= sequence.length) {
				this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
				//code de lancement de jeu
				this.lancerJeu();
				return;
			}

			const img = new Image();
			img.src = sequence[index];

			img.onload = () => {
				this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

				const x = this.canvas.width / 2 - img.width / 2;
				const y = this.canvas.height / 2 - img.height / 2;
				this.ctx.drawImage(img, x, y);

				index++;
				setTimeout(afficherSuivant, 10); // prochaine image dans 1 seconde (1000)
			};
		};

		afficherSuivant();
	}

	initJoueur() {
		this.joueur = Joueur.joueurs[1];
		const diff = localStorage.getItem('difficulte');
		console.log('tableau', Joueur.joueurs[1]);
		console.log('joueur', Joueur.joueurs);

		switch (diff) {
			case 'facile':
				this.joueur.vie_max = 5;
				break;
			case 'moyen':
				this.joueur.vie_max = 3;
				break;
			case 'difficile':
				this.joueur.vie_max = 1;
				break;
		}
		this.joueur.vie = this.joueur.vie_max;
		this.joueur.pos_x = 64;
		this.joueur.pos_y = this.canvas.height / 2;
		this.imgJoueur.src = this.joueur.image_path;
		console.log('joueur vie max', this.joueur.vie_max);
		console.log('joueur vie', this.joueur.vie);
	}

	deplacerJoueur(dx: number, dy: number) {
		this.joueur.pos_x += dx * this.joueur.vitesse * this.joueur.coef_vitesse;
		this.joueur.pos_y += dy * this.joueur.vitesse * this.joueur.coef_vitesse;
		// limite deplacement dans le canvas
		this.joueur.pos_x = Math.max(
			0,
			Math.min(this.canvas.width - 64, this.joueur.pos_x)
		);
		this.joueur.pos_y = Math.max(
			0,
			Math.min(this.canvas.height - 64, this.joueur.pos_y)
		);
	}

	dessinerInterface() {
		this.afficherBarreDeVie();
		this.dessinerJoueur();
		this.afficherScore();
	}

	afficherBarreDeVie() {
		const html = () => {
			let htmlString = '';
			if (this.joueur.vie === this.joueur.vie_max) {
				for (let i = 0; i < this.joueur.vie_max; i++) {
					htmlString += `<img src='/assets/heart.png' alt="Img d'un coeur">`
				}
			} else {
				for (let i = 0; i < this.joueur.vie; i++) {
					htmlString += `<img src='/assets/heart.png' alt="Img d'un coeur">`
				}
				for(let i = this.joueur.vie; i < this.joueur.vie_max; i++) {
					htmlString += `<img src='/assets/heartVide.png' alt="Img d'un coeur vide">`
				}
			}

			return htmlString;
		};

		this.element.querySelector('.life')!.innerHTML = html();
	}

	dessinerJoueur() {
		if (this.imgJoueur.complete) {
			this.ctx.drawImage(
				this.imgJoueur,
				this.joueur.pos_x - 32,
				this.joueur.pos_y - 32,
				64,
				64
			);
		}

		// pseudo joueur
		this.ctx.fillStyle = 'white';
		this.ctx.textAlign = 'center';
		this.ctx.fillText(
			this.joueur.nom,
			this.joueur.pos_x,
			this.joueur.pos_y - 45
		);
	}

	afficherScore() {
		this.element.querySelector('.score')!.innerHTML = `<h1 class="futur">${this.joueur.score}</h1>`;
	}

	show() {
		super.show();
	}

	hide() {
		super.hide();
	}

	lancerJeu() {

		this.space.setSpeed(4); // augmentation de la vitesse des étoiles

		const loop = () => {
			this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
			this.dessinerInterface();
			requestAnimationFrame(loop);

			window.addEventListener('keydown', event => {
				console.log(`key property value is "${event.key}"`);
				if (event.key === 'ArrowRight') {
					this.deplacerJoueur(1, 0);
				}
				if (event.key === 'ArrowLeft') {
					this.deplacerJoueur(-1, 0);
				}
				if (event.key === 'ArrowDown') {
					this.deplacerJoueur(0, 1);
				}
				if (event.key === 'ArrowUp') {
					this.deplacerJoueur(0, -1);
				}
			});
		};
		loop();
	}
}
