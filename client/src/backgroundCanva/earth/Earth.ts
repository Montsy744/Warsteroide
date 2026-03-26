import { bgEarth } from '../../../constant';

export default class Earth {
	canvas: HTMLCanvasElement;
	ctx: CanvasRenderingContext2D;
	canvasResizeObserver: ResizeObserver;
	bgImages: string[] = bgEarth;
	images: Array<HTMLImageElement> = [];

	constructor(canvas: HTMLCanvasElement) {
		this.canvas = canvas;
		this.ctx = canvas.getContext('2d')!;

		this.canvas.width = window.innerWidth;
		this.canvas.height = window.innerHeight - 100;

		this.canvasResizeObserver = new ResizeObserver(() => this.resampleCanvas());
		this.canvasResizeObserver.observe(this.canvas);

		this.preloadImages();
		this.dessineEarth();
	}

	resampleCanvas() {
		if (this.canvas.clientWidth === 0 || this.canvas.clientHeight === 0) return;
		this.canvas.width = this.canvas.clientWidth;
		this.canvas.height = this.canvas.clientHeight;

		//code pour resize les élément a resize
	}

	preloadImages() {
		for (const path of this.bgImages) {
			const img = new Image();
			img.src = path;
			this.images.push(img);
		}
	}

	dessineEarth() {
        console.log("jsp je test ca commence a me gave")
		this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
		const img = this.images.find(
			img => img.src.includes('http://localhost:8000/assets/bg/histoire/montagne.png')
		);

		if (img) {
			this.ctx.drawImage(img, 0, 0, this.canvas.width, this.canvas.height);
		} else {
            console.log('pas trouvé')
        }
	}
}
