import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SaveDiscardDialogComponent } from './save-discard-dialog.component';

describe('SaveDiscardDialogComponent', () => {
  let component: SaveDiscardDialogComponent;
  let fixture: ComponentFixture<SaveDiscardDialogComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SaveDiscardDialogComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SaveDiscardDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
