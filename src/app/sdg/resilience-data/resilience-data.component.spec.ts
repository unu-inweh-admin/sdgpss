import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ResilienceDataComponent } from './resilience-data.component';

describe('ResilienceDataComponent', () => {
  let component: ResilienceDataComponent;
  let fixture: ComponentFixture<ResilienceDataComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ResilienceDataComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ResilienceDataComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
