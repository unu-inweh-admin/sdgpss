import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Chart } from 'chart.js';
import 'chartjs-plugin-datalabels';
import { error } from 'util';
import { SDGComponent, Result, ResultData, QuestionCategoryGroup, QuestionCategoryType, QuestionType } from '../../_models/index';
import { AlertService, SDGComponentService, ResultService } from '../../_services/index';
import { Observable } from 'rxjs/Observable';
import { Subscription } from 'rxjs/Subscription';
import { environment } from '../../../environments/environment';
import * as GlobalVariables from '../globals/globals';
import * as jsPDF from 'jspdf';
import * as $ from 'jquery';

var COMP = environment.component.finance;
var cc = GlobalVariables.ChartConfig;

@Component({
  selector: 'app-finance-report',
  templateUrl: './finance-report.component.html',
  styleUrls: ['./finance-report.component.css']
})
export class FinanceReportComponent implements OnInit, OnDestroy {
  chart1 = [];
  chart2 = [];
  chart3 = [];
  chart4 = [];
  chart5 = [];
  loading = true;
  subcategories: String[] = [];
  subcat_index : Array<number>=[];
  subscription1:Subscription;
  subscription2:Subscription;
  userRole: boolean;

  constructor(private router: Router,
    private sdgComponentService: SDGComponentService,
    private alertService: AlertService,
    private resultService: ResultService,
    private chRef: ChangeDetectorRef
    ) { }

