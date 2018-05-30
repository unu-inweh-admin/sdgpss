import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { FourElementComponent } from './four-element.component';

describe('FourElementComponent', () => {
  let component: FourElementComponent;
  let fixture: ComponentFixture<FourElementComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ FourElementComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FourElementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
