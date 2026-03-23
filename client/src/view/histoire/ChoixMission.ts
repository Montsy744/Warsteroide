import { missionInfo } from '../../../constant';
import Router from '../../Router/Router';
import View from '../View';

export default class ChoixMission extends View {
	missionInfo: { nb: number; title: string; text: string }[];
	titre: HTMLElement;
	text: HTMLElement;

	constructor(element: HTMLElement) {
		super(element);
		this.missionInfo = missionInfo;
		this.titre = this.element.querySelector('#titreMission')!;
		this.text = this.element.querySelector('#textMission')!;

		this.element
			.querySelector('.buttonGoBack')
			?.addEventListener('click', e => {
				e.preventDefault();
				Router.navigate('/choixJeu');
			});

		this.titre.innerHTML = `${this.missionInfo[0].title}`;
		this.text.innerHTML = `${this.missionInfo[0].text}`;
	}
}
