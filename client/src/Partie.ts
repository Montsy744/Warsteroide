import type GameView from './view/GameView';
import type { GameState } from '../../common/GameState';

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

        //dessiner les explosions
        for(const impact of this.gameState.impact){
          this.view.dessinerExplosion(impact);
        }
        
        // Mettre à jour l'UI du joueur local
        const local = this.gameState.players.find(
          p => p.id === this.view.mySocketId
        );
        if (local) {
          this.view.updateUI(local);
        }
      }

      requestAnimationFrame(loop);

    }
    requestAnimationFrame(loop);
  }

  stop() {
    this.isRunning = false;
  }

}

/* 
const canvasResizeObserver = new ResizeObserver(() => resampleCanvas());
canvas.ResizeObserver.observe(canvas);

function resampleCanvas() {
  if(canvas.clientWidth === 0 || canvas.clientHeight === 0) return;
  canvas.width = canvas.clientWidth;
  canvas.height = canvas.clientHeight;
}
*/