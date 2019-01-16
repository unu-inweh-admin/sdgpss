import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Chart } from 'chart.js';
import 'chartjs-plugin-datalabels';
import { SDGComponent, Result, ResultData, QuestionCategoryGroup, QuestionCategoryType, QuestionType } from '../../_models/index';
import { AlertService, SDGComponentService, ResultService } from '../../_services/index';
import { Observable } from 'rxjs/Observable';
import { Subscription } from 'rxjs/Subscription';
import { environment } from '../../../environments/environment';
import * as GlobalVariables from '../globals/globals';
import * as jsPDF from 'jspdf';
import * as $ from 'jquery';

var COMP = environment.component.transparency;
var cc = GlobalVariables.ChartConfig;

@Component({
  selector: 'app-transparency-report',
  templateUrl: './transparency-report.component.html',
  styleUrls: ['./transparency-report.component.css']
})
export class TransparencyReportComponent implements OnInit, OnDestroy {

  userRole: boolean;
  loading = true;
  subscription1:Subscription;
  subscription2:Subscription;
  chart1 = [];
  chart2 = [];
  chart3 = [];
  subcategories: String[] = [];
  subcat_index : Array<number>=[];

  constructor(private router: Router,
    private sdgComponentService: SDGComponentService,
    private alertService: AlertService,
    private resultService: ResultService,
    private chRef: ChangeDetectorRef
    ) { }

