import { Component } from '@angular/core';

@Component({
  selector: 'app-contacto',
  standalone: true, // <-- 1. AÑADE ESTA LÍNEA
  imports: [],
  templateUrl: './contacto.html',
  styleUrl: './contacto.css'
})
export class ContactoComponent { // <-- 2. AÑADE "Component" AL NOMBRE DE LA CLASE

}