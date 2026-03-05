import { Instructor } from './instructor';

export interface CourseModule {
  id: number;
  title: string;
  duration: number; // in hours
  description: string;
  topics: string[];
}

export interface Course {
  id: number;
  title: string;
  description: string;
  category: string;
  duration: number; // in weeks
  fee: number;
  instructorId: number;
  instructor?: Instructor;
  startDate: string;
  endDate?: string;
  featured: boolean;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  enrollmentCount: number;
  maxStudents: number;
  modules?: CourseModule[];
  thumbnail?: string;
  tags?: string[];
}