  ngOnInit() {
    $(".header_active").removeClass("header_active")
    $(".integrity-click").addClass("header_active")
    this.userRole = [1,3].includes(JSON.parse(localStorage.getItem('currentUserId')).role);
    this.subscription1 = this.sdgComponentService.getAll(COMP)
    .subscribe(data => {
      let count=0;
      for (var i=0; i<data.category.length; i++)
        for(var j=0; j<data.category[i].sub_category.length; j++){
          let xlabel= data.category[i].sub_category[j].name;
          this.subcategories.push(xlabel);
          this.subcat_index[data.category[i].sub_category[j].id] = count;
          count++;
        }

        this.resultService.getResultData(COMP)
        .subscribe(res => {
          let formulation_policy : Number[]=[];
          let regulatory_policy : Number[]=[];

          //count each labels number of occurence in an index position
          let equitable_access_count: number[]=[];
          //save each labels in an index position
          let equity_access_labels: string[]=[];
          //count all labels number of occurence
          let equity_access_total_count=0;

          //count each labels number of occurence in an index position
          let integrity_train_count: number[]=[];
          //save each labels in an index position
          let integrity_train_labels: string[]=[];
          //count all labels number of occurence
          let integrity_train_total_count=0;


          //maintain state of value for each subcategory(9) of Formulation of Policy
          let count_yes_fp = [0,0,0,0,0,0,0,0,0],count_non_empty_fp=[0,0,0,0,0,0,0,0,0], count_3_5_fp=[0,0,0,0,0,0,0,0,0];
           //maintain state of value for each subcategory(9) of Formulation of Policy
           let count_yes_rp = [0,0,0,0,0,0,0,0,0],count_non_empty_rp=[0,0,0,0,0,0,0,0,0], count_3_5_rp=[0,0,0,0,0,0,0,0,0];

          //go through each results elements
          for (i=0; i<res.length; i++){
            if(res[i].question_category_group == 'Formulation of Policies'){
              //maintains the array of equitable access
              if(res[i].question_type_name=='t2a')
              {
                var index=equity_access_labels.indexOf(res[i].value);
                if(index > -1)
                {
                  equitable_access_count[index]+=1;
                  equity_access_total_count++;
                }
                else
                {
                  equitable_access_count.push(1);
                  equity_access_labels.push(res[i].value);
                  equity_access_total_count++;
                }
              }
              //Count the total column in a group
              count_non_empty_fp[this.subcat_index[res[i].sub_category]]++;
              if(res[i] && res[i].value=='Yes'){//if qtype is none of these
                count_yes_fp[this.subcat_index[res[i].sub_category]]++;
              }
              else if (res[i] && (res[i].value=='Unknown' || res[i].value=='Not applicable') ){
                count_3_5_fp[this.subcat_index[res[i].sub_category]]++;
              }
            }
            else if(res[i].question_category_group == 'Regulatory Policy'){
              count_non_empty_rp[this.subcat_index[res[i].sub_category]]++;
              if(res[i] && res[i].value=='Yes'){//if qtype is none of these
                count_yes_rp[this.subcat_index[res[i].sub_category]]++;
              }
              else if (res[i] && (res[i].value=='Unknown' || res[i].value=='Not applicable') ){
                count_3_5_rp[this.subcat_index[res[i].sub_category]]++;
              }
            }
            else if(res[i].question_category_group == 'Public Sector Integrity'){
              if(res[i].question_type_name=='t5a')
              {
                var index=integrity_train_labels.indexOf(res[i].value);
                if(index > -1)
                {
                  integrity_train_count[index]+=1;
                  integrity_train_total_count++;
                }
                else
                {
                  integrity_train_count.push(1);
                  integrity_train_labels.push(res[i].value);
                  integrity_train_total_count++;
                }
              }
            }
          }

          //Calculation of Proportion using above array of values
          for (var i=0; i< this.subcat_index.length; i++){

            let avg_value_fp, avg_value_rp;
            //calculate proportion of response of formulation policy
            if (count_non_empty_fp[i]==count_3_5_fp[i]){
              avg_value_fp=0;
            }
            else {
              avg_value_fp = count_yes_fp[i]/(count_non_empty_fp[i]);
              avg_value_fp*=100;
            }
            formulation_policy[i]=avg_value_fp.toFixed(0);

            //calcualte proportion of response of regulatory policy
            if (count_non_empty_rp[i]==count_3_5_rp[i]){
              avg_value_rp=0;
            }
            else {
              avg_value_rp = count_yes_rp[i]/(count_non_empty_rp[i]);
              avg_value_rp*=100;
            }
            regulatory_policy[i]=avg_value_rp.toFixed(0);
          }

          for (var i=0; i< equitable_access_count.length; i++)
            //convert this count array into percentage array to show in pie chart
          equitable_access_count[i]= +((equitable_access_count[i]/equity_access_total_count)*100).toFixed(0);

          for (var i=0; i< integrity_train_count.length; i++)
            //convert this count array into percentage array to show in pie chart
          integrity_train_count[i]= +((integrity_train_count[i]/integrity_train_total_count)*100).toFixed(0);

          var subcatlabels = [];
          for(let cr of this.subcategories){
            subcatlabels.push(this.formatLabel(cr,16));
          }

          var chart1_title = Object.assign({}, cc.chart_title);
          var chart2_title = Object.assign({}, cc.chart_title);
          var chart3_title = Object.assign({}, cc.chart_title);
          chart1_title.text = ['Summary: Transparency of \'Formulation of Polices\' and \'Regulatory Policy\''];
          chart2_title.text = ['Do all stakeholders have fair and equitable access to the',
          'development and implementation of policies for SDG 6?'];
          chart3_title.text = ['Do the lead agencies for SDG 6 run integrity training',
          'for staff and contractors at least once a year?'];

          this.chart1 = new Chart('canvas1', {
            type: 'bar',
            data:{
              labels: subcatlabels,
              datasets: [{
                label: 'Proportion of Positive Response for Formulation of Policy',
                data: formulation_policy.slice(0, 9),
                borderWidth: 1,
                backgroundColor: 'orange',
                datalabels : cc.percentage_datalabels
              },
              {
                label: 'Proportion of Positive Response for Regulatory of Policy',
                data: regulatory_policy.slice(0, 9),
                borderWidth: 1,
                backgroundColor: 'yellow',
                datalabels : cc.percentage_datalabels
              }]
            },
            options: {
              tooltips: cc.barchart_tooltips,
              layout: cc.barchart_layout,
              responsive: false,
              title : chart1_title,
              legend: cc.barchart_legend_bottom,
              scales: cc.barchart_scales
            }
          });

          this.chart2 = new Chart('canvas2', {
            type: 'pie',
            data:{
              labels: equity_access_labels,
              datasets: [{
                data: equitable_access_count,
                backgroundColor: cc.piechart_colors,
                datalabels : cc.percentage_datalabels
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
            type: 'pie',
            data:{
              labels: integrity_train_labels,
              datasets: [{
                data: integrity_train_count,
                backgroundColor: cc.piechart_colors,
                datalabels : cc.percentage_datalabels
              }],
            },
            options: {
              tooltips: cc.piechart_tooltips,
              layout: cc.piechart_layout,
              responsive: false,
              title : chart3_title,
              legend: cc.piechart_legend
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
},error => {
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

  transparencyBtnClick(){
    this.router.navigateByUrl('/sdg/transparency')
  }
  quesBtnClick(){
      this.router.navigateByUrl('/sdg/transparency-quest')
  }
  dataBtnClick(){
      this.router.navigateByUrl('/sdg/transparency-data')
  }
  reportBtnClick(){
      this.router.navigateByUrl('/sdg/transparency-report')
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
  doc.save('Transparency Report.pdf');
}
}
