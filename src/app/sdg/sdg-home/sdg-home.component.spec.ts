import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SdgHomeComponent } from './sdg-home.component';

describe('SdgHomeComponent', () => {
  let component: SdgHomeComponent;
  let fixture: ComponentFixture<SdgHomeComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SdgHomeComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SdgHomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
