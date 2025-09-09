export class Libro {
    private id: number;
    private titolo: string;
    private autore: string;
    private anno: number;

    constructor(id: number, titolo: string, autore: string, anno: number) {
        this.id = id;
        this.titolo = titolo;
        this.autore = autore;
        this.anno = anno;
    }

    set Id(id: number) {
        this.id = id;
    }

    get Id(): number {
        return this.id;
    }
    set Titolo(titolo: string) {
        this.titolo = titolo;
    }

    get Titolo(): string {
        return this.titolo;
    }
    set Autore(autore: string) {
        this.autore = autore;
    }

    get Autore(): string {
        return this.autore;
    }

    set Anno(anno: number) {
        this.anno = anno;
    }

    get Anno(): number {
        return this.anno;
    }

    isPari(): boolean {
        return this.id % 2 == 0;
    }


}
