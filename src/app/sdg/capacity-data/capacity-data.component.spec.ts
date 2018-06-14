import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CapacityDataComponent } from './capacity-data.component';

describe('CapacityDataComponent', () => {
  let component: CapacityDataComponent;
  let fixture: ComponentFixture<CapacityDataComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CapacityDataComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CapacityDataComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
