import Router from '../Router/Router';
import View from './View';

export default class ChoixDiffView extends View {
constructor(element : HTMLElement) {
		super(element);

		this.element
            .querySelector('.facile')?.addEventListener('click', e => {
                e.preventDefault();
                Router.navigate('/game');
            });

        this.element
            .querySelector('.moyen')?.addEventListener('click', e => {
                e.preventDefault();
                Router.navigate('/game');
            });

        this.element
            .querySelector('.difficile')?.addEventListener('click', e => {
                e.preventDefault();
                Router.navigate('/game');
            });
	}

	show() {
		super.show();
	}

	hide() {
		super.hide();
	}
}
