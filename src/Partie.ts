import type Ennemi from "./entite/Ennemi";


export default class Partie {
    score_total : number;
    coef_difficulte : number;
    ennemis_possible : Ennemi[];
    background_path? : string;

    temps_avant_boss? : number;
    boss? : Ennemi;

    constructor(ennemis_possible : Ennemi[], background_path? : string, temps_avant_boss? : number, boss? : Ennemi){
        this.score_total = 0;
        this.coef_difficulte = 1.0;
        this.ennemis_possible = ennemis_possible;
        this.background_path = background_path;
        this.temps_avant_boss = temps_avant_boss;
        this.boss = boss;
        // exemple : new Partie(ennemis, undefined, 90, undefined)
    }

    getRandomEnnemi(){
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
        return this.ennemis_possible[Math.floor(Math.random() * this.ennemis_possible.length)];
    }
}

// while(temps < Partie.temps_avant_boss || (Partie.boss != undefined && !Partie.boss.isDead())){
// }