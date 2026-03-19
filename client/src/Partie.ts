import type GameView from './view/GameView';
import type { GameState } from '../../common/GameState';
import Router from './Router/Router';

export default class Partie {
  view: GameView;
  gameState: GameState | null = null;
  isRunning: boolean = false;

  constructor(view: GameView) {
    this.view = view;
  }

  applyState(state: GameState) {
    this.gameState = state;
    console.log("random : " + this.gameState);
  }

  play() {
    console.log("Démarrage de la boucle play()");
    this.isRunning = true;
    
    const loop = () => {
        if (!this.isRunning) {
            console.log("Boucle stoppée : isRunning est false");
            return;
        }

        this.view.ctx.clearRect(0, 0, this.view.canvas.width, this.view.canvas.height);
        console.log("Frame dessinée - Tick actuel :", this.gameState?.tick);

        if (this.gameState) {
        const local = this.gameState.players.find(
          p => p.id === this.view.mySocketId
        );
        if (local && local.vie <= -1) {
          this.stop();
          const tempsSurvecu = Math.floor(this.gameState!.tick / 60);
          localStorage.setItem('scoreFinal', local.score.toString());
          localStorage.setItem('tempsSurvecu', tempsSurvecu.toString());
          Router.navigate('/rejouer');
          return;
        }
        // Dessiner les ennemis
        for (const ennemi of this.gameState.ennemis) {
          const img = this.view.getEnnemiImage(ennemi.type);
          if (img?.complete) {
            this.view.ctx.drawImage(img, ennemi.pos_x, ennemi.pos_y, 50, 50);
          }
        }

        // Dessiner les tirs
        for (const tir of this.gameState.tirs) {
          this.view.ctx.fillStyle = 'RED';
          this.view.ctx.fillRect(tir.pos_x, tir.pos_y, 10, 10);
          this.view.ctx.fillStyle = 'WHITE';
        }

        // Dessiner tous les joueurs
        for (const player of this.gameState.players) {
          this.view.dessinerJoueur(player);
        }

        // Dessiner les bonus
          for (const bonus of this.gameState.bonus) {
          this.view.dessinerBonus(bonus);
        }
        
        // Mettre à jour l'UI du joueur local
        if (local) {
          this.view.updateUI(local);
        }
      }

      requestAnimationFrame(loop);

    }
    requestAnimationFrame(loop);
  }

  reset() {
    this.stop();
    this.gameState = null;
    this.view.ctx.clearRect(0, 0, this.view.canvas.width, this.view.canvas.height);
  }

  stop() {
    this.isRunning = false;
  }

}