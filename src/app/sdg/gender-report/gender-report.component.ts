import { Component, OnInit, OnDestroy, ChangeDetectorRef, Compiler } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Chart } from 'chart.js';
import 'chartjs-plugin-datalabels';
import { ResultService, AlertService } from '../../_services/index';
import { environment } from '../../../environments/environment';
import * as GlobalVariables from '../globals/globals';
import * as jsPDF from 'jspdf';
import { Subscription } from 'rxjs/Subscription';
import * as $ from 'jquery';

var COMP = environment.component.gender;
var cc = GlobalVariables.ChartConfig;

@Component({
  selector: 'app-gender-report',
  templateUrl: './gender-report.component.html',
  styleUrls: ['./gender-report.component.css']
})

export class GenderReportComponent implements OnInit, OnDestroy {

  chart1 = [];
  chart2 = [];
  chart3 = [];
  chart4 = [];
  loading = true;
  subscription1:Subscription;
  subscription2:Subscription;

  constructor(private router: Router,
  private alertService: AlertService,
  private result: ResultService,
  private chRef: ChangeDetectorRef,
  private _compiler: Compiler
  ) { }

  ngOnInit() {
    this._compiler.clearCache();
    $(".header_active").removeClass("header_active")
    $(".gender-click").addClass("header_active")

    this.result.getAll(COMP)
      .subscribe(res => {
        var chart_quest_type = '';

        var chart1_count_array = [];
        var chart1_label_array = [];

        var chart2_count_array = [];
        var chart2_label_array = [];

        var chart3_count_array = [];
        var chart3_label_array = [];

        var chart4_count = 0;
        var chart4_count_array = [];
        var chart4_label: string = '';
        var chart4_label_array = [];

        for(var i = 0; i< res.length; i++){
          //For chart1
          if(res[i]['question_category_type'] == 'g2'){
			      var index = chart1_label_array.indexOf(res[i]['value']);
	          if(index > -1){
	              chart1_count_array[index]+=1;
	          }
	          else {
	              chart1_count_array.push(1);
	              chart1_label_array.push(res[i]['value']);
	          }
          }
          // For chart2 & chart3
          if(res[i]['question_category_type'] == 'g1'){
            if(res[i]['question_type'] == 'g1b'){
			  	    var index = chart2_label_array.indexOf(res[i]['value']);
              if(index > -1){
                  chart2_count_array[index]+=1;
              }
              else {
                  chart2_count_array.push(1);
                  chart2_label_array.push(res[i]['value']);
              }
	          }
	          else if(res[i]['question_type'] == 'g1e'){
			  	    var index = chart3_label_array.indexOf(res[i]['value']);
              if(index > -1){
                  chart3_count_array[index]+=1;
              }
              else {
                  chart3_count_array.push(1);
                  chart3_label_array.push(res[i]['value']);
              }
	          }
          }
          // For chart4
          else if(res[i]['question_category_type'] == 'g8' && res[i]['question_type'] != chart_quest_type){
            if(res[i]['question_type'] == 'g8'){
              chart4_label = res[i]['value'];
              chart4_count = 1;
            }
            chart_quest_type = res[i]['question_type']
          }

          else if(res[i]['question_category_type'] == 'g8' && res[i]['question_type'] == chart_quest_type){
            if(res[i]['question_type'] == 'g8' && chart4_label == res[i]['value']){
              chart4_count = chart4_count + 1;
            }
            else if(res[i]['question_type'] == 'g8' && chart4_label != res[i]['value']){
              chart4_label_array.push(chart4_label);
              chart4_count_array.push(chart4_count);
              chart4_label = res[i]['value'];
              chart4_count = 1;
            }
          }
        }
        chart4_label_array.push(chart4_label);
        chart4_count_array.push(chart4_count);

        var chart1_total = 0;
        for (let v of chart1_count_array) chart1_total += v;
        for (let i in chart1_count_array) chart1_count_array[i] = (chart1_count_array[i]/chart1_total*100).toFixed(0);

        var chart2_total = 0;
        for (let v of chart2_count_array) chart2_total += v;
        for (let i in chart2_count_array) chart2_count_array[i] = (chart2_count_array[i]/chart2_total*100).toFixed(0);

        var chart3_total = 0;
        for (let v of chart3_count_array) chart3_total += v;
        for (let i in chart3_count_array) chart3_count_array[i] = (chart3_count_array[i]/chart3_total*100).toFixed(0);

        var chart4_total = 0;
        for (let v of chart4_count_array) chart4_total += v;
        for (let i in chart4_count_array) chart4_count_array[i] = (chart4_count_array[i]/chart4_total*100).toFixed(0);

        var chart1_title = Object.assign({}, cc.chart_title);
        var chart2_title = Object.assign({}, cc.chart_title);
        var chart3_title = Object.assign({}, cc.chart_title);
        var chart4_title = Object.assign({}, cc.chart_title);

        chart1_title.text = ['Perception: Do national level stakeholders regularly incorporate gender',
                             'considerations in reviews or research commissioned for SDG 6 overall?'];
        chart2_title.text = ['Has gender analysis been undertaken to inform national policy',
                             'responses to gender issues for SDG 6 overall?'];
        chart3_title.text = ['Do lead Ministry/Institutions allocate resources to implement',
                             'their gender strategies for SDG 6 overall?'];
        chart4_title.text = ['Are there concrete mechanisms in place to compel staff to pursue',
                             'gender mainstreaming and incentives to reward them for doing so?'];

        this.chart1 = new Chart('canvas1', {
          type: 'pie',
          data:{
            labels: chart1_label_array,
            datasets: [{
                datalabels : cc.percentage_datalabels,
                data: chart1_count_array,
                backgroundColor: cc.piechart_colors
            }],
          },
          options: {
            layout: cc.piechart_layout,
            responsive: false,
            title : chart1_title,
            legend: cc.piechart_legend,
            tooltips: cc.piechart_tooltips
          }
        });

        this.chart2 = new Chart('canvas2', {
          type: 'pie',
          data:{
            labels: chart2_label_array,
            datasets: [{
                datalabels : cc.percentage_datalabels,
                data: chart2_count_array,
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
            labels: chart3_label_array,
            datasets: [{
                datalabels : cc.percentage_datalabels,
                data: chart3_count_array,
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
            labels: chart4_label_array,
            datasets: [{
                datalabels : cc.percentage_datalabels,
                data: chart4_count_array,
                backgroundColor: cc.piechart_colors
            }],
          },
          options: {
            layout: cc.piechart_layout,
            responsive: false,
            title : chart4_title,
            legend: cc.piechart_legend,
            tooltips: cc.piechart_tooltips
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

      if(this.subscription1)
        this.subscription1.unsubscribe();
      if(this.subscription2)
        this.subscription2.unsubscribe();
    }

    genderBtnClick(){
        this.router.navigateByUrl('/sdg/gender')
    }

    quesBtnClick(){
        this.router.navigateByUrl('/sdg/gender-quest')
    }
    dataBtnClick(){
        this.router.navigateByUrl('/sdg/gender-data')
    }
    reportBtnClick(){
        this.router.navigateByUrl('/sdg/gender-report')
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
    doc.save('Gender Report.pdf');
  }
}
