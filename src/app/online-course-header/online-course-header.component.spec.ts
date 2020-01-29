import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { OnlineCourseHeaderComponent } from './online-course-header.component';

describe('OnlineCourseHeaderComponent', () => {
  let component: OnlineCourseHeaderComponent;
  let fixture: ComponentFixture<OnlineCourseHeaderComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ OnlineCourseHeaderComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(OnlineCourseHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
