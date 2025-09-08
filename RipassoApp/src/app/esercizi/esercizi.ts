import { Component } from '@angular/core';

@Component({
  selector: 'esercizi',
  imports: [],
  templateUrl: './esercizi.html',
  styleUrl: './esercizi.css'
})
export class Esercizi {
  numero: number = 10;
  animali: string[] = ["cane", "gatto"];
  animale: string = "";

  incrementa(): void {
    this.numero++;
  }

  decrementa(): void {
    this.numero--;
  }

  reset(): void {
    this.numero = 10;
  }

  aggiungiAnimale(animale: HTMLInputElement): void {
    this.animale = animale.value;

    this.animali.push(this.animale);
    animale.value = "";
  }

}
