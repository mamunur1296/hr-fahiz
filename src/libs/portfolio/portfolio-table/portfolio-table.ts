import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { Portfolio } from '../portfolio.model';
import { PortfolioStateService } from '../portfolio-state.service';
import { PortfolioApiService } from '../portfolio-api.service';
import { CommonModule } from '@angular/common';


@Component({
  standalone: true,
  selector: 'app-portfolio-table',
  templateUrl: './portfolio-table.html',
  imports: [CommonModule],
})
export class PortfolioTableComponent {
  @Input() portfolios: Portfolio[] | null = [];
  @Output() edit = new EventEmitter<Portfolio>();

  api = inject(PortfolioApiService);
  state = inject(PortfolioStateService);

  delete(id: string) {
    if (!confirm('Delete this portfolio?')) return;

    this.api.delete(id).subscribe(() => {
      this.state.remove(id);
    });
  }
}
