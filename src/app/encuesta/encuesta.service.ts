import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environments';
import { EnvioEncuesta } from './pregunta.model';

export interface ResultadoEncuesta {
  mensaje: string;
}

@Injectable({
  providedIn: 'root'
})
export class EncuestaService {
  private readonly http = inject(HttpClient);

  private readonly endpoint =
    `${environment.apiUrl}/api/encuestas`;

  enviar(
    encuesta: EnvioEncuesta
  ): Observable<ResultadoEncuesta> {
    return this.http.post<ResultadoEncuesta>(
      this.endpoint,
      encuesta
    );
  }
}