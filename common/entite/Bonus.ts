import Entite from "./Entite";

export default class Bonus extends Entite {
    typeEffet : string;
    valeur : number;


    constructor(nom:string, image_path : string, vie_max : number, vitesse : number, typeEffet : string, valeur : number){
        super(nom, image_path, vie_max, vitesse);
        this.typeEffet = typeEffet;
        this.valeur = valeur;
    }

    appliquerEffet(joueur : any) {
        switch(this.typeEffet) {
            case 'vie':
                joueur.vie = Math.min(joueur.vie + this.valeur, joueur.vie_max);
                break;
            // case 'score':
            //     setTimeout(() => {
            //         joueur.score = this.valeur;
            //     }, 3000);
            //     break;
            case 'invincibilite':
                joueur.is_invincible = true;
                setTimeout(() => {
                    joueur.is_invincible = false;
                }, this.valeur);
                break;
        }
    }
}
