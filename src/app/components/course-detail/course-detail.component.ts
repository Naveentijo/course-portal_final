import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { CourseService } from '../../services/course.service';
import { EnrollmentService } from '../../services/enrollment.service';
import { AuthService } from '../../services/auth.service';
import { Course } from '../../models/course';
import { Instructor } from '../../models/instructor';
import { Enrollment } from '../../models/enrollment';

@Component({
  selector: 'app-course-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatDialogModule,
    MatProgressBarModule
  ],
  templateUrl: './course-detail.component.html',
  styleUrl: './course-detail.component.css'
})
export class CourseDetailComponent implements OnInit {
  course: Course | null = null;
  instructor: Instructor | null = null;
  isEnrolled = false;
  isAuthenticated = false;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private courseService: CourseService,
    private enrollmentService: EnrollmentService,
    private authService: AuthService,
    private dialog: MatDialog
  ) { }

  ngOnInit() {
    this.isAuthenticated = this.authService.isAuthenticated();

    const courseId = this.route.snapshot.params['id'];
    if (courseId) {
      this.loadCourse(+courseId);
    }
  }

  loadCourse(courseId: number) {
    this.courseService.getCourse(courseId).subscribe({
      next: (course) => {
        this.course = course;
        this.loadInstructor(course.instructorId);
        this.checkEnrollment(courseId);
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading course:', error);
        this.loading = false;
      }
    });
  }

  loadInstructor(instructorId: number) {
    this.courseService.getInstructor(instructorId).subscribe({
      next: (instructor) => {
        this.instructor = instructor;
      },
      error: (error) => {
        console.error('Error loading instructor:', error);
      }
    });
  }

  checkEnrollment(courseId: number) {
    if (this.isAuthenticated) {
      const userId = this.authService.getCurrentUserId();
      if (userId) {
        this.enrollmentService.isEnrolled(userId, courseId).subscribe({
          next: (enrolled) => {
            this.isEnrolled = enrolled;
          }
        });
      }
    }
  }

  enrollNow() {
    if (!this.isAuthenticated) {
      // Prompt user to login
      this.authService.login('student@example.com', 'password').subscribe(
        success => {
          if (success && this.course) {
            this.router.navigate(['/enroll', this.course.id]);
          }
        }
      );
    } else if (this.course) {
      this.router.navigate(['/enroll', this.course.id]);
    }
  }

  goBack() {
    this.router.navigate(['/courses']);
  }
}
