import SpaceElement from "./SpaceElement"

export default class Astre extends SpaceElement {
    img : string;

    constructor(x : number, y : number, size : number, speed : number, img : string) {
        super(x, y, size, speed);
        this.img = img;
    }
}