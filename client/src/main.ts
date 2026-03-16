import { Space } from './backgroundCanva/Space';
import AccueilView from './view/AcceuilView';
import ChoixJeuView from './view/ChoixJeuView';
import ChoixDiffView from './view/ChoixDiffView';
import GameView from './view/GameView';
import Router from './Router/Router';
import { io } from 'socket.io-client';
import { CreditView } from './view/CreditView';


const socket = io(window.location.hostname + ':8080');

const canvas: HTMLCanvasElement = document.getElementById(
	'bgCanva'
) as HTMLCanvasElement;
const space = new Space(canvas);
const AccueilVue = new AccueilView(document.querySelector('#Accueil')!, socket);
const choixJeuVue = new ChoixJeuView(document.querySelector('#choixJeu')!);
const ChoixDiff = new ChoixDiffView(document.querySelector('#ChoixDiff')!);
const gameVue = new GameView(document.querySelector('#vueJeu')!, space, socket);
const creditVue = new CreditView(document.querySelector('#Credit')!);

Router.routes = [
	{ path: '/', view: AccueilVue },
	{ path: '/choixJeu', view: choixJeuVue },
	{ path: '/choixDiff', view: ChoixDiff },
	{ path: '/game', view: gameVue },
	{ path: '/credits', view: creditVue }
];
Router.navigate('/');

