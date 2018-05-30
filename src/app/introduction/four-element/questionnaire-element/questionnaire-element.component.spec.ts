import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { QuestionnaireElementComponent } from './questionnaire-element.component';

describe('QuestionnaireElementComponent', () => {
  let component: QuestionnaireElementComponent;
  let fixture: ComponentFixture<QuestionnaireElementComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ QuestionnaireElementComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(QuestionnaireElementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
