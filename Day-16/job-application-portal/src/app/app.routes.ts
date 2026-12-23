import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { JobApplicationFormComponent } from './components/job-application-form/job-application-form.component';
import { ApplicationListComponent } from './components/application-list/application-list.component';
import { ApplicationDetailsComponent } from './components/application-details/application-details.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'apply', component: JobApplicationFormComponent },
  { path: 'applications', component: ApplicationListComponent },
  { path: 'applications/:id', component: ApplicationDetailsComponent },
  { path: '**', redirectTo: 'home' }
];
