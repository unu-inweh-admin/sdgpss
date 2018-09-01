import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';

import { AlertService, SDGComponentService, ResultService } from '../../_services/index';
import { SDGComponent, Result } from '../../_models/index';
import { Observable } from 'rxjs/Observable';

import { environment } from '../../../environments/environment';

interface ValWt {
  value?: string;
  wt: number;
  detail_value?: string;
}


@Component({
  selector: 'app-resilience-quest',
  templateUrl: './resilience-quest.component.html',
  styleUrls: ['./resilience-quest.component.css']
})
export class ResilienceQuestComponent implements OnInit {
  testmode = environment.testmode;
  admin_url = environment.url_django;
  loading = false;
  sdgcomponent$ : Observable<SDGComponent>;
  resilient_comp : any;
  values : Array<ValWt> = [];
  option1 : Array<ValWt> = [];
  option2 : Array<ValWt> = [];
  option3 : Array<ValWt> = [];
  option4 : Array<ValWt> = [];
  option5 : Array<ValWt> = [];
  option6 : Array<ValWt> = [];
  option : Array<Array<ValWt>> = [[]];
  // values_weight : Array<number> = [];
  sel: Object = {};
  grp : number = 0;
  // global group number is used for all questions
  quesid_grp : Array<Array<Number>>=[[]];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private sdgComponentService: SDGComponentService,
    private alertService: AlertService,
    private resultService: ResultService) { }

  ngOnInit() {
    //2 for policy
    this.sdgcomponent$ = this.sdgComponentService.getAll(5);
    this.sdgcomponent$
      .subscribe(data => {
        console.log(data);
        //Assign policy question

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



        this.resilient_comp = data;
        for(var i = 0; i< this.resilient_comp.category.length; i++){
          for(var j = 0; j< this.resilient_comp.category[i].sub_category.length; j++){
            for(var k = 0; k< this.resilient_comp.category[i].sub_category[j].question_category.length; k++){
              for(var l = 0; l< this.resilient_comp.category[i].sub_category[j].question_category[k].question.length; l++){

                var question_cat = this.resilient_comp.category[i].sub_category[j].question_category[k];
                var question = question_cat.question[l];
                var question_id = question.id;
                var q_qgroup = question.question_grp;
                var question_text = question.question_text;
                var op1 = question_cat.option1;
                var op2 = question_cat.option2;
                var op3 = question_cat.option3;
                var op4 = question_cat.option4;
                var op5 = question_cat.option5;
                var op6 = question_cat.option6;
                var qcat_qtype = question_cat.question_type;

                //initialize questions into groups
                if(this.quesid_grp[q_qgroup]){
                  this.quesid_grp[q_qgroup].push(question_id);
                  this.resilient_comp.category[i].sub_category[j].question_category[k].question[l].grp=false;
                }
                else{
                  this.quesid_grp[q_qgroup]=[];
                  this.quesid_grp[q_qgroup].push(question_id);
                  this.resilient_comp.category[i].sub_category[j].question_category[k].question[l].grp=true;
                }


                if (qcat_qtype=='Tabular'){
                  this.values[question_id]= {'value':'', 'wt':1, 'detail_value':''};
                }
                else if (qcat_qtype=='Radetail1'){
                  var rand = Math.floor(Math.random() * (2));
                  this.option1[question_id] = {'value':op1, 'wt':1, 'detail_value':''};
                  this.option2[question_id] = {'value':op2, 'wt':2, 'detail_value':''};
                  this.option3[question_id] = {'value':op3, 'wt':3, 'detail_value':''};
                  this.option=[this.option1,this.option2,this.option3];
                  this.values[question_id] = this.option[rand][question_id];
                }
                else if (qcat_qtype=='Radetail2'){
                  var rand = Math.floor(Math.random() * (3));
                  this.option1[question_id] = {'value':op1, 'wt':1, 'detail_value':''};
                  this.option2[question_id] = {'value':op2, 'wt':2, 'detail_value':''};
                  this.option3[question_id] = {'value':op3, 'wt':3, 'detail_value':''};
                  this.option=[this.option1,this.option2,this.option3];
                  this.values[question_id] = this.option[rand][question_id];
                }
                else if (qcat_qtype=='RadioButtons'){
                  var rand=0;
                  rand = Math.floor(Math.random() * (4));
                  this.option1[question_id] = {'value':op1, 'wt':1, 'detail_value':''};
                  this.option2[question_id] = {'value':op2, 'wt':2, 'detail_value':''};
                  this.option3[question_id] = {'value':op3, 'wt':3, 'detail_value':''};
                  this.option4[question_id] = {'value':op4, 'wt':4, 'detail_value':''};
                  this.option=[this.option1,this.option2,this.option3,this.option4];
                  if(question_text == '15b What amount of funding is allocated towards post-disaster infrastructure reconstruction for this indicator? (000,000 USD)')
                    this.values[question_id] = {'value':'', 'wt':0, 'detail_value':''};
                  else
                    this.values[question_id] = this.option[rand][question_id];
                }
                else if (qcat_qtype=='Radother'){
                  var rand = 0;
                  rand = Math.floor(Math.random() * (5));
                  this.option1[question_id] = {'value':op1, 'wt':1, 'detail_value':''};
                  this.option2[question_id] = {'value':op2, 'wt':2, 'detail_value':''};
                  this.option3[question_id] = {'value':op3, 'wt':3, 'detail_value':''};
                  this.option4[question_id] = {'value':op4, 'wt':4, 'detail_value':''};
                  this.option5[question_id] = {'value':op5, 'wt':5, 'detail_value':''};
                  this.option6[question_id] = {'value':'', 'wt':6, 'detail_value':''};
                  this.option=[this.option1,this.option2,this.option3,this.option4,this.option5,this.option6];
                  this.values[question_id] = this.option[rand][question_id];
                  if(question_text == 'Other')
                    this.values[question_id] = {'value':'', 'wt':0, 'detail_value':''};
                  else
                    this.values[question_id] = this.option[rand][question_id];
                }
                else if (qcat_qtype=='TextField' || qcat_qtype=='NumberField'){
                  this.values[question_id] = {'value':'', 'wt':0, 'detail_value':''};
                }
              }
            }
          }
        }
        console.log(this.values);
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
      //console.log(this.values)
      if (typeof(this.values[i]) != "undefined"){
    this.sel[i]={
          //team: user.team,
          question: i,
          value: this.values[i].value,
          value_weight: this.values[i].wt
          // detail_value: this.values[i].detail_value
        };
      }
    }

      console.log(this.sel);
    this.resultService.create(this.sel, 5)
    .subscribe(
      data => {
        this.loading=false;
        this.router.navigateByUrl('/sdg/resilience');
      },
      error => {
          this.alertService.error(error);
          this.loading = false;
      });

  }

    capacityBtnClick(){
        this.router.navigateByUrl('/sdg/resilience')
    }

}
