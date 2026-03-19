import type Star from "./Stars";

export class Space {
	canvas : HTMLCanvasElement;
	ctx : CanvasRenderingContext2D;

	stars : Array<Star>= [];
	STAR_COUNT = 300;

	MAX_OTHER_ASTRE = 5;
	IMG_OTHER_ASTRE = [
		"/assets/bg/spr_cluster1.png",
		"/assets/bg/spr_cluster2.png",
		"/assets/bg/spr_overlay_sky_starsblue.png",
		"/assets/bg/spr_overlay_sky_starspurple.png",
		"/assets/bg/spr_overlay_sky_starsred.png",
		"/assets/bg/spr_planet_black.png",
		"/assets/bg/spr_planet_blue.png",
		"/assets/bg/spr_planet_pink.png",
		"/assets/bg/spr_star_green.png",
		"/assets/bg/spr_star_red.png",
		"/assets/bg/spr_star_red2.png"
	]

	constructor(canvas : HTMLCanvasElement) {
		this.canvas = canvas;
		this.ctx = canvas.getContext('2d')!;

		this.canvas.width = window.innerWidth;
		this.canvas.height = window.innerHeight;

		this.creatSpace();
		this.animateSpace();
	}

	creatSpace() {
		for (let i = 0; i < this.STAR_COUNT; i++) {
			this.stars.push({
				x: Math.random() * this.canvas.width,
				y: Math.random() * this.canvas.height,
				size: Math.random() * 2,
				speed: Math.random() * 0.5,
			});
		}
	}

	animateSpace = () => {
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

		requestAnimationFrame(this.animateSpace);
	}

	setSpeed(speed: number) {
		this.stars.forEach(star => {
			star.speed = star.speed * speed
		});
	}
}