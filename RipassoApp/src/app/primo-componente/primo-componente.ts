import { Component } from '@angular/core';

@Component({
  selector: 'primo-componente',
  imports: [],
  templateUrl: './primo-componente.html',
  styleUrl: './primo-componente.css'
})
export class PrimoComponente {
  saluto: string = 'Ciao mondo!';
  valore: number = 0;
  percorsoAlbero: string = 'albero.jpg';
  visibilitaImmagine = 'hidden';

  aggiungi(): void {
    this.valore++;
  }

  casuale(): void {
    setTimeout(() => {
      this.valore = 20;
    }, Math.random() * 10000)
  }

  cambiaImmagine(): void {
    this.percorsoAlbero = 'fiore.jpg';
  }

  mostraImmagine():void {
    this.visibilitaImmagine = 'visible';
  }

  nascondiImmagine(): void {
    this.visibilitaImmagine = 'hidden';
  }
}
