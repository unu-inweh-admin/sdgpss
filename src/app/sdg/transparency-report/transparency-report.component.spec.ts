import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TransparencyReportComponent } from './transparency-report.component';

describe('TransparencyReportComponent', () => {
  let component: TransparencyReportComponent;
  let fixture: ComponentFixture<TransparencyReportComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransparencyReportComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransparencyReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
