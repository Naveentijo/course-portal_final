# Course Management and Enrollment Portal

A full-featured e-learning platform built with **Angular 18** and **TypeScript**, featuring course browsing, enrollment management, and a responsive Material Design UI.

## 🚀 Features

### Core Functionality
- **Course Catalog**: Browse 15+ courses across 10 categories
- **Course Details**: View comprehensive course information, modules, and instructor profiles
- **Smart Filtering**: Filter courses by category, level, search terms
- **Pagination**: Efficient course browsing with Material paginator
- **Enrollment System**: Full enrollment workflow with form validation
- **My Courses Dashboard**: Track progress, manage enrollments
- **Mock Authentication**: Protected routes with auth guards
- **Real-time Updates**: RxJS Observables and BehaviorSubjects

### Technical Highlights
- ✅ **Standalone Components** (Angular 18)
- ✅ **Reactive Forms** with comprehensive validation
- ✅ **Custom Pipes & Directives** for course filtering and highlighting
- ✅ **HTTP Interceptors** for error handling and loading states
- ✅ **Route Guards** for authentication
- ✅ **Material Design** UI components
- ✅ **Responsive Design** (Desktop, Tablet, Mobile)
- ✅ **TypeScript** strict mode with interfaces and classes

## 📋 Prerequisites

- **Node.js**: v18+ 
- **npm**: v9+
- **Angular CLI**: v18+

## 🛠️ Installation & Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Start JSON Server (Mock Backend)
In one terminal:
```bash
npm run api
```
This starts the JSON Server on `http://localhost:3000`

### 3. Start Angular Development Server
In another terminal:
```bash
npm start
```
Navigate to `http://localhost:4200`

The application will automatically reload if you change any source files.

## 📁 Project Structure

```
course-portal/
├── src/
│   ├── app/
│   │   ├── components/          # UI Components
│   │   │   ├── navbar/          # Navigation bar with auth
│   │   │   ├── course-list/     # Course catalog with filters
│   │   │   ├── course-detail/   # Detailed course view
│   │   │   ├── enrollment-form/ # Reactive enrollment form
│   │   │   └── my-courses/      # Student dashboard
│   │   ├── services/            # Business logic & HTTP
│   │   │   ├── course.service.ts
│   │   │   ├── enrollment.service.ts
│   │   │   ├── auth.service.ts
│   │   │   └── loading.service.ts
│   │   ├── models/              # TypeScript interfaces
│   │   │   ├── course.ts
│   │   │   ├── instructor.ts
│   │   │   ├── student.ts
│   │   │   └── enrollment.ts
│   │   ├── guards/              # Route protection
│   │   │   └── auth.guard.ts
│   │   ├── interceptors/        # HTTP middleware
│   │   │   ├── error.interceptor.ts
│   │   │   └── loading.interceptor.ts
│   │   ├── pipes/               # Custom filters
│   │   │   └── course-filter.pipe.ts
│   │   ├── directives/          # Custom directives
│   │   │   └── featured-course.directive.ts
│   │   └── app.routes.ts        # Routing configuration
│   └── styles.css               # Global styles
├── db.json                      # Mock database
└── package.json
```

## 🎯 Usage Guide

### Browsing Courses
1. Navigate to the home page (`/courses`)
2. Use filters to search by:
   - Search term (title/description)
   - Category (Web Development, Data Science, etc.)
   - Level (Beginner, Intermediate, Advanced)
3. Click on any course card to view details

### Enrolling in a Course
1. Click "View Details" on a course
2. Review course modules, instructor info, and pricing
3. Click "Enroll Now" button
4. Login is automatic (mock authentication)
5. Fill out the enrollment form:
   - Full Name (min 3 characters)
   - Email (valid format)
   - Phone (10 digits)
   - Accept terms & conditions
6. Submit to complete enrollment

### Managing Enrollments
1. Navigate to "My Courses" (protected route)
2. View all enrolled courses in table/card format
3. Track progress for each course
4. Update progress with "+10% Progress" button
5. Unenroll from courses as needed

## 🔐 Authentication

The app uses **mock authentication** for demonstration:
- Clicking "Login" automatically authenticates you
- Authentication state is stored in `localStorage`
- Protected routes (`/enroll`, `/my-courses`) require authentication
- Route guards redirect unauthenticated users to course list

## 🎨 Material Design Components Used

- **MatToolbar**: Navigation bar
- **MatCard**: Course cards, info panels
- **MatTable**: My Courses table
- **MatFormField & MatInput**: Form inputs
- **MatButton & MatIconButton**: Actions
- **MatPaginator**: Course pagination
- **MatChip**: Tags and filters
- **MatProgressBar**: Loading & progress tracking
- **MatSnackBar**: Notifications
- **MatDialog**: Confirmations
- **MatMenu**: User menu

## 📊 Mock Database

The `db.json` file contains:
- **15 Courses** across 10 categories
- **10 Instructor profiles**
- **Enrollments** (dynamically created)

Course categories:
- Web Development
- Data Science
- Cloud Computing
- Mobile Development
- DevOps
- Design
- Security
- Blockchain
- Database
- Backend Development
- Marketing

## 🧪 Testing

### Run Unit Tests
```bash
npm test
```

### Run Build
```bash
npm run build
```

### Production Build
```bash
ng build --configuration production
```

## 🌐 API Endpoints (JSON Server)

- `GET /courses` - List all courses
- `GET /courses/:id` - Get course by ID
- `GET /instructors` - List all instructors
- `GET /instructors/:id` - Get instructor by ID
- `GET /enrollments` - List all enrollments
- `POST /enrollments` - Create enrollment
- `PATCH /enrollments/:id` - Update enrollment
- `DELETE /enrollments/:id` - Delete enrollment

## 🎓 Learning Objectives Covered

- [x] Angular standalone components architecture
- [x] TypeScript interfaces, classes, and inheritance
- [x] Component communication & data binding
- [x] Angular Router with guards and parameters
- [x] Dependency Injection (DI)
- [x] RxJS Observables & operators
- [x] Http services with interceptors
- [x] Reactive forms with validation
- [x] Custom pipes and directives
- [x] Angular Material integration
- [x] Responsive design patterns
- [x] Mock backend integration

## 📝 Key TypeScript Features

- **Interfaces**: `Course`, `Instructor`, `Student`
- **Classes**: `Enrollment` with constructor
- **Type Safety**: Strict typing throughout
- **Generics**: Observable<T> usage
- **Enums**: Status types (active, completed, cancelled)
- **Optional Properties**: `course.modules?`

## 🐛 Troubleshooting

### JSON Server Not Running
```bash
# Install globally if needed
npm install -g json-server

# Or use npx
npx json-server --watch db.json --port 3000
```

### Port Already in Use
```bash
# Kill process on port 4200
npx kill-port 4200

# Or use different port
ng serve --port 4300
```

### Module Not Found Errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 🚀 Future Enhancements

- Real backend integration (Node.js/Express)
- User authentication with JWT
- Payment gateway integration
- Video streaming for course content
- Live chat support
- Progress tracking with quizzes
- Certificate generation
- Email notifications
- Admin dashboard

## 📄 License

This project is for educational purposes.

## 👨‍💻 Author

Built as part of Angular & TypeScript coursework demonstrating enterprise-level application development patterns.

---

**Happy Learning! 🎓**
