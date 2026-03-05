import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { CourseService } from '../../services/course.service';
import { Course } from '../../models/course';
import { CourseFilterPipe } from '../../pipes/course-filter.pipe';
import { FeaturedCourseDirective } from '../../directives/featured-course.directive';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatPaginatorModule,
    CourseFilterPipe,
    FeaturedCourseDirective
  ],
  templateUrl: './course-list.component.html',
  styleUrl: './course-list.component.css'
})
export class CourseListComponent implements OnInit {
  courses: Course[] = [];
  filteredCourses: Course[] = [];
  paginatedCourses: Course[] = [];
  categories: string[] = [];

  // Filter properties
  searchTerm: string = '';
  selectedCategory: string = '';
  selectedLevel: string = '';

  // Pagination
  pageSize = 6;
  pageIndex = 0;
  totalCourses = 0;

  constructor(private courseService: CourseService) { }

  ngOnInit() {
    this.loadCourses();
  }

  loadCourses() {
    this.courseService.getCourses().subscribe({
      next: (courses) => {
        this.courses = courses;
        this.extractCategories();
        this.applyFilters();
      },
      error: (error) => {
        console.error('Error loading courses:', error);
      }
    });
  }

  extractCategories() {
    const categorySet = new Set(this.courses.map(c => c.category));
    this.categories = Array.from(categorySet);
  }

  applyFilters() {
    let filtered = [...this.courses];

    // Apply search filter
    if (this.searchTerm) {
      filtered = filtered.filter(course =>
        course.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        course.description.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }

    // Apply category filter
    if (this.selectedCategory) {
      filtered = filtered.filter(course => course.category === this.selectedCategory);
    }

    // Apply level filter
    if (this.selectedLevel) {
      filtered = filtered.filter(course => course.level === this.selectedLevel);
    }

    this.filteredCourses = filtered;
    this.totalCourses = filtered.length;
    this.updatePagination();
  }

  updatePagination() {
    const startIndex = this.pageIndex * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.paginatedCourses = this.filteredCourses.slice(startIndex, endIndex);
  }

  onPageChange(event: PageEvent) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.updatePagination();
  }

  clearFilters() {
    this.searchTerm = '';
    this.selectedCategory = '';
    this.selectedLevel = '';
    this.pageIndex = 0;
    this.applyFilters();
  }
}