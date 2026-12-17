import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ModalService } from '../../services/modal.service';
import { BIZDEV_PLANS, BizDevPlan } from '../../data/bizdev.data';

@Component({
  selector: 'app-company-modal',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './company-modal.html'
})
export class CompanyModal {
  modalService = inject(ModalService);
  private router = inject(Router);

  close(): void {
    this.modalService.closeCompanyModal();
  }

  getBizDevPlanId(companyId: string): BizDevPlan['id'] | null {
    const match = BIZDEV_PLANS.find(p => p.relatedCompanyId === companyId);
    return match ? match.id : null;
  }

  openBizDevPlan(planId: BizDevPlan['id']): void {
    this.close();
    this.router.navigate(['/bizdev'], { queryParams: { company: planId } });
  }
}
