import type { Socket } from "socket.io-client";
import View from "./View";
import Router from "../Router/Router";
import GameView from "./GameView";

export default class RejouerView extends View {
    socket: Socket;
    gameView: GameView;
    constructor(element: HTMLElement, socket: Socket, gameView: GameView) {
        super(element);
        this.socket = socket;
        this.gameView = gameView;
        this.element
            .querySelector('.rejouer')?.addEventListener('click', e => {
                e.preventDefault();

                localStorage.removeItem('scoreFinal');
                localStorage.removeItem('tempsSurvecu');
                localStorage.removeItem('ennemisTues');
                this.gameView.reset();

                Router.navigate('/choixJeu');
            });

        this.element
            .querySelector('.accueil')?.addEventListener('click', e => {
                e.preventDefault();
                this.gameView.reset();
                Router.navigate('/');
            });

        
    }

    updateStats(scorej: number, temps: number, ennemisTues: number) {
        const scoreHTML = this.element.querySelector('#final-score');
        const timeHtml = this.element.querySelector('#final-time');
        const ennemisTuesHtml = this.element.querySelector('#final-enemies');

        if (ennemisTuesHtml) ennemisTuesHtml.textContent = ennemisTues.toString();
        if (scoreHTML) scoreHTML.textContent = scorej.toString();
        if (timeHtml) timeHtml.textContent = temps.toString();
    }

    show(){
        super.show();
        const ennemisTues = localStorage.getItem('ennemisTues') || "0";
        const temps = localStorage.getItem('tempsSurvecu') || "0";
        const score = localStorage.getItem('scoreFinal') || "0";
        this.updateStats(parseInt(score), parseInt(temps), parseInt(ennemisTues));
    }
    hide(){
        super.hide();
    }
}