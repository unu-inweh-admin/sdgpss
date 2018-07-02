import { Component, OnInit, ChangeDetectorRef, ChangeDetectionStrategy } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';

import { AlertService, SDGComponentService, ResultService } from '../../_services/index';
import { SDGComponent, Result } from '../../_models/index';
import { Observable } from 'rxjs/Rx';

interface ValWt {
  value?: string;
  wt: number
}


@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-capacity-quest',
  templateUrl: './capacity-quest.component.html',
  styleUrls: ['./capacity-quest.component.css']
})
export class CapacityQuestComponent implements OnInit {
  sdgcomponent$ : Observable<SDGComponent[]>;
  values : Array<ValWt> = [];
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
        console.log(data);
        for(var i = 0; i< data[0].category.length; i++){
          for(var j = 0; j< data[0].category[i].sub_category.length; j++){
            for(var k = 0; k< data[0].category[i].sub_category[j].question_category.length; k++){
              for(var l = 0; l< data[0].category[i].sub_category[j].question_category[k].question.length; l++){
                if (data[0].category[i].sub_category[j].question_category[k].question[l].question_type_name=='Details')
                this.values[data[0].category[i].sub_category[j].question_category[k].question[l].id]= <ValWt>{'value':data[0].category[i].sub_category[j].question_category[k].option1, 'wt':1};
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
    
    for(var i = 0; i< this.values.length; i++){
      if (typeof(this.values[i]) != "undefined"){
        // var value:string = String(this.values[i]);
        // var value_weight = 0;
        // var val_length = value.length;
        // if (value.substr(val_length - 4, 3) == '.wt'){
        //   value = value.substr(0, val_length - 4);
        //   value_weight = Number(value.substr(val_length - 1, 1));
        // }

        this.sel.push({
          user: user.id,
          question: i,
          value: this.values[i].value,
          value_weight: this.values[i].wt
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
