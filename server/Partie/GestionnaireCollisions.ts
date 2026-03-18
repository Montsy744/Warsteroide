
// Détecte les collisions entre tirs/ennemis et joueurs/ennemis.

import Joueur from '../../common/entite/Joueur.ts';
import Ennemi from '../../common/entite/Ennemi.ts';
import type { TirState } from '../../common/GameState.ts';
import type Bonus from '../../common/entite/Bonus.ts';

export default class GestionnaireCollisions {
  static toucheEnnemi(
    tirs: TirState[],
    ennemis: Ennemi[],
    joueurs: Map<string, Joueur>
  ): { ennemis: Ennemi[]; tirs: TirState[] } { // un tir touche un ennemi
    const tirsRestants: TirState[] = [...tirs]; // copie du tab tirs pour pas utiliser l'original

    ennemis = ennemis.filter(ennemi => {
      const tirIndex = tirsRestants.findIndex(tir =>
        tir.pos_x < ennemi.pos_x + 50 &&
        tir.pos_x + 10 > ennemi.pos_x &&
        tir.pos_y < ennemi.pos_y + 50 &&
        tir.pos_y + 10 > ennemi.pos_y
      );
      if (tirIndex !== -1) {
        ennemi.addVie(-1);
        const tir = tirsRestants[tirIndex];
        tirsRestants.splice(tirIndex, 1);
        if(ennemi.vie == 0){
          const joueur = joueurs.get(tir.owner_id);
          if (joueur) joueur.score += ennemi.score_on_kill;
          return false;
        }
        
      }
      return true;
    });

    return { ennemis, tirs: tirsRestants };
  }

  static toucheJoueur(
    joueurs: Map<string, Joueur>,
    ennemis: Ennemi[]
  ): { joueurs: Map<string, Joueur>; ennemis: Ennemi[] } { //un ennemi touche un joueur
    const JOUEUR_SIZE = 128;
    const ENNEMI_SIZE = 50;

    joueurs.forEach(joueur => {
      if (joueur.is_invincible) return;
      ennemis = ennemis.filter(ennemi => {
        const collision =
          joueur.pos_x - JOUEUR_SIZE / 2 < ennemi.pos_x + ENNEMI_SIZE &&
          joueur.pos_x + JOUEUR_SIZE / 2 > ennemi.pos_x &&
          joueur.pos_y - JOUEUR_SIZE / 2 < ennemi.pos_y + ENNEMI_SIZE &&
          joueur.pos_y + JOUEUR_SIZE / 2 > ennemi.pos_y;
        if (collision) {
          joueur.addVie(-1);
          return false;
        }
        return true;
      });
    });

    return { joueurs, ennemis };
  }
  
  static ramasserBonus(joueurs: Map<string, Joueur>, bonus: Bonus[]): Bonus[] {
    const BONUS_SIZE = 64;

    joueurs.forEach(joueur => {
      bonus = bonus.filter(b => {
        const collision =
          joueur.pos_x - BONUS_SIZE / 2 < b.pos_x + BONUS_SIZE &&
          joueur.pos_x + BONUS_SIZE / 2 > b.pos_x &&
          joueur.pos_y - BONUS_SIZE / 2 < b.pos_y + BONUS_SIZE &&
          joueur.pos_y + BONUS_SIZE / 2 > b.pos_y;
        if (collision) {
          b.appliquerEffet(joueur);
          return false;
        }
        return true;
      });
    });
    return bonus;
  }
}