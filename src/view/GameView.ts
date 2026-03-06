import View from './View';

export default class GameView extends View {
	canvas: HTMLCanvasElement;
	ctx: CanvasRenderingContext2D;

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
				setTimeout(afficherSuivant, 1000); // prochaine image dans 1 seconde
			};
		};

		afficherSuivant();
	}

	show() {
		super.show();
	}

	hide() {
		super.hide();
	}
}
