import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule, DecimalPipe } from '@angular/common';
import { Produit } from '../modele/produit.model';
import { Categorie } from '../modele/categorie.model';
import { ProduitService } from '../service/produit.service';
import { CategorieService } from '../service/categorie.service';

@Component({
  selector: 'app-ajout-produit',
  standalone: true,
  imports: [FormsModule, CommonModule, DecimalPipe],
  templateUrl: './ajout-produit.component.html',
  styleUrls: ['./ajout-produit.component.css']
})
export class AjoutProduitComponent implements OnInit {
  produit: Produit = new Produit();
  categories: Categorie[] = [];
  message: string = '';

  constructor(
    private produitService: ProduitService,
    private categorieService: CategorieService
  ) { }

  ngOnInit(): void {
    this.categories = this.categorieService.getCategories();
  }

  getCategorieNom(id: number | undefined): string {
    if (!id) return '';
    const cat = this.categories.find(c => c.id === id);
    return cat ? cat.nom : '';
  }

  ajouter(): void {
    if (this.produit.nom && this.produit.prix && this.produit.quantite && this.produit.categorieId) {
      this.produitService.ajouterProduit(this.produit).subscribe({
        next: () => {
          this.message = '✅ Produit ajouté avec succès !';
          this.produit = new Produit();
        },
        error: (err) => {
          console.error('Erreur ajout:', err);
          this.message = '❌ Erreur lors de l\'ajout.';
        }
      });
    } else {
      this.message = '❌ Veuillez remplir tous les champs.';
    }
  }
}
