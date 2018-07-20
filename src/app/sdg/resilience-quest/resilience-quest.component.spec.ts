import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ResilienceQuestComponent } from './resilience-quest.component';

describe('ResilienceQuestComponent', () => {
  let component: ResilienceQuestComponent;
  let fixture: ComponentFixture<ResilienceQuestComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ResilienceQuestComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ResilienceQuestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
