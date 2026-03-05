import { Space } from './backgroundCanva/Space';
import AccueilView from './view/AcceuilView';
import ChoixJeuView from './view/ChoixJeuView';

import Router from './Router/Router';
import GameView from './view/GameView';
import Route from './Router/Route';
import ChoixDiffView from './view/ChoixDiffView';
import GameView from './view/GameView';

const canvas : HTMLCanvasElement = document.getElementById('bgCanva') as HTMLCanvasElement;
new Space(canvas);

const AccueilVue = new AccueilView(document.querySelector('#Accueil')!);
const choixJeuVue = new ChoixJeuView(document.querySelector('#choixJeu')!);
const gameVue = new GameView(document.querySelector('#vueJeu')!);

Router.routes = [
	{ path:'/', view: AccueilVue },
    { path:'/choixJeu',view: choixJeuVue },
    { path:'/game', view: gameVue}
const ChoixDiff = new ChoixDiffView(document.querySelector('#choixDiff')!);
const gameVue = new GameView(document.querySelector('#vueJeu')!);

Router.routes = [
	{ path:'/', view: AccueilVue },
    { path:'/choixJeu',view: choixJeuVue },
    { path:'/game', view: gameVue},
    { path:'/choixDiff', view: ChoixDiff}
];
Router.navigate('/');
