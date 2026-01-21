import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface Tarea {
  id?: number;
  titulo: string;
  descripcion?: string;
  completada?: boolean;
}

@Injectable({ providedIn: 'root' })
export class TareaApiService {
  private http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:3000/tareas';

  listar(): Observable<Tarea[]> {
    return this.http.get<Tarea[]>(this.baseUrl);
  }

  buscar(termino: string): Observable<Tarea[]> {
    const limpio = termino.trim().toLowerCase();
    return this.listar().pipe(
      map((tareas) => {
        if (!limpio) {
          return tareas;
        }

        return tareas.filter((tarea) => {
          const titulo = (tarea.titulo ?? '').toLowerCase();
          const descripcion = (tarea.descripcion ?? '').toLowerCase();
          return titulo.includes(limpio) || descripcion.includes(limpio);
        });
      })
    );
  }

  crear(tarea: Tarea): Observable<Tarea> {
    return this.http.post<Tarea>(this.baseUrl, tarea);
  }
}
