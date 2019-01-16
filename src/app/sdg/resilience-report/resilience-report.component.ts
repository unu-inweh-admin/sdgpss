import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Chart } from 'chart.js';
import { error } from 'util';
import { SDGComponent, Result, ResultData, QuestionCategoryGroup, QuestionCategoryType, QuestionType } from '../../_models/index';
import { AlertService, SDGComponentService, ResultService } from '../../_services/index';
import { Observable } from 'rxjs/Observable';
import { Subscription } from 'rxjs/Subscription';
import { environment } from '../../../environments/environment';
import * as GlobalVariables from '../globals/globals';
import * as jsPDF from 'jspdf';
import * as $ from 'jquery';

var COMP = environment.component.resilience;
var cc = GlobalVariables.ChartConfig;

@Component({
  selector: 'app-resilience-report',
  templateUrl: './resilience-report.component.html',
  styleUrls: ['./resilience-report.component.css']
})
export class ResilienceReportComponent implements OnInit, OnDestroy {

  loading = true;
  userRole: boolean;
  subscription1:Subscription;
  subscription2:Subscription;
  subcategories: String[] = [];
  subcat_index : Array<number>=[];
  chart1 = [];
  chart2 = [];
  chart3 = [];
  chart4 = [];

  constructor(private router: Router,
    private sdgComponentService: SDGComponentService,
    private alertService: AlertService,
    private resultService: ResultService,
    private chRef: ChangeDetectorRef
    ) { }

