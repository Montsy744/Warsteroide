import type Star from "./Stars";

export class Space {
	canvas : HTMLCanvasElement;
	ctx : CanvasRenderingContext2D;

	stars : Array<Star>= [];
	STAR_COUNT = 1000;

	constructor(canvas : HTMLCanvasElement) {
		this.canvas = canvas;
		this.ctx = canvas.getContext('2d')!;

		this.canvas.width = window.innerWidth;
		this.canvas.height = window.innerHeight;

		this.creatStar();
		this.animateStars();
	}

	creatStar() {
		for (let i = 0; i < this.STAR_COUNT; i++) {
			this.stars.push({
				x: Math.random() * this.canvas.width,
				y: Math.random() * this.canvas.height,
				size: Math.random() * 2,
				speed: Math.random() * 0.5,
			});
		}
	}

	animateStars = () => {
		this.ctx.fillStyle = 'black';
		this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

		this.ctx.fillStyle = 'white';

		this.stars.forEach(star => {
			star.x -= star.speed;

			if (star.x < 0) {
				star.x = window.innerWidth;
				star.y = Math.random() * this.canvas.width;
			}

			this.ctx.beginPath();
			this.ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
			this.ctx.fill();
		});

		requestAnimationFrame(this.animateStars);
	}

	setSpeed(speed: number) {
		this.stars.forEach(star => {
			star.speed = star.speed * speed
		});
	}
}