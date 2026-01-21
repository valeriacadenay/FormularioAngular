import { Component, EventEmitter, Output, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Tarea, TareaApiService } from '../tarea-api.service';
import {
  noPalabrasProhibidas,
  tituloDisponibleValidator,
} from '../validators/tarea-validators';

@Component({
  selector: 'app-form-tarea',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './form-tarea.html',
  styleUrl: './form-tarea.css',
})
export class FormTareaComponent {
  @Output() guardado = new EventEmitter<Tarea>();

  private readonly fb = inject(FormBuilder);
  private readonly api = inject(TareaApiService);
  private readonly http = inject(HttpClient);

  form = this.fb.group({
    titulo: this.fb.control('', {
      validators: [
        Validators.required,
        Validators.minLength(3),
        noPalabrasProhibidas('prohibido', 'spam'),
      ],
      asyncValidators: [tituloDisponibleValidator(this.http)],
    }),
    descripcion: [''],
    completada: [false]
  });

  submit() {
    if (this.form.invalid) return;

    const tarea = this.form.value as Tarea;
    this.api.crear(tarea).subscribe((creada) => {
      this.guardado.emit(creada);
      this.form.reset({
        titulo: '',
        descripcion: '',
        completada: false
      });
    });
  }
}
