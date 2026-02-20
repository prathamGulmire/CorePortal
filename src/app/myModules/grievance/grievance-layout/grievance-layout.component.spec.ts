import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GrievanceLayoutComponent } from './grievance-layout.component';

describe('GrievanceLayoutComponent', () => {
  let component: GrievanceLayoutComponent;
  let fixture: ComponentFixture<GrievanceLayoutComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GrievanceLayoutComponent]
    });
    fixture = TestBed.createComponent(GrievanceLayoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
