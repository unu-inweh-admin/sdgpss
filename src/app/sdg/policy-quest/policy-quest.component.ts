import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';

import { AlertService, SDGComponentService, ResultService } from '../../_services/index';
import { SDGComponent, Result } from '../../_models/index';
import { Observable } from 'rxjs/Observable';

import { environment } from '../../../environments/environment';

var COMP = environment.component.policy;

interface ValWt {
  value?: string;
  wt: number;
  detail_value?: string;
  display_value?: string;
}

@Component({
  selector: 'app-policy-quest',
  templateUrl: './policy-quest.component.html',
  styleUrls: ['./policy-quest.component.css']
})
export class PolicyQuestComponent implements OnInit {

  sdgcomponent$ : Observable<SDGComponent>;
  policy_comp : any;
  values : Array<ValWt> = [];
  option1 : Array<ValWt> = [];
  option2 : Array<ValWt> = [];
  option3 : Array<ValWt> = [];
  option4 : Array<ValWt> = [];
  option5 : Array<ValWt> = [];
  option6 : Array<ValWt> = [];
  option : Array<Array<ValWt>> = [[]];
  // values_weight : Array<number> = [];
  answers: Object = {};
  grp : number = 0;
  // global group number is used for all questions
  quesid_grp : Array<Array<Number>>=[[]];
  team : number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private sdgComponentService: SDGComponentService,
    private alertService: AlertService,
    private resultService: ResultService) { }

  ngOnInit() {
    this.sdgcomponent$ = this.sdgComponentService.getAll(COMP);
    this.sdgcomponent$
      .subscribe(data => {
        //get my user's team
        let user: any ;
        if (localStorage.getItem('currentUserId')) {
            user = JSON.parse(localStorage.getItem('currentUserId'));
            this.team = user.team;
        }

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
        var qstr = '';
        this.policy_comp = data;
        for(var i = 0; i< this.policy_comp.category.length; i++){
          for(var j = 0; j< this.policy_comp.category[i].sub_category.length; j++){
            for(var k = 0; k< this.policy_comp.category[i].sub_category[j].question_category.length; k++){
              var qc = this.policy_comp.category[i].sub_category[j].question_category[k]
              var ql = qc.question.length;
              // console.log(qc.name);
              // console.log(ql.toString());
              qstr += ql.toString();
              for(var l = 0; l< ql; l++){
                if(data['category'][i].sub_category[j].question_category[k].question_type != "Empty"){


                var question_cat = this.policy_comp.category[i].sub_category[j].question_category[k];
                var question = question_cat.question[l];
                // if (question_id == 1019)
                //   console.log('stop');
                // if(question.question_grp)
                //   console.log('qid: '+ question.id.toString()+'- qg: '+question.question_grp.toString()+',');
                // console.log('qid:'+ question.id.toString()+',');
                // if(question.question_grp)
                //   console.log('qid: '+ question.id.toString()+'- qg: '+question.question_grp.toString()+',');
                var question_id = question.id;
                var q_qgroup = question.question_grp;
                var question_text = question.question_text;
                var qc_op1 = question_cat.option1;
                var qc_op2 = question_cat.option2;
                var qc_op3 = question_cat.option3;
                var qc_op4 = question_cat.option4;
                var qc_op5 = question_cat.option5;
                var qc_op6 = question_cat.option6;
                var q_op1 = question.option1;
                var q_op2 = question.option2;
                var q_op3 = question.option3;
                var q_op4 = question.option4;
                var q_op5 = question.option5;
                var q_op6 = question.option6;
                var qcat_qtype = question_cat.question_type;

                //initialize questions into groups
                if(this.quesid_grp[q_qgroup]){
                  this.quesid_grp[q_qgroup].push(question_id);
                  this.policy_comp.category[i].sub_category[j].question_category[k].question[l].grp=false;
                }
                else{
                  this.quesid_grp[q_qgroup]=[];
                  this.quesid_grp[q_qgroup].push(question_id);
                  this.policy_comp.category[i].sub_category[j].question_category[k].question[l].grp=true;
                }


                if (qcat_qtype=='Tabular'){
                  this.values[question_id]= {'value':'', 'wt':1, 'detail_value':'', 'display_value':''};
                }
                else if (qcat_qtype=='Radetail1'){
                  var rand = Math.floor(Math.random() * (2));
                  this.option1[question_id] = {'value':qc_op1, 'wt':1, 'detail_value':'', 'display_value':q_op1};
                  this.option2[question_id] = {'value':qc_op2, 'wt':2, 'detail_value':'', 'display_value':q_op2};
                  this.option=[this.option1,this.option2];
                  this.values[question_id] = this.option[rand][question_id];
                }
                else if (qcat_qtype=='Radetail2'){
                  var rand = Math.floor(Math.random() * (3));
                  this.option1[question_id] = {'value':qc_op1, 'wt':1, 'detail_value':'', 'display_value':q_op1};
                  this.option2[question_id] = {'value':qc_op2, 'wt':2, 'detail_value':'', 'display_value':q_op2};
                  this.option3[question_id] = {'value':qc_op3, 'wt':3, 'detail_value':'', 'display_value':q_op3};
                  this.option=[this.option1,this.option2,this.option3];
                  this.values[question_id] = this.option[rand][question_id];
                }
                else if (qcat_qtype=='RadioButtons'){
                  var rand=0;
                  rand = Math.floor(Math.random() * (4));
                  this.option1[question_id] = {'value':qc_op1, 'wt':1, 'detail_value':'', 'display_value':q_op1};
                  this.option2[question_id] = {'value':qc_op2, 'wt':2, 'detail_value':'', 'display_value':q_op2};
                  this.option3[question_id] = {'value':qc_op3, 'wt':3, 'detail_value':'', 'display_value':q_op3};
                  this.option4[question_id] = {'value':qc_op4, 'wt':4, 'detail_value':'', 'display_value':q_op4};
                  this.option=[this.option1,this.option2,this.option3,this.option4];
                  if(question_text == 'Other')
                    this.values[question_id] = {'value':'', 'wt':0, 'detail_value':'', 'display_value':''};
                  else
                    this.values[question_id] = this.option[rand][question_id];
                }
                else if (qcat_qtype=='Radother'){
                  var rand = 0;
                  rand = Math.floor(Math.random() * (6));
                  this.option1[question_id] = {'value':qc_op1, 'wt':1, 'detail_value':'', 'display_value':q_op1};
                  this.option2[question_id] = {'value':qc_op2, 'wt':2, 'detail_value':'', 'display_value':q_op2};
                  this.option3[question_id] = {'value':qc_op3, 'wt':3, 'detail_value':'', 'display_value':q_op3};
                  this.option4[question_id] = {'value':qc_op4, 'wt':4, 'detail_value':'', 'display_value':q_op4};
                  this.option5[question_id] = {'value':qc_op5, 'wt':5, 'detail_value':'', 'display_value':q_op5};
                  this.option6[question_id] = {'value':qc_op6, 'wt':6, 'detail_value':'', 'display_value':q_op6};
                  this.option=[this.option1,this.option2,this.option3,this.option4,this.option5,this.option6];
                  this.values[question_id] = this.option[rand][question_id];
                  if(question_text == 'Other')
                    this.values[question_id] = {'value':'', 'wt':0, 'detail_value':'', 'display_value':''};
                  else
                    this.values[question_id] = this.option[rand][question_id];
                }
                else if (qcat_qtype=='TextField' || qcat_qtype=='NumberField'){
                  this.values[question_id] = {'value':'', 'wt':0, 'detail_value':'', 'display_value':''};
                }
                } else {
                  //if question type in question category is "Empty"
                  if (data['category'][i].sub_category[j].question_category[k].question[l].team==this.team){
                    if (data['category'][i].sub_category[j].question_category[k].question[l].question_options=='1'){ //1 means Input field
                      this.values[data['category'][i].sub_category[j].question_category[k].question[l].id]= <ValWt>{'value':'', 'wt':1};
                    } else {
                      var rand = Math.floor(Math.random() * (4));
                      this.option1[data['category'][i].sub_category[j].question_category[k].question[l].id] = <ValWt>{'value':data['category'][i].sub_category[j].question_category[k].question[l].option1, 'wt':1};
                      this.option2[data['category'][i].sub_category[j].question_category[k].question[l].id] = <ValWt>{'value':data['category'][i].sub_category[j].question_category[k].question[l].option2, 'wt':2};
                      this.option3[data['category'][i].sub_category[j].question_category[k].question[l].id] = <ValWt>{'value':data['category'][i].sub_category[j].question_category[k].question[l].option3, 'wt':3};
                      this.option4[data['category'][i].sub_category[j].question_category[k].question[l].id] = <ValWt>{'value':data['category'][i].sub_category[j].question_category[k].question[l].option4, 'wt':4};
                      this.option=[this.option1,this.option2,this.option3,this.option4];
                      this.values[data['category'][i].sub_category[j].question_category[k].question[l].id] = this.option[rand][data['category'][i].sub_category[j].question_category[k].question[l].id];
                    }
                  }
                }
              }
            }
          }
        }
        // console.log(qstr);
        // console.log('this.values[]');
        // console.log(this.values);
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
    this.answers[i]={
          //user: user.id,
          question: i,
          value: this.values[i].value,
          value_weight: this.values[i].wt,
          display_value: this.values[i].display_value
        };
      }
    }

    // console.log('this.answers');
    // console.log(Object.keys(this.answers).length);
    // console.log(this.answers);

    this.resultService.create(this.answers, COMP)
    .subscribe(
      data => {
        this.router.navigateByUrl('/sdg/policy');
      },
      error => {
          this.alertService.error(error);
          //this.loading = false;
      });

  }

    capacityBtnClick(){
        this.router.navigateByUrl('/sdg/policy')
    }

}
