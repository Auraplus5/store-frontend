import { Component, computed, inject, signal } from '@angular/core';
import { FilmTypes } from '../models/FilmTypes';
import { Films } from '../models/Films';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-manage-films',
  imports: [FormsModule],
  templateUrl: './manage-films.html',
  styleUrl: './manage-films.css',
})
export class ManageFilms {
  FilmTypes = FilmTypes;
  filmTypeKeys = Object.values(FilmTypes);
  films = signal<Films[]>([]);
  errorMessage = signal<String>('');
  editingFilmId = signal<number | null>(null);
  sortedFilms = computed(() => 
    [...this.films()].sort((a, b) => (a.id ?? 0) - (b.id ?? 0))
  )

  private http = inject(HttpClient);

  newFilm: Films = {
    "name": "",
    "type": FilmTypes.NEW,
    "rented": false,
    "days": null,
    "rental": null
  };

  ngOnInit() {
    this.http.get<Films[]>("http://localhost:8080/films").subscribe(res => {
      this.films.set(res);
    })
  }

  add() {
    this.http.post<Films[]>("http://localhost:8080/films", this.newFilm).subscribe(res => {
      this.films.set(res);
    });
  }

  delete(filmId: number) {
    this.http.delete<Films[]>("http://localhost:8080/films/" + filmId).subscribe({
      next: (res) => {
        this.films.set(res);
        this.errorMessage.set('');
      },
      error: (err) => {
        this.errorMessage.set(err.error.message);
      }
    });
  }

  editType(filmId: number) {
    this.editingFilmId.set(filmId);
  }

  saveType(filmId: number, type: FilmTypes) {
    this.http.patch<Films>("http://localhost:8080/films/" + filmId, {type}).subscribe({
        next: (updatedFilm) => {
          this.films.update(films => films.map(f => f.id === filmId ? updatedFilm : f));
          this.editingFilmId.set(null);
        }
    })
  }
}
