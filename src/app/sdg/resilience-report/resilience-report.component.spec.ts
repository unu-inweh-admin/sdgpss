import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ResilienceReportComponent } from './resilience-report.component';

describe('ResilienceReportComponent', () => {
  let component: ResilienceReportComponent;
  let fixture: ComponentFixture<ResilienceReportComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ResilienceReportComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ResilienceReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
