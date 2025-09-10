import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent implements OnInit {
  constructor(private router: Router,
    private titleService: Title, //cambiar titulo de la pagina
  ) {
    this.titleService.setTitle('Generador de PH´S y Plantillas');
  }

  ngOnInit(): void { }

  goToCRM() {
    window.open('http://192.168.1.200:81/CRM');
  }

  goToPage(pageName: string): void {
    this.router.navigate([`${pageName}`]);
  }
}
