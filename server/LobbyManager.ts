// server/LobbyManager.ts
import type { Lobby } from '../common/Lobby.ts';
import PartieServeur from './Partie/PartieServeur.ts';
import { Server as IOServer } from 'socket.io';

export default class LobbyManager {
    private parties: Map<string, PartieServeur> = new Map();
    private io: IOServer;

    constructor(io: IOServer) {
        this.io = io;
    }

    // Crée une nouvelle partie et la démarre
    public créerPartie(difficulte:string, canvas_width:number, canvas_height:number): string {
        const id = crypto.randomUUID();
        const nouvellePartie = new PartieServeur(this.io, id, difficulte, canvas_width, canvas_height);
        
        this.parties.set(id, nouvellePartie);
        nouvellePartie.start();
        
        console.log(`Lobby créé : ${id}`);
        return id;
    }

    // Récupère la liste pour la vue Lobby du client
    public getLobbiesList() {
        const tableauLobbies = [];

        for (const [id, partie] of this.parties.entries()) {
            
            const donneesLobby: Lobby = {
                id: id,
                nom: "Escouade Livaï", // TODO
                joueurs: partie.getNbJoueurs(),
                maxJoueurs: 4,
                difficulte: partie.getDifficulte()
            };
            tableauLobbies.push(donneesLobby);
        }

        return tableauLobbies;
    }

    public supprimerPartie(id: string): void {
        const partie = this.parties.get(id);
        if (partie) {
            partie.stop(); 
            this.parties.delete(id);
            console.log(`Lobby supprimé : ${id}`);
        }
    }

    public getPartie(id: string): PartieServeur | undefined {
        return this.parties.get(id);
    }
}