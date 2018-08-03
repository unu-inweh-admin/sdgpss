import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { StatusQuestComponent } from './status-quest.component';

describe('StatusQuestComponent', () => {
  let component: StatusQuestComponent;
  let fixture: ComponentFixture<StatusQuestComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ StatusQuestComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(StatusQuestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
