import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { GenderReportComponent } from './gender-report.component';

describe('GenderReportComponent', () => {
  let component: GenderReportComponent;
  let fixture: ComponentFixture<GenderReportComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ GenderReportComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GenderReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
