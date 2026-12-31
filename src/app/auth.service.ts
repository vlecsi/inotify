import { Injectable, inject, signal } from '@angular/core';
import { delay, of, tap, throwError, timer, mergeMap } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Credentials } from './credentials';


@Injectable({
  providedIn: 'root'
})
export class AuthService {


  private http = inject(HttpClient);
  readonly loggedIn = signal(false);

  //  login(c: Credentials) {
  //    return this.http.post('/api/login', c)
  //      .pipe(tap(() => this.loggedIn.set(true)));
  //  }


  //  login(c: Credentials) {
  //    return this.http.post('https://jsonplaceholder.org/users', c)
  //      .pipe(tap(() => this.loggedIn.set(true)));
  //  }




  login(c: Credentials) {
    const jo = c.email === 'teszt@pelda.hu' && c.password === '1234';
    // 1 mp "hálózati késés"
    return timer(1000).pipe(
      mergeMap(() => jo
        ? of({ token: 'hamis-token' })
        : throwError(() => ({ status: 401, message: 'Hibás adatok' }))
      ),
      tap(() => this.loggedIn.set(true))
    );
  }





  // login(c: Credentials) {
  //   return 404;
  // 
  // }


  logout() {
    this.loggedIn.set(false);
  }


  constructor() {
    console.log('AuthService létrejött');
  }

}
