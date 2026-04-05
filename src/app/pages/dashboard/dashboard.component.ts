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
    this.progressService.getProgress().subscribe((res: any) => {
      this.progreso = res.progreso;
      this.porcentaje = res.percentage;
    });
  }

  completar(step: string): void {
    this.progressService.updateStep(step).subscribe(() => {
      this.loadProgress();
    });
  }
}