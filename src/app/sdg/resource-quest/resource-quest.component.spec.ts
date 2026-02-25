import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs/Observable';
import 'rxjs/add/observable/of';

import { ResourceQuestComponent } from './resource-quest.component';
import { ResourceService, AlertService } from '../../_services/index';

class MockResourceService {
  getAll() {
    return Observable.of([]);
  }
}

class MockAlertService {
  error(_: any) { }
}

describe('ResourceQuestComponent', () => {
  let component: ResourceQuestComponent;
  let fixture: ComponentFixture<ResourceQuestComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [FormsModule],
      declarations: [ResourceQuestComponent],
      providers: [
        { provide: ResourceService, useClass: MockResourceService },
        { provide: AlertService, useClass: MockAlertService }
      ]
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
