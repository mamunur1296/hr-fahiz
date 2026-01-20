import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { Portfolio } from '../portfolio.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-portfolio-table',
  templateUrl: './portfolio-table.html',
  imports: [CommonModule],
})
export class PortfolioTableComponent implements OnInit {
  @Input() portfolios: Portfolio[] = [];
  @Output() edit = new EventEmitter<Portfolio>();
  @Output() delete = new EventEmitter<string>();

  ngOnInit() {
    console.log('PortfolioTableComponent initialized with portfolios:', this.portfolios);
  }
  onEdit(portfolio: Portfolio) {
    this.edit.emit(portfolio);
  }

  onDelete(id: string) {
    this.delete.emit(id);
  }
}
