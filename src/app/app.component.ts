import { stringify } from '@angular/compiler/src/util';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  title = 'PHs';
  constructor(private router: Router) {}

  ngOnInit(): void {
    this.goToPage('home');
  }

  goToPage(pageName: string): void {
    this.router.navigate([`${pageName}`]);
  }
}
