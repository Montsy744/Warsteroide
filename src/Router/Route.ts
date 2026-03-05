import type View from '../view/View';

export default class Route {
	path: String;
	view: View;

	constructor(path: String, vue: View) {
		this.path = path;
		this.view = vue;
	}
}
