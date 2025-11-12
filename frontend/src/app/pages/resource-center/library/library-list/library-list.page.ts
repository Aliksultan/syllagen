import { Component, OnInit } from '@angular/core';
import { ApiService } from '@app/services/api.service';
import { NzCardComponent } from 'ng-zorro-antd/card';
import { NzInputDirective } from 'ng-zorro-antd/input';
import { FormsModule } from '@angular/forms';
import { NzSpinComponent } from 'ng-zorro-antd/spin';
import { NzTableComponent } from 'ng-zorro-antd/table';
import { NzBadgeComponent } from 'ng-zorro-antd/badge';
import { NzTagComponent } from 'ng-zorro-antd/tag';
import { NzColDirective, NzRowDirective } from 'ng-zorro-antd/grid';
import { NzStatisticComponent } from 'ng-zorro-antd/statistic';
import { RouterLink } from '@angular/router';
import { NzIconDirective } from 'ng-zorro-antd/icon';
import { NzButtonComponent } from 'ng-zorro-antd/button';
import { NzAffixComponent } from 'ng-zorro-antd/affix';
import { NzPageHeaderComponent, NzPageHeaderTitleDirective } from 'ng-zorro-antd/page-header';
import { NzBreadCrumbComponent, NzBreadCrumbItemComponent } from 'ng-zorro-antd/breadcrumb';

@Component({
  selector: 'app-library-list-page',
  templateUrl: './library-list.page.html',
  standalone: true,
  imports: [
    NzCardComponent,
    NzInputDirective,
    FormsModule,
    NzSpinComponent,
    NzTableComponent,
    NzBadgeComponent,
    NzTagComponent,
    NzRowDirective,
    NzColDirective,
    NzStatisticComponent,
    RouterLink,
    NzIconDirective,
    NzButtonComponent,
    NzAffixComponent,
    NzPageHeaderComponent,
    NzPageHeaderTitleDirective,
    NzBreadCrumbComponent,
    NzBreadCrumbItemComponent
  ],
  styleUrls: ['./library-list.page.css']
})
export class LibraryListPage implements OnInit {
  loading = true;
  books: any[] = [];
  searchValue = '';

  constructor(private apiService: ApiService) {
  }

  ngOnInit(): void {
    this.loadBooks();
  }

  async loadBooks(): Promise<void> {
    this.loading = true;

    try {
      this.books = await this.apiService.getBooks();
    } catch (error) {
      console.error('Error loading books:', error);
    } finally {
      this.loading = false;
    }
  }

  get filteredBooks(): any[] {
    if (!this.searchValue) {
      return this.books || [];
    }
    const search = this.searchValue.toLowerCase();
    return this.books.filter(book =>
      book.title.toLowerCase().includes(search) ||
      book.author.toLowerCase().includes(search)
    );
  }

  getAvailabilityTag(book: any): { text: string; color: string } {
    if (book.isPhysical && book.isOnline) {
      return {text: 'Physical & Online', color: 'green'};
    } else if (book.isPhysical) {
      return {text: 'Physical Only', color: 'blue'};
    } else if (book.isOnline) {
      return {text: 'Online Only', color: 'cyan'};
    } else {
      return {text: 'Not Available', color: 'red'};
    }
  }

  get availableBooks(): number {
    return this.books.filter(b => b.isAvailable).length;
  }

  get physicalBooks(): number {
    return this.books.filter(b => b.isPhysical).length;
  }

  get onlineBooks(): number {
    return this.books.filter(b => b.isOnline).length;
  }
}

