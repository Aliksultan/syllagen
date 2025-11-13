import { EnvironmentProviders, importProvidersFrom } from '@angular/core';
import {
  BarChartOutline,
  BookOutline,
  DashboardOutline,
  FileTextOutline,
  FormOutline,
  HomeOutline,
  MenuFoldOutline,
  MenuUnfoldOutline,
  OpenAIOutline,
  PlusCircleOutline,
  TeamOutline,
  FileSearchOutline,
  InboxOutline
} from '@ant-design/icons-angular/icons';
import { NzIconModule } from 'ng-zorro-antd/icon';

const icons = [
  MenuFoldOutline,
  MenuUnfoldOutline,
  DashboardOutline,
  FormOutline,
  PlusCircleOutline,
  FileTextOutline,
  BookOutline,
  TeamOutline,
  BarChartOutline,
  OpenAIOutline,
  HomeOutline,
  FileSearchOutline,
  InboxOutline
];

export function provideNzIcons(): EnvironmentProviders {
  return importProvidersFrom(NzIconModule.forRoot(icons));
}
