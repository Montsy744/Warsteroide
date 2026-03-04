export class Space {
	stars = [];
	STAR_COUNT = 500;

	constructor(canvas) {
		this.canvas = canvas;
		this.ctx = canvas.getContext('2d');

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
			star.y += star.speed;

			if (star.y > this.canvas.height) {
				star.y = 0;
				star.x = Math.random() * this.canvas.width;
			}

			this.ctx.beginPath();
			this.ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
			this.ctx.fill();
		});

		requestAnimationFrame(this.animateStars);
	}
}