import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Brand } from './brand/brand';
import { Contenedor } from './segunda-parte/contenedor/contenedor';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Brand, Contenedor],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}