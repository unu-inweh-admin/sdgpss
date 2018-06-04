import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CapacityQuestComponent } from './capacity-quest.component';

describe('CapacityQuestComponent', () => {
  let component: CapacityQuestComponent;
  let fixture: ComponentFixture<CapacityQuestComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CapacityQuestComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CapacityQuestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
