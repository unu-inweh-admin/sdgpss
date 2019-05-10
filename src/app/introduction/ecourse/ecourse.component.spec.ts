import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { EcourseComponent } from './ecourse.component';

describe('EcourseComponent', () => {
  let component: EcourseComponent;
  let fixture: ComponentFixture<EcourseComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ EcourseComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(EcourseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
