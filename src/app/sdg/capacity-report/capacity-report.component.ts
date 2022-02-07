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

//arabic legend base64
 const legendpng='data:image/png;base64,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'

//korean base64
// const legendpng='data:image/png;base64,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';

    doc.addImage(legendpng, "PNG", 240, 88, 40, 40);

      doc.addImage(canvas[i].toDataURL("image/png"), "PNG",0,y,297,height);

           const myFont = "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ADcAAAABAAIBAgEDAQQBBQEGAQcBCAEJAQoBCwEMAQ0BDgEPARABEQESARMBFAEVARYBFwEYARkBGgEbARwBHQEeAR8BIAEhASIBIwEkASUBJgEnASgBKQEqASsBLAEtAS4BLwEwATEBMgEzATQBNQ5JZGVudGl0eS41OTAyNA5JZGVudGl0eS41OTAyNQ5JZGVudGl0eS41OTAyNg5JZGVudGl0eS41OTAyNw5JZGVudGl0eS41OTAyOA5JZGVudGl0eS41OTAyOQ5JZGVudGl0eS41OTAzMA5JZGVudGl0eS41OTAzMQ5JZGVudGl0eS41OTAzMg5JZGVudGl0eS41OTAzMw5JZGVudGl0eS41OTAzNA5JZGVudGl0eS41OTAzNQ5JZGVudGl0eS41OTAzNg5JZGVudGl0eS41OTAzNw5JZGVudGl0eS41OTAzOA5JZGVudGl0eS41OTAzOQ5JZGVudGl0eS41OTA0MA5JZGVudGl0eS41OTA0MQ5JZGVudGl0eS41OTA0Mg5JZGVudGl0eS41OTA0Mw5JZGVudGl0eS41OTA0NA5JZGVudGl0eS41OTA0NQ5JZGVudGl0eS41OTA0Ng5JZGVudGl0eS41OTA0Nw5JZGVudGl0eS41OTA0OA5JZGVudGl0eS41OTA0OQ5JZGVudGl0eS41OTA1Ng5JZGVudGl0eS41OTA1Nw5JZGVudGl0eS41OTA1OA5JZGVudGl0eS41OTA1OQ5JZGVudGl0eS41OTA2MA5JZGVudGl0eS41OTA2MQ5JZGVudGl0eS41OTA2Mg5JZGVudGl0eS41OTA2Mw5JZGVudGl0eS41OTA2NA5JZGVudGl0eS41OTA2NQ5JZGVudGl0eS41OTA2Ng5JZGVudGl0eS41OTA2Nw5JZGVudGl0eS41OTA2OA5JZGVudGl0eS41OTA2OQ5JZGVudGl0eS41OTA3MA5JZGVudGl0eS41OTA3MQ5JZGVudGl0eS41OTA3Mg5JZGVudGl0eS41OTA3Mw5JZGVudGl0eS41OTA3NA5JZGVudGl0eS41OTA3NQ5JZGVudGl0eS41OTA3Ng5JZGVudGl0eS41OTA3Nw5JZGVudGl0eS41OTA3OA5JZGVudGl0eS41OTA3OQ5JZGVudGl0eS41OTA4MA5JZGVudGl0eS41OTA4MQAAAAH//wACAAAAAQAAAADa3tfFAAAAAN2dWc4AAAAA3Z1ZzgABEAAB1f4pAFoD6P8GAMADKAAAAAEAAAAAAAAAAAAAAAAABAPoApoAAAAAA+gAAAPoAEEAQQA1AEEAQQBBADUAQQBBAEEAQQBBAEEAQQA1AEEANQBBADUAQQBBAEEAQQBBAEEAQQD0AAQA9AAEAPT/+AD0AAQACQAJAAQABADzAPMA9ADzAPMA9AD0AGcA/wD/AP8A/wD/AQAAAA==";// load the *.ttf font file as binary string
      // add the font to jsPDF
      doc.addFileToVFS("NotoSansKR-Regular.ttf", myFont);
      doc.addFont("NotoSansKR-Regular.ttf", "NotoSansKR-Regular", "normal");
      doc.setFont('NotoSansKR-Regular','normal');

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
