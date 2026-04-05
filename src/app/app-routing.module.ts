import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { Nivel0Component } from './pages/nivel-0/nivel-0.component';


const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'nivel-0', component: Nivel0Component },
  { path: '**', redirectTo: '' }
];

@NgModule({
  declarations: [],
  imports: [
    RouterModule.forRoot(routes)],
  exports: [
    RouterModule
  ]
})
export class AppRoutingModule { }
