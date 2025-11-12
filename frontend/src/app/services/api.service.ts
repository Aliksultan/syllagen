import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = environment.apiUrl;
  
  private httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json'
    })
  };

  constructor(private http: HttpClient) { }

  // Books
  getBooks(): Observable<any> {
    return this.http.get(`${this.apiUrl}/books`);
  }

  getBookById(id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/books/${id}`);
  }

  createBook(book: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/books`, book, this.httpOptions);
  }

  // Courses
  getCourses(): Observable<any> {
    return this.http.get(`${this.apiUrl}/courses`);
  }

  getCourseById(id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/courses/${id}`);
  }

  createCourse(course: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/courses`, course, this.httpOptions);
  }

  // Syllabuses
  getSyllabuses(): Observable<any> {
    return this.http.get(`${this.apiUrl}/syllabuses`);
  }

  getSyllabusById(id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/syllabuses/${id}`);
  }

  createSyllabus(syllabus: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/syllabuses`, syllabus, this.httpOptions);
  }

  // Teachers
  getTeachers(): Observable<any> {
    return this.http.get(`${this.apiUrl}/teachers`);
  }

  // Correlation
  getBookAvailability(): Observable<any> {
    return this.http.get(`${this.apiUrl}/correlation/availability`);
  }

  getCourseCorrelation(courseId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/correlation/course/${courseId}`);
  }

  getMissingBooks(): Observable<any> {
    return this.http.get(`${this.apiUrl}/correlation/missing-books`);
  }

  // Reports
  getDashboardStats(): Observable<any> {
    return this.http.get(`${this.apiUrl}/reports/dashboard`);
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
  createCourseWithAI(courseName: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/ai/create-course`, { courseName }, this.httpOptions);
  }

  generateSyllabus(bookId: string, config: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/ai/generate-syllabus`, { bookId, config }, this.httpOptions);
  }

  analyzeCorrelation(syllabusId: string, bookId: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/ai/correlate`, { syllabusId, bookId }, this.httpOptions);
  }

  recommendBooks(uncoveredTopics: string[]): Observable<any> {
    return this.http.post(`${this.apiUrl}/ai/recommend-books`, { uncoveredTopics }, this.httpOptions);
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

  getBook(bookId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/books/${bookId}`);
  }

  getCoursesUsingBook(bookId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/books/${bookId}/courses`);
  }

  // Universities
  getUniversities(): Observable<any> {
    return this.http.get(`${this.apiUrl}/universities`);
  }

  getUniversitiesByBook(bookId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/universities/book/${bookId}`);
  }

  getUniversity(universityId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/universities/${universityId}`);
  }
}

