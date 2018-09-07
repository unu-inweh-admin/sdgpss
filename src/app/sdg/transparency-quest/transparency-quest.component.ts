import { Component, OnInit, ChangeDetectorRef, ChangeDetectionStrategy } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';

import { AlertService, SDGComponentService, ResultService } from '../../_services/index';
import { SDGComponent, Result, ResultData } from '../../_models/index';
import { Observable } from 'rxjs/Observable';


import { environment } from '../../../environments/environment';

var COMP = environment.component.transparency;

interface ValWt {
  value?: string;
  wt: number
}


@Component({
  selector: 'app-transparency-quest',
  templateUrl: './transparency-quest.component.html',
  styleUrls: ['./transparency-quest.component.css']
})
export class TransparencyQuestComponent implements OnInit {
  sdgcomponent$ : Observable<SDGComponent>;
  ordered_component: Object={};
  loading = false;
  values : Array<ValWt> = [];
  option1 : Array<ValWt> = [];
  option2 : Array<ValWt> = [];
  option3 : Array<ValWt> = [];
  option4 : Array<ValWt> = [];
  option5 : Array<ValWt> = [];
  option : Array<Array<ValWt>> = [[]];
  answers: Object = {};
  team : number;
  is_partial : any = "false";
  results$ : Observable<any>;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private sdgComponentService: SDGComponentService,
    private alertService: AlertService,
    private resultService: ResultService) { }

  ngOnInit() {
    this.results$ = this.resultService.getResultData(COMP);
    this.sdgcomponent$ = this.sdgComponentService.getAll(COMP);
    this.sdgcomponent$
      .subscribe(data => {
        //get my user's team
        let user: any ;
        if (localStorage.getItem('currentUserId')) {
            user = JSON.parse(localStorage.getItem('currentUserId'));
            this.team = user.team;
        }

        // console.log("categories:");
        var categories = data.category;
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
        data.category = ordered_categories;

        for(var i = 0; i< data['category'].length; i++){
          for(var j = 0; j< data['category'][i].sub_category.length; j++){
            for(var k = 0; k< data['category'][i].sub_category[j].question_category.length; k++){
              for(var l = 0; l< data['category'][i].sub_category[j].question_category[k].question.length; l++){

                var question_cat = data.category[i].sub_category[j].question_category[k];

                let default_option = question_cat['default_option'];
                default_option = default_option-1;

                if(data['category'][i].sub_category[j].question_category[k].question_type != "Empty"){
                  if (data['category'][i].sub_category[j].question_category[k].question[l].question_type_name=='Details'){
                    this.values[data['category'][i].sub_category[j].question_category[k].question[l].id]= <ValWt>{'value':'', 'wt':1};
                  }
                  else {
                    this.option1[data['category'][i].sub_category[j].question_category[k].question[l].id] = <ValWt>{'value':data['category'][i].sub_category[j].question_category[k].option1, 'wt':1};
                    this.option2[data['category'][i].sub_category[j].question_category[k].question[l].id] = <ValWt>{'value':data['category'][i].sub_category[j].question_category[k].option2, 'wt':2};
                    this.option3[data['category'][i].sub_category[j].question_category[k].question[l].id] = <ValWt>{'value':data['category'][i].sub_category[j].question_category[k].option3, 'wt':3};
                    this.option4[data['category'][i].sub_category[j].question_category[k].question[l].id] = <ValWt>{'value':data['category'][i].sub_category[j].question_category[k].option4, 'wt':4};
                    this.option5[data['category'][i].sub_category[j].question_category[k].question[l].id] = <ValWt>{'value':data['category'][i].sub_category[j].question_category[k].option5, 'wt':5};
                    this.option=[this.option1,this.option2,this.option3,this.option4,this.option5];
                    this.values[data['category'][i].sub_category[j].question_category[k].question[l].id] = this.option[default_option][data['category'][i].sub_category[j].question_category[k].question[l].id];
                  }
                } else {
                  //if question type in question category is "Empty"
                  if (data['category'][i].sub_category[j].question_category[k].question[l].team==this.team){
                    if (data['category'][i].sub_category[j].question_category[k].question[l].question_options=='1'){ //1 means Input field
                      this.values[data['category'][i].sub_category[j].question_category[k].question[l].id]= <ValWt>{'value':'', 'wt':1};
                    } else {
                      this.option1[data['category'][i].sub_category[j].question_category[k].question[l].id] = <ValWt>{'value':data['category'][i].sub_category[j].question_category[k].question[l].option1, 'wt':1};
                      this.option2[data['category'][i].sub_category[j].question_category[k].question[l].id] = <ValWt>{'value':data['category'][i].sub_category[j].question_category[k].question[l].option2, 'wt':2};
                      this.option3[data['category'][i].sub_category[j].question_category[k].question[l].id] = <ValWt>{'value':data['category'][i].sub_category[j].question_category[k].question[l].option3, 'wt':3};
                      this.option4[data['category'][i].sub_category[j].question_category[k].question[l].id] = <ValWt>{'value':data['category'][i].sub_category[j].question_category[k].question[l].option4, 'wt':4};
                      this.option=[this.option1,this.option2,this.option3,this.option4];
                      this.values[data['category'][i].sub_category[j].question_category[k].question[l].id] = this.option[0][data['category'][i].sub_category[j].question_category[k].question[l].id];
                    }
                  }
                }
              }
            }
          }
          this.ordered_component = data;
          console.log(ordered_categories);
        }
        this.results$
           .subscribe(
             data1 => {
               if (data1[0].is_partial){
                for(var idx=0;idx<data1.length;idx++){
                  var res = data1[idx];
                  if (this.option[0][res.question]){
                    this.values[res.question] = this.option[res.value_weight-1][res.question];
                  }else {
                    this.values[res.question] = <ValWt>{'value':res.value, 'wt':1};
                  }
                }
               }
             },
             error => {
               this.alertService.error(error);
             });
      },
      error => {
        this.alertService.error(error);
      });
  }



  submitForm(){
    this.loading = true;
    let user;
    if (localStorage.getItem('currentUserId')) {
        // logged in so return true
        user = localStorage.getItem('currentUserId');
        user = JSON.parse(user);
    }


    for(var i = 0; i< this.values.length; i++){
      if (typeof(this.values[i]) != "undefined"){
        this.answers[i]={
              //user: user.id,
              question: i,
              value: this.values[i].value,
              value_weight: this.values[i].wt
        };
      }
    }

    console.log(this.answers);
    this.resultService.create( this.answers,COMP, this.is_partial)
    .subscribe(
      data => {
        if (this.is_partial == "false"){
          this.router.navigateByUrl('/sdg/transparency');
        } else {
          this.alertService.success("Form Saved Successfully");
          window.scroll(0,0);
        }
        this.loading = false;
      },
      error => {
          this.alertService.error(error);
          this.loading = false;
      });

  }

    transparencyBtnClick(){
        this.router.navigateByUrl('/sdg/transparency')
    }
}
