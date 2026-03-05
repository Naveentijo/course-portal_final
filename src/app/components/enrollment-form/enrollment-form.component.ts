import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { CourseService } from '../../services/course.service';
import { EnrollmentService } from '../../services/enrollment.service';
import { AuthService } from '../../services/auth.service';
import { Course } from '../../models/course';
import { Enrollment } from '../../models/enrollment';

@Component({
  selector: 'app-enrollment-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    MatDialogModule
  ],
  templateUrl: './enrollment-form.component.html',
  styleUrl: './enrollment-form.component.css'
})
export class EnrollmentFormComponent implements OnInit {
  enrollmentForm!: FormGroup;
  course: Course | null = null;
  courseId!: number;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private courseService: CourseService,
    private enrollmentService: EnrollmentService,
    private authService: AuthService,
    private snackBar: MatSnackBar
  ) { }

  ngOnInit() {
    this.courseId = +this.route.snapshot.params['courseId'];
    this.initializeForm();
    this.loadCourse();
  }

  initializeForm() {
    const userEmail = this.authService.getCurrentUserEmail() || '';

    this.enrollmentForm = this.fb.group({
      studentName: ['', [Validators.required, Validators.minLength(3)]],
      studentEmail: [userEmail, [Validators.required, Validators.email]],
      studentPhone: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      agreeToTerms: [false, Validators.requiredTrue]
    });
  }

  loadCourse() {
    this.courseService.getCourse(this.courseId).subscribe({
      next: (course) => {
        this.course = course;
      },
      error: (error) => {
        console.error('Error loading course:', error);
        this.snackBar.open('Error loading course details', 'Close', { duration: 3000 });
      }
    });
  }

  getErrorMessage(fieldName: string): string {
    const field = this.enrollmentForm.get(fieldName);

    if (field?.hasError('required')) {
      return 'This field is required';
    }
    if (field?.hasError('email')) {
      return 'Please enter a valid email address';
    }
    if (field?.hasError('minlength')) {
      return `Minimum ${field.errors?.['minlength'].requiredLength} characters required`;
    }
    if (field?.hasError('pattern')) {
      return 'Please enter a valid 10-digit phone number';
    }

    return '';
  }

  onSubmit() {
    if (this.enrollmentForm.valid && this.course) {
      this.loading = true;
      const userId = this.authService.getCurrentUserId() || 1;

      const enrollment = new Enrollment(
        userId,
        this.courseId,
        this.enrollmentForm.value.studentName,
        this.enrollmentForm.value.studentEmail,
        this.enrollmentForm.value.studentPhone
      );

      this.enrollmentService.enrollStudent(enrollment).subscribe({
        next: (result) => {
          this.loading = false;
          this.snackBar.open('Successfully enrolled in the course!', 'Close', {
            duration: 5000,
            panelClass: ['success-snackbar']
          });

          setTimeout(() => {
            this.router.navigate(['/my-courses']);
          }, 1500);
        },
        error: (error) => {
          this.loading = false;
          this.snackBar.open('Error enrolling in course. Please try again.', 'Close', {
            duration: 3000
          });
        }
      });
    } else {
      this.markFormGroupTouched(this.enrollmentForm);
    }
  }

  markFormGroupTouched(formGroup: FormGroup) {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();
    });
  }

  cancel() {
    this.router.navigate(['/course', this.courseId]);
  }
}
