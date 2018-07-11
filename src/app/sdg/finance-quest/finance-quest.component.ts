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
  selector: 'app-finance-quest',
  templateUrl: './finance-quest.component.html',
  styleUrls: ['./finance-quest.component.css']
})
export class FinanceQuestComponent implements OnInit {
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
  sel: Array<any> = [];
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
    //3 for Finance
    this.sdgcomponent$ = this.sdgComponentService.getAll(3);
    this.sdgcomponent$
      .subscribe(data => {
        //Assign policy question
        this.policy_comp = data;
        for(var i = 0; i< this.policy_comp.category.length; i++){
          for(var j = 0; j< this.policy_comp.category[i].sub_category.length; j++){
            for(var k = 0; k< this.policy_comp.category[i].sub_category[j].question_category.length; k++){
              for(var l = 0; l< this.policy_comp.category[i].sub_category[j].question_category[k].question.length; l++){

                //initialize questions into groups
                if(this.quesid_grp[this.policy_comp.category[i].sub_category[j].question_category[k].question[l].question_grp])
                {
                  this.quesid_grp[this.policy_comp.category[i].sub_category[j].question_category[k].question[l].question_grp].push(this.policy_comp.category[i].sub_category[j].question_category[k].question[l].id);
                  this.policy_comp.category[i].sub_category[j].question_category[k].question[l].grp=false;
                }
                else
                {
                this.quesid_grp[this.policy_comp.category[i].sub_category[j].question_category[k].question[l].question_grp]=[];
                this.quesid_grp[this.policy_comp.category[i].sub_category[j].question_category[k].question[l].question_grp].push(this.policy_comp.category[i].sub_category[j].question_category[k].question[l].id);
                this.policy_comp.category[i].sub_category[j].question_category[k].question[l].grp=true;                
                }


                if (this.policy_comp.category[i].sub_category[j].question_category[k].question_type=='Tabular'){

                  this.values[this.policy_comp.category[i].sub_category[j].question_category[k].question[l].id]= <ValWt>{'value':'', 'wt':1};
                } 
                else if (this.policy_comp.category[i].sub_category[j].question_category[k].question_type=='TextField'){

                  this.values[this.policy_comp.category[i].sub_category[j].question_category[k].question[l].id]= <ValWt>{'value':'', 'wt':1};
                }                 
                else if (this.policy_comp.category[i].sub_category[j].question_category[k].question_type=='Radetail1'){

                  var rand = Math.floor(Math.random() * (2));
                  this.option1[this.policy_comp.category[i].sub_category[j].question_category[k].question[l].id] = <ValWt>{'value':this.policy_comp.category[i].sub_category[j].question_category[k].option1, 'wt':1};
                  this.option2[this.policy_comp.category[i].sub_category[j].question_category[k].question[l].id] = <ValWt>{'value':this.policy_comp.category[i].sub_category[j].question_category[k].option2, 'wt':2};
                  this.option=[this.option1,this.option2];
                  this.values[this.policy_comp.category[i].sub_category[j].question_category[k].question[l].id]= <ValWt>{'value':'', 'wt':1};
                } 
                else if (this.policy_comp.category[i].sub_category[j].question_category[k].question_type=='Radetail2'){

                  var rand = Math.floor(Math.random() * (3));
                  this.option1[this.policy_comp.category[i].sub_category[j].question_category[k].question[l].id] = <ValWt>{'value':this.policy_comp.category[i].sub_category[j].question_category[k].option1, 'wt':1};
                  this.option2[this.policy_comp.category[i].sub_category[j].question_category[k].question[l].id] = <ValWt>{'value':this.policy_comp.category[i].sub_category[j].question_category[k].option2, 'wt':2};
                  this.option3[this.policy_comp.category[i].sub_category[j].question_category[k].question[l].id] = <ValWt>{'value':this.policy_comp.category[i].sub_category[j].question_category[k].option3, 'wt':3};
                  this.option=[this.option1,this.option2];
                  this.values[this.policy_comp.category[i].sub_category[j].question_category[k].question[l].id]= <ValWt>{'value':'', 'wt':1};
                } 
                else if (this.policy_comp.category[i].sub_category[j].question_category[k].question_type=='RadioButtons'){
                  var rand = Math.floor(Math.random() * (4));
                  this.option1[this.policy_comp.category[i].sub_category[j].question_category[k].question[l].id] = <ValWt>{'value':this.policy_comp.category[i].sub_category[j].question_category[k].option1, 'wt':1};
                  this.option2[this.policy_comp.category[i].sub_category[j].question_category[k].question[l].id] = <ValWt>{'value':this.policy_comp.category[i].sub_category[j].question_category[k].option2, 'wt':2};
                  this.option3[this.policy_comp.category[i].sub_category[j].question_category[k].question[l].id] = <ValWt>{'value':this.policy_comp.category[i].sub_category[j].question_category[k].option3, 'wt':3};
                  this.option4[this.policy_comp.category[i].sub_category[j].question_category[k].question[l].id] = <ValWt>{'value':this.policy_comp.category[i].sub_category[j].question_category[k].option4, 'wt':4};
                  this.option=[this.option1,this.option2,this.option3,this.option4];
                  this.values[this.policy_comp.category[i].sub_category[j].question_category[k].question[l].id] = this.option[rand][this.policy_comp.category[i].sub_category[j].question_category[k].question[l].id];
                  //this.policy_comp.category[i].sub_category[j].question_category[k].question[l].grp=true;
                }
                else if (this.policy_comp.category[i].sub_category[j].question_category[k].question_type=='Radother'){
                  var rand = Math.floor(Math.random() * (5));
                  this.option1[this.policy_comp.category[i].sub_category[j].question_category[k].question[l].id] = <ValWt>{'value':this.policy_comp.category[i].sub_category[j].question_category[k].option1, 'wt':1};
                  this.option2[this.policy_comp.category[i].sub_category[j].question_category[k].question[l].id] = <ValWt>{'value':this.policy_comp.category[i].sub_category[j].question_category[k].option2, 'wt':2};
                  this.option3[this.policy_comp.category[i].sub_category[j].question_category[k].question[l].id] = <ValWt>{'value':this.policy_comp.category[i].sub_category[j].question_category[k].option3, 'wt':3};
                  this.option4[this.policy_comp.category[i].sub_category[j].question_category[k].question[l].id] = <ValWt>{'value':this.policy_comp.category[i].sub_category[j].question_category[k].option4, 'wt':4};
                  this.option5[this.policy_comp.category[i].sub_category[j].question_category[k].question[l].id] = <ValWt>{'value':this.policy_comp.category[i].sub_category[j].question_category[k].option5, 'wt':5};
                  this.option6[this.policy_comp.category[i].sub_category[j].question_category[k].question[l].id] = <ValWt>{'value':'', 'wt':6};
                  this.option=[this.option1,this.option2,this.option3,this.option4,this.option5,this.option6];
                  this.values[this.policy_comp.category[i].sub_category[j].question_category[k].question[l].id] = this.option[rand][this.policy_comp.category[i].sub_category[j].question_category[k].question[l].id];
                  //this.policy_comp.category[i].sub_category[j].question_category[k].question[l].grp=true;
                }
                }
              }
            }

        }
        },
        error => {
          this.alertService.error(error);
        }); 	
  }
    financeBtnClick(){
        this.router.navigateByUrl('/sdg/finance')
    }

}
