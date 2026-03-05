import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Course } from '../models/course';
import { Instructor } from '../models/instructor';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class CourseService {

  private apiUrl = 'http://localhost:3000/courses';
  private instructorsUrl = 'http://localhost:3000/instructors';

  constructor(private http: HttpClient) { }

  // Get all courses
  getCourses(): Observable<Course[]> {
    return this.http.get<Course[]>(this.apiUrl).pipe(
      catchError(this.handleError)
    );
  }

  // Get course by ID with instructor details
  getCourse(id: number): Observable<Course> {
    return this.http.get<Course>(`${this.apiUrl}/${id}`).pipe(
      catchError(this.handleError)
    );
  }

  // Get instructor by ID
  getInstructor(id: number): Observable<Instructor> {
    return this.http.get<Instructor>(`${this.instructorsUrl}/${id}`).pipe(
      catchError(this.handleError)
    );
  }

  // Get all instructors
  getInstructors(): Observable<Instructor[]> {
    return this.http.get<Instructor[]>(this.instructorsUrl).pipe(
      catchError(this.handleError)
    );
  }

  // Filter courses by category
  getCoursesByCategory(category: string): Observable<Course[]> {
    return this.getCourses().pipe(
      map(courses => courses.filter(course =>
        course.category.toLowerCase() === category.toLowerCase()
      ))
    );
  }

  // Get featured courses
  getFeaturedCourses(): Observable<Course[]> {
    return this.getCourses().pipe(
      map(courses => courses.filter(course => course.featured))
    );
  }

  // Error handling
  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'An error occurred';

    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Server-side error
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
    }

    console.error(errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}