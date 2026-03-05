import { Space } from './backgroundCanva/Space';
import AccueilView from './view/AcceuilView';
import ChoixJeuView from './view/ChoixJeuView';

import Router from './Router/Router';
import Route from './Router/Route';
import ChoixDiffView from './view/ChoixDiffView';

const canvas : HTMLCanvasElement = document.getElementById('space') as HTMLCanvasElement;
new Space(canvas);

const AccueilVue = new AccueilView(document.querySelector('#Accueil')!);
const choixJeuVue = new ChoixJeuView(document.querySelector('#choixJeu')!);
const ChoixDiff = new ChoixDiffView(document.querySelector('#choixDiff')!);

Router.routes = [
	new Route('/', AccueilVue),
    new Route('/choixJeu', choixJeuVue),
    new Route('/choixDiff', ChoixDiff)
];
Router.navigate('/');
