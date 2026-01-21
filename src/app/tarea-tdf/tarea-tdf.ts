import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TareaApiService, Tarea } from '../tarea-api.service';

@Component({
  selector: 'app-tarea-tdf',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tarea-tdf.html',
  styleUrl: './tarea-tdf.css',
})
export class TareaTdf implements OnInit {
  private api = inject(TareaApiService);

  termino = '';
  tareas: Tarea[] = [];

  ngOnInit(): void {
    this.cargarTodas();
  }

  buscar() {
    this.api
      .buscar(this.termino)
      .subscribe((data) => (this.tareas = data));
  }

  limpiar() {
    this.termino = '';
    this.cargarTodas();
  }

  private cargarTodas() {
    this.api.listar().subscribe((data) => (this.tareas = data));
  }
}
