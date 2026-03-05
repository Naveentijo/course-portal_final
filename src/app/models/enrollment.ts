export class Enrollment {
    id?: number;
    studentId: number;
    courseId: number;
    studentName: string;
    studentEmail: string;
    studentPhone: string;
    enrollmentDate: Date;
    status: 'active' | 'completed' | 'cancelled';
    progress: number;

    constructor(
        studentId: number,
        courseId: number,
        studentName: string,
        studentEmail: string,
        studentPhone: string,
        status: 'active' | 'completed' | 'cancelled' = 'active',
        progress: number = 0
    ) {
        this.studentId = studentId;
        this.courseId = courseId;
        this.studentName = studentName;
        this.studentEmail = studentEmail;
        this.studentPhone = studentPhone;
        this.enrollmentDate = new Date();
        this.status = status;
        this.progress = progress;
    }
}
