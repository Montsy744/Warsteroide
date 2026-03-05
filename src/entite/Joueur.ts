import Entite from "./Entite";


class Joueur extends Entite {
    score : number;
    is_invincible : boolean;

    constructor(nom:string, image : HTMLImageElement, vie_max : number, vitesse : number){
        super(nom, image, vie_max, vitesse);
        this.score = 0;
        this.is_invincible = false;
    }
}
