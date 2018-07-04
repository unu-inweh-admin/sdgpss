import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { FinanceQuestComponent } from './finance-quest.component';

describe('FinanceQuestComponent', () => {
  let component: FinanceQuestComponent;
  let fixture: ComponentFixture<FinanceQuestComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ FinanceQuestComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FinanceQuestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
