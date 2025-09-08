import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'strutture',
  imports: [FormsModule],
  templateUrl: './strutture.html',
  styleUrl: './strutture.css'
})
export class Strutture {
  // Attributo della classe Strutture component da utilizzare nel template per visualizzare un tag o più oppure
  // altro codice html

  valore: number = 6;
  colori: string[] = ['Rosso', 'Verde', 'Blu', 'Giallo'];
  nuovoColore: string = '';

  azzera(): void {
    this.valore = 0;
  }

  aggiungiColore(): void {
    this.colori.push(this.nuovoColore);
  }
}
