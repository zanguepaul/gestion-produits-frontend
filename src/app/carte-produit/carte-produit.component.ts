import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { Produit } from '../modele/produit.model';

@Component({
  selector: 'app-carte-produit',
  standalone: true,
  imports: [CommonModule, DecimalPipe],
  templateUrl: './carte-produit.component.html',
  styleUrls: ['./carte-produit.component.css']
})
export class CarteProduitComponent {
  
  @Input() produit!: Produit;
  @Output() modifier = new EventEmitter<Produit>();
  @Output() supprimer = new EventEmitter<number>();

  gradients: string[] = [
    'linear-gradient(135deg, #6366f1, #8b5cf6)',
    'linear-gradient(135deg, #06b6d4, #3b82f6)',
    'linear-gradient(135deg, #f59e0b, #ef4444)',
    'linear-gradient(135deg, #10b981, #059669)',
    'linear-gradient(135deg, #ec4899, #8b5cf6)',
  ];

  getGradient(): string {
    return this.gradients[this.produit.id % this.gradients.length];
  }

  onModifier(): void {
    this.modifier.emit(this.produit);
  }

  onSupprimer(): void {
    this.supprimer.emit(this.produit.id);
  }
}
