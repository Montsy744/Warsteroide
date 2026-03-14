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

  constructor(element: HTMLElement, space: Space, socket: Socket) {
    super(element);
    this.socket = socket;
    this.partie = new Partie(this);
    this.space = space;

    this.canvas = this.element.querySelector('#game') as HTMLCanvasElement;
    this.ctx = this.canvas.getContext('2d')!;
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;

	this.socket.on('connect', () => { // a la connection a la socket en enregistre l'id uniq pour retrouver le joueur local (pour le multi)
      this.mySocketId = this.socket.id || '';
    });
  }
}