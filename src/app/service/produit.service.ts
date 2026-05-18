import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Produit } from '../modele/produit.model';

@Injectable({
  providedIn: 'root'
})
export class ProduitService {

  private apiUrl = 'http://localhost:8080/api/produits';

  constructor(private http: HttpClient) { }

  // GET : Tous les produits
  getProduits(): Observable<Produit[]> {
    return this.http.get<Produit[]>(this.apiUrl);
  }

  // GET : Un produit par ID
  getProduitById(id: number): Observable<Produit> {
    return this.http.get<Produit>(`${this.apiUrl}/${id}`);
  }

  // POST : Ajouter un produit
  ajouterProduit(produit: Produit): Observable<Produit> {
    return this.http.post<Produit>(this.apiUrl, produit);
  }

  // PUT : Modifier un produit
  modifierProduit(id: number, produit: Produit): Observable<Produit> {
    return this.http.put<Produit>(`${this.apiUrl}/${id}`, produit);
  }

  // DELETE : Supprimer un produit
  supprimerProduit(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  // GET : Recherche par mot-clé
  rechercherParMotCle(motCle: string): Observable<Produit[]> {
    return this.http.get<Produit[]>(`${this.apiUrl}/recherche?motCle=${motCle}`);
  }

  // GET : Produits par fourchette de prix
  produitsParPrix(min: number, max: number): Observable<Produit[]> {
    return this.http.get<Produit[]>(`${this.apiUrl}/prix?min=${min}&max=${max}`);
  }
}
