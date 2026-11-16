import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ModalService } from '../../services/modal.service';
import { COMPANIES_DATA, COMPANY_CATEGORIES_DATA } from '../../data/zoewave.data';
import { CompanyCategorySummary, CompanyItem, filterCompanies } from '../../data/zoewave-logic';

export interface CompanySectorSection extends CompanyCategorySummary {
  companies: CompanyItem[];
}

@Component({
  selector: 'app-companies',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  templateUrl: './companies.html'
})
export class Companies {
  modalService = inject(ModalService);
  private route = inject(ActivatedRoute);

  allCompanies = COMPANIES_DATA;

  readonly categorySectors: CompanySectorSection[] = COMPANY_CATEGORIES_DATA.map(cat => ({
    ...cat,
    companies: COMPANIES_DATA.filter(c => c.category === cat.id)
  }));

  selectedTier = signal<string>('all');
  searchQuery = signal<string>('');

  constructor() {
    this.route.queryParamMap.subscribe(params => {
      const tier = params.get('tier');
      if (tier && ['core', 'production', 'development', 'frontier', 'concepts', 'all'].includes(tier)) {
        this.selectedTier.set(tier);
      }
    });
  }

  filteredCompanies = computed(() => {
    return filterCompanies(this.allCompanies, this.selectedTier(), this.searchQuery());
  });

  tierCore = computed(() => this.allCompanies.filter(c => c.tier === 'core'));
  tierProduction = computed(() => this.allCompanies.filter(c => c.tier === 'production'));
  tierDevelopment = computed(() => this.allCompanies.filter(c => c.tier === 'development'));
  tierFrontier = computed(() => this.allCompanies.filter(c => c.tier === 'frontier'));
  tierConcepts = computed(() => this.allCompanies.filter(c => c.tier === 'concepts'));

  setTier(tier: string): void {
    this.selectedTier.set(tier);
  }

  onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchQuery.set(input.value);
  }

  inspectCompany(company: CompanyItem): void {
    this.modalService.openCompanyModal(company);
  }
}
