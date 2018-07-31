import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Chart } from 'chart.js';
import 'chartjs-plugin-datalabels';
import { ResultService } from '../../_services/index';
import { environment } from '../../../environments/environment';

var COMP = environment.component.policy;

@Component({
  selector: 'app-policy-report',
  templateUrl: './policy-report.component.html',
  styleUrls: ['./policy-report.component.css']
})
export class PolicyReportComponent implements OnInit {

  chart1 = [];
  chart2 = [];
  chart3 = [];
  chart4 = [];
  chart5 = [];
  chart6 = [];
  chart7 = [];
  constructor(private router: Router, private result: ResultService) { }

  ngOnInit() {

    this.result.getAll(COMP)
      .subscribe(results => {
      debugger;
        console.log(results);
        var chart1_bar_ylabels = [];
        var chart1_bar_values = [];
        var chart1_results = [[]];
        var chart2_pie_legend_values = ['N/A', 'Not Important', 'Somewhat Important', 'Very Important'];
        var chart2_pie_values = [0,0,0,0];
        var chart3_pie_legend_values = ['No', 'Unknown', 'Other'];
        var chart3_pie_values = [0,0,0];
        var chart4_pie_legend_values = ['Very High', 'Significant', 'Low', 'Other'];
        var chart4_pie_values = [0,0,0,0];
        var chart5_bar_ylabels = [];
        var chart5_bar_values = [];
        var chart5_results = [[]];
        var chart6_line_ylabels = ['Unknown', 'Not Important', 'Somewhat Important', 'Very Important'];
        var chart6_line_xlabels = [];
        var chart6_line_values = [[],[],[],[],[],[],[],[],[],[],[]];
        //go through each result and fill data arrays for each of the charts
        for(var i = 0; i< results.length; i++){
          var r = results[i];
          var co = r['category_order'];
          var sco = r['sub_category_order'];
          if(r['question_type'] == '2 Default'){
            if(!chart1_results[co-1])
              chart1_results[co-1]=[];
            chart1_results[co-1][sco-1] = {'sub_category_name': r['sub_category_name'], 'value': r['value']};
          }
          else if(r['question_type'] == '12 Default'){
            if(!chart5_results[co-1])
              chart5_results[co-1]=[];
            chart5_results[co-1][sco-1] = {'sub_category_name': r['sub_category_name'], 'value': r['value']};
          }
          else if(r['question_type'] == '8f'){
              chart2_pie_values[r['value_weight']-1]++;
          }
          else if(r['question_type'] == '10 Default'){
          if(r['value_weight']>1)
              chart3_pie_values[r['value_weight']-2]++;
          }
          else if(r['question_type'] == '11a'){
            if(r['value_weight'] < 4)
                chart4_pie_values[r['value_weight']-1]++;
            else if(r['value_weight'] == 6)
                chart4_pie_values[3]++;
          }
//          if(r['question_category_type'] == 'p8'){
//          var qto = r['question_type_order'], sco = r['sub_category_order'] ;
//          if(sco == 1)
//            chart6_line_xlabels[qto-1] = r['question_type_display']
//
//          chart6_line_values[sco-1][qto-1] = r['value_weight']
//          console.log(r['question_type_display']);
//          }
        }

        console.log(chart6_line_xlabels);
        console.log(chart6_line_values);

//        linechart6
//Most Frequent Obstacles to Effective Coordination between Different Bodies
//xlabels are qtypes 8a to 8o (left to right)
//ylabels are very important, somewhat important, not important, unknown (top to bottom)
//result of all questions 8a to 8o in qcattype p8 in all subcategories

        for(let cr in chart1_results){
          for(let scr in chart1_results[cr]){
              chart1_bar_ylabels.push(chart1_results[cr][scr]['sub_category_name']);
              chart1_bar_values.push(chart1_results[cr][scr]['value']);
          }
        }
        for(let cr in chart5_results){
          for(let scr in chart5_results[cr]){
              chart5_bar_ylabels.push(chart5_results[cr][scr]['sub_category_name']);
              chart5_bar_values.push(chart5_results[cr][scr]['value']);
          }
        }

        this.chart1 = new Chart('canvas1', {
          type: 'horizontalBar',
          data:{
            labels: chart1_bar_ylabels,
            datasets: [{
                label: 'Percentage',
                data: chart1_bar_values,
                borderWidth: 1,
                backgroundColor: 'orange',
                datalabels : {
                  align	: 'end',
                  anchor : 'end',
                  display: true,
                  backgroundColor: function(context) {
                    return context.dataset.backgroundColor;
                  },
                  borderRadius: 4,
                  color: '#001f3f',
                  font: {
                    weight: 'bold'
                  }
                }
            }]
          },
          options: {
          tooltips: true,
            plugins: {
              datalabels: {
                display: false
              }
            },
            layout: {
                padding: {
                    left: 50,
                    right: 50,
                    top: 50,
                    bottom: 50
                }
            },
            responsive: true,
            title : {
              display: true,
              fontSize: 20,
              text: 'Proportion of lead Government Ministries/Institutions that are considering structural or other changes in order to better achieve SDG 6 indicators'
            },
            legend: {
              display: false
            },
            scales: {
              xAxes: [{
                display: true,
                ticks: {
                    beginAtZero:true,
                    callback: function(value, index, values) {
                        return value + '%';
                    },
                    stepSize: 20
                },
                scaleLabel: {
                    display: false,
                    labelString: 'this label shows, set display true'
                }
              }],
              yAxes: [{
                display: true,
              }],
            },
          gridLines: {
            display: false
          },
          }
        });

        this.chart5 = new Chart('canvas5', {
          type: 'horizontalBar',
          data:{
            labels: chart5_bar_ylabels,
            datasets: [{
                label: 'Percentage',
                data: chart5_bar_values,
                borderWidth: 1,
                backgroundColor: 'orange',
                datalabels : {
                  align	: 'end',
                  anchor : 'end',
                  display: true,
                  backgroundColor: function(context) {
                    return context.dataset.backgroundColor;
                  },
                  borderRadius: 4,
                  color: '#001f3f',
                  font: {
                    weight: 'bold'
                  }
                }
            }]
          },
          options: {
          tooltips: true,
            plugins: {
              datalabels: {
                display: false
              }
            },
            layout: {
                padding: {
                    left: 50,
                    right: 50,
                    top: 50,
                    bottom: 50
                }
            },
            responsive: true,
            title : {
              display: true,
              fontSize: 20,
              text: 'Number of Partners, including NGOs, International Organisations and Donors Paticipating in National Coordination'
            },
            legend: {
              display: false
            },
            scales: {
              xAxes: [{
                display: true,
                ticks: {
                    beginAtZero:true,
                    callback: function(value, index, values) {
                        return value + '%';
                    },
                    stepSize: 20
                },
                scaleLabel: {
                    display: false,
                    labelString: 'this label shows, set display true'
                }
              }],
              yAxes: [{
                display: true,
              }],
            },
          gridLines: {
            display: false
          },
          }
        });

        this.chart2 = new Chart('canvas2', {
          type: 'pie',
          data:{
            labels: chart2_pie_legend_values,

            datasets: [{

                data: chart2_pie_values,
                backgroundColor: [
                    'rgba(255, 99, 132, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 206, 86, 1)',
                    'rgba(75, 192, 192, 1)',
                    'rgba(153, 102, 255, 1)',
                    'rgba(255, 159, 64, 1)'
                ],

            }],
          },
          options: {
            plugins: {
              datalabels: {
                display: true
              }
            },
            layout: {
                padding: {
                    left: 150,
                    right: 150,
                    top: 50,
                    bottom: 50
                }
            },
            responsive: true,
            title : {
              display: true,
              fontSize: 25,
              text: 'Perception: Is a lack of human capacity an important challenge to effective coordination between different bodies for SDG 6 overall?'
            },

            legend: {
              display: true,
              position: 'right',
            },
          }
        });

        this.chart3 = new Chart('canvas3', {
          type: 'pie',
          data:{
            labels: chart3_pie_legend_values,

            datasets: [{

                data: chart3_pie_values,
                backgroundColor: [
                    'rgba(255, 99, 132, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 206, 86, 1)',
                    'rgba(75, 192, 192, 1)',
                    'rgba(153, 102, 255, 1)',
                    'rgba(255, 159, 64, 1)'
                ],

            }],
          },
          options: {
            plugins: {
              datalabels: {
                display: true
              }
            },
            layout: {
                padding: {
                    left: 150,
                    right: 150,
                    top: 50,
                    bottom: 50
                }
            },
            responsive: true,
            title : {
              display: true,
              fontSize: 25,
              text: 'Perception: Has the lead Government Ministry/Institution developed mechanisms for cooperation with private institutions for SDG 6 overall?'
            },

            legend: {
              display: true,
              position: 'right',
            },
          }
        });

        this.chart4 = new Chart('canvas4', {
          type: 'pie',
          data:{
            labels: chart4_pie_legend_values,

            datasets: [{

                data: chart4_pie_values,
                backgroundColor: [
                    'rgba(255, 99, 132, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 206, 86, 1)',
                    'rgba(75, 192, 192, 1)',
                    'rgba(153, 102, 255, 1)',
                    'rgba(255, 159, 64, 1)'
                ],

            }],
          },
          options: {
            plugins: {
              datalabels: {
                display: true
              }
            },
            layout: {
                padding: {
                    left: 150,
                    right: 150,
                    top: 50,
                    bottom: 50
                }
            },
            responsive: true,
            title : {
              display: true,
              fontSize: 25,
              text: 'Perception: Has the lead Government Ministry/Institution developed mechanisms for cooperation with private institutions for SDG 6 overall?'
            },

            legend: {
              display: true,
              position: 'right',
            },
          }
        });
      });


  }

