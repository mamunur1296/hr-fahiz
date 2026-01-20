import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Portfolio } from '../../../../libs/portfolio/portfolio.model';
import { PortfolioApiService } from '../../../../libs/portfolio/portfolio-api.service';
import { PortfolioModalComponent } from '../../../../libs/portfolio/portfolio-modal/portfolio-modal';
import { PortfolioTableComponent } from '../../../../libs/portfolio/portfolio-table/portfolio-table';

@Component({
  selector: 'app-page-portfolio',
  standalone: true,
  imports: [CommonModule, PortfolioModalComponent, PortfolioTableComponent],
  templateUrl: './page-portfolio.html'
})
export class PagePortfolioComponent implements OnInit {
save($event: Portfolio) {
throw new Error('Method not implemented.');
}
  portfolios: Portfolio[] = [];
  isModalOpen = false;
  selected: Portfolio | null = null;

  constructor(private api: PortfolioApiService) {}

  ngOnInit() {
    this.loadPortfolios();
  }

loadPortfolios() {
    this.api.getAll().subscribe({               // ← fixed: this.api
      next: (res: Portfolio[]) => {
        this.portfolios = [...res];              // new reference
        console.log('Portfolios loaded:', this.portfolios.length, this.portfolios);
      },
      error: (err: any) => console.error('API error:', err)
    });
  }

  openAddModal() {
    this.selected = null;
    this.isModalOpen = true;
  }

  openEditModal(p: Portfolio) {
    this.selected = { ...p }; // ← copy!
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
    this.selected = null;
  }
  deletePortfolio(id: string) {
    this.api.delete(id).subscribe(() => this.loadPortfolios());
  }
}