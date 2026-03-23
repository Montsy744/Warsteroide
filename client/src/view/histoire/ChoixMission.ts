import { missionInfo } from '../../../constant';
import Router from '../../Router/Router';
import View from '../View';

export default class ChoixMission extends View {
	missionInfo: { nb: number; title: string; text: string }[];
    missionSelect: { nb: number; title: string; text: string };
	titre: HTMLElement;
	text: HTMLElement;

	constructor(element: HTMLElement) {
		super(element);
		this.missionInfo = missionInfo;
        this.missionSelect = this.missionInfo[0];
		this.titre = this.element.querySelector('#titreMission')!;
		this.text = this.element.querySelector('#textMission')!;

		this.element
			.querySelector('.buttonGoBack')
			?.addEventListener('click', e => {
				e.preventDefault();
				Router.navigate('/choixJeu');
			});

		this.renderMission(this.missionInfo[0]);

		this.element.querySelector('#mission1')?.addEventListener('click', e => {
			e.preventDefault();
            this.missionSelect = this.missionInfo[0]
            this.renderMission(this.missionSelect);
		});

        this.element.querySelector('#mission2')?.addEventListener('click', e => {
			e.preventDefault();
            this.missionSelect = this.missionInfo[1]
            this.renderMission(this.missionSelect);
		});

        this.element.querySelector('#mission3')?.addEventListener('click', e => {
			e.preventDefault();
            this.missionSelect = this.missionInfo[2]
            this.renderMission(this.missionSelect);
		});

        this.element.querySelector('#mission4')?.addEventListener('click', e => {
			e.preventDefault();
            this.missionSelect = this.missionInfo[3]
            this.renderMission(this.missionSelect);
		});
	}

    renderMission(missionSelect: { nb: number; title: string; text: string }) {
        this.titre.innerHTML = `${missionSelect.title}`;
		this.text.innerHTML = `${missionSelect.text}`;
    }
}
