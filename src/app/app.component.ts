import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { LoginComponent } from './login/login.component';
import { DashboardComponent } from './dashboard/dashboard.component';


import { RouterLink } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { ProfileComponent } from './profile/profile.component';
import { CaptchaComponent } from './captcha/captcha.component';






@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    FormsModule,
    LoginComponent,
    DashboardComponent,
    ProfileComponent,
    CaptchaComponent,
    RouterLink, MatToolbarModule, MatButtonModule,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'levi-app';
  nologin: boolean = false;
}
