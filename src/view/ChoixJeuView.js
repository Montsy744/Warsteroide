import View from './View';

export default class ChoixJeuView extends View {
	constructor(element) {
		super(element);

		this.element
            .querySelector('.joinGame')
            .addEventListener('click', e => {
                e.preventDefault();
                /*code pour rejoindre une partie*/
            });

        this.element
            .querySelector('.newGame')
            .addEventListener('click', e => {
                e.preventDefault();
                /*code pour lancer une nouvel partie*/
            });

        this.element
            .querySelector('.history')
            .addEventListener('click', e => {
                e.preventDefault();
                /*code pour lancer le mode history*/
            });
	}

	show() {
		super.show();
	}

	hide() {
		super.hide();
	}
}
