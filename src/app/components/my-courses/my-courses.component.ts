import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { EnrollmentService } from '../../services/enrollment.service';
import { CourseService } from '../../services/course.service';
import { AuthService } from '../../services/auth.service';
import { Enrollment } from '../../models/enrollment';
import { Course } from '../../models/course';
import { forkJoin } from 'rxjs';

interface EnrolledCourse {
  enrollment: Enrollment;
  course: Course;
}

@Component({
  selector: 'app-my-courses',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatProgressBarModule,
    MatDialogModule,
    MatSnackBarModule
  ],
  templateUrl: './my-courses.component.html',
  styleUrl: './my-courses.component.css'
})
export class MyCoursesComponent implements OnInit {
  enrolledCourses: EnrolledCourse[] = [];
  displayedColumns: string[] = ['course', 'category', 'progress', 'status', 'enrollmentDate', 'actions'];
  loading = true;

  constructor(
    private enrollmentService: EnrollmentService,
    private courseService: CourseService,
    private authService: AuthService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog
  ) { }

  ngOnInit() {
    this.loadEnrolledCourses();
  }

  loadEnrolledCourses() {
    const userId = this.authService.getCurrentUserId();
    if (!userId) {
      this.loading = false;
      return;
    }

    this.enrollmentService.getStudentEnrollments(userId).subscribe({
      next: (enrollments) => {
        if (enrollments.length === 0) {
          this.enrolledCourses = [];
          this.loading = false;
          return;
        }

        // Fetch course details for each enrollment
        const courseObservables = enrollments.map(enrollment =>
          this.courseService.getCourse(enrollment.courseId)
        );

        forkJoin(courseObservables).subscribe({
          next: (courses) => {
            this.enrolledCourses = enrollments.map((enrollment, index) => ({
              enrollment,
              course: courses[index]
            }));
            this.loading = false;
          },
          error: (error) => {
            console.error('Error loading courses:', error);
            this.loading = false;
          }
        });
      },
      error: (error) => {
        console.error('Error loading enrollments:', error);
        this.loading = false;
      }
    });
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'active':
        return 'primary';
      case 'completed':
        return 'accent';
      case 'cancelled':
        return 'warn';
      default:
        return '';
    }
  }

  updateProgress(enrolledCourse: EnrolledCourse) {
    // Simulate progress update (in real app, this would track actual completion)
    const newProgress = Math.min(enrolledCourse.enrollment.progress + 10, 100);

    if (enrolledCourse.enrollment.id) {
      this.enrollmentService.updateEnrollment(enrolledCourse.enrollment.id, {
        progress: newProgress,
        status: newProgress === 100 ? 'completed' : 'active'
      }).subscribe({
        next: () => {
          enrolledCourse.enrollment.progress = newProgress;
          if (newProgress === 100) {
            enrolledCourse.enrollment.status = 'completed';
          }
          this.snackBar.open('Progress updated successfully!', 'Close', { duration: 3000 });
        },
        error: (error) => {
          this.snackBar.open('Error updating progress', 'Close', { duration: 3000 });
        }
      });
    }
  }

  unenroll(enrolledCourse: EnrolledCourse) {
    if (confirm(`Are you sure you want to unenroll from "${enrolledCourse.course.title}"?`)) {
      if (enrolledCourse.enrollment.id) {
        this.enrollmentService.deleteEnrollment(enrolledCourse.enrollment.id).subscribe({
          next: () => {
            this.snackBar.open('Successfully unenrolled from course', 'Close', { duration: 3000 });
            this.loadEnrolledCourses();
          },
          error: (error) => {
            this.snackBar.open('Error unenrolling from course', 'Close', { duration: 3000 });
          }
        });
      }
    }
  }
}
