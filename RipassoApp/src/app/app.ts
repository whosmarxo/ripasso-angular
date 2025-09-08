import { Component, signal } from '@angular/core';
import { PrimoComponente } from './primo-componente/primo-componente';
import { Strutture } from './strutture/strutture';
import { Signals } from './signals/signals';
import { Studenti } from './studenti/studenti';
import { Esercizi } from './esercizi/esercizi';

@Component({
  selector: 'app-root',
  imports: [PrimoComponente, Strutture, Signals, Studenti, Esercizi],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
}
