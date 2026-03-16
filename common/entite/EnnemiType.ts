export const EnnemiType = {
    METEOR: 'METEOR',
    COMETE: 'COMETE',
    ALIEN: 'ALIEN',
} as const;

type EnnemiKeys = keyof typeof EnnemiType;
export type EnnemiType = typeof EnnemiType[EnnemiKeys];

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
export const ENNEMI_CONFIGS: Record<EnnemiType, EnnemiConfig> = {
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

export const EnnemiImageMap: Record<EnnemiType, string> = {
    [EnnemiType.METEOR]: '/assets/Ennemi/meteor.png',
    [EnnemiType.COMETE]: '/assets/Ennemi/comete.png',
    [EnnemiType.ALIEN]: '/assets/Ennemi/vaisseauAlien.png'

}