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
    this.sdgcomponent$
      .subscribe(data => {
        debugger;
        console.log("categories:");
        var cl = data[0].category.length;
        console.log(cl);
          for(var i = 0; i< cl; i++){
            console.log("sub_categories:");
            var scl = data[0].category[i].sub_category.length;
            console.log(scl);
            for(var j = 0; j< scl; j++){
              console.log("question_categories:");
              var qcl = data[0].category[i].sub_category[j].question_category.length;
              console.log(qcl);
              for(var k = 0; k< qcl; k++){
                console.log("questions:");
                var ql = data[0].category[i].sub_category[j].question_category[k].question.length;
                if (ql!=9 && ql!=10 && ql!=12 && ql!=1)
                  console.log(data[0].category[i].sub_category[j].question_category[k].name);
                for(var l = 0; l< ql; l++){
                  this.values[data[0].category[i].sub_category[j].question_category[k].question[l].id]= data[0].category[i].sub_category[j].question_category[k].option1+'.wt1';
                  }
                }
              }
          }
        },
        error => {
          this.alertService.error(error);
        });
  }
  submitForm(){
    let user;
    if (localStorage.getItem('currentUserId')) {
        // logged in so return true
        user = localStorage.getItem('currentUserId');
        user = JSON.parse(user);
    }
    debugger;
    for(var i = 0; i< this.values.length; i++){
      if (typeof(this.values[i]) != "undefined"){
        var value:string = String(this.values[i]);
        var value_weight = 0;
        var val_length = value.length;
        if (value.substr(val_length - 4, 3) == '.wt'){
          value = value.substr(0, val_length - 4);
          value_weight = Number(value.substr(val_length - 1, 1));
        }

        this.sel.push({
          user: user.id,
          question: i,
          value: value,
          value_weight: value_weight
        });
      }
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
