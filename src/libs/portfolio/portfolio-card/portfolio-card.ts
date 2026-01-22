import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Portfolio } from '../portfolio.model';

@Component({
  standalone: true,
  selector: 'app-portfolio-card',
  imports: [CommonModule],
  templateUrl: './portfolio-card.html'
})
export class PortfolioCardComponent {
  @Input() portfolio!: Portfolio;

  @Output() edit = new EventEmitter<Portfolio>();
  @Output() delete = new EventEmitter<string>();

  currentIndex = 0;

  next() {
    this.currentIndex =
      (this.currentIndex + 1) % this.portfolio.imagePaths.length;
  }

  prev() {
    this.currentIndex =
      (this.currentIndex - 1 + this.portfolio.imagePaths.length)
      % this.portfolio.imagePaths.length;
  }

  onEdit() {
  console.log('Edit clicked', this.portfolio); // ✅ ADD THIS
  this.edit.emit(this.portfolio);
}


  onDelete() {
    if (confirm('Are you sure you want to delete this portfolio?')) {
      this.delete.emit(this.portfolio.id);
    }
  }
}
