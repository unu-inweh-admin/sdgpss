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

            if(qtp == 'f1'){
          		total_expense[sub_cat_index]= Number(res[i].value);
          	}
          	else if(qtp == 'f2'){
          		available_funds[sub_cat_index] = Number(res[i].value);
          	}
          	else if(qtp == 'f3'){
          		funds_needed[sub_cat_index]= Number(res[i].value);
          	}
            else if(qtp == 'f5'){
              if(res[i].value==="Yes"){
                chart1_count_array_test.push(res[i]['value_weight']);

              }
              else if(res[i].value==="No"){
                chart1_count_array_test.push(res[i]['value_weight']);
              }
              else if(res[i].value==="Unknown"){
                chart1_count_array_test.push(res[i]['value_weight']);
              }
              else if(res[i].value==="In development"){
                chart1_count_array_test.push(res[i]['value_weight']);
                            }

          	}

          	// else if(qtp == "f4" || qtp == "f5" || qtp == "f6" || qtp == "f7" || qtp == "f8" || qtp == "f9" || qtp == "f10" || qtp == "f11"){
            //   if (res[i].value_weight == 1)
            //     financial_flows[sub_cat_index].count1++;
            //   else if (res[i].value_weight == 3)
            //     financial_flows[sub_cat_index].count3++;
            // }
            else if(qtp == "f12"){
                // var weight_index=res[i].value_weight-1;
                // qt_f12_labels_count[weight_index]++;
                // f12_count++;
                if(res[i].value==="Yes"){
                  chart2_count_array_test.push(res[i]['value_weight']);

                }
                else if(res[i].value==="No"){
                  chart2_count_array_test.push(res[i]['value_weight']);
                }
                else if(res[i].value==="Unknown"){
                  chart2_count_array_test.push(res[i]['value_weight']);
                }
                else if(res[i].value==="In development"){
                  chart2_count_array_test.push(res[i]['value_weight']);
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
            else if(qtp == "f17"){
              // var weight_index=res[i].value_weight-1;
              // qt_f12_labels_count[weight_index]++;
              // f12_count++;
              if(res[i].value==="Yes"){
                chart3_count_array_test.push(res[i]['value_weight']);

              }
              else if(res[i].value==="No"){
                chart3_count_array_test.push(res[i]['value_weight']);
              }
              else if(res[i].value==="Unknown"){
                chart3_count_array_test.push(res[i]['value_weight']);
              }
              else if(res[i].value==="In development"){
                chart3_count_array_test.push(res[i]['value_weight']);
                            }
                  }
            else if(qtp == "f18"){
                    // var weight_index=res[i].value_weight-1;
                    // qt_f12_labels_count[weight_index]++;
                    // f12_count++;
                    if(res[i].value==="Yes"){
                      chart4_count_array_test.push(res[i]['value_weight']);
                    }
                    else if(res[i].value==="No"){
                      chart4_count_array_test.push(res[i]['value_weight']);
                    }
                    else if(res[i].value==="Unknown"){
                      chart4_count_array_test.push(res[i]['value_weight']);
                    }
                    else if(res[i].value==="In development"){
                      chart4_count_array_test.push(res[i]['value_weight']);
                      }
                        }

                        else if(qtp == "f19"){
                          // var weight_index=res[i].value_weight-1;
                          // qt_f12_labels_count[weight_index]++;
                          // f12_count++;
                          if(res[i].value==="Yes"){
                            chart5_count_array_test.push(res[i]['value_weight']);
                          }
                          else if(res[i].value==="No"){
                            chart5_count_array_test.push(res[i]['value_weight']);
                          }
                          else if(res[i].value==="Unknown"){
                            chart5_count_array_test.push(res[i]['value_weight']);
                          }
                          else if(res[i].value==="In development"){
                            chart5_count_array_test.push(res[i]['value_weight']);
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

          let arr=[4,2,1,3];

          let a1=chart1_count_array_test[0];
          let a2=chart1_count_array_test[1];
          let a3=chart1_count_array_test[2];
          let a4=chart1_count_array_test[3];
          let a5=chart1_count_array_test[4];
          let a6=chart1_count_array_test[5];
          let a7=chart1_count_array_test[6];
          let a8=chart1_count_array_test[7];
          let a9=chart1_count_array_test[8];

          let chart1_count_array_test_new=[a2,a3,a4,a5,a6,a1,a7,a8,a9];

          chart1_count_array_test_new=chart1_count_array_test_new.map(item=>arr[item-1]);
          this.chart1 = new Chart('canvas1', {
            type: 'polarArea',
            data:{

              labels:subcatlabels_small,
              datasets: [{
              //  datalabels : chart5_labels_test,
               labels : subcatlabels_small,
                data: chart1_count_array_test_new,
                backgroundColor: chart1_count_array_test_new.map(item => cc.polarArea_colors_col1[item-1])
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
console.log('chart1',chart1_count_array_test_new)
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
          let b1=chart3_count_array_test[0];
          let b2=chart3_count_array_test[1];
          let b3=chart3_count_array_test[2];
          let b4=chart3_count_array_test[3];
          let b5=chart3_count_array_test[4];
          let b6=chart3_count_array_test[5];
          let b7=chart3_count_array_test[6];
          let b8=chart3_count_array_test[7];
          let b9=chart3_count_array_test[8];

          let chart3_count_array_test_new=[b2,b3,b4,b5,b6,b1,b7,b8,b9];

          chart3_count_array_test_new=chart3_count_array_test_new.map(item=>arr[item-1]);
          this.chart3 = new Chart('canvas3', {
            type: 'polarArea',
            data:{

              labels:subcatlabels_small,
              datasets: [{
              //  datalabels : chart5_labels_test,
               labels : subcatlabels_small,
                data: chart3_count_array_test_new,
                backgroundColor: chart3_count_array_test_new.map(item => cc.polarArea_colors_col1[item-1])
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

console.log('chart3',chart3_count_array_test_new);
          //change the translation of labels
          cc.scales_y_score_x_sdg6.xAxes[0].scaleLabel.labelString = this.translation[cc.scales_y_score_x_sdg6.xAxes[0].scaleLabel.labelString]
          cc.scales_y_score_x_sdg6.yAxes[0].scaleLabel.labelString = this.translation['Score (0-100)']

          let c1=chart4_count_array_test[0];
          let c2=chart4_count_array_test[1];
          let c3=chart4_count_array_test[2];
          let c4=chart4_count_array_test[3];
          let c5=chart4_count_array_test[4];
          let c6=chart4_count_array_test[5];
          let c7=chart4_count_array_test[6];
          let c8=chart4_count_array_test[7];
          let c9=chart4_count_array_test[8];

          let chart4_count_array_test_new=[c2,c3,c4,c5,c6,c1,c7,c8,c9];




          chart4_count_array_test_new=chart4_count_array_test_new.map(item=>arr[item-1]);
          this.chart4 = new Chart('canvas4', {
            type: 'polarArea',
            data:{

              labels:subcatlabels_small,
              datasets: [{
              //  datalabels : chart5_labels_test,
               labels : subcatlabels_small,
                data: chart4_count_array_test_new,
                backgroundColor: chart4_count_array_test_new.map(item => cc.polarArea_colors_col1[item-1])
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
console.log('chart4',chart4_count_array_test_new);

          let d1=chart2_count_array_test[0];
          let d2=chart2_count_array_test[1];
          let d3=chart2_count_array_test[2];
          let d4=chart2_count_array_test[3];
          let d5=chart2_count_array_test[4];
          let d6=chart2_count_array_test[5];
          let d7=chart2_count_array_test[6];
          let d8=chart2_count_array_test[7];
          let d9=chart2_count_array_test[8];

          let chart2_count_array_test_new=[c2,c3,c4,c5,c6,c1,c7,c8,c9];

          chart2_count_array_test_new=chart2_count_array_test_new.map(item=>arr[item-1]);
          this.chart5 = new Chart('canvas5', {
            type: 'polarArea',
            data:{

              labels:subcatlabels_small,
              datasets: [{
              //  datalabels : chart5_labels_test,
               labels : subcatlabels_small,
                data: chart2_count_array_test_new,
                backgroundColor: chart2_count_array_test_new.map(item => cc.polarArea_colors_col1[item-1])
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
console.log('chart5',chart2_count_array_test_new);

          let e1=chart5_count_array_test[0];
          let e2=chart5_count_array_test[1];
          let e3=chart5_count_array_test[2];
          let e4=chart5_count_array_test[3];
          let e5=chart5_count_array_test[4];
          let e6=chart5_count_array_test[5];
          let e7=chart5_count_array_test[6];
          let e8=chart5_count_array_test[7];
          let e9=chart5_count_array_test[8];
          
          let chart5_count_array_test_new=[e2,e3,e4,e5,e6,e1,e7,e8,e9];
          
          chart5_count_array_test_new=chart5_count_array_test_new.map(item=>arr[item-1]);
          this.chart6 = new Chart('canvas6', {
            type: 'polarArea',
            data:{

              labels:subcatlabels_small,
              datasets: [{
              //  datalabels : chart5_labels_test,
               labels : subcatlabels_small,
                data: chart5_count_array_test_new,
                backgroundColor: chart5_count_array_test_new.map(item => cc.polarArea_colors_col1[item-1])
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
console.log('chart6',chart5_count_array_test_new);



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
<<<<<<< HEAD
         doc.addImage(canvas[i].toDataURL("image/png"), "PNG",0,y,297,height);
         if(i>0){
       doc.setFillColor(35,149,97);  //green
       doc.rect(230, 90, 6, 6, 'F');
       doc.text('Adequate',240,95);
       doc.setFillColor(171,217,214);  //blue
       doc.rect(230, 100, 6, 6, 'F');
       doc.text('In development',240,105);
       doc.setFillColor(203,51,31);   //red
       doc.rect(230, 110, 6, 6, 'F');
       doc.text('Inadequate',240,115);
       doc.setFillColor(59,61,62);    //black
       doc.rect(230, 120, 6, 6, 'F');
       doc.text('Unknown/No data',240,125);
	}
 
=======
          doc.addImage(canvas[i].toDataURL("image/png"), "PNG",0,y,297,height);

       if(i > 0){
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
>>>>>>> 021dd8b658486abfb8775efaa1d76798d893a5b1
           if(i<(canvas.length-1))
            doc.addPage();
        }
    doc.save('Finance Report.pdf');
    }
}
