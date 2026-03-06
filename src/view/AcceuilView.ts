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
		Router.navigate('/choixJeu');
	}
}
