import Entite from './Entite';
import { EnnemiType } from './EnnemiType';

// Interface qui définit la structure des stats d'un ennemi
interface EnnemiConfig {
	image_path: string;
	vie_max: number;
	vitesse: number;
	score_on_kill: number;
	poids: number;
}

// Dictionnaire qui associe chaque type d'ennemi à ses stats
// Record<EnnemiType, EnnemiConfig> = objet dont les clés sont des EnnemiType et les valeurs des EnnemiConfig
const ENNEMI_CONFIGS: Record<EnnemiType, EnnemiConfig> = {
	[EnnemiType.METEOR]: {
		image_path: '/assets/Ennemi/meteor.png',
		vie_max: 1,
		vitesse: 5,
		score_on_kill: 10,
		poids: 10,
	},
	[EnnemiType.COMETE]: {
		image_path: '/assets/Ennemi/comete.png',
		vie_max: 3,
		vitesse: 4,
		score_on_kill: 50,
		poids: 5,
	},
	[EnnemiType.ALIEN]: {
		image_path: '/assets/Ennemi/vaisseauAlien.png',
		vie_max: 4,
		vitesse: 3,
		score_on_kill: 150,
		poids: 1,
	},
};

export default class Ennemi extends Entite {
	id: string; 
	score_on_kill: number;
	poids: number;
	pos_x: number;
	pos_y: number;
	type: EnnemiType; // Stocke le type de l'ennemi
    image: string;

	constructor(type: EnnemiType, x: number, y: number) {
		// On récupère les stats correspondant au type passé en paramètre
		const config = ENNEMI_CONFIGS[type];
		super('', config.image_path, config.vie_max, config.vitesse);
		this.id = crypto.randomUUID(); //creer un id unique pour cahque ennemie
		this.type = type;
		this.score_on_kill = config.score_on_kill;
		this.poids = config.poids;
		this.pos_x = x;
		this.pos_y = y
		this.image = config.image_path;
	}

	setY(y: number) {
		this.pos_y = y;
	}

	deplacer() {
		this.pos_x -= this.vitesse;
	}

	estSorti(): boolean {
		return this.pos_x < -100;
	}
}
