import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-led-control2',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './led-control2.html',
  styleUrls: ['./led-control2.css']
})
export class LedControl2Component {
  encendido = false;

  toggle() {
    this.encendido = !this.encendido;
  }
}