  ngOnInit() {
    $(".header_active").removeClass("header_active")
    $(".resilience-click").addClass("header_active")
    this.userRole = [1,3].includes(JSON.parse(localStorage.getItem('currentUserId')).role);
    this.subscription1 = this.sdgComponentService.getAll(COMP)
    .subscribe(data => {
      let count=0;
      for (var i=0; i<data.category.length; i++)
        for(var j=0; j<data.category[i].sub_category.length; j++)
        {
          let xlabel= data.category[i].sub_category[j].name;
          this.subcategories.push(xlabel);
          this.subcat_index[data.category[i].sub_category[j].id] = count;
          count++;}

          this.resultService.getResultData(COMP)
          .subscribe(res => {
            let qt_r14 : Number[]=[];
            let qt_r15b : Number[]=[];
          //count each labels number of occurence in an index position
          let qt_r13_labels_count: number[]=[];
          //save each labels in an index position
          let qt_r13_labels: string[]=[];
          //count all labels number of occurence
          let r13_count=0;
          let qt_r11_labels_perc : Number[]=[];
          let qt_r12_labels_perc : Number[]=[];

          //go through each results elements
          for (i=0; i<res.length; i++){
            if(res[i].question_type_name=='r14')
              qt_r14[this.subcat_index[res[i].sub_category]] = Number(res[i].value);
            else if (res[i].question_type_name=='r15b')
              qt_r15b[this.subcat_index[res[i].sub_category]] = Number(res[i].value);
            else if (res[i].question_type_name=='r11')
              qt_r11_labels_perc[this.subcat_index[res[i].sub_category]] = parseFloat(res[i].value);
            else if (res[i].question_type_name=='r12')
              qt_r12_labels_perc[this.subcat_index[res[i].sub_category]] = parseFloat(res[i].value);
            else if (res[i].question_type_name=='r13')
            {
              var index=qt_r13_labels.indexOf(res[i].value);
              if(index > -1)
              {
                qt_r13_labels_count[index]+=1;
                r13_count++;
              }
              else
              {
                qt_r13_labels_count.push(1);
                qt_r13_labels.push(res[i].value);
                r13_count++;
              }
            }
          }

          for (var i=0; i< qt_r13_labels_count.length; i++)
            //convert this count array into percentage array to show in pie chart
          qt_r13_labels_count[i]= +((qt_r13_labels_count[i]/r13_count)*100).toFixed(0);

          var step = 1, max:any=10;
          for(var i=0; i<qt_r14.length; i++)
            if(qt_r14[i] > max)
              max = qt_r14[i];
            for(var i=0; i<qt_r15b.length; i++)
              if(qt_r15b[i] > max)
                max = qt_r15b[i];
              if(max>10){
                step = Math.floor((max+10)/10);
                max = (max+10)-max%10;
              }

              var subcatlabels = [];
              var subcatlabels_small = [];
              for(let cr of this.subcategories){
                subcatlabels.push(this.formatLabel(cr,80));
                subcatlabels_small.push(this.formatLabel(cr,16));
              }

              var chart1_title = Object.assign({}, cc.chart_title);
              var chart2_title = Object.assign({}, cc.chart_title);
              var chart3_title = Object.assign({}, cc.chart_title);
              var chart4_title = Object.assign({}, cc.chart_title);
              chart1_title.text = ['Predicted Disaster Loss Compared to Allocated Funding:',
              'Infrastructure per SDG 6 Indicator (USD 000,000)'];
              chart2_title.text = ['Have lead agencies adopted and implemented relevant',
              'critical infrastructure protection plans for SDG 6 overall?'];
              chart3_title.text = ['What proportion of state and private critical infrastructure are located',
              'in high hazard/disaster risk areas for each SDG 6 indicator?'];
              chart4_title.text = ['Proportion of State and Private Critical Infrastructure',
              'that Have Hazard, Risk and Vulnerability Analysis Completed'];

              this.chart1 = new Chart('canvas1', {
                type: 'bar',
                data:{
                  labels: subcatlabels_small,
                  datasets: [{
                    label: 'What is the predicted economic loss, based on risk assessments completed, due to damage or destruction of critical infrastructure from disaster impact?',
                    data: qt_r14,
                    borderWidth: 1,
                    backgroundColor: 'orange',
                    datalabels : cc.simple_datalabels
                  },
                  {
                    label: 'What amount of funding is allocated towards post-disaster infrastructure reconstruction for this indicator?',
                    data: qt_r15b,
                    borderWidth: 1,
                    backgroundColor: 'yellow',
                    datalabels : cc.simple_datalabels
                  }]
                },
                options: {
                  tooltips: {
                    enabled: true,
                    mode: 'single',
                    callbacks: {
                      label: function(tooltipItems, data) {
                        var l = '';
                        if(tooltipItems.datasetIndex == 0)
                          l = 'predicted economic loss';
                        else
                          l = 'funding allocated';
                        l = l + ': ' + data.datasets[tooltipItems.datasetIndex].data[tooltipItems.index] + ' (000,000 USD)';
                        return l;
                      }
                    }
                  },
                  layout: cc.barchart_layout,
                  responsive: false,
                  title : chart1_title,
                  legend: cc.barchart_legend_bottom,
                  scales: {
                    xAxes: [{
                      display: true,
                      ticks: {
                        autoSkip: false
                      }
                    }],
                    yAxes: [{
                      display: true,
                      ticks: {
                        beginAtZero:true,
                        callback: function(value, index, values) {
                          return '$' + value;
                        },
                        min:0,
                        step: step,
                        max:max
                      }
                    }],
                  },
                }
              });

              this.chart2 = new Chart('canvas2', {
                type: 'pie',
                data:{
                  labels: qt_r13_labels,
                  datasets: [{
                    datalabels : cc.percentage_datalabels,
                    data: qt_r13_labels_count,
                    backgroundColor: cc.piechart_colors
                  }],
                },
                options: {
                  tooltips: cc.piechart_tooltips,
                  layout: cc.piechart_layout,
                  responsive: false,
                  title : chart2_title,
                  legend: cc.piechart_legend
                }
              });

              this.chart3 = new Chart('canvas3', {
                type: 'horizontalBar',
                data:{
                  labels: subcatlabels,
                  datasets: [{
                    label: 'Percentage',
                    data: qt_r11_labels_perc,
                    borderWidth: 1,
                    backgroundColor: 'orange',
                    datalabels : cc.percentage_datalabels
                  }]
                },
                options: {
                  tooltips: cc.barchart_tooltips,
                  layout: cc.barchart_layout,
                  responsive: false,
                  title : chart3_title,
                  legend: cc.barchart_legend,
                  scales: cc.horizontal_barchart_scales
                }
              });

              this.chart4 = new Chart('canvas4', {
                type: 'horizontalBar',
                data:{
                  labels: subcatlabels,
                  datasets: [{
                    label: 'Percentage',
                    data: qt_r12_labels_perc,
                    borderWidth: 1,
                    backgroundColor: 'orange',
                    datalabels : cc.percentage_datalabels
                  }]
                },
                options: {
                  tooltips: cc.barchart_tooltips,
                  layout: cc.barchart_layout,
                  responsive: false,
                  title : chart4_title,
                  legend: cc.barchart_legend,
                  scales: cc.horizontal_barchart_scales
                }
              });

              setInterval(() => {
                this.loading = false;
                this.chRef.markForCheck();
              }, 2000);
            res = null;
            },error =>{
              this.alertService.error(error);
            });
            data = null;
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

empty_array_of_arrays(arr_of_arr){
  for (var j=0; j<arr_of_arr.length; j++){
  arr_of_arr[j] = null;
  }
  arr_of_arr = null;
}

ngOnDestroy() {

  this.empty_array_of_arrays(this.subcategories);
  this.chart1 = null;
  this.chart2 = null;
  this.chart3 = null;
  this.chart4 = null;
  this.subcat_index = null;

  if(this.subscription1)
    this.subscription1.unsubscribe();
  if(this.subscription2)
    this.subscription2.unsubscribe();
}

formatLabel(str, maxwidth){
  var sections = [];
  var words = str.split(" ");
  var temp = "";

  words.forEach(function(item, index){
    if(temp.length > 0)
    {
      var concat = temp + ' ' + item;
      if(concat.length > maxwidth){
        sections.push(temp);
        temp = "";
      }
      else{
        if(index == (words.length-1))
        {
          sections.push(concat);
          return;
        }
        else{
          temp = concat;
          return;
        }
      }
    }
    if(index == (words.length-1))
    {
      sections.push(item);
      return;
    }
    if(item.length < maxwidth) {
      temp = item;
    }
    else {
      sections.push(item);
    }
  });
  return sections;
}

  resourcesBtnClick(){
    this.router.navigateByUrl('/sdg/resilience')
  }
  quesBtnClick(){
    this.router.navigateByUrl('/sdg/resilience-quest')
  }
  dataBtnClick(){
    this.router.navigateByUrl('/sdg/resilience-data')
  }
  reportBtnClick(){
    this.router.navigateByUrl('/sdg/resilience-report')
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
  doc.save('Resilience Report.pdf');
}
}
