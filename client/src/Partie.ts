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
  }

  play() {
    
  }

}