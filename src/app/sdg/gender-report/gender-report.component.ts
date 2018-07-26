import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Chart } from 'chart.js';
import { ResultService } from '../../_services/index';
import { environment } from '../../../environments/environment';

var COMP = environment.component.gender;

@Component({
  selector: 'app-gender-report',
  templateUrl: './gender-report.component.html',
  styleUrls: ['./gender-report.component.css']
})
export class GenderReportComponent implements OnInit {

  chart = []; // This will hold our chart info
  chart1 = [];
  chart2 = [];
  chart3 = [];
  chart4 = [];
  chart5 = [];
  constructor(private router: Router,private result: ResultService) { }

  ngOnInit() {

    this.result.getAll(COMP)
      .subscribe(res => {
        console.log(res);
        var chart_quest_type = '';
        var chart_quest_type_array = [];
        var chart_sum_type: number = 0;
        var chart_sum_type_array = [];
        var chart_count = 1;

        var chart1_quest_type = '';
        var chart1_quest_type_array = [];
        var chart1_sum_type: number = 0;
        var chart1_sum_type_array = [];
        var chart1_count = 1;

        var chart2_count = 0;
        var chart2_count_array = [];
        var chart2_label: string = '';
        var chart2_label_array = [];

        var chart3_count = 0;
        var chart3_count_array = [];
        var chart3_label: string = '';
        var chart3_label_array = [];

        var chart4_count = 0;
        var chart4_count_array = [];
        var chart4_label: string = '';
        var chart4_label_array = [];

        var chart5_count = 0;
        var chart5_count_array = [];
        var chart5_label: string = '';
        var chart5_label_array = [];

        for(var i = 0; i< res.length; i++){
          /*console.log(res[i]);*/
          if(res[i]['question_category_type'] == 'g2' && res[i]['question_type'] != chart_quest_type){
            if(res[i]['question_type'] == 'g2a'){
              chart2_label = res[i]['value'];
              chart2_count = 1;

            }
            chart_quest_type = res[i]['question_type']
            chart_quest_type_array.push(chart_quest_type)
            chart_sum_type = ((chart_sum_type/chart_count)/4) * 100;
            chart_sum_type_array.push(chart_sum_type)
            chart_sum_type = 0
            chart_sum_type = res[i]['value_weight']
            chart_count = 1;
          }

          else if(res[i]['question_category_type'] == 'g2' && res[i]['question_type'] == chart_quest_type){
            if(res[i]['question_type'] == 'g2a' && chart2_label == res[i]['value']){
              chart2_count = chart2_count + 1;
            } else if(res[i]['question_type'] == 'g2a' && chart2_label != res[i]['value']){
              chart2_label_array.push(chart2_label);
              chart2_count_array.push(chart2_count);
              chart2_label = res[i]['value'];
              chart2_count = 1;
            }
            chart_count = chart_count + 1;
            chart_sum_type = chart_sum_type + res[i]['value_weight'];
          } 
          // For chart3 & chart4
          else if(res[i]['question_category_type'] == 'g1' && res[i]['question_type'] != chart_quest_type){
            if(res[i]['question_type'] == 'g1b'){
              chart3_label = res[i]['value'];
              chart3_count = 1;
            } else if(res[i]['question_type'] == 'g1e'){
              chart4_label = res[i]['value'];
              chart4_count = 1;
            }
            chart_quest_type = res[i]['question_type']
            chart_quest_type_array.push(chart_quest_type)
            chart_sum_type = ((chart_sum_type/chart_count)/4) * 100;
            chart_sum_type_array.push(chart_sum_type)
            chart_sum_type = 0
            chart_sum_type = res[i]['value_weight']
            chart_count = 1;
          }

          else if(res[i]['question_category_type'] == 'g1' && res[i]['question_type'] == chart_quest_type){
            if(res[i]['question_type'] == 'g1b' && chart3_label == res[i]['value']){
              chart3_count = chart3_count + 1;
            } else if(res[i]['question_type'] == 'g1b' && chart3_label != res[i]['value']){
              chart3_label_array.push(chart3_label);
              chart3_count_array.push(chart3_count);
              chart3_label = res[i]['value'];
              chart3_count = 1;
            } else if(res[i]['question_type'] == 'g1e' && chart4_label == res[i]['value']){
              chart4_count = chart4_count + 1;
            } else if(res[i]['question_type'] == 'g1e' && chart4_label != res[i]['value']){
              chart4_label_array.push(chart4_label);
              chart4_count_array.push(chart4_count);
              chart4_label = res[i]['value'];
              chart4_count = 1;
            }
            chart_count = chart_count + 1;
            chart_sum_type = chart_sum_type + res[i]['value_weight'];
          }
          // For chart5
          else if(res[i]['question_category_type'] == 'g8' && res[i]['question_type'] != chart_quest_type){
            if(res[i]['question_type'] == 'g8'){
              chart5_label = res[i]['value'];
              chart5_count = 1;
            }
            chart_quest_type = res[i]['question_type']
            chart_quest_type_array.push(chart_quest_type)
            chart_sum_type = ((chart_sum_type/chart_count)/4) * 100;
            chart_sum_type_array.push(chart_sum_type)
            chart_sum_type = 0
            chart_sum_type = res[i]['value_weight']
            chart_count = 1;
          }

          else if(res[i]['question_category_type'] == 'g8' && res[i]['question_type'] == chart_quest_type){
            if(res[i]['question_type'] == 'g8' && chart5_label == res[i]['value']){
              chart5_count = chart5_count + 1;
            } else if(res[i]['question_type'] == 'g8' && chart5_label != res[i]['value']){
              chart5_label_array.push(chart5_label);
              chart5_count_array.push(chart5_count);
              chart5_label = res[i]['value'];
              chart5_count = 1;
            }
            chart_count = chart_count + 1;
            chart_sum_type = chart_sum_type + res[i]['value_weight'];
          }

          else if(res[i]['question_category_type'] == 'c3' && res[i]['question_type'] != chart1_quest_type){
            chart1_quest_type = res[i]['question_type']
            chart1_quest_type_array.push(chart1_quest_type)
            chart1_sum_type = ((chart1_sum_type/chart1_count)/4) * 100;
            chart1_sum_type_array.push(chart1_sum_type)
            chart1_sum_type = 0
            chart1_sum_type = res[i]['value_weight']
            chart1_count = 1;
          }else if(res[i]['question_category_type'] == 'c3' && res[i]['question_type'] == chart1_quest_type){
            chart1_count = chart1_count + 1;
            chart1_sum_type = chart1_sum_type + res[i]['value_weight'];
          }
          else{

          }
        }

        chart_sum_type = ((chart_sum_type/chart_count)/4) * 100;
        chart_sum_type_array.push(chart_sum_type)

        chart1_sum_type = ((chart1_sum_type/chart1_count)/4) * 100;
        chart1_sum_type_array.push(chart1_sum_type)

        chart2_label_array.push(chart2_label);
        chart2_count_array.push(chart2_count);

        chart3_label_array.push(chart3_label);
        chart3_count_array.push(chart3_count);

        chart4_label_array.push(chart4_label);
        chart4_count_array.push(chart4_count);

        chart5_label_array.push(chart5_label);
        chart5_count_array.push(chart5_count);

        console.log(chart_quest_type_array);
        console.log(chart_sum_type_array);

        this.chart = new Chart('canvas', {
          type: 'bar',
          data:{
            labels: chart_quest_type_array,
            datasets: [{
                label: 'Percentage',
                data: chart_sum_type_array.splice(1),
                borderWidth: 1,
                backgroundColor: 'orange'
            }]
          },
          options: {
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
              text: 'In which categories is it most critical to build capaciy in lead Ministries/Agencies for SDG 6?'
            },
            legend: {
              display: false
            },
            scales: {
              xAxes: [{
                display: true
              }],
              yAxes: [{
                display: true,
                ticks: {
                    beginAtZero:true
                }
              }],
            },
          }
        });
        console.log(chart1_quest_type_array);
        console.log(chart1_sum_type_array);

        this.chart1 = new Chart('canvas1', {
          type: 'bar',
          data:{
            labels: chart1_quest_type_array,
            datasets: [{
                label: 'Percentage',
                data: chart1_sum_type_array.splice(1),
                borderWidth: 1,
                backgroundColor: 'orange'
            }]
          },
          options: {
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
              text: 'Which mechanisms have been adopted to build capacity at national level and/or adjust it to new challenges under SDG 6?'
            },
            legend: {
              display: false
            },
            scales: {
              xAxes: [{
                display: true
              }],
              yAxes: [{
                display: true,
                ticks: {
                    beginAtZero:true
                }
              }],
            }
          }
        });

        console.log("chart2_label_array",chart2_label_array);
        console.log("chart2_count_array",chart2_count_array);

        this.chart2 = new Chart('canvas2', {
          type: 'pie',
          data:{
            labels: chart2_label_array,

            datasets: [{

                data: chart2_count_array,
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
              text: 'Perception: Do national level stakeholders regularly incorporate gender considerations in reviews or research commissioned for SDG 6 overall?'
            },

            legend: {
              display: true,
              position: 'right',
            },
          }
        });

        console.log(chart3_label_array);
        console.log(chart3_count_array);

        this.chart3 = new Chart('canvas3', {
          type: 'pie',
          data:{
            labels: chart3_label_array,

            datasets: [{

                data: chart3_count_array,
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
              text: 'Has gender analysis been undertaken to inform national policy responses to gender issues for SDG 6 overall?'
            },
            legend: {
              display: true,
              position: 'right',
            },
          }
        });

        console.log(chart4_label_array);
        console.log(chart4_count_array);

        this.chart4 = new Chart('canvas4', {
          type: 'pie',
          data:{
            labels: chart4_label_array,

            datasets: [{

                data: chart4_count_array,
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
              text: 'Do lead Ministry/Institutions allocate resources to implement their gender strategies for SDG 6 overall?'
            },
            legend: {
              display: true,
              position: 'right'
            },
          }
        });

        console.log(chart5_label_array);
        console.log(chart5_count_array);

        this.chart5 = new Chart('canvas5', {
          type: 'pie',
          data:{
            labels: chart5_label_array,

            datasets: [{

                data: chart5_count_array,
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
              text: 'Are there concrete mechanisms in place to compel staff to pursue gender mainstreaming and incentives to reward them for doing so?'
            },
            legend: {
              display: true,
              position: 'right'
            },
          }
        });
      });


  }

    genderBtnClick(){
        this.router.navigateByUrl('/sdg/gender-resource')
    }
}
