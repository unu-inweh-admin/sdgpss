import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { AlertService, SDGComponentService, ResultService } from '../../_services/index';
import { SDGComponent, Result } from '../../_models/index';
import { Observable } from 'rxjs/Observable';
import { environment } from '../../../environments/environment';

var COMP = environment.component.status;

interface ValWt {
  value?: string;
  wt: number;
  detail_value?: string;
  display_value?: string;
}

@Component({
  selector: 'app-status-quest',
  templateUrl: './status-quest.component.html',
  styleUrls: ['./status-quest.component.css']
})
export class StatusQuestComponent implements OnInit {
  sdgcomponent$ : Observable<SDGComponent>;
  status_comp : any;
  values : Array<ValWt> = [];
  is_partial : any = "false";
  loading = false;
  answers: Object = {};
  grp : number = 0;
  // global group number is used for all questions
  quesid_grp : Array<Array<Number>>=[[]];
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
      var categories = data.category;
      var ordered_categories = [];
      var cl = categories.length;

          //reordering categories based on order field in each categrory
          for(var i = 0; i< cl; i++){
            ordered_categories[categories[i].order-1] = categories[i];
          }

          //reordering sub_categories based on order field in each sub_categrory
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
              var oqc = [],oqc1 = [];
              for(var k = 0; k < qc.length; k++){
                oqc[qc[k].order-1] = qc[k];
              }
              var oqci=0;
              while(!oqc[oqci]) oqci++;
              for (var m=0; m < (oqc.length-oqci); m++)
                oqc1[m] = oqc[m+oqci];
              ordered_categories[i].sub_category[j].question_category = oqc1;
            }
          }

          for(var i = 0; i< cl; i++){
            var oc_sc = ordered_categories[i].sub_category;
            for(var j = 0; j< oc_sc.length; j++){
              var qc = oc_sc[j].question_category;
              for(var k = 0; k < qc.length; k++){
                var q = qc[k].question;
                var oq = [], oq1=[];
                for(var l = 0; l < q.length; l++){
                  var qn = q[l];
                  var idx = qn.question_grp * 3 + qn.order -1;
                  oq[idx] = q[l];
                }
                var oqi=0;
                while(!oq[oqi]) oqi++;
                for (var m=0; m < (oq.length-oqi); m++)
                  oq1[m] = oq[m+oqi];
                ordered_categories[i].sub_category[j].question_category[k].question = oq1;
              }
            }
          }
          data.category = ordered_categories;

          this.status_comp = data;

          for(var i = 0; i< this.status_comp.category.length; i++){
            for(var j = 0; j< this.status_comp.category[i].sub_category.length; j++){
              for(var k = 0; k< this.status_comp.category[i].sub_category[j].question_category.length; k++){
                var qc = this.status_comp.category[i].sub_category[j].question_category[k]
                var ql = qc.question.length;
                for(var l = 0; l< ql; l++){

                  var question_cat = this.status_comp.category[i].sub_category[j].question_category[k];
                  var qcat_qtype = question_cat.question_type;
                  var question = question_cat.question[l];
                  var question_id = question.id;
                  var q_qgroup = question.question_grp;
                  var question_text = question.question_text;
                  var qc_op1 = question_cat.option1;
                  var qc_op2 = question_cat.option2;
                  var qc_op3 = question_cat.option3;
                  var q_op1 = question.option1;
                  var q_op2 = question.option2;
                  var q_op3 = question.option3;
                  var grp = false;
                  var default_value = question_cat.default_value;
                //initialize questions into groups
                if(!this.quesid_grp[q_qgroup]){
                  this.quesid_grp[q_qgroup]=[];
                  grp=true;
                }
                this.status_comp.category[i].sub_category[j].question_category[k].question[l].grp=grp;
                this.quesid_grp[q_qgroup].push(question_id);
                this.values[question_id]= {'value':default_value, 'wt':1, 'detail_value':'', 'display_value':''};
              }
            }
          }
        }
        this.results$
        .subscribe(
          data1 => {
            if (data1[0].is_partial){
              for(var idx=0;idx<data1.length;idx++){
                var res = data1[idx];
                this.values[res.question] = <ValWt>{'value':res.value, 'wt':1, 'detail_value':'', 'display_value':''};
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
            question: i,
            value: this.values[i].value,
            value_weight: this.values[i].wt,
            display_value: this.values[i].display_value
          };
        }
      }

      this.resultService.create(this.answers, COMP, this.is_partial)
      .subscribe(
        data => {
          if (this.is_partial == "false")
            this.router.navigateByUrl('/sdg/status');
          else{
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
    resourcesBtnClick(){
      this.router.navigateByUrl('/sdg/status')
    }
  }
