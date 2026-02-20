import { Component, HostListener } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-grievance-layout',
  templateUrl: './grievance-layout.component.html',
  styleUrls: ['./grievance-layout.component.scss']
})
export class GrievanceLayoutComponent {
  isDrawerOpen = true;
  drawerMode: 'push' | 'over' = 'push';

  menuItems = [
    { text: 'GriTest', icon: 'home', route: '/Grievance/grivTest' },
  ];

  constructor(private router: Router) {
    this.updateDrawer();
  }

  @HostListener('window:resize')
  onResize() {
    this.updateDrawer();
  }

  updateDrawer() {
    if (window.innerWidth < 768) {
      this.drawerMode = 'over';
      this.isDrawerOpen = false;
    } else {
      this.drawerMode = 'push';
      this.isDrawerOpen = true;
    }
  }

  toggleDrawer() {
    this.isDrawerOpen = !this.isDrawerOpen;
  }

  navigate(e: any) {
    if (e.itemData.route) {
      this.router.navigate([e.itemData.route]);

      if (this.drawerMode === 'over') {
        this.isDrawerOpen = false;
      }
    }
  }
}
