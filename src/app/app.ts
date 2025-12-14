import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  currentSection = 'intro';

  scrollToSection(section: string) {
    this.currentSection = section;
    const element = document.getElementById(section);
    element?.scrollIntoView({ behavior: 'smooth' });
  }

  timelineEvents = [
    { date: '28 de abril, 1947', event: 'Partida desde Callao, Perú', description: 'La balsa Kon-Tiki inicia su travesía con 6 tripulantes.' },
    { date: 'Mayo - Junio, 1947', event: 'En alta mar', description: 'La tripulación navega usando solo vientos y corrientes, documentando todo.' },
    { date: '30 de julio, 1947', event: 'Avistamiento de tierra', description: 'Después de 93 días, avistan el atolón de Puka-Puka.' },
    { date: '7 de agosto, 1947', event: 'Llegada a Raroia', description: 'La expedición termina exitosamente en el arrecife de Raroia, Polinesia Francesa.' }
  ];

  legacyPoints = [
    { title: 'Teoría validada', text: 'Demostró que antiguos sudamericanos pudieron haber llegado a Polinesia.' },
    { title: 'Documental ganador', text: 'El documental ganó un Oscar en 1951.' },
    { title: 'Bestseller mundial', text: 'El libro se tradujo a más de 70 idiomas.' },
    { title: 'Inspiración científica', text: 'Motivó nuevas investigaciones sobre migraciones antiguas.' }
  ];
}