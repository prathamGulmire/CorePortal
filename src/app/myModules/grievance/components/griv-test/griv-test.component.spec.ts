import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GrivTestComponent } from './griv-test.component';

describe('GrivTestComponent', () => {
  let component: GrivTestComponent;
  let fixture: ComponentFixture<GrivTestComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GrivTestComponent]
    });
    fixture = TestBed.createComponent(GrivTestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
