import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Chart } from 'chart.js';
import 'chartjs-plugin-datalabels';
import 'chartjs-plugin-labels';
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
  cus_lab = '';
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
        var chart1_question_data = []
	let chart1_question_weights = [];

        var chart2_question_data = []
	let chart2_question_weights = [];


	var chart3_question_data = []
	let chart3_question_weights = [];

        //var subcatlabels_small = ['6.5.1', '6.5.2', '6.6.1', '6.1.1', '6.2.1', '6.3.1', '6.3.2', '6.4.1', '6.4.2'];
        var subcatlabels_small = ['6.1.1', '6.2.1', '6.3.1', '6.3.2', '6.4.1', '6.4.2', '6.5.1', '6.5.2', '6.6.1'];

        for(var i = 0; i< res.length; i++){

          if(res[i]['question_category_type'] == 'c1' && res[i]['question_type'] == 'Human skills'){
            chart1_question_data.push(res[i])
          }

          if(res[i]['question_category_type'] == 'c2'){
            chart2_question_data.push(res[i])
          }

          else if(res[i]['question_category_type']=='c3' && res[i]['question_type'] == 'Private sector collaboration'){
	     chart3_question_data.push(res[i])
          }
        }

        var chart1_title = Object.assign({}, cc.chart_title);
        var chart2_title = Object.assign({}, cc.chart_title);
        var chart3_title = Object.assign({}, cc.chart_title);
        chart1_title.text = [this.translation['Mechanisms addressing capacity building at the national']];
        chart2_title.text = [this.translation['Level of available capacity at the national level']];
        chart3_title.text = [...this.translation['Lead Ministries/Institutions on track to build critical']];
        console.log('========',chart1_title.text);
        console.log('========',chart2_title.text);
        console.log('========',chart3_title.text);
        cc.barchart_scales_score_y.yAxes[0].scaleLabel.labelString = this.translation['Score (0-100)']

      let arr=[4,2,1,3];

      // Sort Array of questions by category_order
      chart1_question_data.sort(function(q1, q2) {
	  if (q1.category_order == q2.category_order){
              return Number(q1.sub_category_order) - Number(q2.sub_category_order);
          }
          return Number(q1.category_order) - Number(q2.category_order);
      });

      // Push Answers into list
      chart1_question_data.forEach(function(question) {
          chart1_question_weights.push(question['value_weight'])
      });

      chart1_question_weights=chart1_question_weights.map(item=>arr[item-1]);

      this.chart1 = new Chart('canvas1', {
        type: 'polarArea',
        data:{


          labels:subcatlabels_small,
          datasets: [{
            data: chart1_question_weights,
            backgroundColor: chart1_question_weights.map(item => cc.polarArea_colors_col1[item-1])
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
      // Sort Array of questions by category_order
      chart2_question_data.sort(function(q1, q2) {
          if (q1.category_order == q2.category_order){
              return Number(q1.sub_category_order) - Number(q2.sub_category_order);
          }
          return Number(q1.category_order) - Number(q2.category_order);
      });

      // Push Answers into list
      chart2_question_data.forEach(function(question) {
          chart2_question_weights.push(question['value_weight'])
      });

      chart2_question_weights = chart2_question_weights.map(item=>arr[item-1]);

      this.chart2 = new Chart('canvas2', {
        type: 'polarArea',
        data:{

          labels:subcatlabels_small,
          datasets: [{
           labels : subcatlabels_small,
            data: chart2_question_weights,
            backgroundColor: chart2_question_weights.map(item => cc.polarArea_colors_col1[item-1])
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

	// Sort Array of questions by category_order
      chart3_question_data.sort(function(q1, q2) {
          if (q1.category_order == q2.category_order){
              return Number(q1.sub_category_order) - Number(q2.sub_category_order);
          }
          return Number(q1.category_order) - Number(q2.category_order);
      });

      // Push Answers into list
      chart3_question_data.forEach(function(question) {
          chart3_question_weights.push(question['value_weight'])
      });

        chart3_question_weights=chart3_question_weights.map(item=>arr[item-1]);

        this.chart3 = new Chart('canvas3', {
            type: 'polarArea',
          data:{

            labels:subcatlabels_small,
            datasets: [{
             labels : subcatlabels_small,
              data: chart3_question_weights,
              backgroundColor: chart3_question_weights.map(item => cc.polarArea_colors_col1[item-1])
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


      doc.addImage(canvas[i].toDataURL("image/png"), "PNG",0,y,297,height);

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
    doc.save('Capacity Report.pdf');
    }
}
