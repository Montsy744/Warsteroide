import Joueur from '../entite/Joueur';
import View from './View';

export default class GameView extends View {
	canvas: HTMLCanvasElement;
	ctx: CanvasRenderingContext2D;
	imgJoueur: HTMLImageElement = new Image();
	nomJoueur: string = "";
	score: number = 0;
	joueur_vie: number = 0;

	constructor(element: HTMLElement) {
		super(element);
		this.canvas = this.element.querySelector('#game') as HTMLCanvasElement;
		this.ctx = this.canvas.getContext('2d')!;
		this.canvas.width = window.innerWidth;
		this.canvas.height = window.innerHeight;
        const btnLancerPartie = this.element.querySelector('#contentViewGame .lanceGame') as HTMLButtonElement;

        btnLancerPartie.addEventListener('click', (e) => {
            e.preventDefault();
            btnLancerPartie.style.display = 'none'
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
		const joueur = Joueur.joueurs[0];
		const diff = localStorage.getItem('difficulte');
		console.log( "tableau", Joueur.joueurs[0]);
		console.log( "joueur", Joueur.joueurs);

		switch (diff) {
            case 'facile':
                joueur.vie_max = 5;
                break;
            case 'moyen':
                joueur.vie_max = 3;
                break;
            case 'difficile':
                joueur.vie_max = 1;
                break;
        }
		joueur.vie = joueur.vie_max;
		this.joueur_vie = joueur.vie;
		this.imgJoueur.src = joueur.image_path;
		this.nomJoueur = joueur.nom;
		this.score = joueur.score;
		joueur.pos_x = 64;
    	joueur.pos_y = this.canvas.height /2;
		console.log("joueur vie max", joueur.vie_max);
		console.log("joueur vie", joueur.vie);
	}

	

	show() {
		super.show();
	}

	hide() {
		super.hide();
	}
	
	lancerJeu() {
        const loop = () => {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
            requestAnimationFrame(loop);
        };
        loop();
    }
}
