import { HttpClient } from '@angular/common/http';
import {
  AbstractControl,
  AsyncValidatorFn,
  ValidationErrors,
  ValidatorFn,
} from '@angular/forms';
import { catchError, map, of } from 'rxjs';

export function noPalabrasProhibidas(...prohibidas: string[]): ValidatorFn {
  const lista = prohibidas.map((p) => p.toLowerCase());
  return (control: AbstractControl): ValidationErrors | null => {
    const valor = (control.value ?? '').toString().toLowerCase();
    return lista.some((p) => valor.includes(p))
      ? { palabraProhibida: true }
      : null;
  };
}

export function tituloDisponibleValidator(
  http: HttpClient,
  baseUrl = 'http://localhost:3000'
): AsyncValidatorFn {
  return (control: AbstractControl) => {
    const valor = (control.value ?? '').toString().trim();
    if (!valor) {
      return of(null);
    }

    const url = `${baseUrl}/tareas?titulo=${encodeURIComponent(valor)}`;
    return http.get<unknown[]>(url).pipe(
      map((res) => (Array.isArray(res) && res.length === 0 ? null : { tituloOcupado: true })),
      catchError(() => of(null))
    );
  };
}
