import { Routes } from '@angular/router';
import { Homepage } from './homepage/homepage';
import { ManageFilms } from './manage-films/manage-films';
import { ManageRentals } from './manage-rentals/manage-rentals';

export const routes: Routes = [
    {path: '', component: Homepage},
    {path: 'manageFilms', component: ManageFilms},
    {path: 'manageRentals', component: ManageRentals},
];
