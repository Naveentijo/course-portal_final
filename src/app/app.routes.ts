import { Routes } from '@angular/router';
import { CourseListComponent } from './components/course-list/course-list.component';
import { CourseDetailComponent } from './components/course-detail/course-detail.component';
import { EnrollmentFormComponent } from './components/enrollment-form/enrollment-form.component';
import { MyCoursesComponent } from './components/my-courses/my-courses.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'courses', pathMatch: 'full' },
  { path: 'courses', component: CourseListComponent },
  { path: 'course/:id', component: CourseDetailComponent },
  {
    path: 'enroll/:courseId',
    component: EnrollmentFormComponent,
    canActivate: [authGuard]
  },
  {
    path: 'my-courses',
    component: MyCoursesComponent,
    canActivate: [authGuard]
  },
  { path: '**', redirectTo: 'courses' }
];