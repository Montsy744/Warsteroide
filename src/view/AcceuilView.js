import View from "./View"

export default class AccueilView extends View {
    constructor(element) {
        super(element);

        this.element
            .querySelector('#contentAccueilForm form')
            .addEventListener('submit', e => this.handleSubmit(e));
    }

    handleSubmit(e) {
        e.preventDefault();
    }
}