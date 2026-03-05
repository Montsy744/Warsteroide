import View from './View';

export default class GameView extends View {

    canvas : HTMLCanvasElement

    constructor(element : HTMLElement) {
        super(element);
        this.canvas = this.element.querySelector('#game') as HTMLCanvasElement;

        this.element.addEventListener('load', () => this.onLoad())
    }

    onLoad() {
        this.decompte();
    }

    decompte() {

    }

    show() {
        super.show();
    }

    hide() {
        super.hide();
    }
}
