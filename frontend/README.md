# Syllagen Frontend (Angular + NG-ZORRO)

Modern Angular frontend for Syllagen - University Library & Syllabus Management System

## Features

- **Competition-Ready Dashboard**: Visualizes correlation algorithm, compliance metrics, and automated reports
- **Library Management**: Browse books with availability status (physical/online)
- **Course Management**: View courses with textbook assignments and coverage analysis
- **Faculty Directory**: Browse teacher profiles and expertise areas
- **Real-time Data**: Connected to Express backend with live API calls
- **Export Functionality**: Download Excel and PDF reports directly from UI

## Tech Stack

- **Angular 17** - Modern web framework
- **NG-ZORRO (Ant Design)** - Professional UI component library
- **TypeScript** - Type-safe development
- **RxJS** - Reactive programming for API calls

## Prerequisites

- Node.js (v18+)
- Angular CLI: `npm install -g @angular/cli`
- Backend API running on `http://localhost:3000`

## Installation

```bash
cd frontend
npm install
```

## Configuration

Update API URL in `src/environments/environment.ts` if needed:

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api'
};
```

## Running the App

### Development server:
```bash
npm start
# or
ng serve
```

Navigate to `http://localhost:4200`

### Production build:
```bash
npm run build
```

Build artifacts will be in `dist/` directory.

## Project Structure

```
frontend/
├── src/
│   ├── app/
│   │   ├── pages/               # Page components
│   │   │   ├── dashboard/       # Competition-focused dashboard
│   │   │   ├── library/         # Book catalog
│   │   │   ├── courses/         # Course management
│   │   │   └── teachers/        # Faculty directory
│   │   ├── services/            # API service layer
│   │   │   └── api.service.ts   # Backend API calls
│   │   ├── app.component.*      # Root component with sidebar
│   │   ├── app.module.ts        # Main module with NG-ZORRO imports
│   │   └── app-routing.module.ts # Routes configuration
│   ├── environments/            # Environment configs
│   ├── index.html
│   ├── main.ts
│   └── styles.css               # Global styles + Ant Design theme
├── angular.json
├── package.json
└── tsconfig.json
```

## Key Components

### Dashboard
- **Correlation Algorithm Visualization**: Shows how syllabuses match with library books
- **Compliance Metrics**: Tracks ≥70% coverage standard for Kazakhstan
- **Deficit Detection**: Identifies courses below standard
- **Purchase Planning**: Recommends books to acquire with budget estimates
- **Automated Reports**: Export-ready Excel and PDF reports

### Library
- Browse all books with search functionality
- View availability status (Physical, Online, Both)
- See physical copy counts and online access links
- Filter by topics

### Courses
- View all courses with instructor and textbook info
- Student enrollment counts
- Syllabus status tracking
- Quick actions to create new courses

### Teachers
- Card-based faculty directory
- Expertise areas display
- Department filtering
- Contact information

## API Integration

All API calls are handled through `ApiService`:

```typescript
// Example usage in component
constructor(private apiService: ApiService) {}

ngOnInit() {
  this.apiService.getCourses().subscribe({
    next: (courses) => {
      this.courses = courses;
    },
    error: (error) => {
      console.error('Error:', error);
    }
  });
}
```

## NG-ZORRO Components Used

- `nz-layout` - Page layout with sidebar
- `nz-menu` - Navigation menu
- `nz-card` - Content cards
- `nz-table` - Data tables with pagination
- `nz-statistic` - Metric displays
- `nz-tag` - Status badges
- `nz-progress` - Progress bars
- `nz-badge` - Count badges
- `nz-button` - Styled buttons
- `nz-spin` - Loading indicators
- `nz-alert` - Alert messages

## Customization

### Theme Colors
Edit `src/styles.css` to customize Ant Design theme:

```css
:root {
  --primary-color: #1890ff;
  --success-color: #52c41a;
  --warning-color: #faad14;
  --error-color: #f5222d;
}
```

### Add New Pages
1. Generate component: `ng generate component pages/my-page`
2. Add route in `app-routing.module.ts`
3. Add menu item in `app.component.html`

## Development Tips

- Use Angular DevTools browser extension for debugging
- Hot reload is enabled - changes reflect immediately
- Check browser console for API errors
- Ensure backend is running before starting frontend

## Building for Production

```bash
ng build --configuration production
```

Optimized build will be in `dist/syllagen-frontend/`.

Deploy these files to any static hosting service (Nginx, Apache, Vercel, Netlify, etc.).

## License

MIT

