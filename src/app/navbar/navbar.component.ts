import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css'],
})
export class NavbarComponent implements OnInit {
  constructor(private router: Router) {}

  ngOnInit(): void {}

  goToPage(pageName: string): void {
    this.router.navigate([`${pageName}`]);
    //
  }

  goToCRM() {
    window.open('http://192.168.1.200:81/CRM');
  }
}
