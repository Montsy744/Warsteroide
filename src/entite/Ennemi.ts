import Entite from "./Entite";


export default class Ennemi extends Entite {
    score_on_kill : number;

    constructor(nom:string, image_path : string, vie_max : number, vitesse : number, score_on_kill : number){
        super(nom, image_path, vie_max, vitesse);
        this.score_on_kill = score_on_kill;
    }
}
