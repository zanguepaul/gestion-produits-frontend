import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule, DecimalPipe } from '@angular/common';
import { ProduitService } from '../service/produit.service';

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
    const produits = this.produitService.getProduits();
    this.stats.produits = produits.length;
    this.stats.valeurStock = produits.reduce((sum, p) => sum + (p.prix * p.quantite), 0);
    this.stats.prixMoyen = produits.length > 0
      ? produits.reduce((sum, p) => sum + p.prix, 0) / produits.length
      : 0;
  }
}
