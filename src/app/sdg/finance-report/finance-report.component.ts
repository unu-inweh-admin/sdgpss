import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Chart } from 'chart.js';
//import {ChartDataLabels} from 'chartjs-plugin-datalabels';
import 'chartjs-plugin-datalabels';
import { error } from 'util';
import { SDGComponent, Result, ResultData, QuestionCategoryGroup, QuestionCategoryType, QuestionType } from '../../_models/index';
import { AlertService, SDGComponentService, ResultService } from '../../_services/index';
import { Observable } from 'rxjs/Observable';
import { Subscription } from 'rxjs/Subscription';
import { environment } from '../../../environments/environment';
import * as GlobalVariables from '../globals/globals';
import * as jsPDF from 'jspdf';
import * as $ from 'jquery';

var COMP = environment.component.finance;
var cc = GlobalVariables.ChartConfig;

@Component({
  selector: 'app-finance-report',
  templateUrl: './finance-report.component.html',
  styleUrls: ['./finance-report.component.css']
})
export class FinanceReportComponent implements OnInit, OnDestroy {

  lang = 1;
  translation: any;
  chart1 = [];
  chart2 = [];
  chart3 = [];
  chart4 = [];
  chart5 = [];
  chart6=[];
  loading = true;
  subcategories: String[] = [];
  subcat_index : Array<number>=[];
  subscription1:Subscription;
  subscription2:Subscription;

  constructor(private router: Router,
    private sdgComponentService: SDGComponentService,
    private alertService: AlertService,
    private resultService: ResultService,
    private chRef: ChangeDetectorRef
    ) { }

