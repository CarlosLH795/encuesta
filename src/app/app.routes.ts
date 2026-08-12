import { Routes } from '@angular/router';
import { Encuesta } from './encuesta/encuesta';

export const routes: Routes = [
  { path: '', component: Encuesta },
  { path: '**', redirectTo: '' }
];
