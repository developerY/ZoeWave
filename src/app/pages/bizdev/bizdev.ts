import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { BIZDEV_PLANS, BizDevPlan, PORTFOLIO_BIZDEV_MATRIX, PortfolioBizDevStatus } from '../../data/bizdev.data';
import { COMPANIES_DATA } from '../../data/zoewave.data';
import { ModalService } from '../../services/modal.service';

export type BizDevSectionTab = 'all' | 'overview' | 'pillars' | 'financials' | 'gtm' | 'governance';

@Component({
  selector: 'app-bizdev',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  templateUrl: './bizdev.html'
})
export class BizDev {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private modalService = inject(ModalService);

  readonly plans = BIZDEV_PLANS;
  readonly portfolioMatrix = PORTFOLIO_BIZDEV_MATRIX;

  selectedPlanId = signal<BizDevPlan['id']>('seaweed');
  activeSection = signal<BizDevSectionTab>('overview');
  matrixSearch = signal<string>('');

  readonly sectionTabs: { id: BizDevSectionTab; label: string; icon: string }[] = [
    { id: 'overview', label: 'Strategy & Positioning', icon: 'flag' },
    { id: 'pillars', label: 'Product Pillars', icon: 'layers' },
    { id: 'financials', label: 'Revenue & 3-Yr Model', icon: 'payments' },
    { id: 'gtm', label: 'GTM, Roadmap & 90-Day', icon: 'rocket_launch' },
    { id: 'governance', label: 'KPIs, Governance & Risks', icon: 'verified_user' },
    { id: 'all', label: 'Full Blueprint', icon: 'article' }
  ];

  activePlan = computed<BizDevPlan>(() => {
    const id = this.selectedPlanId();
    return this.plans.find(p => p.id === id) ?? this.plans[0];
  });

  filteredPortfolioMatrix = computed<PortfolioBizDevStatus[]>(() => {
    const query = this.matrixSearch().trim().toLowerCase();
    if (!query) return this.portfolioMatrix;
    return this.portfolioMatrix.filter(item =>
      item.companyName.toLowerCase().includes(query) ||
      item.sector.toLowerCase().includes(query) ||
      item.commercialModel.toLowerCase().includes(query) ||
      item.partnershipFocus.toLowerCase().includes(query)
    );
  });

  constructor() {
    this.route.queryParamMap.subscribe(params => {
      const company = params.get('company');
      if (company === 'seaweed' || company === 'kocolor' || company === 'goswift') {
        this.selectedPlanId.set(company);
      }
      const tab = params.get('tab');
      if (tab === 'all' || tab === 'overview' || tab === 'pillars' || tab === 'financials' || tab === 'gtm' || tab === 'governance') {
        this.activeSection.set(tab);
      }
    });
  }

  selectPlan(id: BizDevPlan['id'], scrollToDossier = false): void {
    this.selectedPlanId.set(id);
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { company: id },
      queryParamsHandling: 'merge',
      replaceUrl: true
    });
    if (scrollToDossier && typeof document !== 'undefined') {
      document.getElementById('bizdev-dossier')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  setSection(tab: BizDevSectionTab): void {
    this.activeSection.set(tab);
  }

  showSection(tab: Exclude<BizDevSectionTab, 'all'>): boolean {
    const current = this.activeSection();
    return current === 'all' || current === tab;
  }

  onMatrixSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.matrixSearch.set(input.value);
  }

  clearMatrixSearch(): void {
    this.matrixSearch.set('');
  }

  openContact(): void {
    this.modalService.openContactModal();
  }

  inspectVentureById(companyId?: string): void {
    if (!companyId) return;
    const found = COMPANIES_DATA.find(c => c.id === companyId);
    if (found) {
      this.modalService.openCompanyModal(found);
    }
  }

  getYear3Revenue(plan: BizDevPlan): string {
    const totalRow = plan.financialScenario.rows.find(r => r.isHighlight);
    return totalRow ? totalRow.year3 : '—';
  }
}
