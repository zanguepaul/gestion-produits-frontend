import { Routes } from '@angular/router';
import { AccueilComponent } from './accueil/accueil.component';
import { ProduitsComponent } from './produits/produits.component';
import { AjoutProduitComponent } from './ajout-produit/ajout-produit.component';
import { LoginComponent } from './login/login.component';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', component: AccueilComponent },
  { path: 'produits', component: ProduitsComponent, canActivate: [AuthGuard] },
  { path: 'ajout', component: AjoutProduitComponent, canActivate: [AuthGuard] },
  { path: 'login', component: LoginComponent }
];
