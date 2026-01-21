import { Routes } from '@angular/router';
import { TareaTdf } from './tarea-tdf/tarea-tdf';
import { FormTareaComponent } from './form-tarea/form-tarea';


export const routes: Routes = [
    {path: '', redirectTo: 'tareas', pathMatch: 'full'},
    {path:'tareas', component:TareaTdf},
    {path:'tareanueva', component:FormTareaComponent}
];
