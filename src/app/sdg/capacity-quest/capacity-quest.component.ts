import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';

import { AlertService, SDGComponentService } from '../../_services/index';
import { SDGComponent } from '../../_models/index';
import { Observable } from 'rxjs/Rx';


export interface Selection{
  user:Number;
  question:Number;
  value:String;
}

@Component({
  selector: 'app-capacity-quest',
  templateUrl: './capacity-quest.component.html',
  styleUrls: ['./capacity-quest.component.css']
})
export class CapacityQuestComponent implements OnInit {
  sdgcomponent$ : Observable<SDGComponent[]>;
  values : Array<String> = [];
  sel: Array<Selection> = [];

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
    let user;
    if (localStorage.getItem('currentUserId')) {
        // logged in so return true
        user = localStorage.getItem('currentUserId');
        user = JSON.parse(user);
    }

    for(var i = 0; i< this.values.length; i++)
      if (typeof(this.values[i]) != "undefined"){
        this.sel.push({user: user.id, question: i, value: this.values[i]});
      }
    this.sdgComponentService.create(this.sel)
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
