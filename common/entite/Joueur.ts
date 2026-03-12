import Entite from "./Entite";

export default class Joueur extends Entite {
    public static joueurs: Joueur[] = [];
    
    score : number;
    is_invincible : boolean;

    constructor(nom:string, image_path : string, vie_max : number, vitesse : number){
        super(nom, image_path, vie_max, vitesse);
        this.score = 0;
        this.is_invincible = false;

        Joueur.joueurs.push(this);
    }
}
