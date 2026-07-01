import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [MatCardModule, MatIconModule],
  templateUrl: './contacto.html',
  styleUrl: './contacto.css',
})
export class Contacto {}
