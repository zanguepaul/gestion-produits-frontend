import { Component, OnInit } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Produit } from '../modele/produit.model';
import { Categorie } from '../modele/categorie.model';
import { ProduitService } from '../service/produit.service';
import { CategorieService } from '../service/categorie.service';
import { AuthService } from '../service/auth.service';
import { CarteProduitComponent } from '../carte-produit/carte-produit.component';

@Component({
  selector: 'app-produits',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, DecimalPipe, CarteProduitComponent],
  templateUrl: './produits.component.html',
  styleUrls: ['./produits.component.css']
})
export class ProduitsComponent implements OnInit {
  produits: Produit[] = [];
  produitsAffiches: Produit[] = [];
  categories: Categorie[] = [];
  recherche: string = '';
  prixMin!: number;
  prixMax!: number;
  categorieFilter: string = '';
  produitAmodifier: Produit | null = null;
  produitAsupprimer: Produit | null = null;

  // PUBLIC pour que le template puisse l'utiliser
  constructor(
    private produitService: ProduitService,
    private categorieService: CategorieService,
    public authService: AuthService
  ) { }

  ngOnInit(): void {
    this.categories = this.categorieService.getCategories();
    this.chargerTous();
  }

  chargerTous(): void {
    this.produitService.getProduits().subscribe({
      next: (data) => { this.produits = data; this.appliquerTousLesFiltres(); },
      error: (err) => console.error('Erreur:', err)
    });
  }

  filtrer(): void { this.appliquerTousLesFiltres(); }
  filtrerParPrix(): void { this.appliquerTousLesFiltres(); }
  filtrerParCategorie(): void { this.appliquerTousLesFiltres(); }

  appliquerTousLesFiltres(): void {
    let resultats = [...this.produits];
    if (this.recherche.trim()) {
      resultats = resultats.filter(p => p.nom.toLowerCase().includes(this.recherche.toLowerCase()));
    }
    if (this.categorieFilter) {
      resultats = resultats.filter(p => p.categorieNom === this.categorieFilter);
    }
    this.produitsAffiches = resultats;
  }

  resetFiltres(): void {
    this.recherche = ''; this.prixMin = undefined!; this.prixMax = undefined!; this.categorieFilter = '';
    this.chargerTous();
  }

  getPrixMoyen(): number {
    if (this.produitsAffiches.length === 0) return 0;
    return this.produitsAffiches.reduce((sum: number, p: Produit) => sum + p.prix, 0) / this.produitsAffiches.length;
  }
  getStockFaible(): number { return this.produitsAffiches.filter((p: Produit) => p.quantite > 0 && p.quantite <= 10).length; }
  getRupture(): number { return this.produitsAffiches.filter((p: Produit) => p.quantite === 0).length; }

  gererModifier(produit: Produit): void { this.produitAmodifier = { ...produit }; }
  gererSupprimer(id: number): void { this.produitAsupprimer = this.produits.find(p => p.id === id) || null; }
  fermerModifier(): void { this.produitAmodifier = null; }

  enregistrerModification(): void {
    if (this.produitAmodifier) {
      this.produitService.modifierProduit(this.produitAmodifier.id, this.produitAmodifier).subscribe({
        next: () => { this.fermerModifier(); this.chargerTous(); },
        error: (err: any) => console.error('Erreur:', err)
      });
    }
  }

  confirmerSuppression(): void {
    if (this.produitAsupprimer) {
      this.produitService.supprimerProduit(this.produitAsupprimer.id).subscribe({
        next: () => { this.produitAsupprimer = null; this.chargerTous(); },
        error: (err: any) => console.error('Erreur:', err)
      });
    }
  }
}
