import { Space } from "./space";
import AccueilView from "./view/AcceuilView";
import ChoixJeuView from "./view/ChoixJeuView";

import Router from "./Router";

const canvas = document.getElementById('space'); 
new Space(canvas);

const AccueilVue = new AccueilView(document.querySelector('#Accueil'));
const choixJeuVue = new ChoixJeuView(document.querySelector('#choixJeu'))

Router.routes = [
    { path: '/', view: AccueilVue },
    { path: '/choixJeu', view: choixJeuVue },
];
Router.navigate('/');
