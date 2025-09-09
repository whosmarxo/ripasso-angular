import { Component, signal, WritableSignal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Libro } from './libro';

enum Visualizzazione{
  PARI,
  DISPARI,
  TUTTI
}

@Component({
  selector: 'esercizi',
  imports: [FormsModule],
  templateUrl: './esercizi.html',
  styleUrls: ['./esercizi.css']

})
export class Esercizi {
  //primo esercizio
  numero: number = 10;

  
  incrementa(): void {
    this.numero++;
  }

  decrementa(): void {
    this.numero--;
  }

  reset(): void {
    this.numero = 10;
  }

  //secondo esercizio
  animali: string[] = ["cane", "gatto"];
  animale: string = "";

  aggiungiAnimale(animale: string): void {
    this.animale = animale;
    this.animali.push(this.animale);
  }

  //terzo esercizio
  visibilita: string = "visible";
  foto: string = "foto.jpg";
  
  visualizza(): void {
    this.visibilita = "visible";
  }

  nascondi(): void {
    this.visibilita = "hidden";
  }

  //quarto esercizio
  prodotti: WritableSignal<string[]> = signal<string[]>(["Pane", "Latte"]);
  quantita = computed(() => this.prodotti().length);

  aggiungiProdotto(prodotto: HTMLInputElement): void {
    let prodottoReale = prodotto.value
    this.prodotti.update(prodottiCorrenti => [...prodottiCorrenti, prodottoReale])
  }

  resetta(): void {
    this.prodotti.set([]);
  }


  //Quinto esercizio
  libri: WritableSignal<Libro[]> = signal<Libro[]>([]);
  nLibri = computed(() => this.libri().length);

  visualizzazione: Visualizzazione = Visualizzazione.TUTTI;
  tipoVisualizzazione = Visualizzazione;

  aggiungiLibro(id: HTMLInputElement, titolo: HTMLInputElement, autore: HTMLInputElement, anno: HTMLInputElement) {
    var nuovoId =  parseInt(id.value);
    var nuovoTitolo = titolo.value;
    var nuovoAutore = autore.value;
    var nuovoAnno = parseInt(anno.value);

    let l1 = new Libro(nuovoId, nuovoTitolo, nuovoAutore, nuovoAnno);

    this.libri.update(libriCorrenti => [...libriCorrenti, l1]);

  }

  pari(): void {
    this.visualizzazione = Visualizzazione.PARI;
  }
  dispari(): void {
    this.visualizzazione = Visualizzazione.DISPARI;
  }
  tutti(): void {
    this.visualizzazione = Visualizzazione.TUTTI;
  }

}
