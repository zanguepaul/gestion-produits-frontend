import { Component, OnInit } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Produit } from '../modele/produit.model';
import { ProduitService } from '../service/produit.service';

@Component({
  selector: 'app-produits',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, DecimalPipe],
  templateUrl: './produits.component.html',
  styleUrls: ['./produits.component.css']
})
export class ProduitsComponent implements OnInit {
  produits: Produit[] = [];
  produitsAffiches: Produit[] = [];
  recherche: string = '';
  produitAmodifier: Produit | null = null;
  produitAsupprimer: Produit | null = null;

  constructor(private produitService: ProduitService) { }

  ngOnInit(): void {
    this.chargerProduits();
  }

  chargerProduits(): void {
    this.produits = this.produitService.getProduits();
    this.filtrer();
  }

  filtrer(): void {
    if (!this.recherche.trim()) {
      this.produitsAffiches = [...this.produits];
    } else {
      this.produitsAffiches = this.produits.filter(p =>
        p.nom.toLowerCase().includes(this.recherche.toLowerCase())
      );
    }
  }

  ouvrirModifier(p: Produit): void {
    this.produitAmodifier = { ...p };
  }

  fermerModifier(): void {
    this.produitAmodifier = null;
  }

  enregistrerModification(): void {
    if (this.produitAmodifier) {
      this.produitService.modifierProduit(this.produitAmodifier);
      this.fermerModifier();
      this.chargerProduits();
    }
  }

  supprimer(id: number): void {
    this.produitAsupprimer = this.produits.find(p => p.id === id) || null;
  }

  confirmerSuppression(): void {
    if (this.produitAsupprimer) {
      this.produitService.supprimerProduit(this.produitAsupprimer.id);
      this.produitAsupprimer = null;
      this.chargerProduits();
    }
  }
}
