import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TransparencyDataComponent } from './transparency-data.component';

describe('TransparencyDataComponent', () => {
  let component: TransparencyDataComponent;
  let fixture: ComponentFixture<TransparencyDataComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransparencyDataComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransparencyDataComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
