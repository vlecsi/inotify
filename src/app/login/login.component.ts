import { FormsModule } from '@angular/forms';
import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';
import { Credentials } from '../credentials';

import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { CaptchaComponent } from '../captcha/captcha.component';

import { MatIconModule } from '@angular/material/icon';


@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink, MatButtonModule, MatFormFieldModule, MatInputModule, CaptchaComponent,MatIconModule],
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


  // //  {'levike@yahoo.com','test123'}; 

   private auth = inject(AuthService);
   private router = inject(Router);
   readonly error = signal('');


  // // a submit() végén, a this.login.emit(...) helyett:

  // //this.auth.login(this.form.getRawValue()).subscribe({
  // // next: () => this.router.navigateByUrl('/dashboard'),
  // // error: () => this.error.set('Sikertelen bejelentkezés.'),
  // //});





  // onLogin() {
  //   //this.email.trimEnd;
  //   //this.password.trimEnd;

  //   if (!this.email) {
  //     return;
  //   }

  //   if (!this.password) {
  //     return;
  //   }

  //   console.log('Login REQUESTE INPUT');
  //   console.log('================================');
  //   console.log('Email:', this.email);
  //   console.log('Password:', this.password);

  //   this.auth.login(this.c).subscribe({
  //     next: () => this.router.navigateByUrl('/dashboard'),
  //     error: () => this.error.set('Sikertelen bejelentkezés.'),
  //   });

  // }


  private fb = inject(FormBuilder);
  show = false;
 
  form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
    captcha: ['', Validators.required],
  });
 
  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    // TODO: itt küldd el a this.form.getRawValue() értékét a saját szerverednek
    console.log(this.form.getRawValue());
    console.log(this.form.controls['email'].value);


    this.error.set('Sikertelen bejelentkezés.')

   //this.auth.login(this.c).subscribe({
   //   next: () => this.router.navigateByUrl('/dashboard'),
   //   error: () => this.error.set('Sikertelen bejelentkezés.'),
  //  });


     

  }









}
