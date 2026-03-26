import { bgEarth } from "../../../constant";

export default class Earth {
	canvas: HTMLCanvasElement;
	ctx: CanvasRenderingContext2D;
	canvasResizeObserver: ResizeObserver;
    bgImages : string[] = bgEarth;

    constructor(canvas: HTMLCanvasElement) {
        this.canvas = canvas;
		this.ctx = canvas.getContext('2d')!;

		this.canvas.width = window.innerWidth;
		this.canvas.height = window.innerHeight - 100;

		this.canvasResizeObserver = new ResizeObserver(() => this.resampleCanvas());
		this.canvasResizeObserver.observe(this.canvas);
    }

    resampleCanvas() {
		if(this.canvas.clientWidth === 0 || this.canvas.clientHeight === 0) return;
		this.canvas.width = this.canvas.clientWidth;
		this.canvas.height = this.canvas.clientHeight;

        //code pour resize les élément a resize
	}
}
