import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';

import { AlertService, SDGComponentService } from '../../_services/index';
import { SDGComponent } from '../../_models/index';
import { Observable } from 'rxjs/Rx';

@Component({
  selector: 'app-capacity-quest',
  templateUrl: './capacity-quest.component.html',
  styleUrls: ['./capacity-quest.component.css']
})
export class CapacityQuestComponent implements OnInit {
  sdgcomponent$ : Observable<SDGComponent[]>;
  values : Array<String> = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private sdgComponentService: SDGComponentService,
    private alertService: AlertService) { }

  ngOnInit() {
    //SDGComponentService.getAll() returns an Observable
    this.sdgcomponent$ = this.sdgComponentService.getAll();
    // this.sdgComponentService.getAll()
    // .subscribe(
    //     data => {
    //     console.log(data);
    //     this.sdgcomponent = data[0];
    //     console.log(this.sdgcomponent);
    //     },
    //     error => {
    //         this.alertService.error(error);
    //     });
  }
  submitForm(){
    for(var i = 0; i< this.values.length; i++)
    //if (typeof(this.values[i]) != "undefined")
    console.log(this.values[i]);
  }

}
