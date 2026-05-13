import { Component, OnInit } from '@angular/core';
import { ProgressService } from '../../services/progress.service';

interface ResourceItem {
  title: string;
  description: string;
  officialLink: string;
  guidePdf: string;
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
      title: 'Admisión y Matrícula',
      description: 'Acceso inicial y documentación básica.',
      officialLink: 'http://cifpponferrada.centros.educa.jcyl.es/sitio/index.cgi?wid_seccion=16&wid_item=91',
      guidePdf: 'assets/docs/admision-matricula.pdf',
      stepKey: 'credenciales',
      completed: false
    },
    {
      title: 'Registro Plataforma',
      description: 'Primer acceso a FP a distancia.',
      officialLink: 'https://www.educa.jcyl.es/es/gestion-claves-alumnos-mayores',
      guidePdf: 'assets/docs/registro-plataforma.pdf',
      stepKey: 'fp_distancia',
      completed: false
    },
    {
      title: 'Activación Microsoft 365',
      description: 'Activación y herramientas principales.',
      officialLink: 'https://www.microsoft.com/es-es/microsoft-365',
      guidePdf: 'assets/docs/activacion-microsoft365.pdf',
      stepKey: 'microsoft365',
      completed: false
    },
    {
      title: 'Calendario Escolar',
      description: 'Fechas importantes del curso.',
      officialLink: 'https://www.educa.jcyl.es/es/calendario-escolar',
      guidePdf: 'assets/docs/calendario-escolar.pdf',
      stepKey: 'calendario',
      completed: false
    },
    {
      title: 'Presentación curso',
      description: 'Información general de bienvenida.',
      officialLink: 'http://cifpponferrada.centros.educa.jcyl.es/sitio/upload/PRESENTACION_DISTANCIA_2025-2026_1.pdf',
      guidePdf: 'assets/docs/presentacion-curso.pdf',
      stepKey: 'correo',
      completed: false
    },
    {
      title: 'Convalidaciones',
      description: 'Reconocimiento y validación de módulos.',
      officialLink: 'http://cifpponferrada.centros.educa.jcyl.es/sitio/upload/convalida-modulos_1.pdf',
      guidePdf: 'assets/docs/convalidaciones.pdf',
      stepKey: 'asignaturas',
      completed: false
    },
    {
      title: 'Becas',
      description: 'Ayudas y apoyo económico.',
      officialLink: 'https://www.tramitacastillayleon.jcyl.es/web/jcyl/AdministracionElectronica/es/Plantilla100Detalle/1251181050732/Ayuda012/1285551832886/Propuesta',
      guidePdf: 'assets/docs/becas.pdf',
      stepKey: 'becas',
      completed: false
    },
    {
      title: 'Renuncia a Convocatoria',
      description: 'Procedimiento y condiciones básicas.',
      officialLink: 'http://cifpponferrada.centros.educa.jcyl.es/sitio/upload/renuncia-convocatoria.pdf',
      guidePdf: 'assets/docs/renuncia-convocatoria.pdf',
      stepKey: 'convocatorias',
      completed: false
    },
  ];

  constructor(private progressService: ProgressService) { }

  ngOnInit(): void {
    this.loadProgress();
  }

  get completedCount(): number {
    return this.resources.filter(resource => resource.completed).length;
  }

  get isCompleted(): boolean {
    return this.porcentaje === 100;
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

    this.resources = this.resources.map(resource => ({
      ...resource,
      completed: Boolean(this.progreso[resource.stepKey])
    }));
  }

  openOfficial(resource: ResourceItem): void {
    window.open(resource.officialLink, '_blank', 'noopener');
    this.markStepIfNeeded(resource);
  }

  openGuide(resource: ResourceItem): void {
    window.open(resource.guidePdf, '_blank', 'noopener');
    this.markStepIfNeeded(resource);
  }

  markStepIfNeeded(resource: ResourceItem): void {
    if (resource.completed) return;

    this.progressService.updateStep(resource.stepKey).subscribe({
      next: () => {
        this.loadProgress();
      },
      error: (err) => {
        console.error('Error al actualizar progreso:', err);
        alert('No se pudo actualizar el progreso');
      }
    });
  }

  resetProgress(): void {
    const confirmReset = confirm('¿Quieres reiniciar el progreso?');
    if (!confirmReset) return;

    this.progressService.resetProgress().subscribe({
      next: () => {
        this.loadProgress();
      },
      error: (err) => {
        console.error('Error al reiniciar progreso:', err);
        alert('No se pudo reiniciar el progreso');
      }
    });
  }
}

