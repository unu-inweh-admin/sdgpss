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
  ordered_component: Object={};
  values : Array<ValWt> = [];
  option1 : Array<ValWt> = [];
  option2 : Array<ValWt> = [];
  option3 : Array<ValWt> = [];
  option4 : Array<ValWt> = [];
  option : Array<Array<ValWt>> = [[]];
  sel: Array<any> = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private sdgComponentService: SDGComponentService,
    private alertService: AlertService,
    private resultService: ResultService) { }

  ngOnInit() {
    this.sdgcomponent$ = this.sdgComponentService.getAllCapacity();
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

        // // console.log(cl);
        //   for(var i = 0; i< cl; i++){
        //     // console.log("sub_categories:");
        //     var scl = data[0].category[i].sub_category.length;
        //     // console.log(scl);
        //     for(var j = 0; j< scl; j++){
        //       // console.log("question_categories:");
        //       var qcl = data[0].category[i].sub_category[j].question_category.length;
        //       // console.log(qcl);
        //       for(var k = 0; k< qcl; k++){
        //         // console.log("questions:");
        //         var ql = data[0].category[i].sub_category[j].question_category[k].question.length;
        //         // if (ql!=9 && ql!=10 && ql!=12 && ql!=1)
        //           // console.log(data[0].category[i].sub_category[j].question_category[k].name);
        //         for(var l = 0; l< ql; l++){
        //           var qucat = data[0].category[i].sub_category[j].question_category[k];
        //           var default_vals = [qucat.option1+'.wt1',qucat.option2+'.wt2',qucat.option3+'.wt3',qucat.option4+'.wt4'];

        for(var i = 0; i< data['category'].length; i++){
          for(var j = 0; j< data['category'][i].sub_category.length; j++){
            for(var k = 0; k< data['category'][i].sub_category[j].question_category.length; k++){
              for(var l = 0; l< data['category'][i].sub_category[j].question_category[k].question.length; l++){
                if (data['category'][i].sub_category[j].question_category[k].question[l].question_type_name=='Details'){
                this.values[data['category'][i].sub_category[j].question_category[k].question[l].id]= <ValWt>{'value':'', 'wt':1};
                }
                else {
                  var rand = Math.floor(Math.random() * (4));
                  this.option1[data['category'][i].sub_category[j].question_category[k].question[l].id] = <ValWt>{'value':data['category'][i].sub_category[j].question_category[k].option1, 'wt':1};
                  this.option2[data['category'][i].sub_category[j].question_category[k].question[l].id] = <ValWt>{'value':data['category'][i].sub_category[j].question_category[k].option2, 'wt':2};
                  this.option3[data['category'][i].sub_category[j].question_category[k].question[l].id] = <ValWt>{'value':data['category'][i].sub_category[j].question_category[k].option3, 'wt':3};
                  this.option4[data['category'][i].sub_category[j].question_category[k].question[l].id] = <ValWt>{'value':data['category'][i].sub_category[j].question_category[k].option4, 'wt':4};
                  this.option=[this.option1,this.option2,this.option3,this.option4];
                  this.values[data['category'][i].sub_category[j].question_category[k].question[l].id] = this.option[rand][data['category'][i].sub_category[j].question_category[k].question[l].id];
                }
                }
              }
          }

          this.ordered_component = data[0];
          console.log(ordered_categories);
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
// =======
//     debugger;
//     var arrlen = this.values.length, start=0;
//     //skip initial empty array indices to reach first array index (question id)
//     while (typeof(this.values[start]) == "undefined") start++;

//     for(var i = start; i< this.values.length; i++){
//       if (typeof(this.values[i]) == "undefined") continue;
//         var value:string = String(this.values[i]);
//         var value_weight = 0;
//         var val_length = value.length;
//         if (value.substr(val_length - 4, 3) == '.wt'){
//           value_weight = Number(value.substr(val_length - 1, 1));
//           value = value.substr(0, val_length - 4);
//         }
// >>>>>>> master

    //     this.sel.push({
    //       user: user.id,
    //       question: i,
    //       value: this.values[i].value,
    //       value_weight: this.values[i].wt
    //     });
    //   }
    //}
    this.sel[i]={
          user: user.id,
          question: i,
          value: this.values[i].value,
          value_weight: this.values[i].wt
        };
      }
    }

    console.log(this.sel);
    this.resultService.create({user: user.id, data: this.sel, component: 1})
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
