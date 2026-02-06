import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ResourceQuestComponent } from './resource-quest.component';

describe('ResourceQuestComponent', () => {
  let component: ResourceQuestComponent;
  let fixture: ComponentFixture<ResourceQuestComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ResourceQuestComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ResourceQuestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
