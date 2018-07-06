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
  values : Array<ValWt> = [];
  option1 : Array<ValWt> = [];
  option2 : Array<ValWt> = [];
  option3 : Array<ValWt> = [];
  option4 : Array<ValWt> = [];
  option : Array<Array<ValWt>> = [[]];
  // values_weight : Array<number> = [];
  sel: Array<any> = [];


  constructor(private route: ActivatedRoute,
    private router: Router,
    private sdgComponentService: SDGComponentService,
    private alertService: AlertService,
    private resultService: ResultService) { }

  ngOnInit() {
    //3 for Finance
    this.sdgcomponent$ = this.sdgComponentService.getAll(3);
    this.sdgcomponent$
      .subscribe(data => {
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
