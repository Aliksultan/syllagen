import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-library',
  templateUrl: './library.component.html',
  styleUrls: ['./library.component.css']
})
export class LibraryComponent implements OnInit {
  loading = true;
  books: any[] = [];
  searchValue = '';

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadBooks();
  }

  loadBooks(): void {
    this.loading = true;
    this.apiService.getBooks().subscribe({
      next: (data) => {
        this.books = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading books:', error);
        this.loading = false;
      }
    });
  }

  get filteredBooks(): any[] {
    if (!this.searchValue) {
      return this.books;
    }
    const search = this.searchValue.toLowerCase();
    return this.books.filter(book =>
      book.title.toLowerCase().includes(search) ||
      book.author.toLowerCase().includes(search)
    );
  }

  getAvailabilityTag(book: any): { text: string; color: string } {
    if (book.isPhysical && book.isOnline) {
      return { text: 'Physical & Online', color: 'green' };
    } else if (book.isPhysical) {
      return { text: 'Physical Only', color: 'blue' };
    } else if (book.isOnline) {
      return { text: 'Online Only', color: 'cyan' };
    } else {
      return { text: 'Not Available', color: 'red' };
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

