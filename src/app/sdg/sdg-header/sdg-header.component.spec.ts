import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SdgHeaderComponent } from './sdg-header.component';

describe('SdgHeaderComponent', () => {
  let component: SdgHeaderComponent;
  let fixture: ComponentFixture<SdgHeaderComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SdgHeaderComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SdgHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
