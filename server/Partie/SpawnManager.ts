
// Responsable de faire apparaître et disparaître les ennemis.


import type Bonus from '../../common/entite/Bonus.ts';
import Ennemi from '../../common/entite/Ennemi.ts';
import { EnnemiType } from '../../common/entite/EnnemiType.ts';

export default class SpawnManager {
  private ennemis: Ennemi[] = [];
  private ennemis_possible: Ennemi[];
  private ENNEMI_COUNT: number = 10;
  private spawn_interval: number = 350;
  private last_spawn_time: number = 0;
  private ennemis_spawned: number = 0;
  private canvasWidth: number;
  private canvasHeight: number;
  private bonus: Bonus[] = [];
  private last_bonus_spawn : number = 0;
  private bonus_spawn_interval : number = 30000;


  constructor(canvasWidth: number, canvasHeight: number) {
    this.canvasWidth = canvasWidth;
    this.canvasHeight = canvasHeight;
    this.ennemis_possible = Object.values(EnnemiType).map(
      type => new Ennemi(type, 0, 0)
    );
  }

  private getRandomEnnemi(): Ennemi {
    let sommePoids = this.ennemis_possible.reduce((s, e) => s + e.poids, 0);
    const tirage = Math.random() * sommePoids;
    let cumul = 0;
    for (const e of this.ennemis_possible) {
      cumul += e.poids;
      if (tirage <= cumul) return e;
    }
    return this.ennemis_possible[Math.floor(Math.random() * this.ennemis_possible.length)];
  }

  private respawn() {
    const template = this.getRandomEnnemi();
    const nouvel = new Ennemi(template.type, this.canvasWidth, Math.random() * this.canvasHeight);
    this.ennemis.push(nouvel);
  }

  tick(timestamp: number) {
    // Spawn
    if (this.ennemis_spawned < this.ENNEMI_COUNT) {
      if (timestamp - this.last_spawn_time >= this.spawn_interval) {
        this.respawn();
        this.ennemis_spawned = this.ennemis.length;
        this.last_spawn_time = timestamp;
      }
    }

    // Déplacement + destruction des sortis
    let nbDetruit = 0;
    this.ennemis = this.ennemis.filter(e => {
      e.deplacer();
      if (e.estSorti()) { nbDetruit++; return false; }
      return true;
    });
    for (let i = 0; i < nbDetruit; i++) this.respawn();
    this.ennemis_spawned = this.ennemis.length;
  }

  getEnnemis(): Ennemi[] {
    return this.ennemis;
  }

  setEnnemis(ennemis: Ennemi[]) {
    this.ennemis = ennemis;
    this.ennemis_spawned = ennemis.length;
  }
}