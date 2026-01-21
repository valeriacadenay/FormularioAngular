import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { TareaTdf } from './tarea-tdf/tarea-tdf';
import { FormTareaComponent } from './form-tarea/form-tarea';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, TareaTdf, FormTareaComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('proyectos-formulario');
}
