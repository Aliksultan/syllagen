import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-teachers',
  templateUrl: './teachers.component.html',
  styleUrls: ['./teachers.component.css']
})
export class TeachersComponent implements OnInit {
  loading = true;
  teachers: any[] = [];
  searchValue = '';

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadTeachers();
  }

  loadTeachers(): void {
    this.loading = true;
    this.apiService.getTeachers().subscribe({
      next: (data) => {
        this.teachers = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading teachers:', error);
        this.loading = false;
      }
    });
  }

  get filteredTeachers(): any[] {
    if (!this.searchValue) {
      return this.teachers;
    }
    const search = this.searchValue.toLowerCase();
    return this.teachers.filter(teacher =>
      teacher.name.toLowerCase().includes(search) ||
      teacher.email.toLowerCase().includes(search)
    );
  }

  get csTeachers(): number {
    return this.teachers.filter(t => t.department === 'Computer Science').length;
  }

  get seTeachers(): number {
    return this.teachers.filter(t => t.department === 'Software Engineering').length;
  }
}

