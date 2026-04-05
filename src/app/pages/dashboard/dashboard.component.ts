import { Component, OnInit } from '@angular/core';
import { ProgressService } from '../../services/progress.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  progreso: any;
  porcentaje = 0;

  constructor(private progressService: ProgressService) { }

  ngOnInit(): void {
    this.loadProgress();
  }

  loadProgress(): void {
    this.progressService.getProgress().subscribe({
      next: (res: any) => {
        console.log('GET progress:', res);
        this.progreso = res.progreso;
        this.porcentaje = res.percentage ?? 0;
      },
      error: (err) => {
        console.error('Error al cargar progreso:', err);
      }
    });
  }

  completar(step: string): void {
    this.progressService.updateStep(step).subscribe({
      next: (res: any) => {
        console.log('POST step:', res);
        this.loadProgress();
      },
      error: (err) => {
        console.error('Error al completar paso:', err);
        alert('No se pudo actualizar el progreso');
      }
    });
  }
}