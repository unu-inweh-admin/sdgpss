import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';

import { AlertService, SDGComponentService, ResultService } from '../../_services/index';
import { SDGComponent, Result, ResultData } from '../../_models/index';
import { Observable } from 'rxjs/Observable';

import { environment } from '../../../environments/environment';

var COMP = environment.component.gender;

interface ValWt {
  value?: string;
  wt: number;
  detail_value?: string;
}

@Component({
  selector: 'app-gender-quest',
  templateUrl: './gender-quest.component.html',
  styleUrls: ['./gender-quest.component.css']
})
export class GenderQuestComponent implements OnInit {
  testmode = environment.testmode;
  admin_url = environment.url_django;
  loading = false;
  sdgcomponent$ : Observable<SDGComponent>;
  gender_comp : any;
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
        //Assign gender question
        this.gender_comp = data;
        for(var i = 0; i< this.gender_comp.category.length; i++){
          for(var j = 0; j< this.gender_comp.category[i].sub_category.length; j++){
            for(var k = 0; k< this.gender_comp.category[i].sub_category[j].question_category.length; k++){
              for(var l = 0; l< this.gender_comp.category[i].sub_category[j].question_category[k].question.length; l++){
                if(data['category'][i].sub_category[j].question_category[k].question_type != "Empty"){

                var question_cat = this.gender_comp.category[i].sub_category[j].question_category[k];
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

                let default_option = question_cat.default_option;
                default_option = parseInt(default_option)-1;
                let default_value = '';
                if(question_cat.default_value)
                  default_value = question_cat.default_value;
                else if(question.default_value)
                  default_value = question.default_value;

                //initialize questions into groups
                if(this.quesid_grp[q_qgroup]){
                  this.quesid_grp[q_qgroup].push(question_id);
                  this.gender_comp.category[i].sub_category[j].question_category[k].question[l].grp=false;
                }
                else{
                  this.quesid_grp[q_qgroup]=[];
                  this.quesid_grp[q_qgroup].push(question_id);
                  this.gender_comp.category[i].sub_category[j].question_category[k].question[l].grp=true;
                }


                if (qcat_qtype=='Tabular'){
                  this.values[question_id] = {'value':default_value, 'wt':1, 'detail_value':''};
                }
                else if (qcat_qtype=='Radetail1'){
                  this.option1[question_id] = {'value':op1, 'wt':1, 'detail_value':''};
                  this.option2[question_id] = {'value':op2, 'wt':2, 'detail_value':''};
                  this.option=[this.option1,this.option2];
                  this.values[question_id] = this.option[default_option][question_id];
                }
                else if (qcat_qtype=='Radetail2'){
                  this.option1[question_id] = {'value':op1, 'wt':1, 'detail_value':''};
                  this.option2[question_id] = {'value':op2, 'wt':2, 'detail_value':''};
                  this.option3[question_id] = {'value':op3, 'wt':3, 'detail_value':''};
                  this.option=[this.option1,this.option2,this.option3];
                  this.values[question_id] = this.option[default_option][question_id];
                }
                else if (qcat_qtype=='RadioButtons'){
                  this.option1[question_id] = {'value':op1, 'wt':1, 'detail_value':''};
                  this.option2[question_id] = {'value':op2, 'wt':2, 'detail_value':''};
                  this.option3[question_id] = {'value':op3, 'wt':3, 'detail_value':''};
                  this.option4[question_id] = {'value':op4, 'wt':4, 'detail_value':''};
                  this.option=[this.option1,this.option2,this.option3,this.option4];
                  if(question_text == 'Other')
                    this.values[question_id] = {'value':default_value, 'wt':0, 'detail_value':''};
                  else
                    this.values[question_id] = this.option[default_option][question_id];
                }
                else if (qcat_qtype=='RadioButtons3'){
                  this.option1[question_id] = {'value':op1, 'wt':1, 'detail_value':''};
                  this.option2[question_id] = {'value':op2, 'wt':2, 'detail_value':''};
                  this.option3[question_id] = {'value':op3, 'wt':3, 'detail_value':''};
                  this.option=[this.option1,this.option2,this.option3];
                  if(question_text == 'Other')
                    this.values[question_id] = {'value':default_value, 'wt':0, 'detail_value':''};
                  else
                    this.values[question_id] = this.option[default_option][question_id];
                }
                else if (qcat_qtype=='Radother'){
                  this.option1[question_id] = {'value':op1, 'wt':1, 'detail_value':''};
                  this.option2[question_id] = {'value':op2, 'wt':2, 'detail_value':''};
                  this.option3[question_id] = {'value':op3, 'wt':3, 'detail_value':''};
                  this.option4[question_id] = {'value':op4, 'wt':4, 'detail_value':''};
                  this.option5[question_id] = {'value':op5, 'wt':5, 'detail_value':''};
                  this.option6[question_id] = {'value':default_value, 'wt':6, 'detail_value':''};
                  this.option=[this.option1,this.option2,this.option3,this.option4,this.option5,this.option6];
                  this.values[question_id] = this.option[default_option][question_id];
                  if(question_text == 'Other')
                    this.values[question_id] = {'value':default_value, 'wt':0, 'detail_value':''};
                  else
                    this.values[question_id] = this.option[default_option][question_id];
                }
                else if (qcat_qtype=='TextField' || qcat_qtype=='NumberField'){
                  this.values[question_id] = {'value':default_value, 'wt':0, 'detail_value':''};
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
        }
        console.log(this.values);
        this.results$
           .subscribe(
             data1 => {
               if (data1[0].is_partial){
                for(var idx=0;idx<data1.length;idx++){
                  var res = data1[idx];
                  if (this.option[res.value_weight-1] && this.option[res.value_weight-1][res.question]){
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
          // detail_value: this.values[i].detail_value
        };
      }
    }

      console.log(this.answers);
    this.resultService.create(this.answers, COMP, this.is_partial)
    .subscribe(
      data => {
        this.loading=false;
        if (this.is_partial == "false"){
          this.router.navigateByUrl('/sdg/gender');
        } else {
          this.alertService.success("Form Saved Successfully");
          window.scroll(0,0);
        }
      },
      error => {
        this.loading=false;
          this.alertService.error(error);
          //this.loading = false;
      });

  }

    genderBtnClick(){
        this.router.navigateByUrl('/sdg/gender')
    }

}
