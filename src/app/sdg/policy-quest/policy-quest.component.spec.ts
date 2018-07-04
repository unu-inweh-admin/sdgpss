import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyQuestComponent } from './policy-quest.component';

describe('PolicyQuestComponent', () => {
  let component: PolicyQuestComponent;
  let fixture: ComponentFixture<PolicyQuestComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PolicyQuestComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyQuestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
