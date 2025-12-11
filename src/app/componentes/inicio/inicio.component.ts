import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.css']
})
export class InicioComponent {

  luces = [
    { nombre: 'Habitación Pequeña', estado: false },
    { nombre: 'Habitación Grande', estado: false },
    { nombre: 'Sala / Comedor', estado: false },
    { nombre: 'Baño', estado: false }
  ];

  toggle(luz: any) {
    luz.estado = !luz.estado;
  }
}
