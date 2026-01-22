import { Injectable, inject } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Portfolio } from './portfolio.model';
import { PortfolioApiService } from './portfolio-api.service';

@Injectable({ providedIn: 'root' })
export class PortfolioStateService {
  private api = inject(PortfolioApiService);

  private _portfolios = new BehaviorSubject<Portfolio[]>([]);
  portfolios$ = this._portfolios.asObservable();

  load() {
    this.api.getPortfolios(false).subscribe(res => {
      this._portfolios.next(res);
    });
  }

  add(portfolio: Portfolio) {
    this._portfolios.next([portfolio, ...this._portfolios.value]);
  }

  update(updated: Portfolio) {
    this._portfolios.next(
      this._portfolios.value.map(p => p.id === updated.id ? updated : p)
    );
  }

  remove(id: string) {
    this._portfolios.next(
      this._portfolios.value.filter(p => p.id !== id)
    );
  }

  // Public delete method returning observable
  delete(id: string) {
    return this.api.delete(id).pipe(
      tap(() => this.remove(id))
    );
  }

}
