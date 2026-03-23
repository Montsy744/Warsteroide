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
                this.clearLocalStats();
                this.gameView.reset();

                Router.navigate('/choixJeu');
            });

        this.element
            .querySelector('.accueil')?.addEventListener('click', e => {
                e.preventDefault();
                this.clearLocalStats();
                this.gameView.reset();
                Router.navigate('/');
            });

        
    }

    private clearLocalStats() {
        const stats = [
            'scoreTotal', 
            'tempsSurvecuLocal', 
            'tempsTotal'
        ];
        stats.forEach(key => localStorage.removeItem(key));

        this.socket.emit('clearLocalStats');
    }

    updateStats(scoreL: number, scoreT: number, tempsL:number, tempsT:number, ennemisTues: number) {
        // Récupération QuerySelector
        const scoreLocalHTML = this.element.querySelector('#final-score');
        const scoreTotalHTML = this.element.querySelector('#total-score');

        const timeLocalHTML = this.element.querySelector('#final-time');
        const timeTotalHTML = this.element.querySelector('#total-time');

        const ennemisTuesLocalHTML = this.element.querySelector('#final-enemies');
        
        // Attribution des valeurs
        if (scoreLocalHTML) scoreLocalHTML.textContent = scoreL.toString() + ` (${Math.round(scoreL/scoreT * 100)}%)`;
        if (scoreTotalHTML) scoreTotalHTML.textContent = scoreT.toString();

        if (timeLocalHTML) timeLocalHTML.textContent = tempsL.toString()  + ` (${Math.round(tempsL/tempsT * 100)}%)`;
        if (timeTotalHTML) timeTotalHTML.textContent = tempsT.toString();

        if (ennemisTuesLocalHTML) ennemisTuesLocalHTML.textContent = ennemisTues.toString();
        
        
    }

    show(){
        super.show();

        this.socket.on('scoreLocal', (data: { score: number, ennemisTues: number }) => {
            const scoreTotal = localStorage.getItem('scoreTotal') || "0";
            const tempsLocal = localStorage.getItem('tempsSurvecuLocal') || "0";
            const tempsTotal = localStorage.getItem('tempsTotal') || "0";

            this.updateStats(
                data.score,
                parseInt(scoreTotal),
                parseInt(tempsLocal),
                parseInt(tempsTotal),
                data.ennemisTues
            );
        });

        this.socket.emit('getScoreLocal');
    }
    hide(){
        super.hide();
        this.socket.off('scoreLocal');
    }
}