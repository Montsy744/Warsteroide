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

    updateStats(scorej: number, temps: number) {
        const scoreHTML = this.element.querySelector('#final-score');
        const timeHtml = this.element.querySelector('#final-time');
        if (scoreHTML) scoreHTML.textContent = scorej.toString();
        if (timeHtml) timeHtml.textContent = temps.toString();
    }

    show(){
        super.show();
        const temps = localStorage.getItem('tempsSurvecu') || "0";
        const score = localStorage.getItem('scoreFinal') || "0";
        this.updateStats(parseInt(score), parseInt(temps));
    }
    hide(){
        super.hide();
    }
}