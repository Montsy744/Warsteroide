import { Space } from './backgroundCanva/Space';
import AccueilView from './view/AcceuilView';
import ChoixJeuView from './view/ChoixJeuView';

import GameView from './view/GameView';
import Router from './Router/Router';
import { io } from 'socket.io-client';
import { CreditView } from './view/CreditView';
import LobbyView from './view/LobbyView';
import RejouerView from './view/RejouerView';
import ClassementView from './view/ClassementView';
import ChoixMission from './view/histoire/ChoixMission';


const socket = io(window.location.hostname + ':8080');

const canvas: HTMLCanvasElement = document.getElementById(
	'bgCanva'
) as HTMLCanvasElement;
const space = new Space(canvas);
const AccueilVue = new AccueilView(document.querySelector('#Accueil')!, socket);
const choixJeuVue = new ChoixJeuView(document.querySelector('#choixJeu')!);
const gameVue = new GameView(document.querySelector('#vueJeu')!, space, socket);
const creditVue = new CreditView(document.querySelector('#Credit')!);
const lobbyVue = new LobbyView(document.querySelector('#Lobby')!, socket, gameVue);
const rejouerView = new RejouerView(document.querySelector('#Rejouer')!, socket, gameVue);
const classementView = new ClassementView(document.querySelector('#classement')!, socket);
const choixMission = new ChoixMission(document.querySelector('#choixMission')!)

Router.routes = [
	{ path: '/', view: AccueilVue },
	{ path: '/choixJeu', view: choixJeuVue },
	{ path: '/game', view: gameVue },
	{ path: '/credits', view: creditVue },
	{ path: '/lobby', view: lobbyVue},
	{ path : '/rejouer', view : rejouerView},
	{ path : '/classement', view: classementView},
	{path: '/choixMission', view: choixMission}
];
Router.navigate('/');

