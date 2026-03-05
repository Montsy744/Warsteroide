import { Space } from './backgroundCanva/Space';
import AccueilView from './view/AcceuilView';
import ChoixJeuView from './view/ChoixJeuView';

import Router from './Router/Router';
import Route from './Router/Route';

const canvas : HTMLCanvasElement = document.getElementById('bgCanva') as HTMLCanvasElement;
new Space(canvas);

const AccueilVue = new AccueilView(document.querySelector('#Accueil')!);
const choixJeuVue = new ChoixJeuView(document.querySelector('#choixJeu')!);

Router.routes = [
	new Route('/', AccueilVue),
    new Route('/choixJeu', choixJeuVue)
];
Router.navigate('/');
