import { Component, inject } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { PortfolioStateService } from '../../../../libs/portfolio/portfolio-state.service';
import { Portfolio } from '../../../../libs/portfolio/portfolio.model';
import { PortfolioCardComponent } from '../../../../libs/portfolio/portfolio-card/portfolio-card';
import { PortfolioModalComponent } from '../../../../libs/portfolio/portfolio-modal/portfolio-modal';
import { PortfolioTableComponent } from '../../../../libs/portfolio/portfolio-table/portfolio-table';
import { ActivatedRoute, RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-page-portfolio',
  templateUrl: './page-portfolio.html',
  imports: [
    CommonModule,
    AsyncPipe,
    PortfolioCardComponent,
    PortfolioModalComponent,
    PortfolioTableComponent,
    RouterModule
]
})
export class PagePortfolioComponent {
  state = inject(PortfolioStateService);

  isModalOpen = false;
  editData?: Portfolio;

  ngOnInit() {
    this.state.load();
  }

  addNew() {
    this.editData = undefined;
    this.isModalOpen = true;
  }

  edit(portfolio: Portfolio) {
    this.editData = portfolio;
    this.isModalOpen = true;
  }

  close() {
    this.isModalOpen = false;
  }

  deletePortfolio(id: string) {
    if (!confirm('Are you sure you want to delete this portfolio?')) return;
    this.state.delete(id).subscribe();
  }
}
