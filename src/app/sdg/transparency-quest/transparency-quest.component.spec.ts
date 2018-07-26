import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TransparencyQuestComponent } from './transparency-quest.component';

describe('TransparencyQuestComponent', () => {
  let component: TransparencyQuestComponent;
  let fixture: ComponentFixture<TransparencyQuestComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransparencyQuestComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransparencyQuestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
