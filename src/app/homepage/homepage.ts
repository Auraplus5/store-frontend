import { Component, inject, signal } from '@angular/core';
import { Films } from '../models/Films';
import { HttpClient } from '@angular/common/http';
import { RentFilm } from '../models/RentFilm';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-homepage',
  imports: [FormsModule],
  templateUrl: './homepage.html',
  styleUrl: './homepage.css',
})
export class Homepage {
  films = signal<Films[]>([]);
  filmsInCart = signal<Films[]>([]);
  setDays: number | null = null;
  private http = inject(HttpClient);

  ngOnInit() {
    this.http.get<Films[]>("http://localhost:8080/not-rented-films").subscribe(result => {
      this.films.set(result);
    });
  }

  addToCart(film: Films) {
    const alreadyInCart = this.filmsInCart().some(f => f.id === film.id);
    if (!alreadyInCart) {
      this.filmsInCart.update(values => {
        return [...values, film];
      })
    }
  }

   checkOut(days: number) {
    if(!days) {
      alert("Please set the rental duration");
      return;
    }

    const filmsToRent: RentFilm[] = this.filmsInCart().map(film => ({
      filmId: film.id!,
      days
    }))

    this.http.post<RentFilm[]>("http://localhost:8080/start-rental", filmsToRent).subscribe(res => {
      alert("Inital fee " + res);
      this.filmsInCart.set([]);
      this.setDays = null;
      this.ngOnInit();
    })
   } 

  emptyCart() {
    this.filmsInCart.update(() => {
      return [];
    })
  }
}
