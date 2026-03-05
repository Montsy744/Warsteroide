import Entite from "./Entite";


class Ennemi extends Entite {
    score_on_kill : number;

    constructor(nom:string, image : HTMLImageElement, vie_max : number, vitesse : number, score_on_kill : number){
        super(nom, image, vie_max, vitesse);
        this.score_on_kill = score_on_kill;
    }
}
