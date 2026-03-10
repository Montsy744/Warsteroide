export const EnnemiType = {
    METEOR: 'METEOR',
    COMETE: 'COMETE',
    ALIEN: 'ALIEN',
} as const;

export type EnnemiType = typeof EnnemiType[keyof typeof EnnemiType]; //Liste les possibilité d'énemie en tant que Type