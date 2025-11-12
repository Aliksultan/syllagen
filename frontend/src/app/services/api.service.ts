import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { firstValueFrom, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = '/api';

  private httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json'
    })
  };

  constructor(private http: HttpClient) {
  }

  // Books
  getBooks(): Promise<any> {
    return firstValueFrom(this.http.get(`${this.apiUrl}/books`));
  }

  getBookById(id: string): Promise<any> {
    return firstValueFrom(this.http.get(`${this.apiUrl}/books/${id}`));
  }

  createBook(book: any): Promise<any> {
    return firstValueFrom(this.http.post(`${this.apiUrl}/books`, book, this.httpOptions));
  }

  // Courses
  getCourses(): Promise<any> {
    return firstValueFrom(this.http.get(`${this.apiUrl}/courses`));
  }

  getCourseById(id: string): Promise<any> {
    return firstValueFrom(this.http.get(`${this.apiUrl}/courses/${id}`));
  }

  createCourse(course: any): Promise<any> {
    return firstValueFrom(this.http.post(`${this.apiUrl}/courses`, course, this.httpOptions));
  }

  // Syllabuses
  getSyllabuses(): Promise<any> {
    return firstValueFrom(this.http.get(`${this.apiUrl}/syllabuses`));
  }

  getSyllabusById(id: string): Promise<any> {
    return firstValueFrom(this.http.get(`${this.apiUrl}/syllabuses/${id}`));
  }

  createSyllabus(syllabus: any): Promise<any> {
    return firstValueFrom(this.http.post(`${this.apiUrl}/syllabuses`, syllabus, this.httpOptions));
  }

  // Teachers
  getTeachers(): Promise<any> {
    return firstValueFrom(this.http.get(`${this.apiUrl}/teachers`));
  }

  // Correlation
  getBookAvailability(): Promise<any> {
    return firstValueFrom(this.http.get(`${this.apiUrl}/correlation/availability`));
  }

  getCourseCorrelation(courseId: string): Promise<any> {
    return firstValueFrom(this.http.get(`${this.apiUrl}/correlation/course/${courseId}`));
  }

  getMissingBooks(): Promise<any> {
    return firstValueFrom(this.http.get(`${this.apiUrl}/correlation/missing-books`));
  }

  // ReportsPage
  getDashboardStats(): Promise<any> {
    return firstValueFrom(this.http.get(`${this.apiUrl}/reports/dashboard`));
  }

  getAvailabilityExcelUrl(): string {
    return `${this.apiUrl}/reports/availability/excel`;
  }

  getAvailabilityPDFUrl(): string {
    return `${this.apiUrl}/reports/availability/pdf`;
  }

  getMissingBooksExcelUrl(): string {
    return `${this.apiUrl}/reports/missing-books/excel`;
  }

  // AI
  createCourseWithAI(courseName: string): Promise<any> {
    return firstValueFrom(this.http.post(`${this.apiUrl}/ai/create-course`, {courseName}, this.httpOptions));
  }

  generateSyllabus(bookId: string, config: any): Promise<any> {
    return firstValueFrom(this.http.post(`${this.apiUrl}/ai/generate-syllabus`, {bookId, config}, this.httpOptions));
  }

  analyzeCorrelation(syllabusId: string, bookId: string): Promise<any> {
    return firstValueFrom(this.http.post(`${this.apiUrl}/ai/correlate`, {syllabusId, bookId}, this.httpOptions));
  }

  recommendBooks(uncoveredTopics: string[]): Promise<any> {
    return firstValueFrom(this.http.post(`${this.apiUrl}/ai/recommend-books`, {uncoveredTopics}, this.httpOptions));
  }

  // Books
  uploadBookPDF(bookId: string, file: File): Observable<any> {
    const formData = new FormData();
    formData.append('pdf', file);

    return this.http.post(`${this.apiUrl}/books/${bookId}/upload-pdf`, formData, {
      reportProgress: true,
      observe: 'events'
    });
  }

  getBook(bookId: string): Promise<any> {
    return firstValueFrom(this.http.get(`${this.apiUrl}/books/${bookId}`));
  }

  getCoursesUsingBook(bookId: string): Promise<any> {
    return firstValueFrom(this.http.get(`${this.apiUrl}/books/${bookId}/courses`));
  }

  // Universities
  getUniversities(): Promise<any> {
    return firstValueFrom(this.http.get(`${this.apiUrl}/universities`));
  }

  getUniversitiesByBook(bookId: string): Promise<any> {
    return firstValueFrom(this.http.get(`${this.apiUrl}/universities/book/${bookId}`));
  }

  getUniversity(universityId: string): Promise<any> {
    return firstValueFrom(this.http.get(`${this.apiUrl}/universities/${universityId}`));
  }
}

