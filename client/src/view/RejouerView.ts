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
                this.clearAllStats();
                this.gameView.reset();

                Router.navigate('/choixJeu');
            });

        this.element
            .querySelector('.accueil')?.addEventListener('click', e => {
                e.preventDefault();
                this.clearAllStats();
                this.gameView.reset();
                Router.navigate('/');
            });

        
    }

    private clearAllStats() {
        const stats = [
            'scoreLocal', 
            'scoreFinal', 
            'tempsSurvecuLocal', 
            'tempsTotal', 
            'ennemisTues'
        ];
        stats.forEach(key => localStorage.removeItem(key));
    }

    updateStats(scoreL: number, scoreT: number, tempsL:number, tempsT:number, ennemisTues: number) {
        // Récupération QuerySelector
        const scoreLocalHTML = this.element.querySelector('#final-score');
        const scoreTotalHTML = this.element.querySelector('#total-score');

        const timeLocalHTML = this.element.querySelector('#final-time');
        const timeTotalHTML = this.element.querySelector('#total-time');

        const ennemisTuesLocalHTML = this.element.querySelector('#final-enemies');
        
        // Attribution des valeurs
        if (scoreLocalHTML) scoreLocalHTML.textContent = scoreL.toString();
        if (scoreTotalHTML) scoreTotalHTML.textContent = scoreT.toString();

        if (timeLocalHTML) timeLocalHTML.textContent = tempsL.toString();
        if (timeTotalHTML) timeTotalHTML.textContent = tempsT.toString();

        if (ennemisTuesLocalHTML) ennemisTuesLocalHTML.textContent = ennemisTues.toString();
        
        
    }

    show(){
        super.show();
        const scoreLocal = localStorage.getItem('scoreLocal') || "0";
        const scoreTotal = localStorage.getItem('scoreFinal') || "0";

        const tempsLocal = localStorage.getItem('tempsSurvecuLocal') || "0";
        const tempsTotal = localStorage.getItem('tempsTotal') || "0";

        const ennemisTues = localStorage.getItem('ennemisTues') || "0";
        
        
        
        this.updateStats(parseInt(scoreLocal),
                        parseInt(scoreTotal),
                        parseInt(tempsLocal),
                        parseInt(tempsTotal),
                        parseInt(ennemisTues));
    }
    hide(){
        super.hide();
    }
}