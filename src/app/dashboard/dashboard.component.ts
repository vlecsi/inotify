
import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatSidenavModule } from '@angular/material/sidenav';
import { AuthService } from '../auth.service';
import {MatProgressBarModule} from '@angular/material/progress-bar';
import { ProfileComponent } from '../profile/profile.component';



@Component({
  selector: 'app-dashboard',
  imports: [MatToolbarModule, MatButtonModule, MatListModule, MatSidenavModule, MatIconModule,MatProgressBarModule,ProfileComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})

export class DashboardComponent {
  

  private auth = inject(AuthService);
  private router = inject(Router);
 
  readonly menu = [
    { label: 'Áttekintés', icon: 'home' },
    { label: 'Profil', icon: 'person' },
    { label: 'Beállítások', icon: 'settings' },
  ];
  readonly active = signal(this.menu[0]);
 
  logout(): void {
    this.auth.logout();
    this.router.navigateByUrl('/login');
  }

}
