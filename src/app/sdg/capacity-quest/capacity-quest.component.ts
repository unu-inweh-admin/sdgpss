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
  ordered_component: Object={};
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
        // console.log("categories:");
        var categories = data[0].category;
        var ordered_categories = [];
        var cl = categories.length;

        for(var i = 0; i< cl; i++){
          ordered_categories[categories[i].order-1] = categories[i];
        }

        for(var i = 0; i< cl; i++){
          var oc_sc = ordered_categories[i].sub_category;
          var oc_osc = [];
          for(var j = 0; j< oc_sc.length; j++){
            oc_osc[oc_sc[j].order-1] = oc_sc[j];
          }
          ordered_categories[i].sub_category = oc_osc;
        }

        for(var i = 0; i< cl; i++){
          var oc_sc = ordered_categories[i].sub_category;
          for(var j = 0; j< oc_sc.length; j++){
            var qc = oc_sc[j].question_category;
            var oqc = [];
            for(var k = 0; k < qc.length; k++){
              oqc[qc[k].order-1] = qc[k];
            }
            ordered_categories[i].sub_category[j].question_category = oqc;
          }
        }

        for(var i = 0; i< cl; i++){
          var oc_sc = ordered_categories[i].sub_category;
          for(var j = 0; j< oc_sc.length; j++){
            var qc = oc_sc[j].question_category;
            for(var k = 0; k < qc.length; k++){
              var q = qc[k].question;
              var oq = [];
              for(var l = 0; l < q.length; l++){
                oq[q[l].order-1] = q[l];
              }
              ordered_categories[i].sub_category[j].question_category[k].question = oq;
            }
          }
        }
        data[0].category = ordered_categories;

        // console.log(cl);
          for(var i = 0; i< cl; i++){
            // console.log("sub_categories:");
            var scl = data[0].category[i].sub_category.length;
            // console.log(scl);
            for(var j = 0; j< scl; j++){
              // console.log("question_categories:");
              var qcl = data[0].category[i].sub_category[j].question_category.length;
              // console.log(qcl);
              for(var k = 0; k< qcl; k++){
                // console.log("questions:");
                var ql = data[0].category[i].sub_category[j].question_category[k].question.length;
                // if (ql!=9 && ql!=10 && ql!=12 && ql!=1)
                  // console.log(data[0].category[i].sub_category[j].question_category[k].name);
                for(var l = 0; l< ql; l++){
                  var qucat = data[0].category[i].sub_category[j].question_category[k];
                  var default_vals = [qucat.option1+'.wt1',qucat.option2+'.wt2',qucat.option3+'.wt3',qucat.option4+'.wt4'];
                  var rand = Math.floor(Math.random() * (4));
                  var default_val = default_vals[rand];
                  var quest = data[0].category[i].sub_category[j].question_category[k].question[l];

                  if(quest.question_text == 'Details')
                    default_val = '';
                  this.values[data[0].category[i].sub_category[j].question_category[k].question[l].id]= default_val;
                  }
                }
              }
          }

          this.ordered_component = data[0];
          console.log(ordered_categories);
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
    var arrlen = this.values.length, start=0;
    //skip initial empty array indices to reach first array index (question id)
    while (typeof(this.values[start]) == "undefined") start++;

    for(var i = start; i< this.values.length; i++){
      if (typeof(this.values[i]) == "undefined") continue;
        var value:string = String(this.values[i]);
        var value_weight = 0;
        var val_length = value.length;
        if (value.substr(val_length - 4, 3) == '.wt'){
          value_weight = Number(value.substr(val_length - 1, 1));
          value = value.substr(0, val_length - 4);
        }

        this.sel.push({
          user: user.id,
          question: i,
          value: value,
          value_weight: value_weight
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
