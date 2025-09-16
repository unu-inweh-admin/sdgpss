import { Component, OnInit, OnDestroy, ChangeDetectorRef, Compiler } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Chart } from 'chart.js';
import 'chartjs-plugin-datalabels';
import { ResultService, AlertService } from '../../_services/index';
import { environment } from '../../../environments/environment';
import * as GlobalVariables from '../globals/globals';
import * as jsPDF from 'jspdf';
import { Subscription } from 'rxjs/Subscription';
import * as $ from 'jquery';

var COMP = environment.component.gender;
var cc = GlobalVariables.ChartConfig;

@Component({
  selector: 'app-gender-report',
  templateUrl: './gender-report.component.html',
  styleUrls: ['./gender-report.component.css']
})

export class GenderReportComponent implements OnInit, OnDestroy {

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
  private chRef: ChangeDetectorRef,
  private _compiler: Compiler
  ) { }

  ngOnInit() {
    this._compiler.clearCache();
    $(".header_active").removeClass("header_active")
    $(".gender-click").addClass("header_active")

    this.lang = GlobalVariables.findTranslationOptionsIndex(window);

    this.translation = GlobalVariables.option_translations[this.lang];

    this.result.getAll(COMP)
      .subscribe(res => {
        var chart_quest_type = '';

        var chart1_count_array = [0,0,0,0];
        var chart1_label_array = [this.translation['yes'], this.translation['no'], this.translation['Unknown'], this.translation['In development']];
        var chart1_count_array_test = [];
        var chart2_count_array = [0,0,0,0];
        var chart2_label_array = [this.translation['yes'], this.translation['no'], this.translation['Unknown'], this.translation['In development']];
        var chart2_count_array_test = [];


        var chart3_count_array = [0,0,0,0];
        var chart3_label_array = [this.translation['yes'], this.translation['no'], this.translation['Unknown'], this.translation['In development']];
        var chart3_count_array_test = [];
        var chart4_count_array = [0,0,0,0];
        var chart4_label_array = [this.translation['yes'], this.translation['no'], this.translation['Unknown'], this.translation['In development']];
        var chart4_count_array_test = [];
        var chart5_count_array = [0,0,0,0];
        var chart5_label_array = [this.translation['yes'], this.translation['no'],this.translation['Unknown'], this.translation['In development']];
        var chart5_count_array_test = [];
        var chart6_count_array = [0,0,0,0];
        var chart6_label_array = [this.translation['yes'], this.translation['no'], this.translation['Unknown'], this.translation['In development'],];
        var chart6_count_array_test = [];
        var chart7_count_array = [0,0,0,0];
        var chart7_label_array = [this.translation['yes'], this.translation['no'],this.translation['Unknown'], this.translation['In development']];
        var chart7_count_array_test = [];
        var chart8_count_array = [0,0,0,0];
        var chart8_label_array = [this.translation['yes'], this.translation['no'],this.translation['Unknown'], this.translation['In development']];
        var chart8_count_array_test = [];
        var chart9_label_array = ['6.1.1', '6.2.1', '6.3.1', '6.3.2', '6.4.1', '6.4.2', '6.5.1', '6.5.2', '6.6.1'];
        var chart9_subcategory = { 47 : 0, 49: 1, 54: 2, 55: 3, 48: 4, 50: 5, 52: 6, 53: 7, 51: 8}
        var chart9_datasets = {'Male': [0,0,0,0,0,0,0,0,0],
                                'Female': [0,0,0,0,0,0,0,0,0]}
        var subcatlabels_small =['6.1.1', '6.2.1', '6.3.1', '6.3.2', '6.4.1', '6.4.2', '6.5.1', '6.5.2', '6.6.1'];


        var chart10_count_array = [0,0,0,0];
        var chart10_label_array = [this.translation['yes'], this.translation['no'], this.translation['Unknown'], this.translation['In development']];
        var chart10_count_array_test = [];

        var chart11_subcategory = { 47 : 0, 49: 1, 54: 2, 55: 3, 48: 4, 50: 5, 52: 6, 53: 7, 51: 8}
        var chart11_datasets = {'Male': [0,0,0,0,0,0,0,0,0],
                                'Female': [0,0,0,0,0,0,0,0,0]}

        for(var i = 0; i< res.length; i++){
          //For chart1
          var r=res[i];
          // console.log('res',res[i]);
          // console.log(res[i]['question_type']=='g5a',res[i]['sub_category_name'],res[i]['question_category'])

          if(r['question_category']=='516'&&r['question_type']=='g2a'){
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
          if(r['question_category']=='538'&&r['question_type']=='g2a'){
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
          if(r['question_category']=='593'&&r['question_type']=='g2a'){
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
          if(r['question_category']=='605'&&r['question_type']=='g2a'){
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
            //  chart1_count_array_test.splice(9);

          }
          if(r['question_category']=='517'&&r['question_type']=='g2a'){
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
          if(r['question_category']=='544'&&r['question_type']=='g2a'){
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

          }
          if(r['question_category']=='560'&&r['question_type']=='g2a'){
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
          if(r['question_category']=='571'&&r['question_type']=='g2a'){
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
          if(r['question_category']=='582'&&r['question_type']=='g2a'){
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


          if(r['question_category']=='514'&&r['question_type']=='g1a'){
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
          if(r['question_category']=='536'&&r['question_type']=='g1a'){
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
          if(r['question_category']=='592'&&r['question_type']=='g1a'){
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
          if(r['question_category']=='604'&&r['question_type']=='g1a'){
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
          if(r['question_category']=='515'&&r['question_type']=='g1a'){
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

          }
          if(r['question_category']=='539'&&r['question_type']=='g1a'){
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
            //  chart1_count_array_test.splice(9);

          }
          if(r['question_category']=='559'&&r['question_type']=='g1a'){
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
          if(r['question_category']=='570'&&r['question_type']=='g1a'){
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
          if(r['question_category']=='581'&&r['question_type']=='g1a'){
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

          if(r['question_category']=='520'&&r['question_type']=='g3a'){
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
          if(r['question_category']=='537'&&r['question_type']=='g3a'){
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
          if(r['question_category']=='594'&&r['question_type']=='g3a'){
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
          if(r['question_category']=='606'&&r['question_type']=='g3a'){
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
          if(r['question_category']=='518'&&r['question_type']=='g3a'){
            if(r.value=="Yes"){
              chart3_count_array_test[4]=r.value_weight;

            }
            if(r.value=="No"){
              chart3_count_array_test[4]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart3_count_array_test[4]=r.value_weight;
            }
            if(r.value=="In Development"){
              chart3_count_array_test[4]=r.value_weight;
             }

          }
          if(r['question_category']=='550'&&r['question_type']=='g3a'){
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
          if(r['question_category']=='561'&&r['question_type']=='g3a'){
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
          if(r['question_category']=='572'&&r['question_type']=='g3a'){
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
          if(r['question_category']=='583'&&r['question_type']=='g3a'){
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


          if(r['question_category']=='746'&&r['question_type']=='g4_new'){
            if(r.value=="Yes"){
              chart6_count_array_test[0]=r.value_weight;;

            }
            if(r.value=="No"){
              chart6_count_array_test[0]=r.value_weight;;
            }
            if(r.value=="Unknown"){
              chart6_count_array_test[0]=r.value_weight;;
            }
            if(r.value=="In development"){
              chart6_count_array_test[0]=r.value_weight;;
             }

          }
          if(r['question_category']=='747'&&r['question_type']=='g4_new'){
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
          if(r['question_category']=='748'&&r['question_type']=='g4_new'){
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
          if(r['question_category']=='749'&&r['question_type']=='g4_new'){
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
          if(r['question_category']=='750'&&r['question_type']=='g4_new'){
            if(r.value=="Yes"){
              chart6_count_array_test[4]=r.value_weight;

            }
            if(r.value=="No"){
              chart6_count_array_test[4]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart6_count_array_test[4]=r.value_weight;
            }
            if(r.value=="In Development"){
              chart6_count_array_test[4]=r.value_weight;
             }

          }
          if(r['question_category']=='751'&&r['question_type']=='g4_new'){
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
            //  chart1_count_array_test.splice(9);

          }
          if(r['question_category']=='752'&&r['question_type']=='g4_new'){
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
          if(r['question_category']=='753'&&r['question_type']=='g4_new'){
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
          if(r['question_category']=='754'&&r['question_type']=='g4_new'){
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

          if(r['question_category']=='521'&&r['question_type']=='g4a'){
            if(r.value=="Yes"){
              chart7_count_array_test[0]=r.value_weight;;

            }
            if(r.value=="No"){
              chart7_count_array_test[0]=r.value_weight;;
            }
            if(r.value=="Unknown"){
              chart7_count_array_test[0]=r.value_weight;;
            }
            if(r.value=="In development"){
              chart7_count_array_test[0]=r.value_weight;;
             }

          }
          if(r['question_category']=='540'&&r['question_type']=='g4a'){
            if(r.value=="Yes"){
              chart7_count_array_test[1]=r.value_weight;

            }
            if(r.value=="No"){
              chart7_count_array_test[1]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart7_count_array_test[1]=r.value_weight;
            }
            if(r.value=="In development"){
              chart7_count_array_test[1]=r.value_weight;
             }

          }
          if(r['question_category']=='595'&&r['question_type']=='g4a'){
            if(r.value=="Yes"){
              chart7_count_array_test[2]=r.value_weight;

            }
            if(r.value=="No"){
              chart7_count_array_test[2]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart7_count_array_test[2]=r.value_weight;
            }
            if(r.value=="In development"){
              chart7_count_array_test[2]=r.value_weight;
             }
          }
          if(r['question_category']=='607'&&r['question_type']=='g4a'){
            if(r.value=="Yes"){
              chart7_count_array_test[3]=r.value_weight;

            }
            if(r.value=="No"){
              chart7_count_array_test[3]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart7_count_array_test[3]=r.value_weight;
            }
            if(r.value=="In development"){
              chart7_count_array_test[3]=r.value_weight;
             }

          }
          if(r['question_category']=='519'&&r['question_type']=='g4a'){
            if(r.value=="Yes"){
              chart7_count_array_test[4]=r.value_weight;

            }
            if(r.value=="No"){
              chart7_count_array_test[4]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart7_count_array_test[4]=r.value_weight;
            }
            if(r.value=="In Development"){
              chart7_count_array_test[4]=r.value_weight;
             }

          }
          if(r['question_category']=='551'&&r['question_type']=='g4a'){
            if(r.value=="Yes"){
              chart7_count_array_test[5]=r.value_weight;

            }
            if(r.value=="No"){
              chart7_count_array_test[5]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart7_count_array_test[5]=r.value_weight;
            }
            if(r.value=="In development"){
              chart7_count_array_test[5]=r.value_weight;
             }
            //  chart1_count_array_test.splice(9);

          }
          if(r['question_category']=='562'&&r['question_category_type']=='g4'){
            if(r.value=="Yes"){
              chart7_count_array_test[6]=r.value_weight;

            }
            if(r.value=="No"){
              chart7_count_array_test[6]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart7_count_array_test[6]=r.value_weight;
            }
            if(r.value=="In development"){
              chart7_count_array_test[6]=r.value_weight;
             }

          }
          if(r['question_category']=='573'&&r['question_type']=='g4a'){
            if(r.value=="Yes"){
              chart7_count_array_test[7]=r.value_weight;

            }
            if(r.value=="No"){
              chart7_count_array_test[7]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart7_count_array_test[7]=r.value_weight;
            }
            if(r.value=="In development"){
              chart7_count_array_test[7]=r.value_weight;
             }

          }
          if(r['question_category']=='584'&&r['question_type']=='g4a'){
            if(r.value=="Yes"){
              chart7_count_array_test[8]=r.value_weight;

            }
            if(r.value=="No"){
              chart7_count_array_test[8]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart7_count_array_test[8]=r.value_weight;
            }
            if(r.value=="In development"){
              chart7_count_array_test[8]=r.value_weight;
             }
          }


          if(r['question_category']=='522'&&r['question_type']=='g5a'){
            if(r.value=="Yes"){
              chart8_count_array_test[0]=r.value_weight;;

            }
            if(r.value=="No"){
              chart8_count_array_test[0]=r.value_weight;;
            }
            if(r.value=="Unknown"){
              chart8_count_array_test[0]=r.value_weight;;
            }
            if(r.value=="In development"){
              chart8_count_array_test[0]=r.value_weight;;
             }

          }
          if(r['question_category']=='541'&&r['question_type']=='g5a'){
            if(r.value=="Yes"){
              chart8_count_array_test[1]=r.value_weight;

            }
            if(r.value=="No"){
              chart8_count_array_test[1]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart8_count_array_test[1]=r.value_weight;
            }
            if(r.value=="In development"){
              chart8_count_array_test[1]=r.value_weight;
             }

          }
          if(r['question_category']=='596'&&r['question_type']=='g5a'){
            if(r.value=="Yes"){
              chart8_count_array_test[2]=r.value_weight;

            }
            if(r.value=="No"){
              chart8_count_array_test[2]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart8_count_array_test[2]=r.value_weight;
            }
            if(r.value=="In development"){
              chart8_count_array_test[2]=r.value_weight;
             }
          }
          if(r['question_category']=='608'&&r['question_type']=='g5a'){
            if(r.value=="Yes"){
              chart8_count_array_test[3]=r.value_weight;

            }
            if(r.value=="No"){
              chart8_count_array_test[3]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart8_count_array_test[3]=r.value_weight;
            }
            if(r.value=="In development"){
              chart8_count_array_test[3]=r.value_weight;
             }

          }
          if(r['question_category']=='528'&&r['question_type']=='g5a'){
            if(r.value=="Yes"){
              chart8_count_array_test[4]=r.value_weight;

            }
            if(r.value=="No"){
              chart8_count_array_test[4]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart8_count_array_test[4]=r.value_weight;
            }
            if(r.value=="In Development"){
              chart8_count_array_test[4]=r.value_weight;
             }

          }
          if(r['question_category']=='552'&&r['question_type']=='g5a'){
            if(r.value=="Yes"){
              chart8_count_array_test[5]=r.value_weight;

            }
            if(r.value=="No"){
              chart8_count_array_test[5]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart8_count_array_test[5]=r.value_weight;
            }
            if(r.value=="In development"){
              chart8_count_array_test[5]=r.value_weight;
             }
            //  chart1_count_array_test.splice(9);

          }
          if(r['question_category']=='563'&&r['question_type']=='g5a'){
            if(r.value=="Yes"){
              chart8_count_array_test[6]=r.value_weight;

            }
            if(r.value=="No"){
              chart8_count_array_test[6]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart8_count_array_test[6]=r.value_weight;
            }
            if(r.value=="In development"){
              chart8_count_array_test[6]=r.value_weight;
             }

          }
          if(r['question_category']=='574'&&r['question_type']=='g5a'){
            if(r.value=="Yes"){
              chart8_count_array_test[7]=r.value_weight;

            }
            if(r.value=="No"){
              chart8_count_array_test[7]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart8_count_array_test[7]=r.value_weight;
            }
            if(r.value=="In development"){
              chart8_count_array_test[7]=r.value_weight;
             }

          }
          if(r['question_category']=='585'&&r['question_type']=='g5a'){
            if(r.value=="Yes"){
              chart8_count_array_test[8]=r.value_weight;

            }
            if(r.value=="No"){
              chart8_count_array_test[8]=r.value_weight;
            }
            if(r.value=="Unknown"){
              chart8_count_array_test[8]=r.value_weight;
            }
            if(r.value=="In development"){
              chart8_count_array_test[8]=r.value_weight;
             }
          }
          if(res[i]['question_category_type'] == 'g9'){
            if (res[i]['question_type'] == 'g9m'){
              chart9_datasets['Male'][chart11_subcategory[res[i]['sub_category']]]= Number(res[i]['value'])
            }
            else if(res[i]['question_type'] == 'g9f'){
              chart9_datasets['Female'][chart11_subcategory[res[i]['sub_category']]] = Number(res[i]['value'])
            }
          }
        }

        var chart1_total = 0;
        for (let v of chart1_count_array) chart1_total += v;
        for (let i in chart1_count_array) chart1_count_array[i] = +(chart1_count_array[i]/chart1_total*100).toFixed(0);

        var chart2_total = 0;
        for (let v of chart2_count_array) chart2_total += v;
        for (let i in chart2_count_array) chart2_count_array[i] = +(chart2_count_array[i]/chart2_total*100).toFixed(0);

        var chart3_total = 0;
        for (let v of chart3_count_array) chart3_total += v;
        for (let i in chart3_count_array) chart3_count_array[i] = +(chart3_count_array[i]/chart3_total*100).toFixed(0);

        var chart4_total = 0;
        for (let v of chart4_count_array) chart4_total += v;
        for (let i in chart4_count_array) chart4_count_array[i] = +(chart4_count_array[i]/chart4_total*100).toFixed(0);

        var chart5_total = 0;
        for (let v of chart5_count_array) chart5_total += v;
        for (let i in chart5_count_array) chart5_count_array[i] = +(chart5_count_array[i]/chart5_total*100).toFixed(0);

        var chart6_total = 0;
        for (let v of chart6_count_array) chart6_total += v;
        for (let i in chart6_count_array) chart6_count_array[i] = +(chart6_count_array[i]/chart6_total*100).toFixed(0);

        var chart7_total = 0;
        for (let v of chart7_count_array) chart7_total += v;
        for (let i in chart7_count_array) chart7_count_array[i] = +(chart7_count_array[i]/chart7_total*100).toFixed(0);

        var chart8_total = 0;
        for (let v of chart8_count_array) chart8_total += v;
        for (let i in chart8_count_array) chart8_count_array[i] = +(chart8_count_array[i]/chart8_total*100).toFixed(0);

        var chart10_total = 0;
        for (let v of chart10_count_array) chart10_total += v;
        for (let i in chart10_count_array) chart10_count_array[i] = +(chart10_count_array[i]/chart10_total*100).toFixed(0);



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


        chart1_title.text = [...this.translation['Gender analysis undertaken to inform national policies ']];
        chart2_title.text = [...this.translation['Gender mainstreaming objectives considered for']];
        chart3_title.text = [...this.translation['Gender dimensions incorporated by national stakeholders ']];
        chart4_title.text = [...this.translation['Performance-based mechanisms for staff to pursue gender']];
        chart5_title.text = [...this.translation['Status of policies to align and inform on investments to ']];
        chart6_title.text = [...this.translation['Adequate resources allocated to implement gender ']];
        chart7_title.text = [...this.translation['Inclusion of gender specialists in decison-making processes']];
        chart8_title.text = [...this.translation['Training to raise awareness on gender equality within lead']];
        chart9_title.text = [...this.translation['Staff in lead Ministries/Institutions for each SDG 6 indicator']];
        chart11_title.text = [...this.translation['Staff responsible for addressing water related gender issues in']];
        chart10_title.text = [...this.translation['Annual status of training to raise awareness on gender ']];



        // console.log('========1',chart2_title.text);
        // console.log('=========2',chart1_title.text);
        // console.log('========3',chart3_title.text);
        // console.log('========4',chart6_title.text);
        // console.log('========5',chart7_title.text);
        // console.log('========6',chart8_title.text);
        // console.log('========7',chart9_title.text);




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

        chart2_count_array_test=chart2_count_array_test.map(item=>arr[item-1]);
        this.chart2 = new Chart('canvas2', {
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
            title : chart2_title,
            legend:{
              display:false
            },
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

        chart6_count_array_test=chart6_count_array_test.map(item=>arr[item-1]);
              this.chart6 = new Chart('canvas6', {
                type: 'polarArea',
                data:{

                  labels:subcatlabels_small,
                  datasets: [{
                  //  datalabels : chart5_labels_test,
                   labels : subcatlabels_small,
                    data: chart6_count_array_test,
                    backgroundColor: chart6_count_array_test.map(item => cc.polarArea_colors_col1[item-1])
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

        chart7_count_array_test=chart7_count_array_test.map(item=>arr[item-1]);
              this.chart7 = new Chart('canvas7', {
                type: 'polarArea',
                data:{

                  labels:subcatlabels_small,
                  datasets: [{
                  //  datalabels : chart5_labels_test,
                   labels : subcatlabels_small,
                    data: chart7_count_array_test,
                    backgroundColor: chart7_count_array_test.map(item => cc.polarArea_colors_col1[item-1])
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


        chart8_count_array_test=chart8_count_array_test.map(item=>arr[item-1]);
              this.chart8 = new Chart('canvas8', {
                type: 'polarArea',
                data:{

                  labels:subcatlabels_small,
                  datasets: [{
                  //  datalabels : chart5_labels_test,
                   labels : subcatlabels_small,
                    data: chart8_count_array_test,
                    backgroundColor: chart8_count_array_test.map(item => cc.polarArea_colors_col1[item-1])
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

        cc.scales_y_employees_x_sdg6.xAxes[0].scaleLabel.labelString = this.translation['SDG 6 indicator'];
        cc.scales_y_employees_x_sdg6.yAxes[0].scaleLabel.labelString = this.translation['Number of employees'];
        var labels1=['6.1.1', '6.2.1', '6.3.1', '6.3.2', '6.4.1', '6.4.2', '6.5.1', '6.5.2', '6.6.1'];
        this.chart9 = new Chart('canvas9', {
          type: 'bar',
          data:{
            labels: labels1,
            datasets: [
              {
              data: chart9_datasets['Male'],
              borderWidth: 1,
              backgroundColor: cc.stackbarchart_colors[0],
              datalabels : cc.simple_datalabels,
              label: this.translation['male']
              },
              {
                data: chart9_datasets['Female'],
                borderWidth: 1,
                backgroundColor: cc.stackbarchart_colors[1],
                datalabels : cc.simple_datalabels_black,
                label : this.translation['female'],
              }
            ],
              },
            options: {
              plugins: {
                labels: {
                  render: () => {}
                }
              },
              tooltips: cc.barchart_tooltips_simple,
              layout: cc.barchart_layout,
              responsive: false,
              title : chart9_title,
              legend: {
                display: true,
                position: 'right',
                align: 'start'
              },
              scales: cc.scales_y_employees_x_sdg6,
            }
        });

        setInterval(() => {
          this.loading = false;
          this.chRef.markForCheck();
        }, 2000);
        res = null;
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
      this.chart10 = null;
      this.chart11 = null;



      if(this.subscription1)
        this.subscription1.unsubscribe();
      if(this.subscription2)
        this.subscription2.unsubscribe();
    }

    genderBtnClick(){
        this.router.navigateByUrl('/sdg/gender')
    }

    quesBtnClick(){
        this.router.navigateByUrl('/sdg/gender-quest')
    }
    dataBtnClick(){
        this.router.navigateByUrl('/sdg/gender-data')
    }
    reportBtnClick(){
        this.router.navigateByUrl('/sdg/gender-report')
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

         doc.setPage(2);  //specific pages
         doc.setPage(3);
         doc.setPage(4);
         doc.setPage(5);
         doc.setPage(6);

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
    doc.save('Gender Report.pdf');
  }
}
