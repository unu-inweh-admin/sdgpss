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
  chart5 = [];
  loading = true;
  subscription1:Subscription;
  subscription2:Subscription;
  userRole: boolean;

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
    this.userRole = [1,3].includes(JSON.parse(localStorage.getItem('currentUserId')).role);
    this.result.getAll(COMP)
      .subscribe(res => {
        var chart_quest_type = '';

        var chart1_obj_array = [];
        var chart1_label_array = [];
        var chart1_staff_array = [];
        var chart1_rep_array = [];

        var chart2_count_array = [];
        var chart2_label_array = [];

        var chart3_count_array = [];
        var chart3_label_array = [];

        var chart4_count_array = [];
        var chart4_label_array = [];

        var chart5_count = 0;
        var chart5_count_array = [];
        var chart5_label: string = '';
        var chart5_label_array = [];

        for(var i = 0; i< res.length; i++){
          //For Chart1
          if(res[i]['question_category_type'] == 'g9'){
      		var found = false;
          	if (chart1_obj_array.length > 0){
          		for (let j = 0; j < chart1_obj_array.length; j++){
          			if (chart1_obj_array[j].cat == res[i]['sub_category_name']){
          				if (res[i]['question_type'] == 'g9m'){
			          		chart1_obj_array[j].staff_male = res[i]['value'];
			          	} else {
			          		chart1_obj_array[j].staff_female = res[i]['value'];
			          	}
			          	found = true;
			          	break;
          			}
          		}
          	}
          	if (!found){
	          	var chartObj = {'cat':res[i]['sub_category_name'],'val':res[i]['value'],
	          				 'cat_order':res[i]['category_order'], 'sub_cat_order':res[i]['sub_category_order'],
	          				 'staff_male':'0', 'staff_female':'0', 'rep_male':'0', 'rep_female':'0'};
	          	if (res[i]['question_type'] == 'g9m'){
	          		chartObj.staff_male = res[i]['value'];
	          	} else {
	          		chartObj.staff_female = res[i]['value'];
	          	}
	          	chart1_obj_array.push(chartObj);
          	}
          }
          if(res[i]['question_category_type'] == 'g10'){
          	for (let j = 0; j < chart1_obj_array.length; j++){
      			if (chart1_obj_array[j].cat == res[i]['sub_category_name']){
      				if (res[i]['question_type'] == 'g10m'){
		          		chart1_obj_array[j].rep_male = res[i]['value'];
		          	} else {
		          		chart1_obj_array[j].rep_female = res[i]['value'];
		          	}
		          	break;
      			}
      		}
          }
          //For Chart2
          if(res[i]['question_category_type'] == 'g2'){
			      var index = chart2_label_array.indexOf(res[i]['value']);
	          if(index > -1){
	              chart2_count_array[index]+=1;
	          }
	          else {
	              chart2_count_array.push(1);
	              chart2_label_array.push(res[i]['value']);
	          }
          }
          // For chart3 & chart4
          if(res[i]['question_category_type'] == 'g1'){
            if(res[i]['question_type'] == 'g1b'){
			  	    var index = chart3_label_array.indexOf(res[i]['value']);
              if(index > -1){
                  chart3_count_array[index]+=1;
              }
              else {
                  chart3_count_array.push(1);
                  chart3_label_array.push(res[i]['value']);
              }
	          }
	          else if(res[i]['question_type'] == 'g1e'){
			  	    var index = chart4_label_array.indexOf(res[i]['value']);
              if(index > -1){
                  chart4_count_array[index]+=1;
              }
              else {
                  chart4_count_array.push(1);
                  chart4_label_array.push(res[i]['value']);
              }
	          }
          }
          // For chart5
          else if(res[i]['question_category_type'] == 'g8' && res[i]['question_type'] != chart_quest_type){
            if(res[i]['question_type'] == 'g8'){
              chart5_label = res[i]['value'];
              chart5_count = 1;
            }
            chart_quest_type = res[i]['question_type']
          }

          else if(res[i]['question_category_type'] == 'g8' && res[i]['question_type'] == chart_quest_type){
            if(res[i]['question_type'] == 'g8' && chart5_label == res[i]['value']){
              chart5_count = chart5_count + 1;
            }
            else if(res[i]['question_type'] == 'g8' && chart5_label != res[i]['value']){
              chart5_label_array.push(chart5_label);
              chart5_count_array.push(chart5_count);
              chart5_label = res[i]['value'];
              chart5_count = 1;
            }
          }
        }
        chart5_label_array.push(chart5_label);
        chart5_count_array.push(chart5_count);
        //Sorting Chart1 subcategories
        chart1_obj_array.sort((obj1, obj2) => {
          if (obj1.cat_order == obj2.cat_order){
            if (obj1.sub_cat_order > obj2.sub_cat_order) {
            return 1;
            }
            if (obj1.sub_cat_order < obj2.sub_cat_order) {
              return -1;
            }
            return 0;
          }
          if (obj1.cat_order > obj2.cat_order) {
            return 1;
          }
          if (obj1.cat_order < obj2.cat_order) {
            return -1;
          }
          return 0;
        })

        for (let i=0; i<chart1_obj_array.length; i++){
          chart1_label_array.push(this.formatLabel(chart1_obj_array[i].cat,75));
          var total_staff = parseInt(chart1_obj_array[i].staff_female) + parseInt(chart1_obj_array[i].staff_male);
          var total_rep = parseInt(chart1_obj_array[i].rep_female) + parseInt(chart1_obj_array[i].rep_male);
          if(total_staff==0) total_staff=1;
          if(total_rep==0) total_rep=1;

          var staff_per = parseInt(chart1_obj_array[i].staff_female) / total_staff;
          chart1_staff_array.push((staff_per * 100).toFixed(0));
          var rep_per = parseInt(chart1_obj_array[i].rep_female) / total_rep;
                chart1_rep_array.push((rep_per * 100).toFixed(0));
        }

        var chart2_total = 0;
        for (let v of chart2_count_array) chart2_total += v;
        for (let i in chart2_count_array) chart2_count_array[i] = (chart2_count_array[i]/chart2_total*100).toFixed(0);

        var chart3_total = 0;
        for (let v of chart3_count_array) chart3_total += v;
        for (let i in chart3_count_array) chart3_count_array[i] = (chart3_count_array[i]/chart3_total*100).toFixed(0);

        var chart4_total = 0;
        for (let v of chart4_count_array) chart4_total += v;
        for (let i in chart4_count_array) chart4_count_array[i] = (chart4_count_array[i]/chart4_total*100).toFixed(0);

        var chart5_total = 0;
        for (let v of chart5_count_array) chart5_total += v;
        for (let i in chart5_count_array) chart5_count_array[i] = (chart5_count_array[i]/chart5_total*100).toFixed(0);

        var chart1_title = Object.assign({}, cc.chart_title);
        var chart2_title = Object.assign({}, cc.chart_title);
        var chart3_title = Object.assign({}, cc.chart_title);
        var chart4_title = Object.assign({}, cc.chart_title);
        var chart5_title = Object.assign({}, cc.chart_title);
        chart1_title.text = ['Organizational Gender Mainstreaming in lead Minisitries/Agencies - ',
                             'Comparative Progress for SDG 6 Targets'];
        chart2_title.text = ['Perception: Do national level stakeholders regularly incorporate gender',
                             'considerations in reviews or research commissioned for SDG 6 overall?'];
        chart3_title.text = ['Has gender analysis been undertaken to inform national policy',
                             'responses to gender issues for SDG 6 overall?'];
        chart4_title.text = ['Do lead Ministry/Institutions allocate resources to implement',
                             'their gender strategies for SDG 6 overall?'];
        chart5_title.text = ['Are there concrete mechanisms in place to compel staff to pursue',
                             'gender mainstreaming and incentives to reward them for doing so?'];

        this.chart1 = new Chart('canvas1', {
          type: 'horizontalBar',
          data:{
            labels: chart1_label_array,
            datasets: [{
	                label: 'The proportion of staff who are female, who are responsible for gender issues in the lead Ministry /agency for this target',
	                data: chart1_staff_array,
	                borderWidth: 1,
	                backgroundColor: 'orange',
                  datalabels : cc.percentage_datalabels_small
            	},
            	{
	                label: 'What is the proportion of female representation on all national and international scientific or advisory boards that exist for this indicator?',
	                data: chart1_rep_array,
	                borderWidth: 1,
	                backgroundColor: 'yellow',
                  datalabels : cc.percentage_datalabels_small
            	}
            ]
          },
          options: {
            tooltips:false,
            responsive: false,
            title : chart1_title,
            legend: cc.barchart_legend_bottom,
            layout: cc.barchart_layout,
            scales: cc.horizontal_barchart_scales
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

        this.chart5 = new Chart('canvas5', {
          type: 'pie',
          data:{
            labels: chart5_label_array,
            datasets: [{
                datalabels : cc.percentage_datalabels,
                data: chart5_count_array,
                backgroundColor: cc.piechart_colors
            }],
          },
          options: {
            layout: cc.piechart_layout,
            responsive: false,
            title : chart5_title,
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
  this.chart5 = null;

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
