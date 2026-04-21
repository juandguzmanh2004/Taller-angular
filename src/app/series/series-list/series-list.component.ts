import { Component, OnInit } from '@angular/core';
import { Serie } from '../serie';
import { SeriesService } from '../series.service';

@Component({
  selector: 'app-series-list',
  standalone: false,
  templateUrl: './series-list.component.html',
  styleUrls: ['./series-list.component.css']
})
export class SeriesListComponent implements OnInit {
  series: Array<Serie> = [];
  averageSeasons: number = 0;

  constructor(private seriesService: SeriesService) {
    console.log('CONSTRUCTOR DEL COMPONENTE');
  }

  ngOnInit(): void {
    console.log('ENTRÓ A ngOnInit');
    this.getSeries();
  }

  getSeries(): void {
    console.log('ENTRÓ A getSeries');

    this.seriesService.getSeries().subscribe({
      next: (data) => {
        console.log('DATOS RECIBIDOS:', data);
        this.series = data;
        this.calculateAverage();
      },
      error: (error) => {
        console.error('ERROR AL CARGAR SERIES:', error);
      }
    });
  }

  calculateAverage(): void {
    console.log('CALCULANDO PROMEDIO');
    let total = 0;
    this.series.forEach(s => total += s.seasons);
    this.averageSeasons = total / this.series.length;
  }
}