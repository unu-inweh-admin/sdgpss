import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Chart } from 'chart.js';
import 'chartjs-plugin-datalabels';
import { ResultService } from '../../_services/index';
import { environment } from '../../../environments/environment';
import * as jsPDF from 'jspdf';

var COMP = environment.component.capacity;

@Component({
  selector: 'app-capacity-report',
  templateUrl: './capacity-report.component.html',
  styleUrls: ['./capacity-report.component.css']
})
export class CapacityReportComponent implements OnInit {

  chart1 = [];
  chart2 = [];
  chart3 = [];
  chart4 = [];
  chart5 = [];
  constructor(private router: Router,private result: ResultService) { }

  ngOnInit() {

    this.result.getAll(COMP)
      .subscribe(res => {
        debugger;
        console.log(res);
        var chart1_quest_type = '';
        var chart1_quest_type_array = [];
        var chart1_sum_type: number = 0;
        var chart1_sum_type_array = [];
        var chart1_count = 1;

        var chart2_quest_type = '';
        var chart2_quest_type_array = [];
        var chart2_sum_type: number = 0;
        var chart2_sum_type_array = [];
        var chart2_count = 1;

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

          if(res[i]['question_category_type'] == 'c1' && res[i]['question_type'] != chart1_quest_type){

            if(res[i]['question_type'] == 'Human/ skills'){
              chart3_label = res[i]['value'];
              chart3_count = 1;
            }
            else if(res[i]['question_type'] == 'Knowledge and data'){
              chart4_label = res[i]['value'];
              chart4_count = 1;
            }
            else if(res[i]['question_type'] == 'Policy'){
              chart5_label = res[i]['value'];
              chart5_count = 1;
            }
            chart1_quest_type = res[i]['question_type']
            chart1_quest_type_array.push(chart1_quest_type)
            chart1_sum_type = parseFloat((((chart1_sum_type/chart1_count)/4) * 100).toFixed(2));
            chart1_sum_type_array.push(chart1_sum_type)
            chart1_sum_type = 0
            chart1_sum_type = res[i]['value_weight']
            chart1_count = 1;
          }

          else if(res[i]['question_category_type'] == 'c1' && res[i]['question_type'] == chart1_quest_type){

            if(res[i]['question_type'] == 'Human/ skills' && chart3_label == res[i]['value']){
              chart3_count = chart3_count + 1;
            }

            if(res[i]['question_type'] == 'Knowledge and data' && chart4_label == res[i]['value']){
              chart4_count = chart4_count + 1;
            }

            if(res[i]['question_type'] == 'Policy' && chart5_label == res[i]['value']){
              chart5_count = chart5_count + 1;
            }

            else if(res[i]['question_type'] == 'Human/ skills' && chart3_label != res[i]['value']){
              chart3_label_array.push(chart3_label);
              chart3_count_array.push(chart3_count);
              chart3_label = res[i]['value'];
              chart3_count = 1;
            }
            else if(res[i]['question_type'] == 'Knowledge and data' && chart4_label != res[i]['value']){
              chart4_label_array.push(chart4_label);
              chart4_count_array.push(chart4_count);
              chart4_label = res[i]['value'];
              chart4_count = 1;
            }
            else if(res[i]['question_type'] == 'Policy' && chart5_label != res[i]['value']){
              chart5_label_array.push(chart5_label);
              chart5_count_array.push(chart5_count);
              chart5_label = res[i]['value'];
              chart5_count = 1;
            }

            else{

            }

            chart1_count = chart1_count + 1;
            chart1_sum_type = chart1_sum_type + res[i]['value_weight'];

          }

          else if(res[i]['question_category_type'] == 'c3' && res[i]['question_type'] != chart2_quest_type){
            chart2_quest_type = res[i]['question_type']
            chart2_quest_type_array.push(chart2_quest_type)
            chart2_sum_type = parseFloat((((chart2_sum_type/chart2_count)/4) * 100).toFixed(2));
            chart2_sum_type_array.push(chart2_sum_type)
            chart2_sum_type = 0
            chart2_sum_type = res[i]['value_weight']
            chart2_count = 1;
          }else if(res[i]['question_category_type'] == 'c3' && res[i]['question_type'] == chart2_quest_type){
            chart2_count = chart2_count + 1;
            chart2_sum_type = chart2_sum_type + res[i]['value_weight'];
          }
          else{

          }
        }

        chart1_sum_type = parseFloat((((chart1_sum_type/chart1_count)/4) * 100).toFixed(2));
        chart1_sum_type_array.push(chart1_sum_type)

        chart2_sum_type = parseFloat((((chart2_sum_type/chart2_count)/4) * 100).toFixed(2));
        chart2_sum_type_array.push(chart2_sum_type)

        chart3_label_array.push(chart3_label);
        chart3_count_array.push(chart3_count);

        chart4_label_array.push(chart4_label);
        chart4_count_array.push(chart4_count);

        chart5_label_array.push(chart5_label);
        chart5_count_array.push(chart5_count);

        console.log(chart1_quest_type_array);
        console.log(chart1_sum_type_array);

        var chart3_total = 0;
        for (let v of chart3_count_array) chart3_total += v;
        for (let i in chart3_count_array) chart3_count_array[i] = parseFloat((chart3_count_array[i]/chart3_total*100).toFixed(2));

        var chart4_total = 0;
        for (let v of chart4_count_array) chart4_total += v;
        for (let i in chart4_count_array) chart4_count_array[i] = parseFloat((chart4_count_array[i]/chart4_total*100).toFixed(2));

        var chart5_total = 0;
        for (let v of chart5_count_array) chart5_total += v;
        for (let i in chart5_count_array) chart5_count_array[i] = parseFloat((chart5_count_array[i]/chart5_total*100).toFixed(2));

        var barchart_layout = {
            padding: {
                left: 50,
                right: 50,
                top: 50,
                bottom: 50
            }
        };
        var piechart_layout = {
            padding: {
                left: 150,
                right: 150,
                top: 50,
                bottom: 50
            }
        };
        var piechart_colors = [
            'rgba(255, 99, 132, 1)',
            'rgba(54, 162, 235, 1)',
            'rgba(255, 206, 86, 1)',
            'rgba(75, 192, 192, 1)',
            'rgba(153, 102, 255, 1)',
            'rgba(255, 159, 64, 1)'
        ];
        var percentage_datalabels = {
          display: true,
          align	: 'end',
          anchor : 'end',
          borderRadius: 4,
          color: '#001f3f',
          font: {
            weight: 'bold'
          },
          backgroundColor: function(context) {
            return context.dataset.backgroundColor;
          },
          formatter: function(value, context) {
              return value + '%';
          },
        };
        var percentage_ticks = {
            beginAtZero:true,
            stepSize: 20,
            min:0,
            max:100,
            callback: function(value, index, values) {
                return value + '%';
            },
        };
        var chart1_title = {
          padding:30,
          display: true,
          fontSize: 25,
          text: []
        };
        var chart2_title = Object.assign({}, chart1_title);
        var chart3_title = Object.assign({}, chart1_title);
        var chart4_title = Object.assign({}, chart1_title);
        var chart5_title = Object.assign({}, chart1_title);
        chart1_title.text = ['In which categories is it most critical to build capaciy', 'in lead Ministries/Agencies for SDG 6?'];
        chart2_title.text = ['Which mechanisms have been adopted to build capacity at national level', 'and/or adjust it to new challenges under SDG 6?'];
        chart3_title.text = ['How critical an issue is human capacity for the implementation of SDG 6?'];
        chart4_title.text = ['How critical an issue is the capacity to manage', 'knowledge for the implementation of SDG 6?'];
        chart5_title.text = ['How critical an issue is the capacity to make','policy for the implementation of SDG 6?'];

        var piechart_tooltips = {
          enabled: true,
          mode: 'single',
          callbacks: {
              label: function(tooltipItems, data) {
                  return data.labels[tooltipItems.index] + ': ' + data.datasets[tooltipItems.datasetIndex].data[tooltipItems.index] + '%';
              }
          }
        };
        var barchart_tooltips = {
          enabled: true,
          mode: 'single',
          callbacks: {
              label: function(tooltipItems, data) {
                  return data.datasets[tooltipItems.datasetIndex].data[tooltipItems.index] + '%';
              }
          }
        };
        this.chart1 = new Chart('canvas1', {
          type: 'bar',
          data:{
            labels: chart1_quest_type_array,
            datasets: [{
                data: chart1_sum_type_array.splice(1),
                borderWidth: 1,
                backgroundColor: 'orange',
                datalabels : percentage_datalabels
            }]
          },
          options: {
            tooltips: barchart_tooltips,
            plugins: {
              datalabels: {
                display: false
              }
            },
            layout: barchart_layout,
            responsive: false,
            title : chart1_title,
            legend: {
              display: false
            },
            scales: {
              xAxes: [{
                display: true
              }],
              yAxes: [{
                display: true,
                ticks: percentage_ticks
              }],
            },
          }
        });

        this.chart2 = new Chart('canvas2', {
          type: 'bar',
          data:{
            labels: chart2_quest_type_array,
            datasets: [{
                label: 'Percentage',
                data: chart2_sum_type_array.splice(1),
                borderWidth: 1,
                backgroundColor: 'orange',
                datalabels : percentage_datalabels
            }]
          },
          options: {
            tooltips: barchart_tooltips,
            plugins: {
              datalabels: {
                display: false
              }
            },
            layout: barchart_layout,
            responsive: false,
            title : chart2_title,
            legend: {
              display: false
            },
            scales: {
              xAxes: [{
                display: true,
                ticks: {
                  autoSkip: false
                },
              }],
              yAxes: [{
                display: true,
                ticks: percentage_ticks
              }],
            }
          }
        });

        this.chart3 = new Chart('canvas3', {
          type: 'pie',
          data:{
            labels: chart3_label_array,

            datasets: [{
                datalabels : percentage_datalabels,
                data: chart3_count_array,
                backgroundColor: piechart_colors,

            }],
          },
          options: {
            tooltips: piechart_tooltips,
            layout: piechart_layout,
            responsive: false,
            title : chart3_title,
            legend: {
              display: true,
              position: 'right',
            },
          }
        });

        this.chart4 = new Chart('canvas4', {
          type: 'pie',
          data:{
            labels: chart4_label_array,
            datasets: [{
                datalabels : percentage_datalabels,
                data: chart4_count_array,
                backgroundColor: piechart_colors,

            }],
          },
          options: {
            tooltips: piechart_tooltips,
            layout: piechart_layout,
            responsive: false,
            title : chart4_title,
            legend: {
              display: true,
              position: 'right',
            },
          }
        });

        this.chart5 = new Chart('canvas5', {
          type: 'pie',
          data:{
            labels: chart5_label_array,
            datasets: [{
                datalabels : percentage_datalabels,
                data: chart5_count_array,
                backgroundColor: piechart_colors,

            }],
          },
          options: {
            tooltips: piechart_tooltips,
            layout: piechart_layout,
            responsive: false,
            title : chart5_title,
            legend: {
              display: true,
              position: 'right'
            },
          }
        });
      });
  }

  resourcesBtnClick(){
    this.router.navigateByUrl('/sdg/capacity-resource')
  }

  getBase64Image(img){

    var canvas = document.createElement("canvas");
    console.log("image");
    canvas.width = img.width;
    canvas.height = img.height;
    var ctx = canvas.getContext("2d");
  //  ctx.rotate(90*Math.PI/180);
  //  ctx.scale(2,2);
    ctx.drawImage(img, 0, 0, 1000, 500);
    var dataURL = canvas.toDataURL("image/png");
    return dataURL;
  }

  exportBtnClick(){

    debugger;
    let doc = new jsPDF('landscape');
    for(var i=1;i<6;i++){
     let imageData= this.getBase64Image(document.getElementById('canvas'+i));
     console.log(imageData);
       doc.addImage(imageData, "JPG",0,0);
       if(i<5)
        doc.addPage();
    }
    doc.save('Capacity Report.pdf');
    }
}
