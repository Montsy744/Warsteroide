import Entite from "./Entite";


class Ennemi extends Entite {

    constructor(nom:string, image : HTMLImageElement, vie_max : number, vitesse : number){
        super(nom, image, vie_max, vitesse);
    }
}
