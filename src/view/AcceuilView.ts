import Joueur from '../entite/Joueur';
import Router from '../Router/Router';
import View from './View';

export default class AccueilView extends View {
	constructor(element: HTMLElement) {
		super(element);

		this.element
			.querySelector('#contentAccueilForm form')
			?.addEventListener('submit', e => this.handleSubmit(e));
	}

	show() {
		super.show();
	}

	hide() {
		super.hide();
	}

	handleSubmit(e: Event) {
		// Si il y a les variables du formulaire, les récupérer et créer un joueur
		// et on exporte ce joueur, puis on Router.navigate
		// Sinon : On indique qu'il faut remplir le formulaire, et on reste
		e.preventDefault();

		const form = e.target as HTMLFormElement;
		const data = new FormData(form);

		const pseudo = data.get('pseudo')?.toString().trim();
		const perso = data.get('selectPerso')?.toString();

		if (!pseudo || !perso) {
			alert("Veuillez remplir tous les champs");
			return;
		}

		if (pseudo.length < 3 || pseudo.length > 16) {
			alert("Le pseudo doit contenir entre 3 et 16 caractères");
			return;
		}
		
		const pseudoPattern = new RegExp('^[a-zA-Z0-9_-]+$');
		if (!pseudoPattern.test(pseudo)) {
			alert("Le pseudo ne peut contenir que des lettres, chiffres, - ou _");
			return;
		}


		let image_path = "";

		switch (perso) {
			case "perso1": // Tinoratops
				image_path = "/assets/perso1.png"; // TODO asset
				break;
			case "perso2": // Evaraptor
				image_path = "/assets/perso2.png"; // TODO asset
				break;
			case "perso3": // Hugosaure
				image_path = "/assets/perso3.png"; // TODO asset
				break;
			case "perso4": // Neofritschus
				image_path = "/assets/perso4.png"; // TODO asset
				break;
		}

		// création du joueur
		const joueur = new Joueur(
			pseudo,
			image_path,
			5,	// vie_max
			10 	// vitesse
		);

		Router.navigate('/choixJeu');
	}
}
