import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Chart } from 'chart.js';
import 'chartjs-plugin-datalabels';
import { ResultService } from '../../_services/index';
import { environment } from '../../../environments/environment';
import * as jsPDF from 'jspdf';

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
        var chart6_line_values_3d = [];
        var chart6_line_values_2d = [];
        var chart7_line_ylabels = ['Unknown', 'Not Important', 'Somewhat Important', 'Very Important'];
        var chart7_line_xlabels = [];
        var chart7_line_values_3d = [];
        var chart7_line_values_2d = [];
        var blue_shades = [
            'rgba(202,223,232, 1)',
            'rgba(180,212,224, 1)',
            'rgba(156,200,216, 1)',
            'rgba(124,187,207, 1)',
            'rgba(75,172,198, 1)',
            'rgba(70,160,185, 1)',
            'rgba(64,148,171, 1)',
            'rgba(57,134,155, 1)',
            'rgba(49,118,137, 1)'
            ];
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


          if(r['question_category_type'] == 'p8'){
            var qto = r['question_type_order'], sco = r['sub_category_order'] ;
            if(sco == 1)
              chart6_line_xlabels[qto-1] = r['question_type_display']
            //six arrays initialized on the go at 1st level, one for each category
            if(!chart6_line_values_3d[co-1])
              chart6_line_values_3d[co-1] = [];
            //one to two arrays initialized on the go at 2nd level, one for each sub category
            if(!chart6_line_values_3d[co-1][sco-1])
              chart6_line_values_3d[co-1][sco-1] = [];
            //putting result values in the 3d array sorted by category order, sub category order, question type order
            chart6_line_values_3d[co-1][sco-1][qto-1] = r['value_weight'];
          }

          if(r['question_category_type'] == 'p9'){
            var qto = r['question_type_order'], sco = r['sub_category_order'] ;
            if(sco == 1)
              chart7_line_xlabels[qto-1] = r['question_type_display']
            if(!chart7_line_values_3d[co-1])
              chart7_line_values_3d[co-1] = [];
            if(!chart7_line_values_3d[co-1][sco-1])
              chart7_line_values_3d[co-1][sco-1] = [];
            chart7_line_values_3d[co-1][sco-1][qto-1] = r['value_weight'];
            }
        }

        var chart2_total = 0;
        for (let v of chart2_pie_values) chart2_total += v;
        for (let i in chart2_pie_values) chart2_pie_values[i] = parseFloat((chart2_pie_values[i]/chart2_total*100).toFixed(2));

        var chart3_total = 0;
        for (let v of chart3_pie_values) chart3_total += v;
        for (let i in chart3_pie_values) chart3_pie_values[i] = parseFloat((chart3_pie_values[i]/chart3_total*100).toFixed(2));

        var chart4_total = 0;
        for (let v of chart4_pie_values) chart4_total += v;
        for (let i in chart4_pie_values) chart4_pie_values[i] = parseFloat((chart4_pie_values[i]/chart4_total*100).toFixed(2));

        for(let cr in chart1_results){
          for(let scr in chart1_results[cr]){
              chart1_bar_ylabels.push(this.formatLabel(chart1_results[cr][scr]['sub_category_name'],80));
              chart1_bar_values.push(chart1_results[cr][scr]['value']);
          }
        }

        for(let cr in chart5_results){
          for(let scr in chart5_results[cr]){
              chart5_bar_ylabels.push(this.formatLabel(chart5_results[cr][scr]['sub_category_name'],16));
              chart5_bar_values.push(chart5_results[cr][scr]['value']);
          }
        }

        var step = 1, max=10;
        for(var i=0; i<chart5_bar_values.length; i++)
        if(chart5_bar_values[i] > max)
          max = chart5_bar_values[i];
        if(max>10){
          step = Math.floor((max+10)/10);
          max = (max+10)-max%10;
        }

        //converting above 3d array to 2d, to get result value arrays per sub-category to be shown as graph lines
        for(let cv in chart6_line_values_3d){
          for(let scv in chart6_line_values_3d[cv]){
              chart6_line_values_2d.push(chart6_line_values_3d[cv][scv]);
          }
        }

        for(let cv in chart7_line_values_3d){
          for(let scv in chart7_line_values_3d[cv]){
              chart7_line_values_2d.push(chart7_line_values_3d[cv][scv]);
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
                  formatter: function(value, context) {
                      return value + '%';
                  },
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
              tooltips: {
              enabled: true,
              mode: 'single',
              callbacks: {
                  label: function(tooltipItems, data) {
                      return data.datasets[tooltipItems.datasetIndex].data[tooltipItems.index] + '%';
                  }
              }
            },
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
            responsive: false,
            title : {
              padding:30,
              display: true,
              fontSize: 25,
              text: ['Proportion of lead Government Ministries/Institutions that are considering',
                    'structural or other changes in order to better achieve SDG 6 indicators']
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
                    stepSize: 20,
                    min:0,
                    max:100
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
                datalabels : {
                  formatter: function(value, context) {
                      return value + '%';
                  },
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
                },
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
            responsive: false,
            title : {
              padding:30,
              display: true,
              fontSize: 25,
              text: ['Perception: Is a lack of human capacity an important challenge',
              'to effective coordination between different bodies for SDG 6 overall?']
            },
            legend: {
              display: true,
              position: 'right',
            },
            tooltips: {
            enabled: true,
            mode: 'single',
              callbacks: {
                  label: function(tooltipItems, data) {
                      return data.datasets[tooltipItems.datasetIndex].data[tooltipItems.index] + '%';
                  }
              }
            },
          }
        });

        this.chart3 = new Chart('canvas3', {
          type: 'pie',
          data:{
            labels: chart3_pie_legend_values,

            datasets: [{
                datalabels : {
                  formatter: function(value, context) {
                      return value + '%';
                  },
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
                },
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
            responsive: false,
            title : {
              padding:30,
              display: true,
              fontSize: 25,
              text: ['Perception: Has the lead Government Ministry/Institution developed',
              'mechanisms for cooperation with private institutions for SDG 6 overall?']
            },
            legend: {
              display: true,
              position: 'right',
            },
            tooltips: {
            enabled: true,
            mode: 'single',
              callbacks: {
                  label: function(tooltipItems, data) {
                      return data.datasets[tooltipItems.datasetIndex].data[tooltipItems.index] + '%';
                  }
              }
            },
          }
        });

        this.chart4 = new Chart('canvas4', {
          type: 'pie',
          data:{
            labels: chart4_pie_legend_values,

            datasets: [{
                datalabels : {
                  formatter: function(value, context) {
                      return value + '%';
                  },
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
                },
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
            responsive: false,
            title : {
              padding:30,
              display: true,
              fontSize: 25,
              text: ['Perception: What level of international cooperation exists',
              'that aims to exchange information and learning for SDG 6 overall?']
            },
            legend: {
              display: true,
              position: 'right',
            },
            tooltips: {
            enabled: true,
            mode: 'single',
              callbacks: {
                  label: function(tooltipItems, data) {
                      return data.datasets[tooltipItems.datasetIndex].data[tooltipItems.index] + '%';
                  }
              }
            },
          }
        });

        this.chart5 = new Chart('canvas5', {
          type: 'bar',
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
            responsive: false,
            title : {
              padding:30,
              display: true,
              fontSize: 25,
              text: ['Number of Partners, including NGOs, International Organisations',
                      'and Donors Paticipating in National Coordination']
            },
            legend: {
              display: false
            },
            scales: {
              xAxes: [{
                display: true,
                scaleLabel: {
                    display: false,
                    labelString: 'this label shows, set display true'
                }
              }],
              yAxes: [{
                display: true,
                ticks: {
                    autoSkip: false,
                    beginAtZero:true,
                    stepSize: step,
                    min:0,
                    max:max
                },
              }],
            },
          gridLines: {
            display: false
          },
          }
        });

        this.chart6 = new Chart('canvas6', {
          type: 'line',
          data:{
            labels: chart6_line_xlabels,
            datasets: [{
            label: '6.1.1',
                data: chart6_line_values_2d[0],
                borderColor: blue_shades[0],
                backgroundColor: blue_shades[0],
            },
            {
            label: '6.2.1',
                data: chart6_line_values_2d[1],
                borderColor: blue_shades[1],
                backgroundColor: blue_shades[1],
            },
            {
            label: '6.3.1',
                data: chart6_line_values_2d[2],
                borderColor: blue_shades[2],
                backgroundColor: blue_shades[2],
            },
            {
            label: '6.3.2',
                data: chart6_line_values_2d[3],
                borderColor: blue_shades[3],
                backgroundColor: blue_shades[3],
            },
            {
            label: '6.4.1',
                data: chart6_line_values_2d[4],
                borderColor: blue_shades[4],
                backgroundColor: blue_shades[4],
                hidden: true,
            },
            {
            label: '6.4.2',
                data: chart6_line_values_2d[5],
                borderColor: blue_shades[5],
                backgroundColor: blue_shades[5],
                hidden: true,
            },
            {
            label: '6.5.1',
                data: chart6_line_values_2d[6],
                borderColor: blue_shades[6],
                backgroundColor: blue_shades[6],
                hidden: true,
            },
            {
            label: '6.5.2',
                data: chart6_line_values_2d[7],
                borderColor: blue_shades[7],
                backgroundColor: blue_shades[7],
                hidden: true,
            },
            {
            label: '6.6.1',
                data: chart6_line_values_2d[8],
                borderColor: blue_shades[8],
                backgroundColor: blue_shades[8],
                hidden: true,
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
            elements: {
              line: {
                fill: false
              }
            },
            responsive: false,
            title : {
              padding:30,
              display: true,
              fontSize: 25,
              text: 'Most Frequent Obstacles to Effective Coordination between Different Bodies'
            },
            legend: {
              display: true,
              position: 'right',
              labels: {
                fontColor: "#000080",
              }
            },
            scales: {
              xAxes: [{
                display: true,
                ticks: {
                  autoSkip: false
                },
              }],
              yAxes: [{
                    ticks: {
                      beginAtZero:false,
                      callback: function(value, index, values) {
                          return chart6_line_ylabels[value-1];
                      },
                      stepSize: 1
                    },
                    display: true,
              }],
            },
          gridLines: {
            display: false
          },
          }
        });

        this.chart7 = new Chart('canvas7', {
          type: 'line',
          data:{
            labels: chart7_line_xlabels,
            datasets: [{
                label: '6.1.1',
                data: chart7_line_values_2d[0],
                borderColor: blue_shades[0],
                backgroundColor: blue_shades[0],
            },
            {
                label: '6.2.1',
                data: chart7_line_values_2d[1],
                borderColor: blue_shades[1],
                backgroundColor: blue_shades[1],
            },
            {
                label: '6.3.1',
                data: chart7_line_values_2d[2],
                borderColor: blue_shades[2],
                backgroundColor: blue_shades[2],
            },
            {
                label: '6.3.2',
                data: chart7_line_values_2d[3],
                borderColor: blue_shades[3],
                backgroundColor: blue_shades[3],
            },
            {
                label: '6.4.1',
                data: chart7_line_values_2d[4],
                borderColor: blue_shades[4],
                backgroundColor: blue_shades[4],
                hidden: true,
            },
            {
                label: '6.4.2',
                data: chart7_line_values_2d[5],
                borderColor: blue_shades[5],
                backgroundColor: blue_shades[5],
                hidden: true,
            },
            {
                label: '6.5.1',
                data: chart7_line_values_2d[6],
                borderColor: blue_shades[6],
                backgroundColor: blue_shades[6],
                hidden: true,
            },
            {
                label: '6.5.2',
                data: chart7_line_values_2d[7],
                borderColor: blue_shades[7],
                backgroundColor: blue_shades[7],
                hidden: true,
            },
            {
                label: '6.6.1',
                data: chart7_line_values_2d[8],
                borderColor: blue_shades[8],
                backgroundColor: blue_shades[8],
                hidden: true,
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
            elements: {
              line: {
                fill: false
              }
            },
            responsive: false,
            title : {
              padding:30,
              display: true,
              fontSize: 25,
              text: 'Main Governance Challenges in Water Policy-making'
            },
            legend: {
              display: true,
              position: 'right',
              labels: {
                fontColor: "#000080",
              }
            },
            scales: {
              xAxes: [{
                display: true,
                ticks: {
                  autoSkip: false
                },
              }],
              yAxes: [{
                    ticks: {
                      beginAtZero:false,
                      callback: function(value, index, values) {
                          return chart7_line_ylabels[value-1];
                      },
                      stepSize: 1
                    },
                    display: true,
              }],
            },
          gridLines: {
            display: false
          },
          }
        });
      });
  }

  resourcesBtnClick(){
      this.router.navigateByUrl('/sdg/policy')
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

  getBase64Image(img){

    var canvas = document.createElement("canvas");
    canvas.width = img.width;
    canvas.height = img.height;
    var ctx = canvas.getContext("2d");
    ctx.drawImage(img, 0, 0, 1000, 600);
    var dataURL = canvas.toDataURL("image/png");
    return dataURL;
  }

  exportBtnClick(){

    let doc = new jsPDF('landscape');
    for(var i=1;i<8;i++){
     let imageData= this.getBase64Image(document.getElementById('canvas'+i));
       doc.addImage(imageData, "JPG",0,0);
       if(i<7)
        doc.addPage();
    }
    doc.save('Policy Report.pdf');
  }
}
