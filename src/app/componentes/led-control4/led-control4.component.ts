import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-led-control4',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './led-control4.html',
  styleUrls: ['./led-control4.css']
})
export class LedControl4Component {
  encendido = false;

  toggle() {
    this.encendido = !this.encendido;
  }
}