    capacityBtnClick(){
        this.router.navigateByUrl('/sdg/policy-resource')
    }
}

/*
barchart1
Proportion of lead Government Ministries/Institutions that are considering structural or other changes in order to better achieve SDG 6 indicators
ylabels: subcategories 6.1.1 ... 6.6.1 (top to bottom)
xlabels: 0%, 20% .... 100%
result of default question in qcattype p2

piechart2
Perception: Is a lack of human capacity an important challenge to effective coordination between different bodies for SDG 6 overall?
labels: n/a, not important, somewhat important, very important
count of question 8f in qcattype p8 from all subcategories

piechart3
Perception: Has the lead Government Ministry/Institution developed mechanisms for cooperation with private institutions for SDG 6 overall?
labels: no, other, unknown
count of question 10a in qcattype p10 from all subcategories

piechart4
Perception: What level of international cooperation exists that aims to exchange information and learning for SDG 6 overall?
labels: very high, significant, other, low
count of question 11a in qcattype p11 from all subcategories

barchart5
Number of Partners, including NGOs, International Organisations and Donors Paticipating in National Coordination
xlabels subcategories
ylabels 1,0.9...0 (top to bottom)
result of question 12a in qcattype p12 from all subcategories

linechart6
Most Frequent Obstacles to Effective Coordination between Different Bodies
xlabels are qtypes 8a to 8o (left to right)
ylabels are very important, somewhat important, not important, unknown (top to bottom)
result of all questions 8a to 8o in qcattype p8 in all subcategories

chart7-coordination between different bodies
Main Governance Challenges in Water Policy-making
xlabels are qtypes 9a to 9m
ylabels are very important, somewhat important, not important, unknown (top to bottom)
result of all questions 9a to 9m in qcattype p9 in all subcategories
*/
