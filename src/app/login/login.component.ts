import { FormsModule } from '@angular/forms';
import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';
import { Credentials } from '../credentials';



@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})


export class LoginComponent {

  email: string = '';
  password: string = '';

  c: Credentials = {
    email: 'teszt@pelda.hu',
    password: '1234'
  }


  //  {'levike@yahoo.com','test123'}; 

  private auth = inject(AuthService);
  private router = inject(Router);
  readonly error = signal('');


  // a submit() végén, a this.login.emit(...) helyett:

  //this.auth.login(this.form.getRawValue()).subscribe({
  // next: () => this.router.navigateByUrl('/dashboard'),
  // error: () => this.error.set('Sikertelen bejelentkezés.'),
  //});





  onLogin() {
    //this.email.trimEnd;
    //this.password.trimEnd;

    if (!this.email) {
      return;
    }

    if (!this.password) {
      return;
    }

    console.log('Login REQUESTE INPUT');
    console.log('================================');
    console.log('Email:', this.email);
    console.log('Password:', this.password);

    this.auth.login(this.c).subscribe({
      next: () => this.router.navigateByUrl('/dashboard'),
      error: () => this.error.set('Sikertelen bejelentkezés.'),
    });

  }

}
