import { Component } from '@angular/core';
import { Header } from '../header/header';
import { SideBar } from '../side-bar/side-bar';
import { Content } from '../content/content';
import { Footer } from '../footer/footer';

@Component({
  selector: 'app-contenedor',
  imports: [Header, SideBar, Content, Footer],
  templateUrl: './contenedor.html',
  styleUrl: './contenedor.css'
})
export class Contenedor {}