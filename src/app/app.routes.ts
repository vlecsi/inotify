import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { authGuard } from './auth.guard';   
import { LoginComponent } from './login/login.component';
import { LandingComponent } from './landing/landing.component';

export const routes: Routes = [

{ path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] },
//{ path: 'dashboard', component: DashboardComponent },
{ path: 'login', component: LoginComponent },
{ path: '', component: LandingComponent },
];
