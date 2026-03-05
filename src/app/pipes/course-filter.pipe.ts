import { Pipe, PipeTransform } from '@angular/core';
import { Course } from '../models/course';

@Pipe({
    name: 'courseFilter',
    standalone: true
})
export class CourseFilterPipe implements PipeTransform {

    transform(courses: Course[], filterType: string, filterValue: any): Course[] {
        if (!courses || !filterType || filterValue === undefined || filterValue === null || filterValue === '') {
            return courses;
        }

        switch (filterType) {
            case 'category':
                return courses.filter(course =>
                    course.category.toLowerCase().includes(filterValue.toLowerCase())
                );

            case 'instructor':
                return courses.filter(course =>
                    course.instructor?.name.toLowerCase().includes(filterValue.toLowerCase())
                );

            case 'duration':
                // Filter by duration range (in weeks)
                const [min, max] = filterValue;
                return courses.filter(course =>
                    course.duration >= min && course.duration <= max
                );

            case 'level':
                return courses.filter(course =>
                    course.level === filterValue
                );

            case 'featured':
                return courses.filter(course => course.featured === filterValue);

            case 'search':
                return courses.filter(course =>
                    course.title.toLowerCase().includes(filterValue.toLowerCase()) ||
                    course.description.toLowerCase().includes(filterValue.toLowerCase())
                );

            default:
                return courses;
        }
    }
}