  ngOnInit() {
    $(".header_active").removeClass("header_active")
    $(".finance-click").addClass("header_active")

    this.lang = GlobalVariables.findTranslationOptionsIndex(window);

    this.translation = GlobalVariables.option_translations[this.lang];

    this.subscription1 = this.sdgComponentService.getAll(COMP).subscribe(data => {

      let accountability : Number[]=[];
      let accountability_counts = [{'count1':0,'count3':0},{'count1':0,'count3':0},{'count1':0,'count3':0},{'count1':0,'count3':0},
          {'count1':0,'count3':0},{'count1':0,'count3':0},{'count1':0,'count3':0},{'count1':0,'count3':0},{'count1':0,'count3':0}];
      let funding_sources : Number[]=[];
      let funding_sources_counts = [{'count1':0,'count3':0},{'count1':0,'count3':0},{'count1':0,'count3':0},{'count1':0,'count3':0},
          {'count1':0,'count3':0},{'count1':0,'count3':0},{'count1':0,'count3':0},{'count1':0,'count3':0},{'count1':0,'count3':0}];
      let funding_equity : Number[]=[];
      let funding_equity_counts = [{'count1':0,'count3':0,'count5':0},{'count1':0,'count3':0,'count5':0},{'count1':0,'count3':0,'count5':0},
      {'count1':0,'count3':0,'count5':0}, {'count1':0,'count3':0,'count5':0},{'count1':0,'count3':0,'count5':0},
      {'count1':0,'count3':0,'count5':0},{'count1':0,'count3':0,'count5':0},{'count1':0,'count3':0,'count5':0}];

      for (var i=0; i<data.category.length; i++){
        let co = data.category[i].order;
        for(var j=0; j<data.category[i].sub_category.length; j++){
          let sco= data.category[i].sub_category[j].order;
          let sci;
          if (co==1 && sco==1) sci = 0;
          if (co==2 && sco==1) sci = 1;
          if (co==3 && sco==1) sci = 2;
          if (co==3 && sco==2) sci = 3;
          if (co==4 && sco==1) sci = 4;
          if (co==4 && sco==2) sci = 5;
          if (co==5 && sco==1) sci = 6;
          if (co==5 && sco==2) sci = 7;
          if (co==6 && sco==1) sci = 8;
          let xlabel= data.category[i].sub_category[j].name;
          this.subcategories[sci]=xlabel;
          this.subcat_index[data.category[i].sub_category[j].id] = sci;
        }
      }

      this.subscription2 = this.resultService.getResultData(COMP).subscribe(res => {

          if(res.length==0)
            return;
          let funds_needed =[];
          let available_funds =[];
          let available_funds_of_needed =[];
          let total_expense =[];

          let financial_flows_percent =[];
          let financial_flows =[{'count1':0,'count3':0},{'count1':0,'count3':0},{'count1':0,'count3':0},{'count1':0,'count3':0},
          {'count1':0,'count3':0},{'count1':0,'count3':0},{'count1':0,'count3':0},{'count1':0,'count3':0},{'count1':0,'count3':0}];
          //count each labels number of occurence in an index position
          let qt_r13_labels_count: number[]=[];
          let qt_f12_labels_count: number[]=[0,0,0,0];
          //save each labels in an index position
          let qt_r13_labels: string[]=[];
          let qt_f12_labels: string[]=[this.translation['yes'], this.translation['no'], this.translation['Unknown'],this.translation['In development']];
          //count all labels number of occurence
          let r13_count=0;
          let f12_count=0;
          let qt_r11_labels_perc : Number[]=[];
          let qt_r12_labels_perc : Number[]=[];

          let all_3_flows = true, count_1_flows = 0;

          let chart1_count_array_test=[];
          let chart2_count_array_test=[];
          let chart3_count_array_test=[];
          let chart4_count_array_test=[];
          let chart5_count_array_test=[];

          //go through each results elements
          for (i=0; i<res.length; i++){
            var qtp = res[i].question_type_name;
            var sub_cat_index = this.subcat_index[res[i].sub_category];

            var r=res[i];
            if(r.question_type_name=='f19'){
              console.log(r.sub_category,r.sub_category,r.value,r.question_category)
            }

            if(qtp == 'f1'){
          		total_expense[sub_cat_index]= Number(res[i].value);
          	}
          	else if(qtp == 'f2'){
          		available_funds[sub_cat_index] = Number(res[i].value);
          	}
          	else if(qtp == 'f3'){
          		funds_needed[sub_cat_index]= Number(res[i].value);
          	}
            // else if(qtp == 'f5'){
            //   if(res[i].value==="Yes"){
            //     chart1_count_array_test.push(res[i]['value_weight']);

            //   }
            //   else if(res[i].value==="No"){
            //     chart1_count_array_test.push(res[i]['value_weight']);
            //   }
            //   else if(res[i].value==="Unknown"){
            //     chart1_count_array_test.push(res[i]['value_weight']);
            //   }
            //   else if(res[i].value==="In development"){
            //     chart1_count_array_test.push(res[i]['value_weight']);
            //                 }

          	// }


            //f5
if (r.question_category==203 && res[i].question_type_name=='f5' )
{
  if(r.value=="Yes"){
    chart1_count_array_test[0]=r.value_weight;;

  }
  if(r.value=="No"){
    chart1_count_array_test[0]=r.value_weight;;
  }
  if(r.value=="Unknown"){
    chart1_count_array_test[0]=r.value_weight;;
  }
  if(r.value=="In development"){
    chart1_count_array_test[0]=r.value_weight;;
   }

}

if (r.question_category==223  && res[i].question_type_name=='f5' )
{
 if(r.value=="Yes"){
  chart1_count_array_test[1]=r.value_weight;

}
if(r.value=="No"){
  chart1_count_array_test[1]=r.value_weight;
}
if(r.value=="Unknown"){
  chart1_count_array_test[1]=r.value_weight;
}
if(r.value=="In development"){
  chart1_count_array_test[1]=r.value_weight;
 }
}

if (r.question_category==243  && res[i].question_type_name=='f5' )
{
  if(r.value=="Yes"){
    chart1_count_array_test[2]=r.value_weight;

  }
  if(r.value=="No"){
    chart1_count_array_test[2]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart1_count_array_test[2]=r.value_weight;
  }
  if(r.value=="In development"){
    chart1_count_array_test[2]=r.value_weight;
   }
}

if (r.question_category==263  && res[i].question_type_name=='f5' )
{
  if(r.value=="Yes"){
    chart1_count_array_test[3]=r.value_weight;

  }
  if(r.value=="No"){
    chart1_count_array_test[3]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart1_count_array_test[3]=r.value_weight;
  }
  if(r.value=="In development"){
    chart1_count_array_test[3]=r.value_weight;
   }
}
if (r.question_category==283  && res[i].question_type_name=='f5' )
{
  if(r.value=="Yes"){
    chart1_count_array_test[4]=r.value_weight;

  }
  if(r.value=="No"){
    chart1_count_array_test[4]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart1_count_array_test[4]=r.value_weight;
  }
  if(r.value=="In development"){
    chart1_count_array_test[4]=r.value_weight;
   }
}
if (r.question_category==303  && res[i].question_type_name=='f5' )
{
  if(r.value=="Yes"){
    chart1_count_array_test[5]=r.value_weight;

  }
  if(r.value=="No"){
    chart1_count_array_test[5]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart1_count_array_test[5]=r.value_weight;
  }
  if(r.value=="In development"){
    chart1_count_array_test[5]=r.value_weight;
   }
}

if (r.question_category==323  && res[i].question_type_name=='f5' )
{
  if(r.value=="Yes"){
    chart1_count_array_test[6]=r.value_weight;

  }
  if(r.value=="No"){
    chart1_count_array_test[6]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart1_count_array_test[6]=r.value_weight;
  }
  if(r.value=="In development"){
    chart1_count_array_test[6]=r.value_weight;
   }

}

if (r.question_category==343  && res[i].question_type_name=='f5' )
{
  if(r.value=="Yes"){
    chart1_count_array_test[7]=r.value_weight;

  }
  if(r.value=="No"){
    chart1_count_array_test[7]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart1_count_array_test[7]=r.value_weight;
  }
  if(r.value=="In development"){
    chart1_count_array_test[7]=r.value_weight;
   }
}

if (r.question_category==363  && res[i].question_type_name=='f5' )
{
  if(r.value=="Yes"){
    chart1_count_array_test[8]=r.value_weight;

  }
  if(r.value=="No"){
    chart1_count_array_test[8]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart1_count_array_test[8]=r.value_weight;
  }
  if(r.value=="In development"){
    chart1_count_array_test[8]=r.value_weight;
   }
}

          	// else if(qtp == "f4" || qtp == "f5" || qtp == "f6" || qtp == "f7" || qtp == "f8" || qtp == "f9" || qtp == "f10" || qtp == "f11"){
            //   if (res[i].value_weight == 1)
            //     financial_flows[sub_cat_index].count1++;
            //   else if (res[i].value_weight == 3)
            //     financial_flows[sub_cat_index].count3++;
            // }



            // else if(qtp == "f12"){
            //     // var weight_index=res[i].value_weight-1;
            //     // qt_f12_labels_count[weight_index]++;
            //     // f12_count++;
            //     if(res[i].value==="Yes"){
            //       chart2_count_array_test.push(res[i]['value_weight']);

            //     }
            //     else if(res[i].value==="No"){
            //       chart2_count_array_test.push(res[i]['value_weight']);
            //     }
            //     else if(res[i].value==="Unknown"){
            //       chart2_count_array_test.push(res[i]['value_weight']);
            //     }
            //     else if(res[i].value==="In development"){
            //       chart2_count_array_test.push(res[i]['value_weight']);
            //                   }

            // }

            //f12
if (r.question_category==210 && res[i].question_type_name=='f12' )
{
  if(r.value=="Yes"){
    chart2_count_array_test[0]=r.value_weight;;

  }
  if(r.value=="No"){
    chart2_count_array_test[0]=r.value_weight;;
  }
  if(r.value=="Unknown"){
    chart2_count_array_test[0]=r.value_weight;;
  }
  if(r.value=="In development"){
    chart2_count_array_test[0]=r.value_weight;;
   }

}

if (r.question_category==230  && res[i].question_type_name=='f12' )
{
 if(r.value=="Yes"){
  chart2_count_array_test[1]=r.value_weight;

}
if(r.value=="No"){
  chart2_count_array_test[1]=r.value_weight;
}
if(r.value=="Unknown"){
  chart2_count_array_test[1]=r.value_weight;
}
if(r.value=="In development"){
  chart2_count_array_test[1]=r.value_weight;
 }
}

if (r.question_category==250  && res[i].question_type_name=='f12' )
{
  if(r.value=="Yes"){
    chart2_count_array_test[2]=r.value_weight;

  }
  if(r.value=="No"){
    chart2_count_array_test[2]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart2_count_array_test[2]=r.value_weight;
  }
  if(r.value=="In development"){
    chart2_count_array_test[2]=r.value_weight;
   }
}

if (r.question_category==270  && res[i].question_type_name=='f12' )
{
  if(r.value=="Yes"){
    chart2_count_array_test[3]=r.value_weight;

  }
  if(r.value=="No"){
    chart2_count_array_test[3]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart2_count_array_test[3]=r.value_weight;
  }
  if(r.value=="In development"){
    chart2_count_array_test[3]=r.value_weight;
   }
}
if (r.question_category==290  && res[i].question_type_name=='f12' )
{
  if(r.value=="Yes"){
    chart2_count_array_test[4]=r.value_weight;

  }
  if(r.value=="No"){
    chart2_count_array_test[4]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart2_count_array_test[4]=r.value_weight;
  }
  if(r.value=="In development"){
    chart2_count_array_test[4]=r.value_weight;
   }
}
if (r.question_category==310  && res[i].question_type_name=='f12' )
{
  if(r.value=="Yes"){
    chart2_count_array_test[5]=r.value_weight;

  }
  if(r.value=="No"){
    chart2_count_array_test[5]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart2_count_array_test[5]=r.value_weight;
  }
  if(r.value=="In development"){
    chart2_count_array_test[5]=r.value_weight;
   }
}

if (r.question_category==330  && res[i].question_type_name=='f12' )
{
  if(r.value=="Yes"){
    chart2_count_array_test[6]=r.value_weight;

  }
  if(r.value=="No"){
    chart2_count_array_test[6]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart2_count_array_test[6]=r.value_weight;
  }
  if(r.value=="In development"){
    chart2_count_array_test[6]=r.value_weight;
   }

}

if (r.question_category==350  && res[i].question_type_name=='f12' )
{
  if(r.value=="Yes"){
    chart2_count_array_test[7]=r.value_weight;

  }
  if(r.value=="No"){
    chart2_count_array_test[7]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart2_count_array_test[7]=r.value_weight;
  }
  if(r.value=="In development"){
    chart2_count_array_test[7]=r.value_weight;
   }
}

if (r.question_category==370  && res[i].question_type_name=='f12' )
{
  if(r.value=="Yes"){
    chart2_count_array_test[8]=r.value_weight;

  }
  if(r.value=="No"){
    chart2_count_array_test[8]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart2_count_array_test[8]=r.value_weight;
  }
  if(r.value=="In development"){
    chart2_count_array_test[8]=r.value_weight;
   }
}



            else if( qtp == "f13a" || qtp == "f13b" || qtp == "f13c"){
              if (res[i].value_weight == 1)
                accountability_counts[sub_cat_index].count1++;
              else
                accountability_counts[sub_cat_index].count3++;
            }
            // else if(qtp == "f14" || qtp == "f15" || qtp == "f16" || qtp == "f17" || qtp == "f18"){
            //   if (res[i].value_weight == 1)
            //     funding_sources_counts[sub_cat_index].count1++;
            //   else
            //     funding_sources_counts[sub_cat_index].count3++;
            // }
            // else if(qtp == "f17"){
            //   // var weight_index=res[i].value_weight-1;
            //   // qt_f12_labels_count[weight_index]++;
            //   // f12_count++;
            //   if(res[i].value==="Yes"){
            //     chart3_count_array_test.push(res[i]['value_weight']);

            //   }
            //   else if(res[i].value==="No"){
            //     chart3_count_array_test.push(res[i]['value_weight']);
            //   }
            //   else if(res[i].value==="Unknown"){
            //     chart3_count_array_test.push(res[i]['value_weight']);
            //   }
            //   else if(res[i].value==="In development"){
            //     chart3_count_array_test.push(res[i]['value_weight']);
            //                 }
            //       }

            //f17
if (r.question_category==215 && res[i].question_type_name=='f17' )
{
  if(r.value=="Yes"){
    chart3_count_array_test[0]=r.value_weight;;

  }
  if(r.value=="No"){
    chart3_count_array_test[0]=r.value_weight;;
  }
  if(r.value=="Unknown"){
    chart3_count_array_test[0]=r.value_weight;;
  }
  if(r.value=="In development"){
    chart3_count_array_test[0]=r.value_weight;;
   }

}

if (r.question_category==235  && res[i].question_type_name=='f17' )
{
 if(r.value=="Yes"){
  chart3_count_array_test[1]=r.value_weight;

}
if(r.value=="No"){
  chart3_count_array_test[1]=r.value_weight;
}
if(r.value=="Unknown"){
  chart3_count_array_test[1]=r.value_weight;
}
if(r.value=="In development"){
  chart3_count_array_test[1]=r.value_weight;
 }
}

if (r.question_category==255  && res[i].question_type_name=='f17' )
{
  if(r.value=="Yes"){
    chart3_count_array_test[2]=r.value_weight;

  }
  if(r.value=="No"){
    chart3_count_array_test[2]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart3_count_array_test[2]=r.value_weight;
  }
  if(r.value=="In development"){
    chart3_count_array_test[2]=r.value_weight;
   }
}

if (r.question_category==275  && res[i].question_type_name=='f17' )
{
  if(r.value=="Yes"){
    chart3_count_array_test[3]=r.value_weight;

  }
  if(r.value=="No"){
    chart3_count_array_test[3]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart3_count_array_test[3]=r.value_weight;
  }
  if(r.value=="In development"){
    chart3_count_array_test[3]=r.value_weight;
   }
}
if (r.question_category==295  && res[i].question_type_name=='f17' )
{
  if(r.value=="Yes"){
    chart3_count_array_test[4]=r.value_weight;

  }
  if(r.value=="No"){
    chart3_count_array_test[4]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart3_count_array_test[4]=r.value_weight;
  }
  if(r.value=="In development"){
    chart3_count_array_test[4]=r.value_weight;
   }
}
if (r.question_category==315  && res[i].question_type_name=='f17' )
{
  if(r.value=="Yes"){
    chart3_count_array_test[5]=r.value_weight;

  }
  if(r.value=="No"){
    chart3_count_array_test[5]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart3_count_array_test[5]=r.value_weight;
  }
  if(r.value=="In development"){
    chart3_count_array_test[5]=r.value_weight;
   }
}

if (r.question_category==335  && res[i].question_type_name=='f17' )
{
  if(r.value=="Yes"){
    chart3_count_array_test[6]=r.value_weight;

  }
  if(r.value=="No"){
    chart3_count_array_test[6]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart3_count_array_test[6]=r.value_weight;
  }
  if(r.value=="In development"){
    chart3_count_array_test[6]=r.value_weight;
   }

}

if (r.question_category==355  && res[i].question_type_name=='f17' )
{
  if(r.value=="Yes"){
    chart3_count_array_test[7]=r.value_weight;

  }
  if(r.value=="No"){
    chart3_count_array_test[7]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart3_count_array_test[7]=r.value_weight;
  }
  if(r.value=="In development"){
    chart3_count_array_test[7]=r.value_weight;
   }
}

if (r.question_category==375  && res[i].question_type_name=='f17' )
{
  if(r.value=="Yes"){
    chart3_count_array_test[8]=r.value_weight;

  }
  if(r.value=="No"){
    chart3_count_array_test[8]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart3_count_array_test[8]=r.value_weight;
  }
  if(r.value=="In development"){
    chart3_count_array_test[8]=r.value_weight;
   }
}
            // else if(qtp == "f18"){
            //         // var weight_index=res[i].value_weight-1;
            //         // qt_f12_labels_count[weight_index]++;
            //         // f12_count++;
            //         if(res[i].value==="Yes"){
            //           chart4_count_array_test.push(res[i]['value_weight']);
            //         }
            //         else if(res[i].value==="No"){
            //           chart4_count_array_test.push(res[i]['value_weight']);
            //         }
            //         else if(res[i].value==="Unknown"){
            //           chart4_count_array_test.push(res[i]['value_weight']);
            //         }
            //         else if(res[i].value==="In development"){
            //           chart4_count_array_test.push(res[i]['value_weight']);
            //           }
            //             }



            //f18
if (r.question_category==216 && res[i].question_type_name=='f18' )
            {
              if(r.value=="Yes"){
                chart4_count_array_test[0]=r.value_weight;;

              }
              if(r.value=="No"){
                chart4_count_array_test[0]=r.value_weight;;
              }
              if(r.value=="Unknown"){
                chart4_count_array_test[0]=r.value_weight;;
              }
              if(r.value=="In development"){
                chart4_count_array_test[0]=r.value_weight;;
               }

            }

            if (r.question_category==236  && res[i].question_type_name=='f18' )
            {
             if(r.value=="Yes"){
              chart4_count_array_test[1]=r.value_weight;

            }
            if(r.value=="No"){
              chart4_count_array_test[1]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart4_count_array_test[1]=r.value_weight;
            }
            if(r.value=="In development"){
              chart4_count_array_test[1]=r.value_weight;
             }
            }

            if (r.question_category==256  && res[i].question_type_name=='f18' )
            {
              if(r.value=="Yes"){
                chart4_count_array_test[2]=r.value_weight;

              }
              if(r.value=="No"){
                chart4_count_array_test[2]=r.value_weight;
              }
              if(r.value=="Unknown"){
                chart4_count_array_test[2]=r.value_weight;
              }
              if(r.value=="In development"){
                chart4_count_array_test[2]=r.value_weight;
               }
            }

            if (r.question_category==276  && res[i].question_type_name=='f18' )
            {
              if(r.value=="Yes"){
                chart4_count_array_test[3]=r.value_weight;

              }
              if(r.value=="No"){
                chart4_count_array_test[3]=r.value_weight;
              }
              if(r.value=="Unknown"){
                chart4_count_array_test[3]=r.value_weight;
              }
              if(r.value=="In development"){
                chart4_count_array_test[3]=r.value_weight;
               }
            }
            if (r.question_category==296  && res[i].question_type_name=='f18' )
            {
              if(r.value=="Yes"){
                chart4_count_array_test[4]=r.value_weight;

              }
              if(r.value=="No"){
                chart4_count_array_test[4]=r.value_weight;
              }
              if(r.value=="Unknown"){
                chart4_count_array_test[4]=r.value_weight;
              }
              if(r.value=="In development"){
                chart4_count_array_test[4]=r.value_weight;
               }
            }
            if (r.question_category==316  && res[i].question_type_name=='f18' )
            {
              if(r.value=="Yes"){
                chart4_count_array_test[5]=r.value_weight;

              }
              if(r.value=="No"){
                chart4_count_array_test[5]=r.value_weight;
              }
              if(r.value=="Unknown"){
                chart4_count_array_test[5]=r.value_weight;
              }
              if(r.value=="In development"){
                chart4_count_array_test[5]=r.value_weight;
               }
            }

            if (r.question_category==336  && res[i].question_type_name=='f18' )
            {
              if(r.value=="Yes"){
                chart4_count_array_test[6]=r.value_weight;

              }
              if(r.value=="No"){
                chart4_count_array_test[6]=r.value_weight;
              }
              if(r.value=="Unknown"){
                chart4_count_array_test[6]=r.value_weight;
              }
              if(r.value=="In development"){
                chart4_count_array_test[6]=r.value_weight;
               }

            }

            if (r.question_category==356  && res[i].question_type_name=='f18' )
            {
              if(r.value=="Yes"){
                chart4_count_array_test[7]=r.value_weight;

              }
              if(r.value=="No"){
                chart4_count_array_test[7]=r.value_weight;
              }
              if(r.value=="Unknown"){
                chart4_count_array_test[7]=r.value_weight;
              }
              if(r.value=="In development"){
                chart4_count_array_test[7]=r.value_weight;
               }
            }

            if (r.question_category==376  && res[i].question_type_name=='f18' )
            {
              if(r.value=="Yes"){
                chart4_count_array_test[8]=r.value_weight;

              }
              if(r.value=="No"){
                chart4_count_array_test[8]=r.value_weight;
              }
              if(r.value=="Unknown"){
                chart4_count_array_test[8]=r.value_weight;
              }
              if(r.value=="In development"){
                chart4_count_array_test[8]=r.value_weight;
               }
            }
                        // else if(qtp == "f19"){
                        //   // var weight_index=res[i].value_weight-1;
                        //   // qt_f12_labels_count[weight_index]++;
                        //   // f12_count++;
                        //   if(res[i].value==="Yes"){
                        //     chart5_count_array_test.push(res[i]['value_weight']);
                        //   }
                        //   else if(res[i].value==="No"){
                        //     chart5_count_array_test.push(res[i]['value_weight']);
                        //   }
                        //   else if(res[i].value==="Unknown"){
                        //     chart5_count_array_test.push(res[i]['value_weight']);
                        //   }
                        //   else if(res[i].value==="In development"){
                        //     chart5_count_array_test.push(res[i]['value_weight']);
                        //     }

                        //       }



                        //f19
if (r.question_category==217 && res[i].question_type_name=='f19' )
{
  if(r.value=="Yes"){
    chart5_count_array_test[0]=r.value_weight;;

  }
  if(r.value=="No"){
    chart5_count_array_test[0]=r.value_weight;;
  }
  if(r.value=="Unknown"){
    chart5_count_array_test[0]=r.value_weight;;
  }
  if(r.value=="In development"){
    chart5_count_array_test[0]=r.value_weight;;
   }

}

if (r.question_category==237  && res[i].question_type_name=='f19' )
{
 if(r.value=="Yes"){
  chart5_count_array_test[1]=r.value_weight;

}
if(r.value=="No"){
  chart5_count_array_test[1]=r.value_weight;
}
if(r.value=="Unknown"){
  chart5_count_array_test[1]=r.value_weight;
}
if(r.value=="In development"){
  chart5_count_array_test[1]=r.value_weight;
 }
}

if (r.question_category==257  && res[i].question_type_name=='f19' )
{
  if(r.value=="Yes"){
    chart5_count_array_test[2]=r.value_weight;

  }
  if(r.value=="No"){
    chart5_count_array_test[2]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart5_count_array_test[2]=r.value_weight;
  }
  if(r.value=="In development"){
    chart5_count_array_test[2]=r.value_weight;
   }
}

if (r.question_category==277  && res[i].question_type_name=='f19' )
{
  if(r.value=="Yes"){
    chart5_count_array_test[3]=r.value_weight;

  }
  if(r.value=="No"){
    chart5_count_array_test[3]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart5_count_array_test[3]=r.value_weight;
  }
  if(r.value=="In development"){
    chart5_count_array_test[3]=r.value_weight;
   }
}
if (r.question_category==297  && res[i].question_type_name=='f19' )
{
  if(r.value=="Yes"){
    chart5_count_array_test[4]=r.value_weight;

  }
  if(r.value=="No"){
    chart5_count_array_test[4]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart5_count_array_test[4]=r.value_weight;
  }
  if(r.value=="In development"){
    chart5_count_array_test[4]=r.value_weight;
   }
}
if (r.question_category==317  && res[i].question_type_name=='f19' )
{
  if(r.value=="Yes"){
    chart5_count_array_test[5]=r.value_weight;

  }
  if(r.value=="No"){
    chart5_count_array_test[5]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart5_count_array_test[5]=r.value_weight;
  }
  if(r.value=="In development"){
    chart5_count_array_test[5]=r.value_weight;
   }
}

if (r.question_category==337  && res[i].question_type_name=='f19' )
{
  if(r.value=="Yes"){
    chart5_count_array_test[6]=r.value_weight;

  }
  if(r.value=="No"){
    chart5_count_array_test[6]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart5_count_array_test[6]=r.value_weight;
  }
  if(r.value=="In development"){
    chart5_count_array_test[6]=r.value_weight;
   }

}

if (r.question_category==357  && res[i].question_type_name=='f19' )
{
  if(r.value=="Yes"){
    chart5_count_array_test[7]=r.value_weight;

  }
  if(r.value=="No"){
    chart5_count_array_test[7]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart5_count_array_test[7]=r.value_weight;
  }
  if(r.value=="In development"){
    chart5_count_array_test[7]=r.value_weight;
   }
}

if (r.question_category==377  && res[i].question_type_name=='f19' )
{
  if(r.value=="Yes"){
    chart5_count_array_test[8]=r.value_weight;

  }
  if(r.value=="No"){
    chart5_count_array_test[8]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart5_count_array_test[8]=r.value_weight;
  }
  if(r.value=="In development"){
    chart5_count_array_test[8]=r.value_weight;
   }
}
                            }
          //   else if(qtp == "f19" || qtp == "f20a" || qtp == "f20b" || qtp == "f20c" || qtp == "f20d" ||qtp == "f20e" ||
          //   qtp == "f20f" || qtp == "f20g" || qtp == "f20h" || qtp == "f20i" || qtp == "f20j" || qtp == "f20k"){
          //     if (res[i].value_weight == 1)
          //       funding_equity_counts[sub_cat_index].count1++;
          //     else
          //       funding_equity_counts[sub_cat_index].count3++;
          //   }
          // }


          for (var i=0;i<9;i++){

            if(financial_flows[i].count3==8)
              financial_flows_percent[i] = 0;
            else
              financial_flows_percent[i] = +(((financial_flows[i].count1/8)*100).toFixed(0));

            if(accountability_counts[i].count3==3)
              accountability[i] = 0;
            else
              accountability[i] = +Math.trunc(((accountability_counts[i].count1/3)*100));

            if(funding_sources_counts[i].count3==5)
              funding_sources[i] = 0;
            else
              funding_sources[i] = +Math.trunc(((funding_sources_counts[i].count1/5)*100));

            if(funding_equity_counts[i].count3==12)
              funding_equity[i] = 0;
            else
              funding_equity[i] = +Math.trunc((((funding_equity_counts[i].count1 + funding_equity_counts[i].count5)/12)*100));

            available_funds_of_needed[i] = +(((available_funds[i]/funds_needed[i])*100).toFixed(0));

          }

      let max_available_funds_of_needed = Math.max(...available_funds_of_needed);
      let max_financial_flows_percent = Math.max(...financial_flows_percent);
      let chart1_max = Math.max(max_available_funds_of_needed,max_financial_flows_percent);
      if (chart1_max <= 100){
        chart1_max = 100;
      }
      else{
        var diff = chart1_max - 100;
        diff = diff/20;
        diff = Math.ceil(diff);
        chart1_max = 100 + diff * 20;
      }
          //convert this count array into percentage array to show in pie chart
          for (var i=0; i< qt_f12_labels_count.length; i++)
            qt_f12_labels_count[i]= +((qt_f12_labels_count[i]/9)*100).toFixed(0);

          var subcatlabels = [];
          var subcatlabels_small = ['6.1.1', '6.2.1', '6.3.1', '6.3.2', '6.4.1', '6.4.2', '6.5.1', '6.5.2', '6.6.1'];
          for(let cr of this.subcategories){
              subcatlabels.push(this.formatLabel(cr,80));
          }
          var chart1_title = Object.assign({}, cc.chart_title);
          var chart2_title = Object.assign({}, cc.chart_title);
          var chart3_title = Object.assign({}, cc.chart_title);
          var chart4_title = Object.assign({}, cc.chart_title);
          var chart5_title = Object.assign({}, cc.chart_title);
          var chart6_title = Object.assign({}, cc.chart_title);
          chart1_title.text = [...this.translation['Financing and expenditure plans developed and publicly']];
          chart2_title.text = [...this.translation['Estimated proportion of funds available in relation to']];
          chart3_title.text = [...this.translation['Established financial accountability mechanisms for']];
          chart4_title.text = [...this.translation['Securing different funding sources to support national']];
          chart5_title.text = [...this.translation['Mechanisms for including civil society in the financial']];
          chart6_title.text=[...this.translation['Incentives for environmentally sustainable and efficient']];


          console.log('========',chart1_title.text);
          console.log('========',chart2_title.text);
          console.log('========',chart3_title.text);
          console.log('========',chart4_title.text);
          console.log('========',chart5_title.text);
          console.log('========',chart6_title.text);

          let arr=[4,2,1,3];


          chart1_count_array_test=chart1_count_array_test.map(item=>arr[item-1]);
          this.chart1 = new Chart('canvas1', {
            type: 'polarArea',
            data:{

              labels:subcatlabels_small,
              datasets: [{
              //  datalabels : chart5_labels_test,
               labels : subcatlabels_small,
                data: chart1_count_array_test,
                backgroundColor: chart1_count_array_test.map(item => cc.polarArea_colors_col1[item-1])
              }],
            },
            options: {
              startAngle:4.8,

              plugins: {
                datalabels:{
                  display:false,
                },
                labels: {

                  render: 'label',
                  arc: false,
                  position: 'border',
                  fontSize: 12,
                 fontStyle: 'bold',
                fontColor: '#fff',
                }

                },


        scale: {

          ticks: {
            min:0,
            max:4,
            stepSize:1,
            maxTicksLimit: 9,
            display: false,
          },
          angleLines: {
            display: true,
           },

          pointLabels: {
            display: false,
            fontSize:14,

            margin:50
          },


        },

              tooltips:cc.polarchart_tooltips,

              // layout: cc.piechart_layout,
              layout:{
                padding:10
              },
              responsive: false,
              title : chart1_title,
              legend:{
                display:false
              },
            }
          });
// console.log('chart1',chart1_count_array_test_new)
          //change the translation of labels
          var labels1=['6.1.1', '6.2.1', '6.3.1', '6.3.2', '6.4.1', '6.4.2', '6.5.1', '6.5.2', '6.6.1'];
          cc.scales_y_usd_x_sdg6.xAxes[0].scaleLabel.labelString = this.translation[cc.scales_y_usd_x_sdg6.xAxes[0].scaleLabel.labelString]

          this.chart2 = new Chart('canvas2', {
            type: 'bar',
            data:{
              labels: labels1,
              datasets: [{
                  label: '\'000,000 USD',
                  data: total_expense,
                  borderWidth: 1,
                  backgroundColor: cc.barchart_colors[0],
                  datalabels : cc.simple_datalabels
              }]
            },
            options: {
              plugins: {
                labels: {
                  render: () => {}
                }
              },
              tooltips: cc.barchart_tooltips_usd,
              layout: cc.barchart_layout,
              responsive: false,
              title : chart2_title,
              legend: cc.barchart_legend,
              scales: cc.scales_y_usd_x_sdg6
            }
          });

          chart3_count_array_test=chart3_count_array_test.map(item=>arr[item-1]);
          this.chart3 = new Chart('canvas3', {
            type: 'polarArea',
            data:{

              labels:subcatlabels_small,
              datasets: [{
              //  datalabels : chart5_labels_test,
               labels : subcatlabels_small,
                data: chart3_count_array_test,
                backgroundColor: chart3_count_array_test.map(item => cc.polarArea_colors_col1[item-1])
              }],
            },
            options: {
              startAngle:4.8,

              plugins: {
                datalabels:{
                  display:false,
                },
                labels: {

                  render: 'label',
                  arc: false,
                  position: 'border',
                  fontSize: 12,
                 fontStyle: 'bold',
                fontColor: '#fff',
                }

                },


        scale: {

          ticks: {
            min:0,
            max:4,
            stepSize:1,
            maxTicksLimit: 9,
            display: false,
          },
          angleLines: {
            display: true,
           },

          pointLabels: {
            display: false,
            fontSize:14,

            margin:50
          },


        },

              tooltips:cc.polarchart_tooltips,

              // layout: cc.piechart_layout,
              layout:{
                padding:10
              },
              responsive: false,
              title : chart3_title,
              legend:{
                display:false
              },
            }
          });

// console.log('chart3',chart3_count_array_test_new);
          //change the translation of labels
          cc.scales_y_score_x_sdg6.xAxes[0].scaleLabel.labelString = this.translation[cc.scales_y_score_x_sdg6.xAxes[0].scaleLabel.labelString]
          cc.scales_y_score_x_sdg6.yAxes[0].scaleLabel.labelString = this.translation['Score (0-100)']


          chart4_count_array_test=chart4_count_array_test.map(item=>arr[item-1]);
          this.chart4 = new Chart('canvas4', {
            type: 'polarArea',
            data:{

              labels:subcatlabels_small,
              datasets: [{
              //  datalabels : chart5_labels_test,
               labels : subcatlabels_small,
                data: chart4_count_array_test,
                backgroundColor: chart4_count_array_test.map(item => cc.polarArea_colors_col1[item-1])
              }],
            },
            options: {
              startAngle:4.8,

              plugins: {
                datalabels:{
                  display:false,
                },
                labels: {

                  render: 'label',
                  arc: false,
                  position: 'border',
                  fontSize: 12,
                 fontStyle: 'bold',
                fontColor: '#fff',
                }

                },


        scale: {

          ticks: {
            min:0,
            max:4,
            stepSize:1,
            maxTicksLimit: 9,
            display: false,
          },
          angleLines: {
            display: true,
           },

          pointLabels: {
            display: false,
            fontSize:14,

            margin:50
          },


        },

              tooltips:cc.polarchart_tooltips,

              // layout: cc.piechart_layout,
              layout:{
                padding:10
              },
              responsive: false,
              title : chart4_title,
              legend:{
                display:false
              },
            }
          });
console.log('chart4',chart4_count_array_test);


          chart2_count_array_test=chart2_count_array_test.map(item=>arr[item-1]);
          this.chart5 = new Chart('canvas5', {
            type: 'polarArea',
            data:{

              labels:subcatlabels_small,
              datasets: [{
              //  datalabels : chart5_labels_test,
               labels : subcatlabels_small,
                data: chart2_count_array_test,
                backgroundColor: chart2_count_array_test.map(item => cc.polarArea_colors_col1[item-1])
              }],
            },
            options: {
              startAngle:4.8,

              plugins: {
                datalabels:{
                  display:false,
                },
                labels: {

                  render: 'label',
                  arc: false,
                  position: 'border',
                  fontSize: 12,
                 fontStyle: 'bold',
                fontColor: '#fff',
                }

                },


        scale: {

          ticks: {
            min:0,
            max:4,
            stepSize:1,
            maxTicksLimit: 9,
            display: false,
          },
          angleLines: {
            display: true,
           },

          pointLabels: {
            display: false,
            fontSize:14,

            margin:50
          },


        },

              tooltips:cc.polarchart_tooltips,

              // layout: cc.piechart_layout,
              layout:{
                padding:10
              },
              responsive: false,
              title : chart5_title,
              legend:{
                display:false
              },
            }
          });
// console.log('chart5',chart2_count_array_test_new);

          chart5_count_array_test=chart5_count_array_test.map(item=>arr[item-1]);
          this.chart6 = new Chart('canvas6', {
            type: 'polarArea',
            data:{

              labels:subcatlabels_small,
              datasets: [{
              //  datalabels : chart5_labels_test,
               labels : subcatlabels_small,
                data: chart5_count_array_test,
                backgroundColor: chart5_count_array_test.map(item => cc.polarArea_colors_col1[item-1])
              }],
            },
            options: {
              startAngle:4.8,

              plugins: {
                datalabels:{
                  display:false,
                },
                labels: {

                  render: 'label',
                  arc: false,
                  position: 'border',
                  fontSize: 12,
                 fontStyle: 'bold',
                fontColor: '#fff',
                }

                },


        scale: {

          ticks: {
            min:0,
            max:4,
            stepSize:1,
            maxTicksLimit: 9,
            display: false,
          },
          angleLines: {
            display: true,
           },

          pointLabels: {
            display: false,
            fontSize:14,

            margin:50
          },


        },

              tooltips:cc.polarchart_tooltips,

              // layout: cc.piechart_layout,
              layout:{
                padding:10
              },
              responsive: false,
              title : chart6_title,
              legend:{
                display:false
              },
            }
          });
 console.log('chart6',chart5_count_array_test);



        setInterval(() => {
          this.loading = false;
          this.chRef.markForCheck();
        }, 2000);
        res = null;
        },error =>{
          this.alertService.error(error);
        });
        data = null;
    },error => {
      this.alertService.error(error);
    });
  }

empty_objects(objects_arrays){
  for (var j=0; j<objects_arrays.length; j++){
    var props = Object.getOwnPropertyNames(objects_arrays[j]);
    for (var i = 0; i < props.length; i++) {
      delete objects_arrays[j][props[i]];
    }
  }
}
empty_array_of_arrays(arr_of_arr){
  for (var j=0; j<arr_of_arr.length; j++){
  arr_of_arr[j] = null;
  }
  arr_of_arr = null;
}
ngOnDestroy() {
  this.empty_array_of_arrays(this.subcategories);
  this.chart1 = null;
  this.chart2 = null;
  this.chart3 = null;
  this.chart4 = null;
  this.chart5 = null;
  this.chart6 = null;
  this.subcat_index = null;

  if(this.subscription1)
    this.subscription1.unsubscribe();
  if(this.subscription2)
    this.subscription2.unsubscribe();
}

