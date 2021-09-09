import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Chart } from 'chart.js';
import { error } from 'util';
import { SDGComponent, Result, ResultData, QuestionCategoryGroup, QuestionCategoryType, QuestionType } from '../../_models/index';
import { AlertService, SDGComponentService, ResultService } from '../../_services/index';
import { Observable } from 'rxjs/Observable';
import { Subscription } from 'rxjs/Subscription';
import { environment } from '../../../environments/environment';
import * as GlobalVariables from '../globals/globals';
import * as jsPDF from 'jspdf';
import * as $ from 'jquery';

var COMP = environment.component.resilience;
var cc = GlobalVariables.ChartConfig;

@Component({
  selector: 'app-resilience-report',
  templateUrl: './resilience-report.component.html',
  styleUrls: ['./resilience-report.component.css']
})
export class ResilienceReportComponent implements OnInit, OnDestroy {

  lang = 1;
  translation: any;
  loading = true;
  subscription1:Subscription;
  subscription2:Subscription;
  subcategories: String[] = [];
  subcat_index : Array<number>=[];
  chart1 = [];
  chart2 = [];
  chart3 = [];
  chart4 = [];
  chart5 = [];
  chart6 = [];
  chart7 = [];
  chart8 = [];
  chart9 = [];
  chart10 = [];
  chart11 = [];
  chart12 = [];


  constructor(private router: Router,
    private sdgComponentService: SDGComponentService,
    private alertService: AlertService,
    private resultService: ResultService,
    private chRef: ChangeDetectorRef
    ) { }

