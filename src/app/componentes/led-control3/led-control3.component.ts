import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-led-control3',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './led-control3.html',
  styleUrls: ['./led-control3.css']
})
export class LedControl3Component {
  encendido = false;

  toggle() {
    this.encendido = !this.encendido;
  }
}
