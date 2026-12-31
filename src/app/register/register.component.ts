import { Component } from '@angular/core';

import { inject } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

import { Router } from '@angular/router';


import { delay, of, tap, throwError, timer, mergeMap } from 'rxjs';
import { DestroyRef  } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

 
import { CommonModule } from '@angular/common';  
import { BrowserModule } from '@angular/platform-browser';
import { transpileModule } from 'typescript';


function samePassword(group: AbstractControl): ValidationErrors | null {
  const { password, retype } = group.value;
  return password === retype ? null : { mismatch: true };
}
 



@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink, MatButtonModule, MatCardModule, MatFormFieldModule, MatInputModule,CommonModule] ,
  standalone: true,
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {



  private fb = inject(FormBuilder);
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);

  public Mytest=false; 


 
  form = this.fb.nonNullable.group(
    {
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      retype: ['', Validators.required],
      authCode: ['', Validators.required],
    },
    { validators: samePassword },
  );
 
  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { retype, ...data } = this.form.getRawValue();
    // TODO: itt küldd el a "data" objektumot a saját szerverednek
    
    console.log(data);

    this.Mytest=true;

     timer(3000)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.router.navigateByUrl('/');
        
      });


  }


}
