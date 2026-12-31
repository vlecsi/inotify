import { Component, OnDestroy, OnInit } from '@angular/core';

import { ElementRef, inject, output } from '@angular/core';

declare const turnstile: any;

const SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';



@Component({
  selector: 'app-captcha',
  standalone: true,
  imports: [],
  templateUrl: './captcha.component.html',
  styleUrl: './captcha.component.css'
})
export class CaptchaComponent implements OnInit, OnDestroy {



  /** A token, vagy üres szöveg, ha lejárt vagy hiba történt */
  token = output<string>();

  private host = inject<ElementRef<HTMLElement>>(ElementRef);
  private id?: string;
  private destroyed = false;

  ngOnInit(): void {
    if ((window as any).turnstile) {
      this.render();
      return;
    }
    let script = document.querySelector<HTMLScriptElement>(`script[src="${SRC}"]`);
    if (!script) {
      script = document.createElement('script');
      script.src = SRC;
      document.head.appendChild(script);
    }
    script.addEventListener('load', () => this.render());
  }

  private render(): void {
    if (this.destroyed) return;
    this.id = turnstile.render(this.host.nativeElement, {
      sitekey: '1x00000000000000000000AA', // tesztkulcs, élesben cseréld le
      callback: (t: string) => this.token.emit(t),
      'expired-callback': () => this.token.emit(''),
      'error-callback': () => this.token.emit(''),
    });
  }

  reset(): void {
    if (this.id) turnstile.reset(this.id);
    this.token.emit('');
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    if (this.id) turnstile.remove(this.id);
  }
}
