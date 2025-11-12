import { Component } from '@angular/core';
import { NzContentComponent, NzLayoutComponent, NzSiderComponent } from 'ng-zorro-antd/layout';
import { NzMenuDirective, NzMenuItemComponent, NzSubMenuComponent } from 'ng-zorro-antd/menu';
import { RouterLink, RouterOutlet } from '@angular/router';
import { NzIconDirective } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: true,
  imports: [
    NzSiderComponent,
    NzLayoutComponent,
    NzMenuDirective,
    RouterLink,
    NzMenuItemComponent,
    NzSubMenuComponent,
    NzIconDirective,
    NzContentComponent,
    RouterOutlet
  ],
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  isCollapsed = false;
}

