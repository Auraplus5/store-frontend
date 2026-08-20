import { Component, inject, signal } from '@angular/core';
import { Films } from '../models/Films';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { ReturnRentalResponse } from '../models/ReturnRentalResponse';

@Component({
  selector: 'app-manage-rentals',
  imports: [FormsModule],
  templateUrl: './manage-rentals.html',
  styleUrl: './manage-rentals.css',
})
export class ManageRentals {
  films = signal<Films[]>([]);
  uniqueRentalIds = signal<number[]>([]);
  selectedRentalId: number | null = null;
  returnResponse = signal<ReturnRentalResponse[]>([]);
  hasReturned: boolean = false;

  private http = inject(HttpClient);

  ngOnInit() {
    this.http.get<Films[]>("http://localhost:8080/films").subscribe(res => {
      this.films.set(res);

      const ids = res
        .filter(f => f.rental?.id != null)
        .map(f => f.rental!.id);

        this.uniqueRentalIds.set([...new Set(ids)]);
    })
  }

  returnRental() {
    if(!this.selectedRentalId) return;
    this.http.post<ReturnRentalResponse[]>("http://localhost:8080/end-rental/" + this.selectedRentalId, {}).subscribe((res) => {
      this.returnResponse.set(res);
      this.hasReturned = true;
      this.ngOnInit();
    });
  }
}