  formatLabel(str, maxwidth){
    var sections = [];
    var words = str.split(" ");
    var temp = "";

    words.forEach(function(item, index){
        if(temp.length > 0)
        {
            var concat = temp + ' ' + item;

            if(concat.length > maxwidth){
                sections.push(temp);
                temp = "";
            }
            else{
                if(index == (words.length-1))
                {
                    sections.push(concat);
                    return;
                }
                else{
                    temp = concat;
                    return;
                }
            }
        }
        if(index == (words.length-1))
        {
            sections.push(item);
            return;
        }
        if(item.length < maxwidth) {
            temp = item;
        }
        else {
            sections.push(item);
        }
    });
    return sections;
}

  financeBtnClick(){
      this.router.navigateByUrl('/sdg/finance')
  }
  quesBtnClick(){
      this.router.navigateByUrl('/sdg/finance-quest')
  }
  dataBtnClick(){
      this.router.navigateByUrl('/sdg/finance-data')
  }
  reportBtnClick(){
      this.router.navigateByUrl('/sdg/finance-report')
  }

  exportBtnClick(){

        let doc = new jsPDF('landscape');

        let canvas = document.getElementsByTagName('canvas');
        for(var i=0;i<canvas.length;i++){
         let height = (297 * canvas[i].height)/canvas[i].width;
         let y = (210/2) - (height/2);
          doc.addImage(canvas[i].toDataURL("image/png"), "PNG",0,y,297,height);

          if (i > 0) {
        doc.setFillColor(35,149,97);  //green
        doc.rect(230, 90, 6, 6, 'F');
        var ade=this.translation['Adequate'];
        doc.text(ade,240,95);
        doc.setFillColor(171,217,214);  //blue
        doc.rect(230, 100, 6, 6, 'F');
        var ind=this.translation['In development'];
        doc.text(ind,240,105);
        doc.setFillColor(203,51,31);   //red
        doc.rect(230, 110, 6, 6, 'F');
        var inad=this.translation['Inadequate'];
        doc.text(inad,240,115);
        doc.setFillColor(59,61,62);    //black
        doc.rect(230, 120, 6, 6, 'F');
        var unk=this.translation['Unknown/No Data'];
        doc.text(unk,240,125);
       }
           if(i<(canvas.length-1))
            doc.addPage();
        }
    doc.save('Finance Report.pdf');
    }
}
