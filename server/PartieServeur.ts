import Ennemi from "../common/entite/Ennemi";
import { EnnemiType } from "../common/entite/EnnemiType";
import Entite from "../common/entite/Entite";
import type Joueur from "../common/entite/Joueur";


export default class Partie {
    joueur: Joueur;
    score_total: number;
    coef_difficulte: number;
    ennemis_possible: Ennemi[] = [];
    ennemis: Ennemi[] = [];
    tirs: Entite[] = [];
    ENEMI_COUNT: number = 10;
    background_path?: string;
    isAlive: boolean = true;
    temps_avant_boss?: number;
    boss?: Ennemi;

    ennemis_spawned: number = 0;
    spawn_interval: number = 350;
    last_spawn_time: number = 0;

    constructor(j : Joueur) {
        this.joueur = j;
        this.score_total = 0;
        this.coef_difficulte = 1.0;

        this.ennemis_possible = Object.values(EnnemiType).map(
            type => new Ennemi(type, 0, 0)
        );
    }

    getRandomEnnemi() {
        // requiert la liste d'ennemis d'être trié par l'ordre de poids décroissant
        let sommePoids = 0;
        for (const ennemi of this.ennemis_possible) {
            sommePoids += ennemi.poids;
        }

        const tirage = Math.random() * sommePoids;

        let cumul = 0;
        for (const ennemi of this.ennemis_possible) {
            cumul += ennemi.poids;
            if (tirage <= cumul) {
                return ennemi;
            }
        }

        // Si probleme quelconque : tirage sans le poids
        return this.ennemis_possible[
            Math.floor(Math.random() * this.ennemis_possible.length)
        ];
    }

    respawnEnnemi() {
        const ennemiTemplate = this.getRandomEnnemi();
        const nouvelEnnemi = new Ennemi(
            ennemiTemplate.type,
            window.innerWidth,
            Math.random() * window.innerHeight
        );
        this.ennemis.push(nouvelEnnemi);
    }

    spawnEnemi(timestamp: number) {
        if (this.ennemis_spawned < this.ENEMI_COUNT) {
            if (timestamp - this.last_spawn_time >= this.spawn_interval) {
                this.respawnEnnemi();
                this.ennemis_spawned = this.ennemis.length;
                this.last_spawn_time = timestamp;
            }
        }
    }

    destroyEnnemi() {
        let nbDetruit = 0;

        this.ennemis = this.ennemis.filter(ennemi => {
            ennemi.deplacer();
            if (ennemi.estSorti()) {
                nbDetruit++;
                return false;
            }
            return true;
        });

        for (let i = 0; i < nbDetruit; i++) {
            this.respawnEnnemi();
        }
    }



    addTir() {
        const tir: Entite = new Entite('tir', 'asset(TODO?)', 1, 10);
        tir.pos_x = this.joueur.pos_x;
        tir.pos_y = this.joueur.pos_y;

        this.tirs.push(tir);
    }


    deplacerTirs() {
        for (const tir of this.tirs) {
            tir.pos_x += tir.vitesse;
        }

        // Supprimer les tirs hors écran
        this.tirs = this.tirs.filter(
            tir =>
                tir.pos_x < this.view.canvas.width &&
                tir.pos_y < this.view.canvas.height
        );
    }

    toucheEnnemi() {
        this.ennemis = this.ennemis.filter(ennemi => {
            let touche = false;
            for (const tir of this.tirs) {
                if (
                    tir.pos_x < ennemi.pos_x + 50 &&
                    tir.pos_x + 10 > ennemi.pos_x &&
                    tir.pos_y < ennemi.pos_y + 50 &&
                    tir.pos_y + 10 > ennemi.pos_y
                ) {
                    touche = true;
                    break;
                }
            }

            if (touche) {
                this.joueur.score += ennemi.score_on_kill;
            }

            return !touche;
        });
        this.ennemis_spawned = this.ennemis.length;
    }

    toucheJoueur() {
        const joueurSize = 128;
        const ennemiSize = 50;

        for (const ennemi of this.ennemis) {
            if (
                this.joueur.pos_x - joueurSize / 2 < ennemi.pos_x + ennemiSize &&
                this.joueur.pos_x + joueurSize / 2 > ennemi.pos_x &&
                this.joueur.pos_y - joueurSize / 2 < ennemi.pos_y + ennemiSize &&
                this.joueur.pos_y + joueurSize / 2 > ennemi.pos_y
            ) {
                this.joueur.addVie(-1);
                this.ennemis = [];
                this.ennemis_spawned = this.ennemis.length;
            }
        }
    }

    play() {
        let lastShot = 0;
        const shotInterval = 1000; // 1 seconde

        const loop = (timestamp: number) => {
            // timestamp représente le temps écoulé en ms depuis le lancement de la page (il est donner par requestAnimationFrame)
            this.view.ctx.clearRect(
                0,
                0,
                this.view.canvas.width,
                this.view.canvas.height
            );
            this.view.deplacerJoueur();
            this.view.dessinerInterface();

            this.spawnEnemi(timestamp);
            this.destroyEnnemi();
            this.dessineEnnemi();

            if (timestamp - lastShot >= shotInterval) {
                this.addTir();
                lastShot = timestamp;
            }
            this.drawTirs();
            this.toucheEnnemi();
            this.toucheJoueur();

            if (this.isAlive) {
                //vérif si le joueur est en vie
                requestAnimationFrame(loop);
            } else {
                //code pour lancer la page de mort
            }
        };

        requestAnimationFrame(loop);
    }
}
