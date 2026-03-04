import Router from "../Router";
import View from "./View"

export default class AccueilView extends View {
    constructor(element) {
        super(element);

        this.element
            .querySelector('#contentAccueilForm form')
            .addEventListener('submit', e => this.handleSubmit(e));
    }

    show() {
        super.show();
    }

    hide() {
        super.hide()
    }

    handleSubmit(e) {
        e.preventDefault();
        Router.navigate('/choixJeu');
    }
}