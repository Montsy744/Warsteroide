export default class Entite {
    nom : string;
    image : HTMLImageElement;
    vie : number;
    vie_max : number;
    vitesse : number;
    coef_vitesse : number;
    pos_x : number;
    pos_y : number;

    constructor(nom : string, image : HTMLImageElement, vie_max : number, vitesse : number) {
        this.nom = nom;
        this.image = image;
        this.vie_max = vie_max;
        this.vie = vie_max;
        this.vitesse = vitesse;
        this.coef_vitesse = 1.0;
        this.pos_x = 0;
        this.pos_y = 0;
    }
}