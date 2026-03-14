import { EnnemiImageMap } from '../../../common/entite/EnnemiType';
import type { GameState } from '../../../common/GameState';
import type { Space } from '../backgroundCanva/Space';
import Partie from '../Partie';
import View from './View';
import { Socket } from 'socket.io-client';


export default class GameView extends View {
  partie: Partie;
  canvas: HTMLCanvasElement;
  space: Space;
  ctx: CanvasRenderingContext2D;
  socket: Socket;
  mySocketId: string = '';
  touches: Record<string, boolean> = {};

  // Cache des images ennemis
  private ennemiImages: Map<string, HTMLImageElement> = new Map();
  // Cache des images joueurs
  private joueurImages: Map<string, HTMLImageElement> = new Map();

  constructor(element: HTMLElement, space: Space, socket: Socket) {
    super(element);
    this.socket = socket;
    this.partie = new Partie(this);
    this.space = space;

    this.canvas = this.element.querySelector('#game') as HTMLCanvasElement;
    this.ctx = this.canvas.getContext('2d')!;
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;

        // Précharger les images des ennemis
    for (const [type, path] of Object.entries(EnnemiImageMap)) {
      const img = new Image();
      img.src = path;
      this.ennemiImages.set(type, img);
    }

    // Écoute du gameState serveur
    this.socket.on('gameState', (state: GameState) => {
      this.partie.applyState(state);
      // Précharger les images des joueurs
      for (const p of state.players) {
        if (!this.joueurImages.has(p.id)) {
          const img = new Image();
          img.src = p.image_path;
          this.joueurImages.set(p.id, img);
        }
      }
    });

    this.socket.on('connect', () => { // a la connection a la socket en enregistre l'id uniq pour retrouver le joueur local (pour le multi)
        this.mySocketId = this.socket.id || '';
    });

    window.addEventListener('keydown', e => {
      this.touches[e.key.toLowerCase()] = true;
    });
    window.addEventListener('keyup', e => {
      this.touches[e.key.toLowerCase()] = false;
    });

    // Envoi des inputs au serveur à ~60fps
    setInterval(() => {
      if (this.mySocketId) {
        this.socket.emit('input', this.touches);
      }
    }, 1000 / 60);
    }
}