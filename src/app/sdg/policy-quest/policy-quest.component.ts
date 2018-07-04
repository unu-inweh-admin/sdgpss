import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';

import { AlertService, SDGComponentService, ResultService } from '../../_services/index';
import { SDGComponent, Result } from '../../_models/index';
import { Observable } from 'rxjs/Rx';

interface ValWt {
  value?: string;
  wt: number
}

@Component({
  selector: 'app-policy-quest',
  templateUrl: './policy-quest.component.html',
  styleUrls: ['./policy-quest.component.css']
})
export class PolicyQuestComponent implements OnInit {

  sdgcomponent$ : Observable<SDGComponent[]>;
  policy_comp : any;
  values : Array<ValWt> = [];
  option1 : Array<ValWt> = [];
  option2 : Array<ValWt> = [];
  option3 : Array<ValWt> = [];
  option4 : Array<ValWt> = [];
  option : Array<Array<ValWt>> = [[]];
  // values_weight : Array<number> = [];
  sel: Array<any> = [];
  grp : number = 0;
  quesid_grp : Array<Array<Number>>=[[]];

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
        // let same_grp = 0;
        this.policy_comp = data[1];
        for(var i = 0; i< this.policy_comp.category.length; i++){
          for(var j = 0; j< this.policy_comp.category[i].sub_category.length; j++){
            for(var k = 0; k< this.policy_comp.category[i].sub_category[j].question_category.length; k++){
              for(var l = 0; l< this.policy_comp.category[i].sub_category[j].question_category[k].question.length; l++){
                if (this.policy_comp.category[i].sub_category[j].question_category[k].question_type=='Tabular'){
                  // if (this.policy_comp.category[i].sub_category[j].question_category[k].question[l].question_grp==same_grp)
                  //   {
                  //     this.policy_comp.category[i].sub_category[j].question_category[k].question[l].grp=false;
                  //   }
                  // else
                  //   {
                  //     same_grp=this.policy_comp.category[i].sub_category[j].question_category[k].question[l].question_grp;
                  //     this.policy_comp.category[i].sub_category[j].question_category[k].question[l].grp=true;
                  //   }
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
                  this.values[this.policy_comp.category[i].sub_category[j].question_category[k].question[l].id]= <ValWt>{'value':'', 'wt':1};
                  } 
                  else if (this.policy_comp.category[i].sub_category[j].question_category[k].question_type=='Radetail1'){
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
                    var rand = Math.floor(Math.random() * (2));
                    this.option1[data[1].category[i].sub_category[j].question_category[k].question[l].id] = <ValWt>{'value':data[1].category[i].sub_category[j].question_category[k].option1, 'wt':1};
                    this.option2[data[1].category[i].sub_category[j].question_category[k].question[l].id] = <ValWt>{'value':data[1].category[i].sub_category[j].question_category[k].option2, 'wt':2};
                    this.option=[this.option1,this.option2];
                    this.values[this.policy_comp.category[i].sub_category[j].question_category[k].question[l].id]= <ValWt>{'value':'', 'wt':1};
                  } 
                // else {
                //   var rand = Math.floor(Math.random() * (4));
                //   this.option1[data[1].category[i].sub_category[j].question_category[k].question[l].id] = <ValWt>{'value':data[1].category[i].sub_category[j].question_category[k].option1, 'wt':1};
                //   this.option2[data[1].category[i].sub_category[j].question_category[k].question[l].id] = <ValWt>{'value':data[1].category[i].sub_category[j].question_category[k].option2, 'wt':2};
                //   this.option3[data[1].category[i].sub_category[j].question_category[k].question[l].id] = <ValWt>{'value':data[1].category[i].sub_category[j].question_category[k].option3, 'wt':3};
                //   this.option4[data[1].category[i].sub_category[j].question_category[k].question[l].id] = <ValWt>{'value':data[1].category[i].sub_category[j].question_category[k].option4, 'wt':4};
                //   this.option=[this.option1,this.option2,this.option3,this.option4];
                //   this.values[data[1].category[i].sub_category[j].question_category[k].question[l].id] = this.option[rand][data[1].category[i].sub_category[j].question_category[k].question[l].id];
                // }
                }
              }
            }

        }
        },
        error => {
          this.alertService.error(error);
        });
  }


  check(grp){
       this.grp = grp;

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
    this.sel[i]={
          user: user.id,
          question: i,
          value: this.values[i].value,
          value_weight: this.values[i].wt
        };
      }
    }

      console.log(this.sel);
    this.resultService.create({user: user.id, data: this.sel})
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
