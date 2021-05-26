import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Chart } from 'chart.js';
import 'chartjs-plugin-datalabels';
import { AlertService, ResultService } from '../../_services/index';
import { environment } from '../../../environments/environment';
import * as GlobalVariables from '../globals/globals';
import * as jsPDF from 'jspdf';
import { Subscription } from 'rxjs/Subscription';
import * as $ from 'jquery';
import { debug } from 'util';

var COMP = environment.component.capacity;
var cc = GlobalVariables.ChartConfig;

@Component({
  selector: 'app-capacity-report',
  templateUrl: './capacity-report.component.html',
  styleUrls: ['./capacity-report.component.css']
})
export class CapacityReportComponent implements OnInit, OnDestroy {

  lang = 1;
  translation: any;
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

  constructor(private router: Router,
    private alertService: AlertService,
    private result: ResultService,
    private chRef: ChangeDetectorRef
    ) { }

  ngOnInit() {
    $(".header_active").removeClass("header_active")
    $(".capacity-click").addClass("header_active")

    this.lang = GlobalVariables.findTranslationOptionsIndex(window);
    
    this.translation = GlobalVariables.option_translations[this.lang];

    this.result.getAll(COMP)
      .subscribe(res => {
        var chart1_quest_type = '';
        var chart1_quest_type_array = [...this.translation['chart1_label_capacity']];
        var chart1_sum_type: number = 0;
        var chart1_sum_type_array = [];
        var chart1_count = 1;
        var chart2_quest_type = '';
        var chart2_quest_type_array = [...this.translation['chart2_label_capacity']]
        var chart2_sum_type: number = 0;
        var chart2_sum_type_array = [];
        var chart2_count = 1;
        let chart1_count_array_test = [];
        let chart2_count_array_test=[];
        let chart3_count_array_test=[];
       
        var chart3_count = 0;
        var chart3_count_array = [0,0,0,0];
        var chart3_label: string = '';
        var chart3_label_array = [this.translation['not critical'], this.translation['somewhat critical'], this.translation['significantly critical'], this.translation['very critical']];

        var chart4_count = 0;
        var chart4_count_array = [0,0,0,0];
        var chart4_label: string = '';
        var chart4_label_array = [this.translation['not critical'], this.translation['somewhat critical'], this.translation['significantly critical'], this.translation['very critical']];

        var chart5_count = 0;
        var chart5_count_array = [0,0,0,0];
        var chart5_label: string = '';
        var chart5_label_array = [this.translation['not critical'], this.translation['somewhat critical'], this.translation['significantly critical'], this.translation['very critical']];

        var chart6_count = 0;
        var chart6_count_array = [0,0,0,0];
        var chart6_label: string = '';
        var chart6_label_array = [this.translation['low capacity'], this.translation['partial capacity'], this.translation['complete capacity'], this.translation['Unknown']];

        var chart7_quest_type_array = [this.translation['Human resources development '],this.translation['Access to information '],
                                      this.translation['Science, technology '], this.translation['Inclusion, participation, ']];
        var chart7_datasets = {'Yes': [0,0,0,0],
                                'No': [0,0,0,0],
                                'Unknown': [0,0,0,0],
                                'In development': [0,0,0,0]}
        var chart7_sum_type_array = [0,0,0,0];
        var subcatlabels_small = ['6.5.1', '6.5.2', '6.6.1', '6.1.1', '6.2.1', '6.3.1', '6.3.2', '6.4.1', '6.4.2'];


        for(var i = 0; i< res.length; i++){
         console.log("res=>",res);

          if(res[i]['question_category_type'] == 'c1'){
            if(res[i].value==="Yes"){
              chart1_count_array_test.push(res[i]['value_weight']);
            }
            else if(res[i].value==="No"){
              chart1_count_array_test.push(res[i]['value_weight']);
            }
            else if(res[i].value==="Unknown"){
              chart1_count_array_test.push(res[i]['value_weight']);
            }
            else if(res[i].value==="In Development"){
              chart1_count_array_test.push(res[i]['value_weight']);
                          }
            chart1_count_array_test.splice(9);

          console.log('chart1_count_array_test',chart1_count_array_test)
          }

          if(res[i]['question_category_type'] == 'c1' && res[i]['question_type'] == 'Knowledge and data'){
            var value_weight_index = res[i]['value_weight']-1;
            chart4_count_array[value_weight_index] += 1;
          }

          if(res[i]['question_category_type'] == 'c1' && res[i]['question_type'] == 'Policy'){
            var value_weight_index = res[i]['value_weight']-1;
            //chart5_label_array[value_weight_index] = res[i]['value'];
            chart5_count_array[value_weight_index] += 1;
          }

          if(res[i]['question_category_type'] == 'c2'){
            if(res[i].value==="No Capacity"){
              chart2_count_array_test.push(3);
            }
            else if(res[i].value==="Inadequate Capacity"){
              chart2_count_array_test.push(1);
            }
            else if(res[i].value==="Adequate Capacity"){
              chart2_count_array_test.push(4);
            }
            else if(res[i].value==="Unknown"){
              chart2_count_array_test.push(2);
                          }
            
          }
          console.log('chart2_count_array_test',chart2_count_array_test);

          if(res[i]['question_category_type'] == 'c1' && res[i]['question_type'] != chart1_quest_type){

            chart1_quest_type = res[i]['question_type']
            if(chart1_quest_type != 'Details'){
              //chart1_quest_type_array.push(chart1_quest_type)
              chart1_sum_type = parseFloat((((chart1_sum_type/chart1_count)/4) * 100).toFixed(0));
              chart1_sum_type_array.push(chart1_sum_type)
              chart1_sum_type = 0
              chart1_sum_type = res[i]['value_weight']
              chart1_count = 1;
            }
          }
          else if(res[i]['question_category_type'] == 'c1' && res[i]['question_type'] == chart1_quest_type){

            if(res[i]['question_type'] != 'Details'){
              chart1_count = chart1_count + 1;
              chart1_sum_type = chart1_sum_type + res[i]['value_weight'];
            }
          }
          else if(res[i]['question_category_type']=='c3'){
             if(res[i].value==="Yes"){
              chart3_count_array_test.push(res[i]['value_weight']);
              
            }
            else if(res[i].value==="No"){
              chart3_count_array_test.push(res[i]['value_weight']);
            }
            else if(res[i].value==="Unknown"){
              chart3_count_array_test.push(res[i]['value_weight']);
            }
            else if(res[i].value==="Not Applicable"){
              chart3_count_array_test.push(res[i]['value_weight']);
                          }
              chart3_count_array_test.splice(9);
              console.log('chart3_count_array_test==>',chart3_count_array_test);                 
          }
          else if(res[i]['question_category_type'] == 'c4'){
            if (res[i]['question_type'] == 'Human Policy'){
              chart7_datasets[res[i]['value']][0]++;
              chart7_sum_type_array[0]++;
            }
            else if (res[i]['question_type'] == 'Human enforced'){
              chart7_datasets[res[i]['value']][1]++;
              chart7_sum_type_array[1]++;
            }
            else if (res[i]['question_type'] == 'Knowledge policy'){
              chart7_datasets[res[i]['value']][2]++;
              chart7_sum_type_array[2]++;
            }
            else if (res[i]['question_type'] == 'Knowledge enforced'){
              chart7_datasets[res[i]['value']][3]++;
              chart7_sum_type_array[3]++;
            }
          }
        }

        chart1_sum_type = parseFloat((((chart1_sum_type/chart1_count)/4) * 100).toFixed(0));
        chart1_sum_type_array.push(chart1_sum_type)

        chart2_sum_type = parseFloat((((chart2_sum_type/chart2_count)/4) * 100).toFixed(0));
        chart2_sum_type_array.push(chart2_sum_type)

        var chart3_total = 0;
        for (let v of chart3_count_array) chart3_total += v;
        for (let i in chart3_count_array) chart3_count_array[i] = parseFloat((chart3_count_array[i]/chart3_total*100).toFixed(0));

        var chart4_total = 0;
        for (let v of chart4_count_array) chart4_total += v;
        for (let i in chart4_count_array) chart4_count_array[i] = parseFloat((chart4_count_array[i]/chart4_total*100).toFixed(0));

        var chart5_total = 0;
        for (let v of chart5_count_array) chart5_total += v;
        for (let i in chart5_count_array) chart5_count_array[i] = parseFloat((chart5_count_array[i]/chart5_total*100).toFixed(0));

        var char6_total = 0;
        for (let v of chart6_count_array) char6_total += v;
        for (let i in chart6_count_array) chart6_count_array[i] = parseFloat((chart6_count_array[i]/char6_total*100).toFixed(0));


        Object.keys(chart7_datasets).forEach(function(key) {
          for (let i in chart7_datasets[key]) {
            chart7_datasets[key][i] = parseFloat(((chart7_datasets[key][i]/chart7_sum_type_array[i]) * 100).toFixed(0));
          }
        });

        var chart1_title = Object.assign({}, cc.chart_title);
        var chart2_title = Object.assign({}, cc.chart_title);
        var chart3_title = Object.assign({}, cc.chart_title);
        var chart4_title = Object.assign({}, cc.chart_title);
        var chart5_title = Object.assign({}, cc.chart_title);
        var chart6_title = Object.assign({}, cc.chart_title);
        var chart7_title = Object.assign({}, cc.chart_title);
        chart1_title.text = [this.translation['Mechanisms addressing capacity building at the national'], this.translation['level for SDG 6 indicators']];
        chart2_title.text = [this.translation['Level of available capacity at the national level'], this.translation['for acheiving SDG 6 indicator']];
        chart3_title.text = [...this.translation['Lead Ministries/Institutions on track to build critical']];
        chart4_title.text = [this.translation['Importance of knowledge and data in implementation of SDG 6']];
        chart5_title.text = [...this.translation['Importance of human capacity to make policy for the implementation of SDG 6']];
        chart6_title.text = [this.translation['Level of available capacity at the national level for achieving SDG 6']];
        chart7_title.text = [...this.translation['Long-term policy options and mechanisms for building critical ']];


        cc.barchart_scales_score_y.yAxes[0].scaleLabel.labelString = this.translation['Score (0-100)']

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
          
       
        scale:{
          ticks:{
            display:false,
            beginAtZero:true,
            stepSize:1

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

      let arr1=[1,2,3,4];

      chart2_count_array_test=chart2_count_array_test.map(item=>arr1[item-1]);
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
          
       
        scale:{
          ticks:{
            display:false,
            beginAtZero:true,
            stepSize:1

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
            
         
          scale:{
            ticks:{
              display:false,
              beginAtZero:true,
              stepSize:1
  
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
        
        this.chart4 = new Chart('canvas4', {
          type: 'pie',
          data:{
            labels: chart4_label_array,
            datasets: [{
                datalabels : cc.percentage_datalabels,
                data: chart4_count_array,
                backgroundColor: cc.piechart_colors_blue
            }],
          },
          options: {
            tooltips: cc.piechart_tooltips,
            layout: cc.piechart_layout,
            responsive: false,
            title : chart4_title,
            legend: cc.piechart_legend
          }
        });

        this.chart5 = new Chart('canvas5', {
          type: 'pie',
          data:{
            labels: chart5_label_array,
            datasets: [{
                datalabels : cc.percentage_datalabels,
                data: chart5_count_array,
                backgroundColor: cc.piechart_colors_blue
            }],
          },
          options: {
            tooltips: cc.piechart_tooltips,
            layout: cc.piechart_layout,
            responsive: false,
            title : chart5_title,
            legend: cc.piechart_legend
          }
        });

        this.chart6 = new Chart('canvas6', {
          type: 'pie',
          data:{
            labels: chart6_label_array,
            datasets: [{
                datalabels : cc.percentage_datalabels,
                data: chart6_count_array,
                backgroundColor: cc.piechart_colors_blue
            }],
          },
          options: {
            tooltips: cc.piechart_tooltips,
            layout: cc.piechart_layout,
            responsive: false,
            title : chart6_title,
            legend: cc.piechart_legend
          }
        });

        this.chart7 = new Chart('canvas7', {
          type: 'bar',
          data:{
            labels: chart7_quest_type_array,
            datasets: [{
                data: chart7_datasets['Yes'],
                borderWidth: 1,
                backgroundColor: cc.stackbarchart_colors[0],
                datalabels : cc.percentage_datalabels_small_white,
                label: this.translation['yes']
            },
            {
              data: chart7_datasets['No'],
              borderWidth: 1,
              backgroundColor: cc.stackbarchart_colors[1],
              datalabels : cc.percentage_datalabels_small,
              label : this.translation['no'],
            },
            {
              data: chart7_datasets['Unknown'],
              borderWidth: 1,
              backgroundColor: cc.stackbarchart_colors[2],
              datalabels : cc.percentage_datalabels_small,
              label : this.translation['unknown'],
            },{
              data: chart7_datasets['In development'],
              borderWidth: 1,
              backgroundColor: cc.stackbarchart_colors[3],
              datalabels : cc.percentage_datalabels_small_white,
              label : this.translation['in development'],
             }]
          },
          options: {
            tooltips: cc.barchart_tooltips,
            layout: cc.barchart_layout,
            responsive: false,
            title : chart7_title,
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

  if(this.subscription1)
    this.subscription1.unsubscribe();
  if(this.subscription2)
    this.subscription2.unsubscribe();
}

  resourcesBtnClick(){
    this.router.navigateByUrl('/sdg/capacity-resource')
  }
  quesBtnClick(){
      this.router.navigateByUrl('/sdg/capacity-quest')
  }
  dataBtnClick(){
      this.router.navigateByUrl('/sdg/capacity-data')
  }
  reportBtnClick(){
      this.router.navigateByUrl('/sdg/capacity-report')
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
    doc.save('Capacity Report.pdf');
    }
}
