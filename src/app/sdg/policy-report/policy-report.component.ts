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

var COMP = environment.component.policy;
var cc = GlobalVariables.ChartConfig;

@Component({
  selector: 'app-policy-report',
  templateUrl: './policy-report.component.html',
  styleUrls: ['./policy-report.component.css']
})

export class PolicyReportComponent implements OnInit, OnDestroy {

  chart1 = [];
  chart2 = [];
  chart3 = [];
  chart4 = [];
  chart5 = [];
  chart6 = [];
  chart7 = [];
  loading = true;
  subscription1:Subscription;
  subscription2:Subscription;
  userRole: boolean;

  constructor(private router: Router,
    private alertService: AlertService,
    private result: ResultService,
    private chRef: ChangeDetectorRef
    ) { }

  ngOnInit() {
    $(".header_active").removeClass("header_active")
    $(".policy-click").addClass("header_active")
    this.userRole = [1,3].includes(JSON.parse(localStorage.getItem('currentUserId')).role);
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

        for(let cr in chart1_results){
          for(let scr in chart1_results[cr]){
              chart1_bar_ylabels.push(this.formatLabel(chart1_results[cr][scr]['sub_category_name'],75));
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

        var chart1_title = Object.assign({}, cc.chart_title);
        var chart2_title = Object.assign({}, cc.chart_title);
        var chart3_title = Object.assign({}, cc.chart_title);
        var chart4_title = Object.assign({}, cc.chart_title);
        var chart5_title = Object.assign({}, cc.chart_title);
        var chart6_title = Object.assign({}, cc.chart_title);
        var chart7_title = Object.assign({}, cc.chart_title);
        chart1_title.text = ['Proportion of lead Government Ministries/Institutions that are considering',
                  'structural or other changes in order to better achieve SDG 6 indicators'];
        chart2_title.text = ['Perception: Is a lack of human capacity an important challenge',
            'to effective coordination between different bodies for SDG 6 overall?'];
        chart3_title.text = ['Perception: Has the lead Government Ministry/Institution developed',
            'mechanisms for cooperation with private institutions for SDG 6 overall?'];
        chart4_title.text = ['Perception: What level of international cooperation exists',
            'that aims to exchange information and learning for SDG 6 overall?'];
        chart5_title.text = ['Number of Partners, including NGOs, International Organisations',
                    'and Donors Paticipating in National Coordination'];
        chart6_title.text = ['Most Frequent Obstacles to Effective Coordination between Different Bodies'];
        chart7_title.text = ['Main Governance Challenges in Water Policy-making'];

        this.chart1 = new Chart('canvas1', {
          type: 'horizontalBar',
          data:{
            labels: chart1_bar_ylabels,
            datasets: [{
                label: 'Percentage',
                data: chart1_bar_values,
                borderWidth: 1,
                backgroundColor: 'orange',
                datalabels : cc.percentage_datalabels
            }]
          },
          options: {
            tooltips: cc.barchart_tooltips,
            layout: cc.barchart_layout,
            responsive: false,
            title : chart1_title,
            legend: cc.barchart_legend,
            scales: cc.horizontal_barchart_scales
          }
        });

        this.chart2 = new Chart('canvas2', {
          type: 'pie',
          data:{
            labels: chart2_pie_legend_values,
            datasets: [{
                datalabels : cc.percentage_datalabels,
                data: chart2_pie_values,
                backgroundColor: cc.piechart_colors
            }],
          },
          options: {
            layout: cc.piechart_layout,
            responsive: false,
            title : chart2_title,
            legend: cc.piechart_legend,
            tooltips: cc.piechart_tooltips
          }
        });

        this.chart3 = new Chart('canvas3', {
          type: 'pie',
          data:{
            labels: chart3_pie_legend_values,
            datasets: [{
                datalabels : cc.percentage_datalabels,
                data: chart3_pie_values,
                backgroundColor: cc.piechart_colors
            }],
          },
          options: {
            layout: cc.piechart_layout,
            responsive: false,
            title : chart3_title,
            legend: cc.piechart_legend,
            tooltips: cc.piechart_tooltips
          }
        });

        this.chart4 = new Chart('canvas4', {
          type: 'pie',
          data:{
            labels: chart4_pie_legend_values,
            datasets: [{
                datalabels : cc.percentage_datalabels,
                data: chart4_pie_values,
                backgroundColor: cc.piechart_colors
            }]
          },
          options: {
            layout: cc.piechart_layout,
            responsive: false,
            title : chart4_title,
            legend: cc.piechart_legend,
            tooltips: cc.piechart_tooltips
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
                datalabels : cc.simple_datalabels
            }]
          },
          options: {
            tooltips: true,
            layout: cc.barchart_layout,
            responsive: false,
            title : chart5_title,
            legend: cc.barchart_legend,
            scales: {
              xAxes: [{
                display: true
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
          }
        });

        this.chart6 = new Chart('canvas6', {
          type: 'line',
          data:{
            labels: chart6_line_xlabels,
            datasets: [{
            label: '6.1.1',
                data: chart6_line_values_2d[0],
                borderColor: cc.blue_shades[0],
                backgroundColor: cc.blue_shades[0],
            },
            {
            label: '6.2.1',
                data: chart6_line_values_2d[1],
                borderColor: cc.blue_shades[1],
                backgroundColor: cc.blue_shades[1],
            },
            {
            label: '6.3.1',
                data: chart6_line_values_2d[2],
                borderColor: cc.blue_shades[2],
                backgroundColor: cc.blue_shades[2],
            },
            {
            label: '6.3.2',
                data: chart6_line_values_2d[3],
                borderColor: cc.blue_shades[3],
                backgroundColor: cc.blue_shades[3],
            },
            {
            label: '6.4.1',
                data: chart6_line_values_2d[4],
                borderColor: cc.blue_shades[4],
                backgroundColor: cc.blue_shades[4],
                hidden: true,
            },
            {
            label: '6.4.2',
                data: chart6_line_values_2d[5],
                borderColor: cc.blue_shades[5],
                backgroundColor: cc.blue_shades[5],
                hidden: true,
            },
            {
            label: '6.5.1',
                data: chart6_line_values_2d[6],
                borderColor: cc.blue_shades[6],
                backgroundColor: cc.blue_shades[6],
                hidden: true,
            },
            {
            label: '6.5.2',
                data: chart6_line_values_2d[7],
                borderColor: cc.blue_shades[7],
                backgroundColor: cc.blue_shades[7],
                hidden: true,
            },
            {
            label: '6.6.1',
                data: chart6_line_values_2d[8],
                borderColor: cc.blue_shades[8],
                backgroundColor: cc.blue_shades[8],
                hidden: true,
            }]
          },
          options: {
          tooltips: true,
            layout: cc.barchart_layout,
            elements: {
              line: {
                fill: false
              }
            },
            responsive: false,
            title : chart6_title,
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
            }
          }
        });

        this.chart7 = new Chart('canvas7', {
          type: 'line',
          data:{
            labels: chart7_line_xlabels,
            datasets: [{
                label: '6.1.1',
                data: chart7_line_values_2d[0],
                borderColor: cc.blue_shades[0],
                backgroundColor: cc.blue_shades[0],
            },
            {
                label: '6.2.1',
                data: chart7_line_values_2d[1],
                borderColor: cc.blue_shades[1],
                backgroundColor: cc.blue_shades[1],
            },
            {
                label: '6.3.1',
                data: chart7_line_values_2d[2],
                borderColor: cc.blue_shades[2],
                backgroundColor: cc.blue_shades[2],
            },
            {
                label: '6.3.2',
                data: chart7_line_values_2d[3],
                borderColor: cc.blue_shades[3],
                backgroundColor: cc.blue_shades[3],
            },
            {
                label: '6.4.1',
                data: chart7_line_values_2d[4],
                borderColor: cc.blue_shades[4],
                backgroundColor: cc.blue_shades[4],
                hidden: true,
            },
            {
                label: '6.4.2',
                data: chart7_line_values_2d[5],
                borderColor: cc.blue_shades[5],
                backgroundColor: cc.blue_shades[5],
                hidden: true,
            },
            {
                label: '6.5.1',
                data: chart7_line_values_2d[6],
                borderColor: cc.blue_shades[6],
                backgroundColor: cc.blue_shades[6],
                hidden: true,
            },
            {
                label: '6.5.2',
                data: chart7_line_values_2d[7],
                borderColor: cc.blue_shades[7],
                backgroundColor: cc.blue_shades[7],
                hidden: true,
            },
            {
                label: '6.6.1',
                data: chart7_line_values_2d[8],
                borderColor: cc.blue_shades[8],
                backgroundColor: cc.blue_shades[8],
                hidden: true,
            }]
          },
          options: {
          tooltips: true,
            layout: cc.barchart_layout,
            elements: {
              line: {
                fill: false
              }
            },
            responsive: false,
            title : chart7_title,
            legend: {
              display: true,
              position: 'right',
              labels: {
                fontColor: "#000080"
              }
            },
            scales: {
              xAxes: [{
                display: true,
                ticks: {
                  autoSkip: false
                }
              }],
              yAxes: [{
                    ticks: {
                      beginAtZero:false,
                      callback: function(value, index, values) {
                          return chart7_line_ylabels[value-1];
                      },
                      stepSize: 1
                    },
                    display: true
              }]
            }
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
