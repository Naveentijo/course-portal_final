import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Enrollment } from '../models/enrollment';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class EnrollmentService {

  private apiUrl = 'http://localhost:3000/enrollments';
  private enrollmentsSubject = new BehaviorSubject<Enrollment[]>([]);
  public enrollments$ = this.enrollmentsSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadEnrollments();
  }

  // Load all enrollments
  private loadEnrollments(): void {
    this.http.get<Enrollment[]>(this.apiUrl).subscribe(
      enrollments => this.enrollmentsSubject.next(enrollments)
    );
  }

  // Get all enrollments
  getEnrollments(): Observable<Enrollment[]> {
    return this.http.get<Enrollment[]>(this.apiUrl);
  }

  // Get enrollments for a specific student
  getStudentEnrollments(studentId: number): Observable<Enrollment[]> {
    return this.http.get<Enrollment[]>(`${this.apiUrl}?studentId=${studentId}`);
  }

  // Get enrollments for a specific course
  getCourseEnrollments(courseId: number): Observable<Enrollment[]> {
    return this.http.get<Enrollment[]>(`${this.apiUrl}?courseId=${courseId}`);
  }

  // Create new enrollment
  enrollStudent(enrollment: Enrollment): Observable<Enrollment> {
    return this.http.post<Enrollment>(this.apiUrl, enrollment).pipe(
      tap(() => this.loadEnrollments())
    );
  }

  // Update enrollment (for progress, status)
  updateEnrollment(id: number, enrollment: Partial<Enrollment>): Observable<Enrollment> {
    return this.http.patch<Enrollment>(`${this.apiUrl}/${id}`, enrollment).pipe(
      tap(() => this.loadEnrollments())
    );
  }

  // Delete enrollment (unenroll)
  deleteEnrollment(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => this.loadEnrollments())
    );
  }

  // Check if student is enrolled in a course
  isEnrolled(studentId: number, courseId: number): Observable<boolean> {
    return new Observable(observer => {
      this.getStudentEnrollments(studentId).subscribe(enrollments => {
        const enrolled = enrollments.some(e => e.courseId === courseId);
        observer.next(enrolled);
        observer.complete();
      });
    });
  }
}
