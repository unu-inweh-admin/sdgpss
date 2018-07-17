import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { GenderQuestComponent } from './gender-quest.component';

describe('GenderQuestComponent', () => {
  let component: GenderQuestComponent;
  let fixture: ComponentFixture<GenderQuestComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ GenderQuestComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GenderQuestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
