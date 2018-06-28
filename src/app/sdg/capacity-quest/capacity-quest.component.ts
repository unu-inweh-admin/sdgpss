import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';

import { AlertService, SDGComponentService, ResultService } from '../../_services/index';
import { SDGComponent, Result } from '../../_models/index';
import { Observable } from 'rxjs/Rx';


@Component({
  selector: 'app-capacity-quest',
  templateUrl: './capacity-quest.component.html',
  styleUrls: ['./capacity-quest.component.css']
})
export class CapacityQuestComponent implements OnInit {
  sdgcomponent$ : Observable<SDGComponent[]>;
  values : Array<String> = [];
  values_weight : Array<number> = [];
  sel: Array<Result> = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private sdgComponentService: SDGComponentService,
    private alertService: AlertService,
    private resultService: ResultService) { }

  ngOnInit() {
    this.sdgcomponent$ = this.sdgComponentService.getAll();
  }
  submitForm(){
    let user;
    if (localStorage.getItem('currentUserId')) {
        // logged in so return true
        user = localStorage.getItem('currentUserId');
        user = JSON.parse(user);
    }
    for(var i = 0; i< this.values.length; i++)
      if (typeof(this.values[i]) != "undefined"){
        console.log(this.values[i]);
        console.log(Number(this.values[i].charAt(this.values[i].length-1)));
        this.sel.push({
          user: user.id,
          question: i,
          value: this.values[i].substring(0, this.values[i].length - 1),
          value_weight: Number(this.values[i].charAt(this.values[i].length-1))
        });
      }
      console.log(this.sel);
    this.resultService.create(this.sel)
    .subscribe(
      data => {
        this.router.navigateByUrl('/sdg/capacity-resource');
      },
      error => {
          this.alertService.error(error);
          //this.loading = false;
      });

  }

    capacityBtnClick(){
        this.router.navigateByUrl('/sdg/capacity-resource')
    }

}
