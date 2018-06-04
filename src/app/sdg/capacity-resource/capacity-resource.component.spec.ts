import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CapacityResourceComponent } from './capacity-resource.component';

describe('CapacityResourceComponent', () => {
  let component: CapacityResourceComponent;
  let fixture: ComponentFixture<CapacityResourceComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CapacityResourceComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CapacityResourceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
