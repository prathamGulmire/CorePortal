import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-not-implemented',
  templateUrl: './not-implemented.component.html',
  styleUrls: ['./not-implemented.component.css']
})
export class NotImplementedComponent implements OnInit {

  isDrawerOpen: any = true;

  constructor() { }

  ngOnInit() {
  }

  menuItems = [
    { text: 'Dashboard' },
    { text: 'Users' },
    { text: 'Reports' }
  ];

  onMenuClick(e: any) {
    console.log('Menu clicked:', e.itemData);
    // this.isDrawerOpen = false;
  }

  toggleButton() {
    this.isDrawerOpen = !this.isDrawerOpen;
    console.log("isDrawerOpen: ", this.isDrawerOpen);
  }
}