  ngOnInit() {
    $(".header_active").removeClass("header_active")
    $(".finance-click").addClass("header_active")
    this.userRole = [1,3].includes(JSON.parse(localStorage.getItem('currentUserId')).role);
    this.subscription1 = this.sdgComponentService.getAll(COMP)
    .subscribe(data => {

      let accountability : Number[]=[];
      let funding_sources : Number[]=[];
      let funding_equity : Number[]=[];

        //maintain state of value for each subcategory(9) of Formulation of Policy
      let count_yes_ac = [0,0,0,0,0,0,0,0,0],count_non_empty_fp=[0,0,0,0,0,0,0,0,0], count_3_5_fp=[0,0,0,0,0,0,0,0,0];
        //maintain state of value for each subcategory(9) of Formulation of Policy
      let count_yes_fs = [0,0,0,0,0,0,0,0,0],count_non_empty_fs=[0,0,0,0,0,0,0,0,0], count_3_5_fs=[0,0,0,0,0,0,0,0,0];
      //maintain state of value for each subcategory(9) of Formulation of Policy
      let count_yes_fe = [0,0,0,0,0,0,0,0,0],count_non_empty_fe=[0,0,0,0,0,0,0,0,0], count_3_5_fe=[0,0,0,0,0,0,0,0,0];

      let count=0;
      for (var i=0; i<data.category.length; i++)
        for(var j=0; j<data.category[i].sub_category.length; j++){
          let xlabel= data.category[i].sub_category[j].name;
          this.subcategories.push(xlabel);
          this.subcat_index[data.category[i].sub_category[j].id] = count;
          count++;
          }

      this.subscription2 = this.resultService.getResultData(COMP)
        .subscribe(res => {
          let funds_needed : Number[]=[];
          let financial_flows : Number[]=[];
          let qt_f1 : Number[]=[];
          let qt_f2 : Number[]=[];
          let qt_f3 : Number[]=[];
          //count each labels number of occurence in an index position
          let qt_r13_labels_count: number[]=[];
          let qt_f12_labels_count: number[]=[];
          //save each labels in an index position
          let qt_r13_labels: string[]=[];
          let qt_f12_labels: string[]=[];
          //count all labels number of occurence
          let r13_count=0;
          let f12_count=0;
          let qt_r11_labels_perc : Number[]=[];
          let qt_r12_labels_perc : Number[]=[];

          let available_funds = 0, all_3_flows = true, count_1_flows = 0;

          //go through each results elements
          for (i=0; i<res.length; i++){
            if(res[i].question_type_name == 'f1'){
          		qt_f1[this.subcat_index[res[i].sub_category]]= Number(res[i].value);
          	}
          	else if(res[i].question_type_name == 'f2'){
          		qt_f2[this.subcat_index[res[i].sub_category]]= Number(res[i].value);
          		available_funds = Number(res[i].value);
          	}else if(res[i].question_type_name == 'f3'){
          		qt_f3[this.subcat_index[res[i].sub_category]]= Number(res[i].value);
          		funds_needed[this.subcat_index[res[i].sub_category]] = Number(((available_funds/Number(res[i].value)) * 100).toFixed(0));
          	}
          	else if(res[i].question_type_name == "f4" || res[i].question_type_name == "f5" || res[i].question_type_name == "f6" ||
                res[i].question_type_name == "f7" || res[i].question_type_name == "f8" || res[i].question_type_name == "f9" ||
				        res[i].question_type_name == "f10" || res[i].question_type_name == "f11"){
          		if (res[i].question_type_name == "f4"){
          			count_1_flows = 0;
          			all_3_flows = true;
          		}
            	all_3_flows = (res[i].value_weight == 3 && all_3_flows);
            	if (res[i].value_weight == 1){
            		count_1_flows++;
            	}
                if (res[i].question_type_name == "f11"){
                	var res_val = 0;
	                if (!all_3_flows){
	                	res_val = count_1_flows/8
	                }
	                financial_flows[this.subcat_index[res[i].sub_category]] = Number((res_val*100).toFixed(0));
                }
            } else if(res[i].question_type_name == "f12"){
                var index=qt_f12_labels.indexOf(res[i].value);
                if(index > -1)
                  {
                    qt_f12_labels_count[index]+=1;
                    f12_count++;
                  }
                else
                  {
                    qt_f12_labels_count.push(1);
                    qt_f12_labels.push(res[i].value);
                    f12_count++;
                  }
            }
            if( res[i].question_type_name == "f13a" || res[i].question_type_name == "f13b" ||
            res[i].question_type_name == "f13c" || res[i].question_type_name == "f13d"){
              //Count the total column in a group
              count_non_empty_fp[this.subcat_index[res[i].sub_category]]++;
              if(res[i] && res[i].value=='Yes'){
                count_yes_ac[this.subcat_index[res[i].sub_category]]++;
              }
              else if (res[i] && (res[i].value=='Unknown' || res[i].value=='Not applicable') ){
                count_3_5_fp[this.subcat_index[res[i].sub_category]]++;
              }
            }
            else if(res[i].question_type_name == "f14" || res[i].question_type_name == "f15" || res[i].question_type_name == "f16" ||
            res[i].question_type_name == "f17" || res[i].question_type_name == "f18"){
              //Count the total column in a group
              count_non_empty_fs[this.subcat_index[res[i].sub_category]]++;
              if(res[i] && res[i].value=='Yes'){
                count_yes_fs[this.subcat_index[res[i].sub_category]]++;
              }
              else if (res[i] && (res[i].value=='Unknown' || res[i].value=='Not applicable') ){
                count_3_5_fs[this.subcat_index[res[i].sub_category]]++;
              }
            }
            else if(res[i].question_type_name == "f19" || res[i].question_type_name == "f20a" || res[i].question_type_name == "f20b" ||
            res[i].question_type_name == "f20c" || res[i].question_type_name == "f20d" ||res[i].question_type_name == "f20e" ||
            res[i].question_type_name == "f20f" || res[i].question_type_name == "f20g" ||
            res[i].question_type_name == "f20h" || res[i].question_type_name == "f20i" ||
            res[i].question_type_name == "f20j" || res[i].question_type_name == "f20k"){
              //Count the total column in a group
              count_non_empty_fe[this.subcat_index[res[i].sub_category]]++;
              if(res[i] && res[i].value=='Yes'){
                count_yes_fe[this.subcat_index[res[i].sub_category]]++;
              }
              //donot count the f20k column for unknown values
              else if (res[i] && (res[i].value=='Unknown' && res[i].question_type_name != "f20k") ){
                count_3_5_fe[this.subcat_index[res[i].sub_category]]++;
              }
            }
          }

          for (var ind=0; i< this.subcat_index.length; ind++){
          let i;
          if(this.subcat_index[ind]){
            i = this.subcat_index[ind];

            let avg_value_fp, avg_value_rp, avg_value_fe;
            //calculate proportion of response of formulation policy
            if (count_non_empty_fp[i]==count_3_5_fp[i]){
              avg_value_fp=0;
            }
            else {
            avg_value_fp = count_yes_ac[i]/(count_non_empty_fp[i]);
            avg_value_fp*=100;
            }
            accountability[i]=avg_value_fp.toFixed(0);

            //calcualte proportion of response of regulatory policy
            if (count_non_empty_fs[i]==count_3_5_fs[i]){
              avg_value_rp=0;
            }
            else {
            avg_value_rp = count_yes_fs[i]/(count_non_empty_fs[i]);
            avg_value_rp*=100;
            }
            funding_sources[i]=avg_value_rp.toFixed(0);

            //calcualte proportion of response of regulatory policy
            //count_non_empty_fe[i]-1 means, we have not count the f20k column
            if (count_non_empty_fe[i]-1==count_3_5_fe[i]){
              avg_value_fe=0;
            }
            else {
            avg_value_fe = count_yes_fe[i]/(count_non_empty_fe[i]);
            avg_value_fe*=100;
            }
            funding_equity[i]=avg_value_fe.toFixed(0);
            }
          }

          for (var i=0; i< qt_f12_labels_count.length; i++)
            //convert this count array into percentage array to show in pie chart
            qt_f12_labels_count[i]= +((qt_f12_labels_count[i]/f12_count)*100).toFixed(0);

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
          var chart5_title = Object.assign({}, cc.chart_title);
          chart1_title.text = ['Availability of Financial Flows for SDG 6 Indicators in 2017'];
          chart2_title.text = ['Total Expense Estimate to Reach SDG 6 Indicators in 2030 (\'000,000 USD)'];
          chart3_title.text = ['Annual Funding Needed vs Funding Available for SDG 6 Indicators in 2017'];
          chart4_title.text = ['Progress on Accountability, Attracting Funding Sources and Funding for Equity'];
          chart5_title.text = ['Are there are formalised mechanisms for including civil society',
                                'in the financial planning process  as related to this indicator?'];

          this.chart1 = new Chart('canvas1', {
            type: 'bar',
            data:{
              labels: subcatlabels_small,
              datasets: [{
                  label: 'Total available funds as % of funds needed in 2016',
                  data: funds_needed,
                  borderWidth: 1,
                  backgroundColor: 'orange',
                  datalabels : cc.percentage_datalabels
              },{
                label: 'Proportion of positive responses for financial flows',
                data: financial_flows,
                borderWidth: 1,
                backgroundColor: 'yellow',
                datalabels : cc.percentage_datalabels
            }]
            },
            options: {
              legend: cc.barchart_legend_bottom,
              tooltips: cc.barchart_tooltips,
              layout: cc.barchart_layout,
              responsive: false,
              title : chart1_title,
              scales: cc.barchart_scales,
            }
          });

          this.chart2 = new Chart('canvas2', {
            type: 'horizontalBar',
            data:{
              labels: subcatlabels,
              datasets: [{
                  label: '\'000,000 USD',
                  data: qt_f1,
                  borderWidth: 1,
                  backgroundColor: 'orange',
                  datalabels : cc.simple_datalabels
              }]
            },
            options: {
              tooltips: cc.barchart_tooltips_usd,
              layout: cc.barchart_layout,
              responsive: false,
              title : chart2_title,
              legend: cc.barchart_legend,
              scales: cc.barchart_scales_simple_y
            }
          });

          this.chart3 = new Chart('canvas3', {
            type: 'bar',
            data:{
              labels: subcatlabels_small,
              datasets: [{
                  label: ['Total Available Funds 2016','(000,000 USD)'],
                  data: qt_f2,
                  borderWidth: 1,
                  backgroundColor: 'orange',
                  datalabels : cc.simple_datalabels
              },
              {
                  label: ['Funding needed 2016','(000,000 USD)'],
                  data: qt_f3,
                  borderWidth: 1,
                  backgroundColor: 'yellow',
                  datalabels : cc.simple_datalabels
              }]
            },
            options: {
                layout: cc.barchart_layout,
                responsive: false,
                title : chart3_title,
                legend: cc.barchart_legend_bottom,
                scales: cc.barchart_scales_simple_x
            }
          });

          this.chart4 = new Chart('canvas4', {
            type: 'bar',
            data:{
              labels: subcatlabels_small,
              datasets: [{
                  label: 'Proportion of +ve Response (Accountability)',
                  data: accountability,
                  borderWidth: 1,
                  backgroundColor: 'orange',
                  datalabels : cc.simple_datalabels
              },{
                  label: 'Proportion of +ve Response (Funding Sources)',
                  data: funding_sources,
                  borderWidth: 1,
                  backgroundColor: 'yellow',
                  datalabels : cc.simple_datalabels
              },{
                  label: 'Proportion of +ve Response (Funding Equity)',
                  data: funding_equity,
                  borderWidth: 1,
                  backgroundColor: 'lightgreen',
                  datalabels : cc.simple_datalabels
              }]
            },
            options: {
              tooltips: cc.barchart_tooltips_labels,
              layout: cc.barchart_layout,
              responsive: false,
              title : chart4_title,
              legend: cc.barchart_legend_bottom,
              scales: cc.barchart_scales
            }
          });

          this.chart5 = new Chart('canvas5', {
            type: 'pie',
            data:{
              labels: qt_f12_labels,
              datasets: [{
                  datalabels : cc.percentage_datalabels,
                  data: qt_f12_labels_count,
                  backgroundColor: cc.piechart_colors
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
  this.chart4 = null;
  this.chart5 = null;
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

  financeBtnClick(){
      this.router.navigateByUrl('/sdg/finance')
  }
  quesBtnClick(){
      this.router.navigateByUrl('/sdg/finance-quest')
  }
  dataBtnClick(){
      this.router.navigateByUrl('/sdg/finance-data')
  }
  reportBtnClick(){
      this.router.navigateByUrl('/sdg/finance-report')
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
    doc.save('Finance Report.pdf');
    }
}
