import { Component, OnInit } from '@angular/core';
import { ProgressService } from '../../services/progress.service';

interface ResourceItem {
  title: string;
  type: 'url' | 'pdf';
  link: string;
  stepKey:
  | 'credenciales'
  | 'fp_distancia'
  | 'correo'
  | 'microsoft365'
  | 'asignaturas'
  | 'calendario'
  | 'convocatorias'
  | 'becas';
  completed: boolean;
}

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  progreso: any;
  porcentaje = 0;

  resources: ResourceItem[] = [
    {
      title: 'Credenciales',
      type: 'url',
      link: 'https://www.google.com',
      stepKey: 'credenciales',
      completed: false
    },
    {
      title: 'FP Distancia',
      type: 'url',
      link: 'https://www.google.com',
      stepKey: 'fp_distancia',
      completed: false
    },
    {
      title: 'Correo',
      type: 'url',
      link: 'https://www.google.com',
      stepKey: 'correo',
      completed: false
    },
    {
      title: 'Microsoft 365',
      type: 'url',
      link: 'https://www.microsoft.com/es-es/microsoft-365',
      stepKey: 'microsoft365',
      completed: false
    },
    {
      title: 'Asignaturas',
      type: 'url',
      link: 'https://www.google.com',
      stepKey: 'asignaturas',
      completed: false
    },
    {
      title: 'Calendario',
      type: 'pdf',
      link: 'assets/docs/calendario.pdf',
      stepKey: 'calendario',
      completed: false
    },
    {
      title: 'Convocatorias',
      type: 'pdf',
      link: 'assets/docs/guia-convocatorias.pdf',
      stepKey: 'convocatorias',
      completed: false
    },
    {
      title: 'Becas',
      type: 'url',
      link: 'https://www.becaseducacion.gob.es/',
      stepKey: 'becas',
      completed: false
    }
  ];

  constructor(private progressService: ProgressService) { }

  ngOnInit(): void {
    this.loadProgress();
  }

  loadProgress(): void {
    this.progressService.getProgress().subscribe({
      next: (res: any) => {
        this.progreso = res.progreso;
        this.porcentaje = res.percentage ?? 0;
        this.syncCompletedResources();
      },
      error: (err) => {
        console.error('Error al cargar progreso:', err);
      }
    });
  }

  syncCompletedResources(): void {
    if (!this.progreso) return;

    this.resources = this.resources.map((resource) => ({
      ...resource,
      completed: Boolean(this.progreso[resource.stepKey])
    }));
  }

  openResource(resource: ResourceItem): void {
    if (resource.completed) {
      window.open(resource.link, '_blank');
      return;
    }

    this.progressService.updateStep(resource.stepKey).subscribe({
      next: () => {
        window.open(resource.link, '_blank');
        this.loadProgress();
      },
      error: (err) => {
        console.error('Error al actualizar progreso:', err);
        alert('No se pudo actualizar el progreso');
      }
    });
  }
}
