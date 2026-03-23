import Router from '../../Router/Router';
import View from '../View';

export default class DefileView extends View {
	nextView: string;

	constructor(element: HTMLElement, path: string) {
		super(element);
		this.nextView = path;
	}
	show(): void {
		super.show();
		const scrollText = this.element.querySelector(
			'.scroll-text'
		) as HTMLElement;

		scrollText.addEventListener('animationend', () => {
			Router.navigate(this.nextView);
		});
	}
	hide(): void {
		super.hide();
	}
}
