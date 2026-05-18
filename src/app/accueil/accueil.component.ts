import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule, DecimalPipe } from '@angular/common';
import { ProduitService } from '../service/produit.service';
import { Produit } from '../modele/produit.model';

@Component({
  selector: 'app-accueil',
  standalone: true,
  imports: [RouterLink, CommonModule, DecimalPipe],
  templateUrl: './accueil.component.html',
  styleUrls: ['./accueil.component.css']
})
export class AccueilComponent implements OnInit {
  stats = {
    produits: 0,
    valeurStock: 0,
    prixMoyen: 0
  };

  constructor(private produitService: ProduitService) { }

  ngOnInit(): void {
    this.produitService.getProduits().subscribe({
      next: (produits) => {
        this.stats.produits = produits.length;
        this.stats.valeurStock = produits.reduce((sum: number, p: Produit) => sum + (p.prix * p.quantite), 0);
        this.stats.prixMoyen = produits.length > 0
          ? produits.reduce((sum: number, p: Produit) => sum + p.prix, 0) / produits.length
          : 0;
      },
      error: (err) => console.error('Erreur chargement stats:', err)
    });
  }
}
