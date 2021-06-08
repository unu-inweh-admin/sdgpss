import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Chart } from 'chart.js';
import 'chartjs-plugin-datalabels';
import { ResultService, AlertService } from '../../_services/index';
import { environment } from '../../../environments/environment';
import * as GlobalVariables from '../globals/globals';
import * as jsPDF from 'jspdf';
import { Subscription } from 'rxjs/Subscription';
import * as $ from 'jquery';
import { debug } from 'util';

var COMP = environment.component.policy;
var cc = GlobalVariables.ChartConfig;

@Component({
  selector: 'app-policy-report',
  templateUrl: './policy-report.component.html',
  styleUrls: ['./policy-report.component.css']
})

export class PolicyReportComponent implements OnInit, OnDestroy {

  lang = 1;
  translation: any;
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
  loading = true;
  subscription1:Subscription;
  subscription2:Subscription;

  constructor(private router: Router,
    private alertService: AlertService,
    private result: ResultService,
    private chRef: ChangeDetectorRef
    ) { }

  ngOnInit() {
    $(".header_active").removeClass("header_active")
    $(".policy-click").addClass("header_active")

    this.lang = GlobalVariables.findTranslationOptionsIndex(window);

    this.translation = GlobalVariables.option_translations[this.lang];

    this.result.getAll(COMP).subscribe(results => {
        var chart1_pie_legend_values = [this.translation['yes'], this.translation['no'], this.translation['Unknown']];
        var chart1_pie_values = [0,0,0];
        var chart2_pie_legend_values = [this.translation['very important'], this.translation['somewhat important'], this.translation['not important'], this.translation['Unknown']];
        var chart2_pie_values = [0,0,0,0];
        var chart3_pie_legend_values = [this.translation['yes'], this.translation['no'], this.translation['Unknown'], this.translation['In development']];
        var chart3_pie_values = [0,0,0,0];
        var chart4_pie_legend_values = [this.translation['very high'], this.translation['significant'], this.translation['low'], this.translation['none'],
         this.translation['informal only']];
        var chart1_count_array_test=[];
        var chart2_count_array_test=[];
        var chart3_count_array_test=[];
        var chart4_count_array_test=[];
        var chart5_count_array_test=[];
        var chart6_count_array_test=[];
        var chart7_count_array_test=[];
        var chart8_count_array_test=[];
        var chart4_pie_values = [0,0,0,0,0];

        var chart5_results = [];

        var chart9_results = [];

        var chart6_pie_legend_values = [this.translation['adequate'],this.translation['inadequate'], this.translation['In development'],this.translation['none']];
        var chart6_pie_values = [0,0,0,0];

        var chart7_quest_type_array = [...this.translation['chart7_label_policy_component']];
        var chart7_datasets = {'Yes': [0,0,0,0,0,0,0,0,0],
                                'No': [0,0,0,0,0,0,0,0,0],
                                'Unknown': [0,0,0,0,0,0,0,0,0],
                                'In development': [0,0,0,0,0,0,0,0,0]
                              }
        var chart7_sum_type_array = [0,0,0,0,0,0,0,0,0];

        var chart8_quest_type_array = [...this.translation['chart8_label_policy_component']];
        var chart8_datasets = {'very important': [0,0,0,0,0,0],
                                'somewhat important': [0,0,0,0,0,0],
                                'not important': [0,0,0,0,0,0],
                                'unknown': [0,0,0,0,0,0]}
        var chart8_sum_type_array = [0,0,0,0,0,0];

        var chart10_pie_legend_values = [...this.translation['chart10_label_policy_component']];
        var chart10_datasets = {'Yes': [0,0,0],
                              'No': [0,0,0,]}
        var chart10_sum_type_array = [0,0,0,0,0,0];

        var chart11_quest_type_array = [...this.translation['chart11_label_policy']];
        var chart11_datasets = {'Yes': [0,0,0,0,0,0,0,0],
                                'No': [0,0,0,0,0,0,0,0]}
        var chart11_sum_type_array = [0,0,0,0,0,0,0,0,0];




          function get_subcat_index(co, sco){
          /*co category order, sco subcategory order, sci subcat_index*/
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
            return sci;
          }

        //go through each result and fill data arrays for each of the charts
        for(var i = 0; i< results.length; i++){
          var r = results[i];
         console.log(r);
         console.log(r['question_type']=='14a',r['sub_category_name'],r['question_category'])
          var co = r['category_order'];
          var sco = r['sub_category_order'];
          if(r['question_category']=='74'&&r['question_type']=='3a'){
            if(r.value=="Yes"){
              chart1_count_array_test[0]=r.value_weight;;

            }
            if(r.value=="No"){
              chart1_count_array_test[0]=r.value_weight;;
            }
            if(r.value=="Unknown"){
              chart1_count_array_test[0]=r.value_weight;;
            }
            if(r.value=="In Development"){
              chart1_count_array_test[0]=r.value_weight;;
             }
            //  chart1_count_array_test.splice(9);
             console.log("chart1_count_array_test=>",chart1_count_array_test);

          }
          if(r['question_category']=='88'&&r['question_type']=='3a'){
            if(r.value=="Yes"){
              chart1_count_array_test[1]=r.value_weight;

            }
            if(r.value=="No"){
              chart1_count_array_test[1]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart1_count_array_test[1]=r.value_weight;
            }
            if(r.value=="In Development"){
              chart1_count_array_test[1]=r.value_weight;
             }
            //  chart1_count_array_test.splice(9);
             console.log("chart1_count_array_test=>",chart1_count_array_test);

          }
          if(r['question_category']=='102'&&r['question_type']=='3a'){
            if(r.value=="Yes"){
              chart1_count_array_test[2]=r.value_weight;

            }
            if(r.value=="No"){
              chart1_count_array_test[2]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart1_count_array_test[2]=r.value_weight;
            }
            if(r.value=="In Development"){
              chart1_count_array_test[2]=r.value_weight;
             }
            //  chart1_count_array_test.splice(9);
             console.log("chart1_count_array_test=>",chart1_count_array_test);

          }
          if(r['question_category']=='116'&&r['question_type']=='3a'){
            if(r.value=="Yes"){
              chart1_count_array_test[3]=r.value_weight;

            }
            if(r.value=="No"){
              chart1_count_array_test[3]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart1_count_array_test[3]=r.value_weight;
            }
            if(r.value=="In Development"){
              chart1_count_array_test[3]=r.value_weight;
             }
            //  chart1_count_array_test.splice(9);
             console.log("chart1_count_array_test=>",chart1_count_array_test);

          }
          if(r['question_category']=='130'&&r['question_type']=='3a'){
            if(r.value=="Yes"){
              chart1_count_array_test[4]=r.value_weight;

            }
            if(r.value=="No"){
              chart1_count_array_test[4]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart1_count_array_test[4]=r.value_weight;
            }
            if(r.value=="In Development"){
              chart1_count_array_test[4]=r.value_weight;
             }
            //  chart1_count_array_test.splice(9);
             console.log("chart1_count_array_test=>",chart1_count_array_test);

          }
          if(r['question_category']=='144'&&r['question_type']=='3a'){
            if(r.value=="Yes"){
              chart1_count_array_test[5]=r.value_weight;

            }
            if(r.value=="No"){
              chart1_count_array_test[5]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart1_count_array_test[5]=r.value_weight;
            }
            if(r.value=="In Development"){
              chart1_count_array_test[5]=r.value_weight;
             }
            //  chart1_count_array_test.splice(9);
             console.log("chart1_count_array_test=>",chart1_count_array_test);

          }
          if(r['question_category']=='158'&&r['question_type']=='3a'){
            if(r.value=="Yes"){
              chart1_count_array_test[6]=r.value_weight;

            }
            if(r.value=="No"){
              chart1_count_array_test[6]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart1_count_array_test[6]=r.value_weight;
            }
            if(r.value=="In Development"){
              chart1_count_array_test[6]=r.value_weight;
             }
            //  chart1_count_array_test.splice(9);
             console.log("chart1_count_array_test=>",chart1_count_array_test);

          }
          if(r['question_category']=='173'&&r['question_type']=='3a'){
            if(r.value=="Yes"){
              chart1_count_array_test[7]=r.value_weight;

            }
            if(r.value=="No"){
              chart1_count_array_test[7]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart1_count_array_test[7]=r.value_weight;
            }
            if(r.value=="In Development"){
              chart1_count_array_test[7]=r.value_weight;
             }
            //  chart1_count_array_test.splice(9);
             console.log("chart1_count_array_test=>",chart1_count_array_test);

          }
          if(r['question_category']=='187'&&r['question_type']=='3a'){
            if(r.value=="Yes"){
              chart1_count_array_test[8]=r.value_weight;

            }
            if(r.value=="No"){
              chart1_count_array_test[8]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart1_count_array_test[8]=r.value_weight;
            }
            if(r.value=="In Development"){
              chart1_count_array_test[8]=r.value_weight;
             }
            //  chart1_count_array_test.splice(9);
             console.log("chart1_count_array_test=>",chart1_count_array_test);

          }



          if(r['question_category']=='76'&&r['question_type']=='5a'){
            if(r.value=="Yes"){
              chart2_count_array_test[0]=r.value_weight;;

            }
            if(r.value=="No"){
              chart2_count_array_test[0]=r.value_weight;;
            }
            if(r.value=="Unknown"){
              chart2_count_array_test[0]=r.value_weight;;
            }
            if(r.value=="In Development"){
              chart2_count_array_test[0]=r.value_weight;;
             }
            //  chart1_count_array_test.splice(9);
             console.log("chart2_count_array_test=>",chart2_count_array_test);

          }
          if(r['question_category']=='90'&&r['question_type']=='5a'){
            if(r.value=="Yes"){
              chart2_count_array_test[1]=r.value_weight;

            }
            if(r.value=="No"){
              chart2_count_array_test[1]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart2_count_array_test[1]=r.value_weight;
            }
            if(r.value=="In Development"){
              chart2_count_array_test[1]=r.value_weight;
             }
            //  chart1_count_array_test.splice(9);
             console.log("chart2_count_array_test=>",chart2_count_array_test);

          }
          if(r['question_category']=='104'&&r['question_type']=='5a'){
            if(r.value=="Yes"){
              chart2_count_array_test[2]=r.value_weight;

            }
            if(r.value=="No"){
              chart2_count_array_test[2]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart2_count_array_test[2]=r.value_weight;
            }
            if(r.value=="In Development"){
              chart2_count_array_test[2]=r.value_weight;
             }

          }
          if(r['question_category']=='118'&&r['question_type']=='5a'){
            if(r.value=="Yes"){
              chart2_count_array_test[3]=r.value_weight;

            }
            if(r.value=="No"){
              chart2_count_array_test[3]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart2_count_array_test[3]=r.value_weight;
            }
            if(r.value=="In Development"){
              chart2_count_array_test[3]=r.value_weight;
             }
            //  chart1_count_array_test.splice(9);

          }
          if(r['question_category']=='132'&&r['question_type']=='5a'){
            if(r.value=="Yes"){
              chart2_count_array_test[4]=r.value_weight;

            }
            if(r.value=="No"){
              chart2_count_array_test[4]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart2_count_array_test[4]=r.value_weight;
            }
            if(r.value=="In Development"){
              chart2_count_array_test[4]=r.value_weight;
             }
            //  chart1_count_array_test.splice(9);
             console.log("chart1_count_array_test=>",chart1_count_array_test);

          }
          if(r['question_category']=='146'&&r['question_type']=='5a'){
            if(r.value=="Yes"){
              chart2_count_array_test[5]=r.value_weight;

            }
            if(r.value=="No"){
              chart2_count_array_test[5]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart2_count_array_test[5]=r.value_weight;
            }
            if(r.value=="In Development"){
              chart2_count_array_test[5]=r.value_weight;
             }
            //  chart1_count_array_test.splice(9);

          }
          if(r['question_category']=='160'&&r['question_type']=='5a'){
            if(r.value=="Yes"){
              chart2_count_array_test[6]=r.value_weight;

            }
            if(r.value=="No"){
              chart2_count_array_test[6]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart2_count_array_test[6]=r.value_weight;
            }
            if(r.value=="In Development"){
              chart2_count_array_test[6]=r.value_weight;
             }

          }
          if(r['question_category']=='175'&&r['question_type']=='5a'){
            if(r.value=="Yes"){
              chart2_count_array_test[7]=r.value_weight;

            }
            if(r.value=="No"){
              chart2_count_array_test[7]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart2_count_array_test[7]=r.value_weight;
            }
            if(r.value=="In Development"){
              chart2_count_array_test[7]=r.value_weight;
             }

          }
          if(r['question_category']=='189'&&r['question_type']=='5a'){
            if(r.value=="Yes"){
              chart2_count_array_test[8]=r.value_weight;

            }
            if(r.value=="No"){
              chart2_count_array_test[8]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart2_count_array_test[8]=r.value_weight;
            }
            if(r.value=="In Development"){
              chart2_count_array_test[8]=r.value_weight;
             }
          }


          if(r['question_category']=='77'&&r['question_type']=='6a'){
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
          if(r['question_category']=='91'&&r['question_type']=='6a'){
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
          if(r['question_category']=='105'&&r['question_type']=='6a'){
            if(r.value=="Yes"){
              chart3_count_array_test[2]=r.value_weight;

            }
            if(r.value=="No"){
              chart3_count_array_test[2]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart3_count_array_test[2]=r.value_weight;
            }
            if(r.value=="In Development"){
              chart3_count_array_test[2]=r.value_weight;
             }
          }
          if(r['question_category']=='119'&&r['question_type']=='6a'){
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
            //  chart1_count_array_test.splice(9);

          }
          if(r['question_category']=='133'&&r['question_type']=='6a'){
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
          if(r['question_category']=='147'&&r['question_type']=='6a'){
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
            //  chart1_count_array_test.splice(9);

          }
          if(r['question_category']=='162'&&r['question_type']=='6a'){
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
          if(r['question_category']=='176'&&r['question_type']=='6a'){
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
          if(r['question_category']=='190'&&r['question_type']=='6a'){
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

          console.log("chart3_count_array_test",chart3_count_array_test)

          if(r['question_category']=='79'&&r['question_type']=='8a'){
            if(r.value=="Yes"){
              chart4_count_array_test[0]=r.value_weight;;

            }
            if(r.value=="No"){
              chart4_count_array_test[0]=r.value_weight;;
            }
            if(r.value=="Unknown"){
              chart4_count_array_test[0]=r.value_weight;;
            }
            if(r.value=="In Development"){
              chart4_count_array_test[0]=r.value_weight;;
             }

          }
          if(r['question_category']=='93'&&r['question_type']=='8a'){
            if(r.value=="Yes"){
              chart4_count_array_test[1]=r.value_weight;

            }
            if(r.value=="No"){
              chart4_count_array_test[1]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart4_count_array_test[1]=r.value_weight;
            }
            if(r.value=="In Development"){
              chart4_count_array_test[1]=r.value_weight;
             }

          }
          if(r['question_category']=='107'&&r['question_type']=='8a'){
            if(r.value=="Yes"){
              chart4_count_array_test[2]=r.value_weight;

            }
            if(r.value=="No"){
              chart4_count_array_test[2]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart4_count_array_test[2]=r.value_weight;
            }
            if(r.value=="In Development"){
              chart4_count_array_test[2]=r.value_weight;
             }

          }
          if(r['question_category']=='121'&&r['question_type']=='8a'){
            if(r.value=="Yes"){
              chart4_count_array_test[3]=r.value_weight;

            }
            if(r.value=="No"){
              chart4_count_array_test[3]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart4_count_array_test[3]=r.value_weight;
            }
            if(r.value=="In Development"){
              chart4_count_array_test[3]=r.value_weight;
             }

          }
          if(r['question_category']=='135'&&r['question_type']=='8a'){
            if(r.value=="Yes"){
              chart4_count_array_test[4]=r.value_weight;

            }
            if(r.value=="No"){
              chart4_count_array_test[4]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart4_count_array_test[4]=r.value_weight;
            }
            if(r.value=="In Development"){
              chart4_count_array_test[4]=r.value_weight;
             }

          }
          if(r['question_category']=='149'&&r['question_type']=='8a'){
            if(r.value=="Yes"){
              chart4_count_array_test[5]=r.value_weight;

            }
            if(r.value=="No"){
              chart4_count_array_test[5]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart4_count_array_test[5]=r.value_weight;
            }
            if(r.value=="In Development"){
              chart4_count_array_test[5]=r.value_weight;
             }
          }
          if(r['question_category']=='164'&&r['question_type']=='8a'){
            if(r.value=="Yes"){
              chart4_count_array_test[6]=r.value_weight;

            }
            if(r.value=="No"){
              chart4_count_array_test[6]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart4_count_array_test[6]=r.value_weight;
            }
            if(r.value=="In Development"){
              chart4_count_array_test[6]=r.value_weight;
             }

          }
          if(r['question_category']=='178'&&r['question_type']=='8a'){
            if(r.value=="Yes"){
              chart4_count_array_test[7]=r.value_weight;

            }
            if(r.value=="No"){
              chart4_count_array_test[7]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart4_count_array_test[7]=r.value_weight;
            }
            if(r.value=="In Development"){
              chart4_count_array_test[7]=r.value_weight;
             }

          }
          if(r['question_category']=='192'&&r['question_type']=='8a'){
            if(r.value=="Yes"){
              chart4_count_array_test[8]=r.value_weight;

            }
            if(r.value=="No"){
              chart4_count_array_test[8]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart4_count_array_test[8]=r.value_weight;
            }
            if(r.value=="In Development"){
              chart4_count_array_test[8]=r.value_weight;
             }
          }

          if(r['question_category']=='80'&&r['question_type']=='9a'){
            if(r.value=="Yes"){
              chart5_count_array_test[0]=r.value_weight;;

            }
            if(r.value=="No"){
              chart5_count_array_test[0]=r.value_weight;;
            }
            if(r.value=="Unknown"){
              chart5_count_array_test[0]=r.value_weight;;
            }
            if(r.value=="In Development"){
              chart5_count_array_test[0]=r.value_weight;;
             }

          }
          if(r['question_category']=='94'&&r['question_type']=='9a'){
            if(r.value=="Yes"){
              chart5_count_array_test[1]=r.value_weight;

            }
            if(r.value=="No"){
              chart5_count_array_test[1]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart5_count_array_test[1]=r.value_weight;
            }
            if(r.value=="In Development"){
              chart5_count_array_test[1]=r.value_weight;
             }

          }
          if(r['question_category']=='108'&&r['question_type']=='9a'){
            if(r.value=="Yes"){
              chart5_count_array_test[2]=r.value_weight;

            }
            if(r.value=="No"){
              chart5_count_array_test[2]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart5_count_array_test[2]=r.value_weight;
            }
            if(r.value=="In Development"){
              chart5_count_array_test[2]=r.value_weight;
             }

          }
          if(r['question_category']=='122'&&r['question_type']=='9a'){
            if(r.value=="Yes"){
              chart5_count_array_test[3]=r.value_weight;

            }
            if(r.value=="No"){
              chart5_count_array_test[3]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart5_count_array_test[3]=r.value_weight;
            }
            if(r.value=="In Development"){
              chart5_count_array_test[3]=r.value_weight;
             }

          }
          if(r['question_category']=='136'&&r['question_type']=='9a'){
            if(r.value=="Yes"){
              chart5_count_array_test[4]=r.value_weight;

            }
            if(r.value=="No"){
              chart5_count_array_test[4]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart5_count_array_test[4]=r.value_weight;
            }
            if(r.value=="In Development"){
              chart5_count_array_test[4]=r.value_weight;
             }

          }
          if(r['question_category']=='150'&&r['question_type']=='9a'){
            if(r.value=="Yes"){
              chart5_count_array_test[5]=r.value_weight;

            }
            if(r.value=="No"){
              chart5_count_array_test[5]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart5_count_array_test[5]=r.value_weight;
            }
            if(r.value=="In Development"){
              chart5_count_array_test[5]=r.value_weight;
             }
          }
          if(r['question_category']=='165'&&r['question_type']=='9a'){
            if(r.value=="Yes"){
              chart5_count_array_test[6]=r.value_weight;

            }
            if(r.value=="No"){
              chart5_count_array_test[6]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart5_count_array_test[6]=r.value_weight;
            }
            if(r.value=="In Development"){
              chart5_count_array_test[6]=r.value_weight;
             }

          }
          if(r['question_category']=='179'&&r['question_type']=='9a'){
            if(r.value=="Yes"){
              chart5_count_array_test[7]=r.value_weight;

            }
            if(r.value=="No"){
              chart5_count_array_test[7]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart5_count_array_test[7]=r.value_weight;
            }
            if(r.value=="In Development"){
              chart5_count_array_test[7]=r.value_weight;
             }

          }
          if(r['question_category']=='193'&&r['question_type']=='9a'){
            if(r.value=="Yes"){
              chart5_count_array_test[8]=r.value_weight;

            }
            if(r.value=="No"){
              chart5_count_array_test[8]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart5_count_array_test[8]=r.value_weight;
            }
            if(r.value=="In Development"){
              chart5_count_array_test[8]=r.value_weight;
             }
          }



          if(r['question_category']=='81'&&r['question_type']=='10 Default'){
            if(r.value=="Yes"){
              chart6_count_array_test[0]=r.value_weight;

            }
            if(r.value=="No"){
              chart6_count_array_test[0]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart6_count_array_test[0]=r.value_weight;
            }
            if(r.value=="In development"){
              chart6_count_array_test[0]=r.value_weight;
             }

          }
          if(r['question_category']=='95'&&r['question_type']=='10 Default'){
            if(r.value=="Yes"){
              chart6_count_array_test[1]=r.value_weight;

            }
            if(r.value=="No"){
              chart6_count_array_test[1]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart6_count_array_test[1]=r.value_weight;
            }
            if(r.value=="In development"){
              chart6_count_array_test[1]=r.value_weight;
             }

          }
          if(r['question_category']=='109'&&r['question_type']=='10 Default'){
            if(r.value=="Yes"){
              chart6_count_array_test[2]=r.value_weight;

            }
            if(r.value=="No"){
              chart6_count_array_test[2]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart6_count_array_test[2]=r.value_weight;
            }
            if(r.value=="In development"){
              chart6_count_array_test[2]=r.value_weight;
             }

          }
          if(r['question_category']=='123'&&r['question_type']=='10 Default'){
            if(r.value=="Yes"){
              chart6_count_array_test[3]=r.value_weight;

            }
            if(r.value=="No"){
              chart6_count_array_test[3]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart6_count_array_test[3]=r.value_weight;
            }
            if(r.value=="In development"){
              chart6_count_array_test[3]=r.value_weight;
             }

          }
          if(r['question_category']=='137'&&r['question_type']=='10 Default'){
            if(r.value=="Yes"){
              chart6_count_array_test[4]=r.value_weight;

            }
            if(r.value=="No"){
              chart6_count_array_test[4]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart6_count_array_test[4]=r.value_weight;
            }
            if(r.value=="In development"){
              chart6_count_array_test[4]=r.value_weight;
             }

          }
          if(r['question_category']=='151'&&r['question_type']=='10 Default'){
            if(r.value=="Yes"){
              chart6_count_array_test[5]=r.value_weight;

            }
            if(r.value=="No"){
              chart6_count_array_test[5]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart6_count_array_test[5]=r.value_weight;
            }
            if(r.value=="In development"){
              chart6_count_array_test[5]=r.value_weight;
             }
          }
          if(r['question_category']=='166'&&r['question_type']=='10 Default'){
            if(r.value=="Yes"){
              chart6_count_array_test[6]=r.value_weight;

            }
            if(r.value=="No"){
              chart6_count_array_test[6]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart6_count_array_test[6]=r.value_weight;
            }
            if(r.value=="In development"){
              chart6_count_array_test[6]=r.value_weight;
             }

          }
          if(r['question_category']=='180'&&r['question_type']=='10 Default'){
            if(r.value=="Yes"){
              chart6_count_array_test[7]=r.value_weight;

            }
            if(r.value=="No"){
              chart6_count_array_test[7]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart6_count_array_test[7]=r.value_weight;
            }
            if(r.value=="In development"){
              chart6_count_array_test[7]=r.value_weight;
             }

          }
          if(r['question_category']=='194'&&r['question_type']=='10 Default'){
            if(r.value=="Yes"){
              chart6_count_array_test[8]=r.value_weight;

            }
            if(r.value=="No"){
              chart6_count_array_test[8]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart6_count_array_test[8]=r.value_weight;
            }
            if(r.value=="In development"){
              chart6_count_array_test[8]=r.value_weight;
             }
          }

          if(r['question_category']=='82'&&r['question_type']=='11a'){
            if(r.value=="Very High"){
              chart7_count_array_test[0]=r.value_weight;;

            }
            if(r.value=="Significant"){
              chart7_count_array_test[0]=r.value_weight;;
            }
            if(r.value=="Low"){
              chart7_count_array_test[0]=r.value_weight;;
            }
            if(r.value=="Unknown"){
              chart7_count_array_test[0]=r.value_weight;;
             }

          }
          if(r['question_category']=='96'&&r['question_type']=='11a'){
            if(r.value=="Very High"){
              chart7_count_array_test[1]=r.value_weight;;

            }
            if(r.value=="Significant"){
              chart7_count_array_test[1]=r.value_weight;;
            }
            if(r.value=="Low"){
              chart7_count_array_test[1]=r.value_weight;;
            }
            if(r.value=="Unknown"){
              chart7_count_array_test[1]=r.value_weight;;
             }

          } if(r['question_category']=='110'&&r['question_type']=='11a'){
            if(r.value=="Very High"){
              chart7_count_array_test[2]=r.value_weight;;

            }
            if(r.value=="Significant"){
              chart7_count_array_test[2]=r.value_weight;;
            }
            if(r.value=="Low"){
              chart7_count_array_test[2]=r.value_weight;;
            }
            if(r.value=="Unknown"){
              chart7_count_array_test[2]=r.value_weight;;
             }

          } if(r['question_category']=='124'&&r['question_type']=='11a'){
            if(r.value=="Very High"){
              chart7_count_array_test[3]=r.value_weight;;

            }
            if(r.value=="Significant"){
              chart7_count_array_test[3]=r.value_weight;;
            }
            if(r.value=="Low"){
              chart7_count_array_test[3]=r.value_weight;;
            }
            if(r.value=="Unknown"){
              chart7_count_array_test[3]=r.value_weight;;
             }

          } if(r['question_category']=='138'&&r['question_type']=='11a'){
            if(r.value=="Very High"){
              chart7_count_array_test[4]=r.value_weight;;

            }
            if(r.value=="Significant"){
              chart7_count_array_test[4]=r.value_weight;;
            }
            if(r.value=="Low"){
              chart7_count_array_test[4]=r.value_weight;;
            }
            if(r.value=="Unknown"){
              chart7_count_array_test[4]=r.value_weight;;
             }

          } if(r['question_category']=='152'&&r['question_type']=='11a'){
            if(r.value=="Very High"){
              chart7_count_array_test[5]=r.value_weight;;

            }
            if(r.value=="Significant"){
              chart7_count_array_test[5]=r.value_weight;;
            }
            if(r.value=="Low"){
              chart7_count_array_test[5]=r.value_weight;;
            }
            if(r.value=="Unknown"){
              chart7_count_array_test[5]=r.value_weight;;
             }

          } if(r['question_category']=='167'&&r['question_type']=='11a'){
            if(r.value=="Very High"){
              chart7_count_array_test[6]=r.value_weight;;

            }
            if(r.value=="Significant"){
              chart7_count_array_test[6]=r.value_weight;;
            }
            if(r.value=="Low"){
              chart7_count_array_test[6]=r.value_weight;;
            }
            if(r.value=="Unknown"){
              chart7_count_array_test[6]=r.value_weight;;
             }

          } if(r['question_category']=='181'&&r['question_type']=='11a'){
            if(r.value=="Very High"){
              chart7_count_array_test[7]=r.value_weight;;

            }
            if(r.value=="Significant"){
              chart7_count_array_test[7]=r.value_weight;;
            }
            if(r.value=="Low"){
              chart7_count_array_test[7]=r.value_weight;;
            }
            if(r.value=="Unknown"){
              chart7_count_array_test[7]=r.value_weight;;
             }

          } if(r['question_category']=='195'&&r['question_type']=='11a'){
            if(r.value=="Very High"){
              chart7_count_array_test[8]=r.value_weight;;

            }
            if(r.value=="Significant"){
              chart7_count_array_test[8]=r.value_weight;;
            }
            if(r.value=="Low"){
              chart7_count_array_test[8]=r.value_weight;;
            }
            if(r.value=="Unknown"){
              chart7_count_array_test[8]=r.value_weight;;
             }

          }

          if(r['question_category']=='85'&&r['question_type']=='14a'){
            if(r.value=="Yes"){
              chart8_count_array_test[0]=r.value_weight;;

            }
            if(r.value=="No"){
              chart8_count_array_test[0]=r.value_weight;;
            }
            if(r.value=="Unknown"){
              chart8_count_array_test[0]=r.value_weight;;
            }
            if(r.value=="In Development"){
              chart8_count_array_test[0]=r.value_weight;;
             }

          }
          if(r['question_category']=='99'&&r['question_type']=='14a'){
            if(r.value=="Yes"){
              chart8_count_array_test[1]=r.value_weight;;

            }
            if(r.value=="No"){
              chart8_count_array_test[1]=r.value_weight;;
            }
            if(r.value=="Unknown"){
              chart8_count_array_test[1]=r.value_weight;;
            }
            if(r.value=="In Development"){
              chart8_count_array_test[1]=r.value_weight;;
             }

          }
          if(r['question_category']=='113'&&r['question_type']=='14a'){
            if(r.value=="Yes"){
              chart8_count_array_test[2]=r.value_weight;;

            }
            if(r.value=="No"){
              chart8_count_array_test[2]=r.value_weight;;
            }
            if(r.value=="Unknown"){
              chart8_count_array_test[2]=r.value_weight;;
            }
            if(r.value=="In Development"){
              chart8_count_array_test[2]=r.value_weight;;
             }

          }
          if(r['question_category']=='127'&&r['question_type']=='14a'){
            if(r.value=="Yes"){
              chart8_count_array_test[3]=r.value_weight;;

            }
            if(r.value=="No"){
              chart8_count_array_test[3]=r.value_weight;;
            }
            if(r.value=="Unknown"){
              chart8_count_array_test[3]=r.value_weight;;
            }
            if(r.value=="In Development"){
              chart8_count_array_test[3]=r.value_weight;;
             }

          }
          if(r['question_category']=='141'&&r['question_type']=='14a'){
            if(r.value=="Yes"){
              chart8_count_array_test[4]=r.value_weight;;

            }
            if(r.value=="No"){
              chart8_count_array_test[4]=r.value_weight;;
            }
            if(r.value=="Unknown"){
              chart8_count_array_test[4]=r.value_weight;;
            }
            if(r.value=="In Development"){
              chart8_count_array_test[4]=r.value_weight;;
             }

          }
          if(r['question_category']=='155'&&r['question_type']=='14a'){
            if(r.value=="Yes"){
              chart8_count_array_test[5]=r.value_weight;;

            }
            if(r.value=="No"){
              chart8_count_array_test[5]=r.value_weight;;
            }
            if(r.value=="Unknown"){
              chart8_count_array_test[5]=r.value_weight;;
            }
            if(r.value=="In Development"){
              chart8_count_array_test[5]=r.value_weight;;
             }

          }
          if(r['question_category']=='170'&&r['question_type']=='14a'){
            if(r.value=="Yes"){
              chart8_count_array_test[6]=r.value_weight;;

            }
            if(r.value=="No"){
              chart8_count_array_test[6]=r.value_weight;;
            }
            if(r.value=="Unknown"){
              chart8_count_array_test[6]=r.value_weight;;
            }
            if(r.value=="In Development"){
              chart8_count_array_test[6]=r.value_weight;;
             }

          }
          if(r['question_category']=='184'&&r['question_type']=='14a'){
            if(r.value=="Yes"){
              chart8_count_array_test[7]=r.value_weight;;

            }
            if(r.value=="No"){
              chart8_count_array_test[7]=r.value_weight;;
            }
            if(r.value=="Unknown"){
              chart8_count_array_test[7]=r.value_weight;;
            }
            if(r.value=="In Development"){
              chart8_count_array_test[7]=r.value_weight;;
             }

          }
          if(r['question_category']=='198'&&r['question_type']=='14a'){
            if(r.value=="Yes"){
              chart8_count_array_test[8]=r.value_weight;;

            }
            if(r.value=="No"){
              chart8_count_array_test[8]=r.value_weight;;
            }
            if(r.value=="Unknown"){
              chart8_count_array_test[8]=r.value_weight;;
            }
            if(r.value=="In Development"){
              chart8_count_array_test[8]=r.value_weight;;
             }

          }


      //  else if(r['question_type']=='8a'){
      //       if(results[i].value==="Yes"){
      //         chart4_count_array_test.push(results[i]['value_weight']);

      //       }
      //       else if(results[i].value==="No"){
      //         chart4_count_array_test.push(results[i]['value_weight']);
      //       }
      //       else if(results[i].value==="Unknown"){
      //         chart4_count_array_test.push(results[i]['value_weight']);
      //       }
      //       else if(results[i].value==="In Development"){
      //         chart4_count_array_test.push(results[i]['value_weight']);
      //        }
      //       //  chart4_count_array_test.splice(9);
      //        console.log("chart4_count_array_test=>",chart4_count_array_test);

      //     }
      //  else if(r['question_type']=='9a'){
      //       if(results[i].value==="Yes"){
      //         chart5_count_array_test.push(results[i].value_weight);

      //       }
      //       else if(results[i].value==="No"){
      //         chart5_count_array_test.push(results[i]['value_weight']);
      //       }
      //       else if(results[i].value==="Unknown"){
      //         chart5_count_array_test.push(results[i]['value_weight']);
      //       }
      //       else if(results[i].value==="In Development"){
      //         chart5_count_array_test.push(results[i]['value_weight']);
      //        }
      //       //  chart5_count_array_test.splice(9)
      //        console.log("chart5_count_array_test=>",chart5_count_array_test);

      //     }

      //   else if(r['question_type']=="10 Default"){
      //       if(results[i].value==="Yes"){
      //         chart6_count_array_test.push(results[i]['value_weight']);

      //       }
      //       else if(results[i].value==="No"){
      //         chart6_count_array_test.push(results[i]['value_weight']);
      //       }
      //       else if(results[i].value==="Unknown"){
      //         chart6_count_array_test.push(results[i]['value_weight']);
      //       }
      //       else if(results[i].value==="In development"){
      //         chart6_count_array_test.push(results[i]['value_weight']);
      //        }
      //       //  chart6_count_array_test.splice(9)
      //       console.log('chart6_count_array_test',chart6_count_array_test);


      //     }

      //   else if(r['question_type']=='11a'){
      //       if(results[i].value==="Very High"){
      //         chart7_count_array_test.push(results[i]['value_weight']);

      //       }
      //       else if(results[i].value==="Significant"){
      //         chart7_count_array_test.push(results[i]['value_weight']);
      //       }
      //       else if(results[i].value==="Low"){
      //         chart7_count_array_test.push(results[i]['value_weight']);
      //       }
      //       else if(results[i].value==="Unknown"){
      //         chart7_count_array_test.push(results[i]['value_weight']);
      //        }
      //        console.log('chart7_count_array_test==>',chart7_count_array_test);
      //       //  chart7_count_array_test.splice(9)

      //     }
      //   else if(r['question_type']=='14a'){
      //       if(results[i].value==="Yes"){
      //         chart8_count_array_test.push(results[i]['value_weight']);

      //       }
      //       else if(results[i].value==="No"){
      //         chart8_count_array_test.push(results[i]['value_weight']);
      //       }
      //       else if(results[i].value==="Unknown"){
      //         chart8_count_array_test.push(results[i]['value_weight']);
      //       }
      //       else if(results[i].value==="In Development"){
      //         chart8_count_array_test.push(results[i]['value_weight']);
      //        }
      //     //   chart8_count_array_test.splice(9)
      //       console.log('chart8_count_array_test==>',chart8_count_array_test);


      //     }

          // if(r['question_type'] == '2 Default'){
          //   var value_weight_index = r['value_weight']-1;
          //   chart1_pie_values[value_weight_index] += 1;
          // }
          // else if(r['question_type'] == '12 Default'){
          //   var sci = get_subcat_index(co,sco);
          //   chart5_results[sci] = r['value'];
          // }
          // else if(r['question_type'] == '8e'){
          //     chart2_pie_values[r['value_weight']-1]++;
          // }
          // else if(r['question_type'] == '10 Default'){
          //     chart3_pie_values[r['value_weight']-1]++;
          // }
          // else if(r['question_type'] == '11a'){
          //   chart4_pie_values[r['value_weight']-1]++;
          //            }
        }

        var chart2_total = 0;
        for (let v of chart2_pie_values) chart2_total += v;
        if(chart2_total==0) chart2_total=1;
        for (let i in chart2_pie_values) chart2_pie_values[i] = parseFloat((chart2_pie_values[i]/chart2_total*100).toFixed(0));

        var chart3_total = 0;
        for (let v of chart3_pie_values) chart3_total += v;
        if(chart3_total==0) chart3_total=1;
        for (let i in chart3_pie_values) chart3_pie_values[i] = parseFloat((chart3_pie_values[i]/chart3_total*100).toFixed(0));

        var chart4_total = 0;
        for (let v of chart4_pie_values) chart4_total += v;
        if(chart4_total==0) chart4_total=1;
        for (let i in chart4_pie_values) chart4_pie_values[i] = parseFloat((chart4_pie_values[i]/chart4_total*100).toFixed(0));

        var chart6_total = 0;
        for (let v of chart6_pie_values) chart6_total += v;
        if(chart6_total==0) chart6_total=1;
        for (let i in chart6_pie_values) chart6_pie_values[i] = parseFloat((chart6_pie_values[i]/chart6_total*100).toFixed(0));

        Object.keys(chart7_datasets).forEach(function(key) {
          for (let i in chart7_datasets[key]) {
            chart7_datasets[key][i] = parseFloat(((chart7_datasets[key][i]/chart7_sum_type_array[i]) * 100).toFixed(0));
          }
        });

        Object.keys(chart8_datasets).forEach(function(key) {
          for (let i in chart8_datasets[key]) {
            chart8_datasets[key][i] = parseFloat(((chart8_datasets[key][i]/chart8_sum_type_array[i]) * 100).toFixed(0));
          }
        });

        Object.keys(chart10_datasets).forEach(function(key) {
          for (let i in chart10_datasets[key]) {
            chart10_datasets[key][i] = parseFloat(((chart10_datasets[key][i]/chart10_sum_type_array[i]) * 100).toFixed(0));
          }
        });

        Object.keys(chart11_datasets).forEach(function(key) {
          for (let i in chart11_datasets[key]) {
            chart11_datasets[key][i] = parseFloat(((chart11_datasets[key][i]/chart11_sum_type_array[i]) * 100).toFixed(0));
          }
        });

        for (var i=0; i< chart1_pie_values.length; i++)
          chart1_pie_values[i]= +((chart1_pie_values[i]/9)*100).toFixed(0);

        //var subcatlabels_small = ['6.5.1', '6.5.2', '6.6.1', '6.1.1', '6.2.1', '6.3.1', '6.3.2', '6.4.1', '6.4.2'];
        var subcatlabels_small = ['6.1.1', '6.2.1', '6.3.1', '6.3.2', '6.4.1', '6.4.2', '6.5.1', '6.5.2', '6.6.1'];

        var step = 1, max=0;
        for(var i=0; i<chart5_results.length; i++)
        if(chart5_results[i] > max)
          max = chart5_results[i];

        var round_factor;
        if(max<10) round_factor = 1;
        else if(max<100) round_factor = 10;
        else if(max<1000) round_factor = 100;
        else if(max<10000) round_factor = 1000;
        var extra = max % round_factor;
        max = max - extra + round_factor;
        step = round_factor;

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

        chart1_title.text = [this.translation['National policies and implementation plans for SDG 6']];
        chart2_title.text = [this.translation['Mechanism to reach specific population groups for SDG 6']];
        chart3_title.text = [...this.translation['Mechanism for the allocation of responsibilities among lead']];
        chart4_title.text = [this.translation['Mechanism adapted to address the lack of reliable data for']];
        chart5_title.text = [...this.translation['Cooperation with private sector to achieve SDG 6']];
        chart6_title.text = [...this.translation['Cooperation with development partners(international']];
        chart7_title.text = [...this.translation['Level of cooperation and exchange of information with other']];
        chart8_title.text = [...this.translation['Public awareness campaigns organized to inform citizens on']];
        chart9_title.text = [...this.translation['Events, meetings and workshops organized by the government for each SDG 6 indicator']];
        chart10_title.text = [...this.translation['Status of national policies and implementation plans for achieving SDG 6']];
        chart11_title.text = [...this.translation['Attribution of roles at the national level for SDG 6']];

        let arr=[4,3,2,1];
        chart1_count_array_test=chart1_count_array_test.map(item=>arr[item-1]);
        this.chart1 = new Chart('canvas1', {
          type: 'radar',
          data:{

            labels:subcatlabels_small,
            datasets: [{
            //  datalabels : chart5_labels_test,
             labels : subcatlabels_small,
             type:'polarArea',
              data: chart1_count_array_test,
              backgroundColor: chart1_count_array_test.map(item => cc.polarArea_colors_col1[item-1])
            }],
          },
          options: {
            startAngle:11,
            scale:{
              pointLabels: {
                fontSize: 20
            },
              ticks:{
                min:0,
                max:4,
                display:false,
                beginAtZero:true,
                stepSize:1

              },
              angleLines:{
                display:false,
              }
            },
            plugins: {
              datalabels: {
                display: false
              }
            },

            tooltips: {
              enabled:false
            },
            layout: cc.piechart_layout,
            responsive: false,
            title : chart1_title,
            legend:{
              display:false
            },
          }
        });

        chart2_count_array_test=chart2_count_array_test.map(item=>arr[item-1]);
        this.chart2 = new Chart('canvas2', {
          type: 'radar',
          data:{

            labels:subcatlabels_small,
            datasets: [{
            //  datalabels : chart5_labels_test,
             labels : subcatlabels_small,
             type:'polarArea',
              data: chart2_count_array_test,
              backgroundColor: chart2_count_array_test.map(item => cc.polarArea_colors_col1[item-1])
            }],
          },
          options: {

            startAngle:11,

            scale:{
              pointLabels: {
                fontSize: 20
            },
              ticks:{
                min:0,
                max:4,
                display:false,
                beginAtZero:true,
                stepSize:1

              },
              angleLines:{
                display:false,
              }
            },
            plugins: {
              datalabels: {
                display: false
              }
            },

            tooltips: {
              enabled:false
            },
            layout: cc.piechart_layout,
            responsive: false,
            title : chart2_title,
            legend:{
              display:false
            },
          }
        });
        chart3_count_array_test=chart3_count_array_test.map(item=>arr[item-1]);
        this.chart3 = new Chart('canvas3', {
          type: 'radar',
          data:{

            labels:subcatlabels_small,
            datasets: [{
            //  datalabels : chart5_labels_test,
             labels : subcatlabels_small,
             type:'polarArea',
              data: chart3_count_array_test,
              backgroundColor: chart3_count_array_test.map(item => cc.polarArea_colors_col1[item-1])
            }],
          },
          options: {
            startAngle:11,

            scale:{
              pointLabels: {
                fontSize: 20
            },
              ticks:{
                min:0,
                max:4,
                display:false,
                beginAtZero:true,
                stepSize:1

              },
              angleLines:{
                display:false,
              }
            },
            plugins: {
              datalabels: {
                display: false
              }
            },

            tooltips: {
              enabled:false
            },
            layout: cc.piechart_layout,
            responsive: false,
            title : chart3_title,
            legend:{
              display:false
            },
          }
        });
        //4 from here
        chart4_count_array_test=chart4_count_array_test.map(item=>arr[item-1]);
        this.chart4 = new Chart('canvas4', {
          type: 'radar',
          data:{

            labels:subcatlabels_small,
            datasets: [{
            //  datalabels : chart5_labels_test,
             labels : subcatlabels_small,
             type:'polarArea',
              data: chart4_count_array_test,
              backgroundColor: chart4_count_array_test.map(item => cc.polarArea_colors_col1[item-1])
            }],
          },
          options: {
            startAngle:11,

            scale:{
              pointLabels: {
                fontSize: 20
            },
              ticks:{
                min:0,
                max:4,
                display:false,
                beginAtZero:true,
                stepSize:1

              },
              angleLines:{
                display:false,
              }
            },            plugins: {
              datalabels: {
                display: false
              }
            },

            tooltips: {
              enabled:false
            },
            layout: cc.piechart_layout,
            responsive: false,
            title : chart4_title,
            legend:{
              display:false
            },
          }
        });

        chart5_count_array_test=chart5_count_array_test.map(item=>arr[item-1]);
        this.chart5 = new Chart('canvas5', {
          type: 'radar',
          data:{

            labels:subcatlabels_small,
            datasets: [{
            //  datalabels : chart5_labels_test,
             labels : subcatlabels_small,
             type:'polarArea',
              data: chart5_count_array_test,
              backgroundColor: chart5_count_array_test.map(item => cc.polarArea_colors_col1[item-1])
            }],
          },
          options: {
            startAngle:11,

            scale:{
              pointLabels: {
                fontSize: 20
            },
              ticks:{
                min:0,
                max:4,
                display:false,
                beginAtZero:true,
                stepSize:1

              },
              angleLines:{
                display:false,
              }
            },            plugins: {
              datalabels: {
                display: false
              }
            },

            tooltips: {
              enabled:false
            },
            layout: cc.piechart_layout,
            responsive: false,
            title : chart5_title,
            legend:{
              display:false
            },
          }
        });
        chart6_count_array_test=chart6_count_array_test.map(item=>arr[item-1]);
        this.chart6 = new Chart('canvas6', {
          type: 'radar',
          data:{

            labels:subcatlabels_small,
            datasets: [{
            //  datalabels : chart5_labels_test,
             labels : subcatlabels_small,
             type:'polarArea',
              data: chart6_count_array_test,
              backgroundColor: chart6_count_array_test.map(item => cc.polarArea_colors_col1[item-1])
            }],
          },
          options: {

            startAngle:11,

            scale:{
              pointLabels: {
                fontSize: 20
            },
              ticks:{
                min:0,
                max:4,
                display:false,
                beginAtZero:true,
                stepSize:1

              },
              angleLines:{
                display:false,
              }
            },            plugins: {
              datalabels: {
                display: false
              }
            },

            tooltips: {
              enabled:false
            },
            layout: cc.piechart_layout,
            responsive: false,
            title : chart6_title,
            legend:{
              display:false
            },
          }
        });

        //7 from here
        chart7_count_array_test=chart7_count_array_test.map(item=>arr[item-1]);
        this.chart7 = new Chart('canvas7', {
          type: 'radar',
          data:{

            labels:subcatlabels_small,
            datasets: [{
            //  datalabels : chart5_labels_test,
             labels : subcatlabels_small,
             type:'polarArea',
              data: chart7_count_array_test,
              backgroundColor: chart7_count_array_test.map(item => cc.polarArea_colors_col1[item-1])
            }],
          },
          options: {
            startAngle:11,

            scale:{
              pointLabels: {
                fontSize: 20
            },
              ticks:{
                min:0,
                max:4,
                display:false,
                beginAtZero:true,
                stepSize:1

              },
              angleLines:{
                display:false,
              }
            },            plugins: {
              datalabels: {
                display: false
              }
            },

            tooltips: {
              enabled:false
            },
            layout: cc.piechart_layout,
            responsive: false,
            title : chart7_title,
            legend:{
              display:false
            },
          }
        });
        chart8_count_array_test=chart8_count_array_test.map(item=>arr[item-1]);
        this.chart8 = new Chart('canvas8', {
          type: 'radar',
          data:{

            labels:subcatlabels_small,
            datasets: [{
            //  datalabels : chart5_labels_test,
             labels : subcatlabels_small,
             type:'polarArea',
              data: chart8_count_array_test,
              backgroundColor: chart8_count_array_test.map(item => cc.polarArea_colors_col1[item-1])
            }],
          },
          options: {
            startAngle:11,

            scale:{
              pointLabels: {
                fontSize: 20
            },
              ticks:{
                min:0,
                max:4,
                display:false,
                beginAtZero:true,
                stepSize:1

              },
              angleLines:{
                display:false,
              }
            },            plugins: {
              datalabels: {
                display: false
              }
            },

            tooltips: {
              enabled:false
            },
            layout: cc.piechart_layout,
            responsive: false,
            title : chart8_title,
            legend:{
              display:false
            },
          }
        });

        this.chart9 = new Chart('canvas9', {
          type: 'bar',
          data:{
            labels: subcatlabels_small,
            datasets: [{
                label: 'Percentage',
                data: chart9_results,
                borderWidth: 1,
                backgroundColor: cc.barchart_colors[0],
                datalabels : cc.simple_datalabels
            }]
          },
          options: {
            tooltips: true,
            layout: cc.barchart_layout,
            responsive: false,
            title : chart9_title,
            legend: cc.barchart_legend,
            scales: {
              xAxes: [{
                display: true,
                scaleLabel: {
                  fontSize: 20,
                  display: true,
                  labelString: this.translation['SDG 6 indicator']
                }
              }],
              yAxes: [{
                display: true,
                scaleLabel: {
                  fontSize: 20,
                  display: true,
                  labelString: this.translation['Number of events']
                }
              }],
            },
          }
        });

        this.chart10 = new Chart('canvas10', {
          type: 'pie',
          data:{
            labels: chart10_pie_legend_values,
            datasets: [{
                datalabels : cc.percentage_datalabels,
                data: chart10_datasets['Yes'],
                backgroundColor: cc.piechart_colors_blue
            }],
          },
          options: {
            layout: cc.piechart_layout,
            responsive: false,
            title : chart10_title,
            legend: cc.piechart_legend,
            tooltips: cc.piechart_tooltips
          }
        });

        this.chart11 = new Chart('canvas11', {
          type: 'bar',
          data:{
            labels: chart11_quest_type_array,
            datasets: [{
                data: chart11_datasets['Yes'],
                borderWidth: 1,
                backgroundColor: cc.stackbarchart_colors[0],
                datalabels : cc.percentage_datalabels_small_white,
                label: this.translation['yes']
            },
            {
              data: chart11_datasets['No'],
              borderWidth: 1,
              backgroundColor: cc.stackbarchart_colors[1],
              datalabels : cc.percentage_datalabels_small,
              label : this.translation['no'],
            }]
          },
          options: {
            tooltips: cc.barchart_tooltips,
            layout: cc.barchart_layout,
            responsive: false,
            title : chart11_title,
            legend: {
              display: true,
              position: 'right',
              align: 'start'
            },
            scales: {
              xAxes: [{ stacked: true }],
              yAxes: [{ stacked: true }]
            },
          }
        });

        setInterval(() => {
          this.loading = false;
          this.chRef.markForCheck();
        }, 2000);
        results = null;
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

ngOnDestroy() {
  this.chart1 = null;
  this.chart2 = null;
  this.chart3 = null;
  this.chart4 = null;
  this.chart5 = null;
  this.chart6 = null;
  this.chart7 = null;
  this.chart8 = null;
  this.chart9 = null;

  if(this.subscription1)
    this.subscription1.unsubscribe();
  if(this.subscription2)
    this.subscription2.unsubscribe();
}

  resourcesBtnClick(){
    this.router.navigateByUrl('/sdg/policy')
  }
  quesBtnClick(){
    this.router.navigateByUrl('/sdg/policy-quest')
  }
  dataBtnClick(){
    this.router.navigateByUrl('/sdg/policy-data')
  }
  reportBtnClick(){
    this.router.navigateByUrl('/sdg/policy-report')
  }

  formatLabel(str, maxwidth){
    var sections = [];
    var words = str.split(" ");
    var temp = "";

    words.forEach(function(item, index){
        if(temp.length > 0){
            var concat = temp + ' ' + item;
            if(concat.length > maxwidth){
                sections.push(temp);
                temp = "";
            }
            else{
                if(index == (words.length-1)){
                    sections.push(concat);
                    return;
                }
                else{
                    temp = concat;
                    return;
                }
            }
        }
        if(index == (words.length-1)){
            sections.push(item);
            return;
        }
        if(item.length < maxwidth)
            temp = item;
        else
            sections.push(item);
    });
    return sections;
  }

  exportBtnClick(){

        let doc = new jsPDF('landscape');
        let canvas = document.getElementsByTagName('canvas');
        for(var i=0;i<canvas.length;i++){
         let height = (297 * canvas[i].height)/canvas[i].width;
         let y = (210/2) - (height/2);
         doc.addImage(canvas[i].toDataURL("image/png"), "PNG",0,y,297,height);
         if(i<(canvas.length-1))
            doc.addPage();
        }
    doc.save('Policy Report.pdf');
  }
}
