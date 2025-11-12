import { Component } from '@angular/core';
import { NzAffixComponent } from 'ng-zorro-antd/affix';
import { NzBreadCrumbComponent, NzBreadCrumbItemComponent } from 'ng-zorro-antd/breadcrumb';
import { NzIconDirective } from 'ng-zorro-antd/icon';
import { NzPageHeaderComponent, NzPageHeaderTitleDirective } from 'ng-zorro-antd/page-header';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-reports-page',
  imports: [
    NzAffixComponent,
    NzBreadCrumbComponent,
    NzBreadCrumbItemComponent,
    NzIconDirective,
    NzPageHeaderComponent,
    NzPageHeaderTitleDirective,
    RouterLink
  ],
  standalone: true,
  templateUrl: './reports.page.html',
  styleUrl: './reports.page.css',
})
export class ReportsPage {

}