  ngOnInit() {
    $(".header_active").removeClass("header_active")
    $(".resilience-click").addClass("header_active")

    this.lang = GlobalVariables.findTranslationOptionsIndex(window);

    this.translation = GlobalVariables.option_translations[this.lang];
    this.subscription1 = this.sdgComponentService.getAll(COMP).subscribe(data => {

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

        this.resultService.getResultData(COMP).subscribe(res => {
          let qt_r14 = [];
          let qt_r15b = [];
          var qt_r13_labels_count = [0,0,0,0];
          var qt_r13_labels = [this.translation['yes'], this.translation['no'], this.translation['unknown'], this.translation['in development']];

          var qt_r13_labels_count_test = [];
          var qt_r13_labels_test = [this.translation['yes'], this.translation['no'], this.translation['unknown'], this.translation['in development']];



          var chart5_labels_count = [0,0,0,0];
          var chart5_labels = [this.translation['Adequate'], this.translation['In development'], this.translation['Inadequate'], this.translation['Unknown/No Data']];

          var chart5_labels_count_test = [];
          var chart5_labels_test = [this.translation['Adequate'], this.translation['In development'], this.translation['Inadequate'], this.translation['Unknown/No Data']];

          var chart6_labels_count = [0,0,0,0];
          var chart6_labels = [this.translation['yes'], this.translation['no'], this.translation['unknown'], this.translation['in development']];


          var chart6_labels_count_test = [];
          var chart6_labels_test = [this.translation['yes'], this.translation['no'], this.translation['unknown'], this.translation['in development']];

          var chart7_labels_count = [0,0,0,0];
          var chart7_labels = [this.translation['yes'], this.translation['no'], this.translation['unknown'], this.translation['in development']];


          var chart7_labels_count_test = [];
          var chart7_labels_test = [this.translation['yes'], this.translation['no'], this.translation['unknown'], this.translation['in development']];

          var chart8_labels_count = [0,0,0,0];
          var chart8_labels = [this.translation['yes'], this.translation['no'], this.translation['unknown'], this.translation['in development']];

          var chart8_labels_count_test = [];
          var chart8_labels_test = [this.translation['yes'], this.translation['no'], this.translation['unknown'], this.translation['in development']];


          var chart9_labels_count = [0,0,0,0];
          var chart9_labels = [this.translation['yes'], this.translation['no'], this.translation['unknown'], this.translation['in development']];

          var chart9_labels_count_test = [];


          var chart10_labels_count = [0,0,0,0];
          var chart10_labels = [this.translation['yes'], this.translation['no'], this.translation['unknown'], this.translation['in development']];

          var chart11_labels_count = [0,0,0,0];
          var chart11_labels = [this.translation['yes'], this.translation['no'], this.translation['unknown'], this.translation['in development']];

          var chart12_labels_count = [0,0,0,0];
          var chart12_labels = [this.translation['Adequate'], this.translation['In development'], this.translation['Inadequate'], this.translation['Unknown/No Data']];


          //count all labels number of occurence
          let r13_count=0;
          let qt_r11_labels_perc : Number[]=[];
          let qt_r12_labels_perc : Number[]=[];

          //go through each results elements
          for (i=0; i<res.length; i++){

var r=res[i];
            if(r.question_type_name=='r1'){
              console.log(r.sub_category,r.sub_category,r.value,r.question_category);
            }

            if(res[i].question_type_name=='r14')
              qt_r14[this.subcat_index[res[i].sub_category]] = parseInt(res[i].value);
            else if (res[i].question_type_name=='r15b_new')
              qt_r15b[this.subcat_index[res[i].sub_category]] = parseInt(res[i].value);
            else if (res[i].question_type_name=='r11')
              qt_r11_labels_perc[this.subcat_index[res[i].sub_category]] = parseFloat(res[i].value);
            else if (res[i].question_type_name=='r12')
              qt_r12_labels_perc[this.subcat_index[res[i].sub_category]] = parseFloat(res[i].value);



            else if (res[i].question_category_type_name=='r13')
            {
              if(res[i].value==="Yes"){

                qt_r13_labels_count_test.push(res[i]['value_weight']);


              }
              else if(res[i].value==="No"){
                qt_r13_labels_count_test.push(res[i]['value_weight']);

              }
              else if(res[i].value==="Unknown"){
                qt_r13_labels_count_test.push(res[i]['value_weight']);

              }
              else if(res[i].value==="In development"){
                qt_r13_labels_count_test.push(res[i]['value_weight']);

              }
            }



            // else if (res[i].question_category_type_name=='r1')
            // {
            //  if(res[i].value==="Yes"){
            //    chart5_labels_count_test.push(res[i]['value_weight']);

            //  }
            //  else if(res[i].value==="No"){
            //    chart5_labels_count_test.push(res[i]['value_weight']);
            //  }
            //  else if(res[i].value==="Unknown"){
            //    chart5_labels_count_test.push(res[i]['value_weight']);
            //  }
            //  else if(res[i].value==="In development"){
            //    chart5_labels_count_test.push(res[i]['value_weight']);
            //                }

            //  }
                                          //r1
if (r.question_category==379 && res[i].question_type_name=='r1' )
{
  if(r.value=="Yes"){
    chart5_labels_count_test[0]=r.value_weight;;

  }
  if(r.value=="No"){
    chart5_labels_count_test[0]=r.value_weight;;
  }
  if(r.value=="Unknown"){
    chart5_labels_count_test[0]=r.value_weight;;
  }
  if(r.value=="In development"){
    chart5_labels_count_test[0]=r.value_weight;;
   }

}

if (r.question_category==394  && res[i].question_type_name=='r1' )
{
 if(r.value=="Yes"){
  chart5_labels_count_test[1]=r.value_weight;

}
if(r.value=="No"){
  chart5_labels_count_test[1]=r.value_weight;
}
if(r.value=="Unknown"){
  chart5_labels_count_test[1]=r.value_weight;
}
if(r.value=="In development"){
  chart5_labels_count_test[1]=r.value_weight;
 }
}

if (r.question_category==409  && res[i].question_type_name=='r1' )
{
  if(r.value=="Yes"){
    chart5_labels_count_test[2]=r.value_weight;

  }
  if(r.value=="No"){
    chart5_labels_count_test[2]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart5_labels_count_test[2]=r.value_weight;
  }
  if(r.value=="In development"){
    chart5_labels_count_test[2]=r.value_weight;
   }
}

if (r.question_category==424  && res[i].question_type_name=='r1' )
{
  if(r.value=="Yes"){
    chart5_labels_count_test[3]=r.value_weight;

  }
  if(r.value=="No"){
    chart5_labels_count_test[3]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart5_labels_count_test[3]=r.value_weight;
  }
  if(r.value=="In development"){
    chart5_labels_count_test[3]=r.value_weight;
   }
}
if (r.question_category==439  && res[i].question_type_name=='r1' )
{
  if(r.value=="Yes"){
    chart5_labels_count_test[4]=r.value_weight;

  }
  if(r.value=="No"){
    chart5_labels_count_test[4]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart5_labels_count_test[4]=r.value_weight;
  }
  if(r.value=="In development"){
    chart5_labels_count_test[4]=r.value_weight;
   }
}
if (r.question_category==454  && res[i].question_type_name=='r1' )
{
  if(r.value=="Yes"){
    chart5_labels_count_test[5]=r.value_weight;

  }
  if(r.value=="No"){
    chart5_labels_count_test[5]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart5_labels_count_test[5]=r.value_weight;
  }
  if(r.value=="In development"){
    chart5_labels_count_test[5]=r.value_weight;
   }
}

if (r.question_category==469  && res[i].question_type_name=='r1' )
{
  if(r.value=="Yes"){
    chart5_labels_count_test[6]=r.value_weight;

  }
  if(r.value=="No"){
    chart5_labels_count_test[6]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart5_labels_count_test[6]=r.value_weight;
  }
  if(r.value=="In development"){
    chart5_labels_count_test[6]=r.value_weight;
   }

}

if (r.question_category==484  && res[i].question_type_name=='r1' )
{
  if(r.value=="Yes"){
    chart5_labels_count_test[7]=r.value_weight;

  }
  if(r.value=="No"){
    chart5_labels_count_test[7]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart5_labels_count_test[7]=r.value_weight;
  }
  if(r.value=="In development"){
    chart5_labels_count_test[7]=r.value_weight;
   }
}

if (r.question_category==499  && res[i].question_type_name=='r1' )
{
  if(r.value=="Yes"){
    chart5_labels_count_test[8]=r.value_weight;

  }
  if(r.value=="No"){
    chart5_labels_count_test[8]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart5_labels_count_test[8]=r.value_weight;
  }
  if(r.value=="In development"){
    chart5_labels_count_test[8]=r.value_weight;
   }
}
              


            // else if (res[i].question_category_type_name=='r2')
            // {
            //  if(res[i].value==="Yes"){
            //   chart6_labels_count_test.push(res[i]['value_weight']);

            // }
            // else if(res[i].value==="No"){
            //   chart6_labels_count_test.push(res[i]['value_weight']);
            // }
            // else if(res[i].value==="Unknown"){
            //   chart6_labels_count_test.push(res[i]['value_weight']);
            // }
            // else if(res[i].value==="In development"){
            //   chart6_labels_count_test.push(res[i]['value_weight']);
            //               }

            // }
            //r2
if (r.question_category==380 && res[i].question_type_name=='r2' )
{
  if(r.value=="Yes"){
    chart6_labels_count_test[0]=r.value_weight;;

  }
  if(r.value=="No"){
    chart6_labels_count_test[0]=r.value_weight;;
  }
  if(r.value=="Unknown"){
    chart6_labels_count_test[0]=r.value_weight;;
  }
  if(r.value=="In development"){
    chart6_labels_count_test[0]=r.value_weight;;
   }

}

if (r.question_category==395  && res[i].question_type_name=='r2' )
{
 if(r.value=="Yes"){
  chart6_labels_count_test[1]=r.value_weight;

}
if(r.value=="No"){
  chart6_labels_count_test[1]=r.value_weight;
}
if(r.value=="Unknown"){
  chart6_labels_count_test[1]=r.value_weight;
}
if(r.value=="In development"){
  chart6_labels_count_test[1]=r.value_weight;
 }
}

if (r.question_category==410  && res[i].question_type_name=='r2' )
{
  if(r.value=="Yes"){
    chart6_labels_count_test[2]=r.value_weight;

  }
  if(r.value=="No"){
    chart6_labels_count_test[2]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart6_labels_count_test[2]=r.value_weight;
  }
  if(r.value=="In development"){
    chart6_labels_count_test[2]=r.value_weight;
   }
}

if (r.question_category==425  && res[i].question_type_name=='r2' )
{
  if(r.value=="Yes"){
    chart6_labels_count_test[3]=r.value_weight;

  }
  if(r.value=="No"){
    chart6_labels_count_test[3]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart6_labels_count_test[3]=r.value_weight;
  }
  if(r.value=="In development"){
    chart6_labels_count_test[3]=r.value_weight;
   }
}
if (r.question_category==440  && res[i].question_type_name=='r2' )
{
  if(r.value=="Yes"){
    chart6_labels_count_test[4]=r.value_weight;

  }
  if(r.value=="No"){
    chart6_labels_count_test[4]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart6_labels_count_test[4]=r.value_weight;
  }
  if(r.value=="In development"){
    chart6_labels_count_test[4]=r.value_weight;
   }
}
if (r.question_category==455  && res[i].question_type_name=='r2' )
{
  if(r.value=="Yes"){
    chart6_labels_count_test[5]=r.value_weight;

  }
  if(r.value=="No"){
    chart6_labels_count_test[5]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart6_labels_count_test[5]=r.value_weight;
  }
  if(r.value=="In development"){
    chart6_labels_count_test[5]=r.value_weight;
   }
}

if (r.question_category==470  && res[i].question_type_name=='r2' )
{
  if(r.value=="Yes"){
    chart6_labels_count_test[6]=r.value_weight;

  }
  if(r.value=="No"){
    chart6_labels_count_test[6]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart6_labels_count_test[6]=r.value_weight;
  }
  if(r.value=="In development"){
    chart6_labels_count_test[6]=r.value_weight;
   }

}

if (r.question_category==485  && res[i].question_type_name=='r2' )
{
  if(r.value=="Yes"){
    chart6_labels_count_test[7]=r.value_weight;

  }
  if(r.value=="No"){
    chart6_labels_count_test[7]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart6_labels_count_test[7]=r.value_weight;
  }
  if(r.value=="In development"){
    chart6_labels_count_test[7]=r.value_weight;
   }
}

if (r.question_category==500  && res[i].question_type_name=='r2' )
{
  if(r.value=="Yes"){
    chart6_labels_count_test[8]=r.value_weight;

  }
  if(r.value=="No"){
    chart6_labels_count_test[8]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart6_labels_count_test[8]=r.value_weight;
  }
  if(r.value=="In development"){
    chart6_labels_count_test[8]=r.value_weight;
   }
}





            // else if (res[i].question_category_type_name=='r3')
            // {

            // if(res[i].value==="Yes"){
            //   chart7_labels_count_test.push(res[i]['value_weight']);

            // }
            // else if(res[i].value==="No"){
            //   chart7_labels_count_test.push(res[i]['value_weight']);
            // }
            // else if(res[i].value==="Unknown"){
            //   chart7_labels_count_test.push(res[i]['value_weight']);
            // }
            // else if(res[i].value==="In development"){
            //   chart7_labels_count_test.push(res[i]['value_weight']);
            //               }

            // }


            //r3
if (r.question_category==381 && res[i].question_type_name=='r3' )
{
  if(r.value=="Yes"){
    chart7_labels_count_test[0]=r.value_weight;;

  }
  if(r.value=="No"){
    chart7_labels_count_test[0]=r.value_weight;;
  }
  if(r.value=="Unknown"){
    chart7_labels_count_test[0]=r.value_weight;;
  }
  if(r.value=="In development"){
    chart7_labels_count_test[0]=r.value_weight;;
   }

}

if (r.question_category==396  && res[i].question_type_name=='r3' )
{
 if(r.value=="Yes"){
  chart7_labels_count_test[1]=r.value_weight;

}
if(r.value=="No"){
  chart7_labels_count_test[1]=r.value_weight;
}
if(r.value=="Unknown"){
  chart7_labels_count_test[1]=r.value_weight;
}
if(r.value=="In development"){
  chart7_labels_count_test[1]=r.value_weight;
 }
}

if (r.question_category==411  && res[i].question_type_name=='r3' )
{
  if(r.value=="Yes"){
    chart7_labels_count_test[2]=r.value_weight;

  }
  if(r.value=="No"){
    chart7_labels_count_test[2]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart7_labels_count_test[2]=r.value_weight;
  }
  if(r.value=="In development"){
    chart7_labels_count_test[2]=r.value_weight;
   }
}

if (r.question_category==426  && res[i].question_type_name=='r3' )
{
  if(r.value=="Yes"){
    chart7_labels_count_test[3]=r.value_weight;

  }
  if(r.value=="No"){
    chart7_labels_count_test[3]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart7_labels_count_test[3]=r.value_weight;
  }
  if(r.value=="In development"){
    chart7_labels_count_test[3]=r.value_weight;
   }
}
if (r.question_category==441  && res[i].question_type_name=='r3' )
{
  if(r.value=="Yes"){
    chart7_labels_count_test[4]=r.value_weight;

  }
  if(r.value=="No"){
    chart7_labels_count_test[4]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart7_labels_count_test[4]=r.value_weight;
  }
  if(r.value=="In development"){
    chart7_labels_count_test[4]=r.value_weight;
   }
}
if (r.question_category==456  && res[i].question_type_name=='r3' )
{
  if(r.value=="Yes"){
    chart7_labels_count_test[5]=r.value_weight;

  }
  if(r.value=="No"){
    chart7_labels_count_test[5]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart7_labels_count_test[5]=r.value_weight;
  }
  if(r.value=="In development"){
    chart7_labels_count_test[5]=r.value_weight;
   }
}

if (r.question_category==471  && res[i].question_type_name=='r3' )
{
  if(r.value=="Yes"){
    chart7_labels_count_test[6]=r.value_weight;

  }
  if(r.value=="No"){
    chart7_labels_count_test[6]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart7_labels_count_test[6]=r.value_weight;
  }
  if(r.value=="In development"){
    chart7_labels_count_test[6]=r.value_weight;
   }

}

if (r.question_category==486  && res[i].question_type_name=='r3' )
{
  if(r.value=="Yes"){
    chart7_labels_count_test[7]=r.value_weight;

  }
  if(r.value=="No"){
    chart7_labels_count_test[7]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart7_labels_count_test[7]=r.value_weight;
  }
  if(r.value=="In development"){
    chart7_labels_count_test[7]=r.value_weight;
   }
}

if (r.question_category==501  && res[i].question_type_name=='r3' )
{
  if(r.value=="Yes"){
    chart7_labels_count_test[8]=r.value_weight;

  }
  if(r.value=="No"){
    chart7_labels_count_test[8]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart7_labels_count_test[8]=r.value_weight;
  }
  if(r.value=="In development"){
    chart7_labels_count_test[8]=r.value_weight;
   }
}

            // else if (res[i].question_category_type_name=='r4')
            // {
            //   if(res[i].value==="Yes"){
            //     chart8_labels_count_test.push(res[i]['value_weight']);

            //   }
            //   else if(res[i].value==="No"){
            //     chart8_labels_count_test.push(res[i]['value_weight']);
            //   }
            //   else if(res[i].value==="Unknown"){
            //     chart8_labels_count_test.push(res[i]['value_weight']);
            //   }
            //   else if(res[i].value==="In development"){
            //     chart8_labels_count_test.push(res[i]['value_weight']);
            //                 }



            // }


              //r4


              if (r.question_category==382 && res[i].question_type_name=='r4' )
{
  if(r.value=="Yes"){
    chart8_labels_count_test[0]=r.value_weight;;

  }
  if(r.value=="No"){
    chart8_labels_count_test[0]=r.value_weight;;
  }
  if(r.value=="Unknown"){
    chart8_labels_count_test[0]=r.value_weight;;
  }
  if(r.value=="In development"){
    chart8_labels_count_test[0]=r.value_weight;;
   }

}

if (r.question_category==397  && res[i].question_type_name=='r4' )
{
 if(r.value=="Yes"){
  chart8_labels_count_test[1]=r.value_weight;

}
if(r.value=="No"){
  chart8_labels_count_test[1]=r.value_weight;
}
if(r.value=="Unknown"){
  chart8_labels_count_test[1]=r.value_weight;
}
if(r.value=="In development"){
  chart8_labels_count_test[1]=r.value_weight;
 }
}

if (r.question_category==412  && res[i].question_type_name=='r4' )
{
  if(r.value=="Yes"){
    chart8_labels_count_test[2]=r.value_weight;

  }
  if(r.value=="No"){
    chart8_labels_count_test[2]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart8_labels_count_test[2]=r.value_weight;
  }
  if(r.value=="In development"){
    chart8_labels_count_test[2]=r.value_weight;
   }
}

if (r.question_category==427  && res[i].question_type_name=='r4' )
{
  if(r.value=="Yes"){
    chart8_labels_count_test[3]=r.value_weight;

  }
  if(r.value=="No"){
    chart8_labels_count_test[3]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart8_labels_count_test[3]=r.value_weight;
  }
  if(r.value=="In development"){
    chart8_labels_count_test[3]=r.value_weight;
   }
}
if (r.question_category==442  && res[i].question_type_name=='r4' )
{
  if(r.value=="Yes"){
    chart8_labels_count_test[4]=r.value_weight;

  }
  if(r.value=="No"){
    chart8_labels_count_test[4]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart8_labels_count_test[4]=r.value_weight;
  }
  if(r.value=="In development"){
    chart8_labels_count_test[4]=r.value_weight;
   }
}
if (r.question_category==457  && res[i].question_type_name=='r4' )
{
  if(r.value=="Yes"){
    chart8_labels_count_test[5]=r.value_weight;

  }
  if(r.value=="No"){
    chart8_labels_count_test[5]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart8_labels_count_test[5]=r.value_weight;
  }
  if(r.value=="In development"){
    chart8_labels_count_test[5]=r.value_weight;
   }
}

if (r.question_category==472  && res[i].question_type_name=='r4' )
{
  if(r.value=="Yes"){
    chart8_labels_count_test[6]=r.value_weight;

  }
  if(r.value=="No"){
    chart8_labels_count_test[6]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart8_labels_count_test[6]=r.value_weight;
  }
  if(r.value=="In development"){
    chart8_labels_count_test[6]=r.value_weight;
   }

}

if (r.question_category==487  && res[i].question_type_name=='r4' )
{
  if(r.value=="Yes"){
    chart8_labels_count_test[7]=r.value_weight;

  }
  if(r.value=="No"){
    chart8_labels_count_test[7]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart8_labels_count_test[7]=r.value_weight;
  }
  if(r.value=="In development"){
    chart8_labels_count_test[7]=r.value_weight;
   }
}

if (r.question_category==502  && res[i].question_type_name=='r4' )
{
  if(r.value=="Yes"){
    chart8_labels_count_test[8]=r.value_weight;

  }
  if(r.value=="No"){
    chart8_labels_count_test[8]=r.value_weight;
  }
  if(r.value=="Unknown"){
    chart8_labels_count_test[8]=r.value_weight;
  }
  if(r.value=="In development"){
    chart8_labels_count_test[8]=r.value_weight;
   }
}


            
            // else if (res[i].question_category_type_name=='r8')
            // {
            //   if(res[i].value==="Yes"){
            //     chart9_labels_count_test.push(res[i]['value_weight']);

            //   }
            //   else if(res[i].value==="No"){
            //     chart9_labels_count_test.push(res[i]['value_weight']);
            //   }
            //   else if(res[i].value==="Unknown"){
            //     chart9_labels_count_test.push(res[i]['value_weight']);
            //   }
            //   else if(res[i].value==="In development"){
            //     chart9_labels_count_test.push(res[i]['value_weight']);
            //                 }

            // }



            //r8
//r8
if (r.question_category==386 && res[i].question_type_name=='r8' )
            {
              if(r.value=="Yes"){
                chart9_labels_count_test[0]=r.value_weight;;
  
              }
              if(r.value=="No"){
                chart9_labels_count_test[0]=r.value_weight;;
              }
              if(r.value=="Unknown"){
                chart9_labels_count_test[0]=r.value_weight;;
              }
              if(r.value=="In development"){
                chart9_labels_count_test[0]=r.value_weight;;
               }
  
            }

            if (r.question_category==401  && res[i].question_type_name=='r8' )
            {
             if(r.value=="Yes"){
              chart9_labels_count_test[1]=r.value_weight;

            }
            if(r.value=="No"){
              chart9_labels_count_test[1]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart9_labels_count_test[1]=r.value_weight;
            }
            if(r.value=="In development"){
              chart9_labels_count_test[1]=r.value_weight;
             }
            }

            if (r.question_category==416  && res[i].question_type_name=='r8' )
            {
              if(r.value=="Yes"){
                chart9_labels_count_test[2]=r.value_weight;
  
              }
              if(r.value=="No"){
                chart9_labels_count_test[2]=r.value_weight;
              }
              if(r.value=="Unknown"){
                chart9_labels_count_test[2]=r.value_weight;
              }
              if(r.value=="In development"){
                chart9_labels_count_test[2]=r.value_weight;
               }
            }

            if (r.question_category==431  && res[i].question_type_name=='r8' )
            {
              if(r.value=="Yes"){
                chart9_labels_count_test[3]=r.value_weight;
  
              }
              if(r.value=="No"){
                chart9_labels_count_test[3]=r.value_weight;
              }
              if(r.value=="Unknown"){
                chart9_labels_count_test[3]=r.value_weight;
              }
              if(r.value=="In development"){
                chart9_labels_count_test[3]=r.value_weight;
               }
            }
            if (r.question_category==446  && res[i].question_type_name=='r8' )
            {
              if(r.value=="Yes"){
                chart9_labels_count_test[4]=r.value_weight;
  
              }
              if(r.value=="No"){
                chart9_labels_count_test[4]=r.value_weight;
              }
              if(r.value=="Unknown"){
                chart9_labels_count_test[4]=r.value_weight;
              }
              if(r.value=="In development"){
                chart9_labels_count_test[4]=r.value_weight;
               }
            }
            if (r.question_category==461  && res[i].question_type_name=='r8' )
            {
              if(r.value=="Yes"){
                chart9_labels_count_test[5]=r.value_weight;
  
              }
              if(r.value=="No"){
                chart9_labels_count_test[5]=r.value_weight;
              }
              if(r.value=="Unknown"){
                chart9_labels_count_test[5]=r.value_weight;
              }
              if(r.value=="In development"){
                chart9_labels_count_test[5]=r.value_weight;
               }
            }

            if (r.question_category==476  && res[i].question_type_name=='r8' )
            {
              if(r.value=="Yes"){
                chart9_labels_count_test[6]=r.value_weight;
  
              }
              if(r.value=="No"){
                chart9_labels_count_test[6]=r.value_weight;
              }
              if(r.value=="Unknown"){
                chart9_labels_count_test[6]=r.value_weight;
              }
              if(r.value=="In development"){
                chart9_labels_count_test[6]=r.value_weight;
               }
  
            }

            if (r.question_category==491  && res[i].question_type_name=='r8' )
            {
              if(r.value=="Yes"){
                chart9_labels_count_test[7]=r.value_weight;
  
              }
              if(r.value=="No"){
                chart9_labels_count_test[7]=r.value_weight;
              }
              if(r.value=="Unknown"){
                chart9_labels_count_test[7]=r.value_weight;
              }
              if(r.value=="In development"){
                chart9_labels_count_test[7]=r.value_weight;
               }
            }

            if (r.question_category==506  && res[i].question_type_name=='r8' )
            {
              if(r.value=="Yes"){
                chart9_labels_count_test[8]=r.value_weight;
  
              }
              if(r.value=="No"){
                chart9_labels_count_test[8]=r.value_weight;
              }
              if(r.value=="Unknown"){
                chart9_labels_count_test[8]=r.value_weight;
              }
              if(r.value=="In development"){
                chart9_labels_count_test[8]=r.value_weight;
               }
            }

            else if (res[i].question_category_type_name=='r9')
            {
            	var weight_index = res[i]['value_weight']-1;
              chart10_labels_count[weight_index]+=1;
            }
            else if (res[i].question_category_type_name=='r10')
            {
            	var weight_index = res[i]['value_weight']-1;
              chart11_labels_count[weight_index]+=1;
            }
           }

          //convert this count array into percentage array to show in pie chart
          for (var i=0; i< qt_r13_labels_count.length; i++)
            qt_r13_labels_count[i]= +((qt_r13_labels_count[i]/9)*100).toFixed(0);

          for (var i=0; i< chart5_labels_count.length; i++)
            chart5_labels_count[i]= +((chart5_labels_count[i])).toFixed(0);


          for (var i=0; i< chart5_labels_count.length; i++)
            chart6_labels_count[i]= +((chart6_labels_count[i]/9)*100).toFixed(0);

          for (var i=0; i< chart5_labels_count.length; i++)
            chart7_labels_count[i]= +((chart7_labels_count[i]/9)*100).toFixed(0);

          for (var i=0; i< chart5_labels_count.length; i++)
            chart8_labels_count[i]= +((chart8_labels_count[i]/9)*100).toFixed(0);

          for (var i=0; i< chart5_labels_count.length; i++)
            chart9_labels_count[i]= +((chart9_labels_count[i]/9)*100).toFixed(0);

          for (var i=0; i< chart5_labels_count.length; i++)
            chart10_labels_count[i]= +((chart10_labels_count[i]/9)*100).toFixed(0);

          for (var i=0; i< chart5_labels_count.length; i++)
            chart11_labels_count[i]= +((chart11_labels_count[i]/9)*100).toFixed(0);

          for (var i=0; i< chart5_labels_count.length; i++)
            chart12_labels_count[i]= +((chart12_labels_count[i]/9)*100).toFixed(0);

          var step = 1, max = 0, residue_factor, datalabel_fontsize, extra, extra_steps;
          for(var i=0; i<qt_r14.length; i++){
            if(qt_r14[i] > max)
              max = qt_r14[i];
          }
          for(var i=0; i<qt_r15b.length; i++){
            if(qt_r15b[i] > max)
              max = qt_r15b[i];
          }
          if(max<10)       {residue_factor = 1;datalabel_fontsize = 12;}
          else if(max<100) {residue_factor = 10;datalabel_fontsize = 12;}
          else if(max<1000) {residue_factor = 100;datalabel_fontsize = 11;}
          else if(max<10000) {residue_factor = 1000;datalabel_fontsize = 10;}
          else if(max>=10000) {residue_factor = 10000;datalabel_fontsize = 9;}
          extra = max % residue_factor;
          max = max - extra;
          step = max / 5;
          extra_steps = Math.ceil(extra / step);
          if (extra > 0)
            max += step * extra_steps;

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
              var chart7_title = Object.assign({}, cc.chart_title);
              var chart8_title = Object.assign({}, cc.chart_title);
              var chart9_title = Object.assign({}, cc.chart_title);
              var chart10_title = Object.assign({}, cc.chart_title);
              var chart11_title = Object.assign({}, cc.chart_title);
              var chart12_title = Object.assign({}, cc.chart_title);


              chart1_title.text = [...this.translation['Predicted economic loss and funds allocated to address']];
              chart2_title.text = [...this.translation['Protection plans implemented for critical']];
              chart3_title.text = [...this.translation['Proportion of critical public infrastructure located in']]
              chart4_title.text = [...this.translation['Proportion of critical public infrastructure with hazard, risk and']]
              chart5_title.text = [...this.translation['National DRR strategies adopted in line ']]
              chart6_title.text = [...this.translation['Integration of climate change adaptation into ']]
              chart7_title.text = [...this.translation['National funding mechanisms for DRR strategies for SDG 6 indicators']]
              chart8_title.text = [...this.translation['Independent reviews of the implementation of DRR']]
              chart9_title.text = [...this.translation['Hazard and risk data accessible and available to the public']]
              chart10_title.text = [...this.translation['Status of policies and mechanisms to make hazard and ']]
              chart11_title.text = [...this.translation['Programmes to enhance awareness on water-related disaster risks for SDG 6']]
              chart12_title.text = [...this.translation['Status of funding for post-disaster infrastructure rehabilitation for SDG 6']]


              // console.log('========1',chart5_title.text);
              // console.log('========2',chart6_title.text);
              // console.log('========3',chart7_title.text);
              // console.log('========4',chart8_title.text);
              // console.log('========5',chart9_title.text);
              // console.log('========6',chart1_title.text);




              this.chart1 = new Chart('canvas1', {
                type: 'bar',
                data:{

                  labels: subcatlabels_small,
                  datasets: [{
                    label: this.translation['Predicted economic loss'],
                    data: qt_r14,
                    borderWidth: 1,
                    backgroundColor: cc.barchart_colors1[1],
                    datalabels : cc.usd_datalabels
                  },
                  {
                    label: this.translation['Funds allocated for post-disaster infrastructure reconstruction'],
                    data: qt_r15b,
                    borderWidth: 1,
                    backgroundColor: cc.barchart_colors[1],
                    datalabels : cc.usd_datalabels
                  }]
                },
                options: {
                  plugins: {
                    labels: {
                      render: () => {}
                    }
                  },
                  tooltips: {
                    enabled: true,
                    mode: 'single',
                    callbacks: {
                      label: function(tooltipItems, data) {
                        var l = '';
                        if(tooltipItems.datasetIndex == 0)
                          l = 'predicted economic loss';
                        else
                          l = 'funding allocated';
                        l = l + ': ' + data.datasets[tooltipItems.datasetIndex].data[tooltipItems.index] + ' (000,000 USD)';
                        return l;
                      }
                    }
                  },
                  layout: cc.barchart_layout,
                  responsive: false,
                  title : chart1_title,
                  legend: cc.barchart_legend_bottom,
                  scales: {
                    xAxes: [{
                        categoryPercentage: 0.8,
                        barPercentage: 0.9,
                        display: true,
                        ticks: {
                          fontSize: 18,
                          autoSkip: false
                        },
                        scaleLabel: {
                            fontSize: 20,
                            display: true,
                            labelString: this.translation['SDG 6 indicator']
                        },
                    }],
                    yAxes: [{
                      display: true,
                      ticks: {
                        fontSize: 18,
                        beginAtZero:true,
                        callback: function(value, index, values) {
                          return '$' + value;
                        },
                        min:0,
                        step: step,
                        max:max
                      },
                      scaleLabel: {
                          fontSize: 20,
                          display: true,
                          labelString: '(\'000,000 USD)'
                      }
                    }]
                  },
                }
              });



           let arr=[4,2,1,3];
            qt_r13_labels_count_test=qt_r13_labels_count_test.map(item=>arr[item-1]);
              this.chart2 = new Chart('canvas2', {
                type: 'polarArea',
                data:{

                  labels:subcatlabels_small,
                  datasets: [{
                  //  datalabels : chart5_labels_test,
                   labels : subcatlabels_small,
                    data: qt_r13_labels_count_test,
                    backgroundColor: qt_r13_labels_count_test.map(item => cc.polarArea_colors_col1[item-1])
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
                  title : chart2_title,
                  legend:{
                    display:false
                  },
                }
              });
              // translating the legends
                cc.scales_y_percent_x_sdg6.xAxes[0].scaleLabel.labelString = this.translation[cc.scales_y_percent_x_sdg6.xAxes[0].scaleLabel.labelString]

              this.chart4 = new Chart('canvas4', {
                type: 'polarArea',
                data:{
                  labels: subcatlabels_small,
                  datasets: [{
                    label: 'Percentage',
                    data: qt_r12_labels_perc,
                    borderWidth: 1,
                    backgroundColor: cc.barchart_colors[0],
                    datalabels : cc.percentage_datalabels_small_white
                  }]
                },
                options: {
                  tooltips: cc.barchart_tooltips,
                  layout: cc.barchart_layout,
                  responsive: false,
                  title : chart4_title,
                }
              });
              
              chart5_labels_count_test=chart5_labels_count_test.map(item=>arr[item-1]);
              this.chart5 = new Chart('canvas5', {
                type: 'polarArea',
                data:{

                  labels:subcatlabels_small,
                  datasets: [{
                  //  datalabels : chart5_labels_test,
                   labels : subcatlabels_small,
                    data: chart5_labels_count_test,
                    backgroundColor: chart5_labels_count_test.map(item => cc.polarArea_colors_col1[item-1])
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
 console.log('chart5',chart5_labels_count_test);

              chart6_labels_count_test=chart6_labels_count_test.map(item=>arr[item-1]);
              this.chart6 = new Chart('canvas6', {
                type: 'polarArea',
                data:{

                  labels:subcatlabels_small,
                  datasets: [{
                   labels : subcatlabels_small,
                    data: chart6_labels_count_test,
                    backgroundColor: chart6_labels_count_test.map(item => cc.polarArea_colors_col1[item-1])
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
 console.log('chart6',chart6_labels_count_test);


              chart7_labels_count_test=chart7_labels_count_test.map(item=>arr[item-1]);
              this.chart7 = new Chart('canvas7', {
                type: 'polarArea',
                data:{

                  labels:subcatlabels_small,
                  datasets: [{
                  //  datalabels : chart5_labels_test,
                   labels : subcatlabels_small,
                    data: chart7_labels_count_test,
                    backgroundColor: chart7_labels_count_test.map(item => cc.polarArea_colors_col1[item-1])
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
                  title : chart7_title,
                  legend:{
                    display:false
                  },
                }
              });
// console.log('chart7',chart7_labels_count_test_new);
            
              chart8_labels_count_test=chart8_labels_count_test.map(item=>arr[item-1]);
              this.chart8 = new Chart('canvas8', {
                type: 'polarArea',
                data:{

                  labels:subcatlabels_small,
                  datasets: [{
                  //  datalabels : chart5_labels_test,
                   labels : subcatlabels_small,
                    data: chart8_labels_count_test,
                    backgroundColor: chart8_labels_count_test.map(item => cc.polarArea_colors_col1[item-1])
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
                  title : chart8_title,
                  legend:{
                    display:false
                  },
                }
              });
 console.log('chart8',chart8_labels_count_test);

              chart9_labels_count_test=chart9_labels_count_test.map(item=>arr[item-1]);
              this.chart9 = new Chart('canvas9', {
                type: 'polarArea',
                data:{

                  labels:subcatlabels_small,
                  datasets: [{
                  //  datalabels : chart5_labels_test,
                   labels : subcatlabels_small,
                    data: chart9_labels_count_test,
                    backgroundColor: chart9_labels_count_test.map(item => cc.polarArea_colors_col1[item-1])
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
                  title : chart9_title,
                  legend:{
                    display:false
                  },
                }
              });

 console.log('chart9',chart9_labels_count_test);



              setInterval(() => {
                this.loading = false;
                this.chRef.markForCheck();
              }, 2000);
            res = null;
            },error =>{
              this.alertService.error(error);
            });
            data = null;
},
error => {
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

  resourcesBtnClick(){
    this.router.navigateByUrl('/sdg/resilience')
  }
  quesBtnClick(){
    this.router.navigateByUrl('/sdg/resilience-quest')
  }
  dataBtnClick(){
    this.router.navigateByUrl('/sdg/resilience-data')
  }
  reportBtnClick(){
    this.router.navigateByUrl('/sdg/resilience-report')
  }

exportBtnClick(){

      let doc = new jsPDF('landscape');
      let canvas = document.getElementsByTagName('canvas');
      for(var i=0;i<canvas.length;i++){
       let height = (297 * canvas[i].height)/canvas[i].width;
       let y = (210/2) - (height/2);
       doc.addImage(canvas[i].toDataURL("image/png"), "PNG",0,y,297,height);
       doc.setPage(2);  //specific pages
         doc.setPage(3);
         doc.setPage(4);
         doc.setPage(5);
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
       if(i<(canvas.length-1))
          doc.addPage();
      }
  doc.save('Resilience Report.pdf');
}
}

