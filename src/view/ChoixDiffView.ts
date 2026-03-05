import Router from '../Router/Router';
import View from './View';

export default class ChoixDiffView extends View {
constructor(element : HTMLElement) {
		super(element);

		this.element
            .querySelector('.facile')?.addEventListener('click', e => {
                e.preventDefault();
            });

        this.element
            .querySelector('.moyen')?.addEventListener('click', e => {
                e.preventDefault();
            });

        this.element
            .querySelector('.difficile')?.addEventListener('click', e => {
                e.preventDefault();
            });
	}

	show() {
		super.show();
	}

	hide() {
		super.hide();
	}
}
