import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { QuotationGenerateComponent } from './quotation-generate/quotation-generate.component';
import { PhGenerateComponent } from './ph-generate/ph-generate.component';
import { HomeComponent } from './home/home.component';

const routes: Routes = [
  { path: 'generadorCotizaciones', component: QuotationGenerateComponent },
  { path: 'generadorPhs', component: PhGenerateComponent },
  { path: 'home', component: HomeComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
