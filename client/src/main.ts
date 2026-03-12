import { Space } from './backgroundCanva/Space';
import AccueilView from './view/AcceuilView';
import ChoixJeuView from './view/ChoixJeuView';
import ChoixDiffView from './view/ChoixDiffView';
import GameView from './view/GameView';

import Router from './Router/Router';

const canvas : HTMLCanvasElement = document.getElementById('bgCanva') as HTMLCanvasElement;
const space = new Space(canvas);

const AccueilVue = new AccueilView(document.querySelector('#Accueil')!);
const choixJeuVue = new ChoixJeuView(document.querySelector('#choixJeu')!);
const ChoixDiff = new ChoixDiffView(document.querySelector('#ChoixDiff')!);
const gameVue = new GameView(document.querySelector('#vueJeu')!, space);

Router.routes = [
	{ path:'/', view: AccueilVue },
    { path:'/choixJeu',view: choixJeuVue },
    { path:'/choixDiff', view: ChoixDiff },
    { path:'/game', view: gameVue }
];
Router.navigate('/');
