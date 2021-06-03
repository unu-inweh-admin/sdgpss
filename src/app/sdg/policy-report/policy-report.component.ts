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
         console.log(results);
          var co = r['category_order'];
          var sco = r['sub_category_order'];

          if(r['question_category_type']=='p3'){
            if(results[i].value==="Yes"){
              chart1_count_array_test.push(results[i]['value_weight']);

            }
            else if(results[i].value==="No"){
              chart1_count_array_test.push(results[i]['value_weight']);
            }
            else if(results[i].value==="Unknown"){
              chart1_count_array_test.push(results[i]['value_weight']);
            }
            else if(results[i].value==="In Development"){
              chart1_count_array_test.push(results[i]['value_weight']);
             }
             chart1_count_array_test.splice(9);
             console.log("chart1_count_array_test=>",chart1_count_array_test);

          }
          if(r['question_category_type']=='p5'){
            if(results[i].value==="Yes"){
              chart2_count_array_test.push(results[i]['value_weight']);

            }
            else if(results[i].value==="No"){
              chart2_count_array_test.push(results[i]['value_weight']);
            }
            else if(results[i].value==="Unknown"){
              chart2_count_array_test.push(results[i]['value_weight']);
            }
            else if(results[i].value==="In Development"){
              chart2_count_array_test.push(results[i]['value_weight']);
             }
             chart2_count_array_test.splice(9);
             console.log("chart2_count_array_test=>",chart2_count_array_test);

          }
          if(r['question_category_type']=='p6'){
            if(results[i].value==="Yes"){
              chart3_count_array_test.push(results[i]['value_weight']);

            }
            else if(results[i].value==="No"){
              chart3_count_array_test.push(results[i]['value_weight']);
            }
            else if(results[i].value==="Unknown"){
              chart3_count_array_test.push(results[i]['value_weight']);
            }
            else if(results[i].value==="In development"){
              chart3_count_array_test.push(results[i]['value_weight']);
             }

             chart3_count_array_test.splice(9);
             console.log("chart3_count_array_test=>",chart3_count_array_test);

          }
          if(r['question_category_type']=='p8'){
            if(results[i].value==="Yes"){
              chart4_count_array_test.push(results[i]['value_weight']);

            }
            else if(results[i].value==="No"){
              chart4_count_array_test.push(results[i]['value_weight']);
            }
            else if(results[i].value==="Unknown"){
              chart4_count_array_test.push(results[i]['value_weight']);
            }
            else if(results[i].value==="In Development"){
              chart4_count_array_test.push(results[i]['value_weight']);
             }
             chart4_count_array_test.splice(9);
             console.log("chart4_count_array_test=>",chart4_count_array_test);

          }
          if(r['question_category_type']=='p9'){
            if(results[i].value==="Yes"){
              chart5_count_array_test.push(results[i].value_weight);

            }
            else if(results[i].value==="No"){
              chart5_count_array_test.push(results[i]['value_weight']);
            }
            else if(results[i].value==="Unknown"){
              chart5_count_array_test.push(results[i]['value_weight']);
            }
            else if(results[i].value==="In Development"){
              chart5_count_array_test.push(results[i]['value_weight']);
             }
             chart5_count_array_test.splice(9)
             console.log("chart5_count_array_test=>",chart5_count_array_test);

          }

          if(r['question_category_type']=='p10'){
            if(results[i].value==="Yes"){
              chart6_count_array_test.push(results[i]['value_weight']);

            }
            else if(results[i].value==="No"){
              chart6_count_array_test.push(results[i]['value_weight']);
            }
            else if(results[i].value==="Unknown"){
              chart6_count_array_test.push(results[i]['value_weight']);
            }
            else if(results[i].value==="In development"){
              chart6_count_array_test.push(results[i]['value_weight']);
             }
             chart6_count_array_test.splice(9)

          }

          if(r['question_category_type']=='p11'){
            if(results[i].value==="Very High"){
              chart7_count_array_test.push(1);

            }
            else if(results[i].value==="Significant"){
              chart7_count_array_test.push(2);
            }
            else if(results[i].value==="Low"){
              chart7_count_array_test.push(3);
            }
            else if(results[i].value==="Unknown"){
              chart7_count_array_test.push(4);
             }
             console.log('chart7_count_array_test==>',chart7_count_array_test);
             chart7_count_array_test.splice(9)

          }
          if(r['question_category_type']=='p14'){
            if(results[i].value==="Yes"){
              chart8_count_array_test.push(results[i]['value_weight']);

            }
            else if(results[i].value==="No"){
              chart8_count_array_test.push(results[i]['value_weight']);
            }
            else if(results[i].value==="Unknown"){
              chart8_count_array_test.push(results[i]['value_weight']);
            }
            else if(results[i].value==="In Development"){
              chart8_count_array_test.push(results[i]['value_weight']);
             }
          //   chart8_count_array_test.splice(9)
            console.log('chart8_count_array_test==>',chart8_count_array_test);


          }

          if(r['question_type'] == '2 Default'){
            var value_weight_index = r['value_weight']-1;
            chart1_pie_values[value_weight_index] += 1;
          }
          else if(r['question_type'] == '12 Default'){
            var sci = get_subcat_index(co,sco);
            chart5_results[sci] = r['value'];
          }
          // else if(r['question_type'] == '8e'){
          //     chart2_pie_values[r['value_weight']-1]++;
          // }
          else if(r['question_type'] == '10 Default'){
              chart3_pie_values[r['value_weight']-1]++;
          }
          else if(r['question_type'] == '11a'){
            chart4_pie_values[r['value_weight']-1]++;
            // if(r['value_weight'] < 4)
            //     chart4_pie_values[r['value_weight']-1]++;
            // else if(r['value_weight'] == 6)
            //     chart4_pie_values[3]++;
          }
          // else if (r['question_category_type'] == 'p3'){
          //   chart11_datasets[r['value']][Number(r['question_type_order'])-1]++;
          //   chart11_sum_type_array[Number(r['question_type_order'])-1]++;
          // }
            // else if (r['question_type'] == '5b'){
            //   chart10_datasets[r['value']][1]++;
            //   chart10_sum_type_array[1]++;
            // }
            // else if (r['question_type'] == '5c'){
            //   chart10_datasets[r['value']][2]++;
            //   chart10_sum_type_array[2]++;
            // }

          // else if (r['question_category_type'] == 'p6'){
          //   if (r['question_type'] == '6a'){
          //     chart7_datasets[r['value']][0]++;
          //     chart7_sum_type_array[0]++;
          //   }
          //   else if (r['question_type'] == '6b'){
          //     chart7_datasets[r['value']][1]++;
          //     chart7_sum_type_array[1]++;
          //   }
          //   else if (r['question_type'] == '6c'){
          //     chart7_datasets[r['value']][2]++;
          //     chart7_sum_type_array[2]++;
          //   }
          //   else if (r['question_type'] == '6d'){
          //     chart7_datasets[r['value']][3]++;
          //     chart7_sum_type_array[3]++;
          //   }
          //   else if (r['question_type'] == '6e'){
          //     chart7_datasets[r['value']][4]++;
          //     chart7_sum_type_array[4]++;
          //   }
          //   else if (r['question_type'] == '6f'){
          //     chart7_datasets[r['value']][5]++;
          //     chart7_sum_type_array[5]++;
          //   }
          //   else if (r['question_type'] == '6g'){
          //     chart7_datasets[r['value']][6]++;
          //     chart7_sum_type_array[6]++;
          //   }
          //   else if (r['question_type'] == '6h'){
          //     chart7_datasets[r['value']][7]++;
          //     chart7_sum_type_array[7]++;
          //   }
          //   else if (r['question_type'] == '6i'){
          //     chart7_datasets[r['value']][8]++;
          //     chart7_sum_type_array[8]++;
          //   }
          // }
          // else if (r['question_category_type'] == 'p9'){
          //   let value = r['value'].toLowerCase()
          //   if (r['question_type'] == '9a'){
          //     chart8_datasets[value][0]++;
          //     chart8_sum_type_array[0]++;
          //   }
          //   else if (r['question_type'] == '9b'){
          //     chart8_datasets[value][1]++;
          //     chart8_sum_type_array[1]++;
          //   }
          //   else if (r['question_type'] == '9c'){
          //     chart8_datasets[value][2]++;
          //     chart8_sum_type_array[2]++;
          //   }
          //   else if (r['question_type'] == '9d'){
          //     chart8_datasets[value][3]++;
          //     chart8_sum_type_array[3]++;
          //   }
          //   else if (r['question_type'] == '9e'){
          //     chart8_datasets[value][4]++;
          //     chart8_sum_type_array[4]++;
          //   }
          //   else if (r['question_type'] == '9f'){
          //     chart8_datasets[value][5]++;
          //     chart8_sum_type_array[5]++;
          //   }
          // }
          // else if(r['question_category_type'] == 'p13'){
          //   var sci = get_subcat_index(co,sco);
          //   chart9_results[sci] = r['value'];
          // }
          // else if(r['question_category_type'] == 'p14' && r['question_type'] == '14a'){
          //     chart6_pie_values[r['value_weight']-1]++;
          // }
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

        chart1_title.text = [this.translation['Institutions considering structural changes to achieve SDG 6']];
        chart2_title.text = [this.translation['Lack of staff and time as an obstacle to achieve SDG 6']];
        chart3_title.text = [...this.translation['Mechanisms existing for cooperation with private sector to achieve SDG 6']];
        chart4_title.text = [this.translation['Level of cooperation with other countries to achieve SDG 6']];
        chart5_title.text = [...this.translation['Development partners collaborating with government for each SDG 6 indicator']];
        chart6_title.text = [...this.translation['Public awareness efforts led by the national government for achieving SDG 6']];
        chart7_title.text = [...this.translation['Status of water related policies for equity at national level for achieving SDG 6 ']];
        chart8_title.text = [...this.translation['Challenges in water policymaking at national level for achieving SDG 6']];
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
