import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

// NG-ZORRO Modules
import { NzLayoutModule } from 'ng-zorro-antd/layout';
import { NzMenuModule } from 'ng-zorro-antd/menu';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzStatisticModule } from 'ng-zorro-antd/statistic';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzDividerModule } from 'ng-zorro-antd/divider';
import { NzBadgeModule } from 'ng-zorro-antd/badge';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { NzProgressModule } from 'ng-zorro-antd/progress';
import { NzAlertModule } from 'ng-zorro-antd/alert';
import { NzSpinModule } from 'ng-zorro-antd/spin';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzStepsModule } from 'ng-zorro-antd/steps';
import { NzPageHeaderModule } from 'ng-zorro-antd/page-header';
import { NzListModule } from 'ng-zorro-antd/list';
import { NzDescriptionsModule } from 'ng-zorro-antd/descriptions';
import { NzInputNumberModule } from 'ng-zorro-antd/input-number';
import { NzRadioModule } from 'ng-zorro-antd/radio';
import { NzCheckboxModule } from 'ng-zorro-antd/checkbox';
import { NzMessageModule } from 'ng-zorro-antd/message';
import { NzEmptyModule } from 'ng-zorro-antd/empty';
import { NzUploadModule } from 'ng-zorro-antd/upload';
import { NzTabsModule } from 'ng-zorro-antd/tabs';
import { NzTimelineModule } from 'ng-zorro-antd/timeline';

// Icons
import {
  HomeOutline,
  BookOutline,
  TeamOutline,
  FileTextOutline,
  BarChartOutline,
  DownloadOutline,
  CheckCircleOutline,
  CloseCircleOutline,
  WarningOutline,
  BulbOutline,
  PlusOutline,
  EditOutline,
  SaveOutline,
  SearchOutline,
  GlobalOutline,
  LoadingOutline,
  ArrowLeftOutline,
  ArrowRightOutline,
  FileAddOutline,
  ShoppingCartOutline,
  FilePdfOutline,
  LeftOutline,
  RightOutline,
  InfoCircleOutline,
  TagOutline,
  ToolOutline
} from '@ant-design/icons-angular/icons';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { LibraryComponent } from './pages/library/library.component';
import { CoursesComponent } from './pages/courses/courses.component';
import { TeachersComponent } from './pages/teachers/teachers.component';
import { CourseDetailComponent } from './pages/course-detail/course-detail.component';
import { BookDetailComponent } from './pages/book-detail/book-detail.component';
import { BookRecommendationsComponent } from './pages/book-recommendations/book-recommendations.component';
import { AiCourseCreationComponent } from './pages/ai-course-creation/ai-course-creation.component';
import { SyllabusGenerationComponent } from './pages/syllabus-generation/syllabus-generation.component';
import { NewCourseWizardComponent } from './pages/new-course-wizard/new-course-wizard.component';
import { LibraryOptimizerComponent } from './pages/library-optimizer/library-optimizer.component';

const icons = [
  HomeOutline,
  BookOutline,
  TeamOutline,
  FileTextOutline,
  BarChartOutline,
  DownloadOutline,
  CheckCircleOutline,
  CloseCircleOutline,
  WarningOutline,
  BulbOutline,
  PlusOutline,
  EditOutline,
  SaveOutline,
  SearchOutline,
  GlobalOutline,
  LoadingOutline,
  ArrowLeftOutline,
  ArrowRightOutline,
  FileAddOutline,
  ShoppingCartOutline,
  FilePdfOutline,
  LeftOutline,
  RightOutline,
  InfoCircleOutline,
  TagOutline,
  ToolOutline
];

@NgModule({
  declarations: [
    AppComponent,
    DashboardComponent,
    LibraryComponent,
    CoursesComponent,
    TeachersComponent,
    CourseDetailComponent,
    BookDetailComponent,
    BookRecommendationsComponent,
    AiCourseCreationComponent,
    SyllabusGenerationComponent,
    NewCourseWizardComponent,
    LibraryOptimizerComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    // NG-ZORRO
    NzLayoutModule,
    NzMenuModule,
    NzIconModule.forRoot(icons),
    NzCardModule,
    NzTableModule,
    NzButtonModule,
    NzStatisticModule,
    NzGridModule,
    NzDividerModule,
    NzBadgeModule,
    NzTagModule,
    NzProgressModule,
    NzAlertModule,
    NzSpinModule,
    NzFormModule,
    NzInputModule,
    NzSelectModule,
    NzModalModule,
    NzStepsModule,
    NzPageHeaderModule,
    NzListModule,
    NzDescriptionsModule,
    NzInputNumberModule,
    NzRadioModule,
    NzCheckboxModule,
    NzMessageModule,
    NzEmptyModule,
    NzUploadModule,
    NzTabsModule,
    NzTimelineModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }

