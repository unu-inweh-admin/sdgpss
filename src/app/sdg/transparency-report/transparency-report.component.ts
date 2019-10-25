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

  lang = 1;
  translation: any;
  loading = true;
  subscription1:Subscription;
  subscription2:Subscription;
  chart1 = [];
  chart2 = [];
  chart3 = [];
  chart4 = [];
  chart5 = [];
  chart6 = [];
  chart7 = [];
  chart8 = [];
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
    
    if (window.location.href.indexOf("/fr/") > -1)
      this.lang=2;
    else if (window.location.href.indexOf("/es/") > -1)
      this.lang=3;
    else
      this.lang=1;
    
    this.translation = GlobalVariables.option_translations[this.lang];

    this.subscription1 = this.sdgComponentService.getAll(COMP).subscribe(data => {
      for (var i=0; i<data.category.length; i++){
        let co = data.category[i].order;
        for(var j=0; j<data.category[i].sub_category.length; j++){
          let sco= data.category[i].sub_category[j].order;
          let sci;
          if (co==1 && sco==1) sci = 0;
          if (co==2 && sco==1) sci = 1;
          if (co==3 && sco==1) sci = 2;
          if (co==3 && sco==2) sci = 3;
          if (co==4 && sco==1) sci = 4;
          if (co==4 && sco==2) sci = 5;
          if (co==5 && sco==1) sci = 6;
          if (co==5 && sco==2) sci = 7;
          if (co==6 && sco==1) sci = 8;
          let xlabel= data.category[i].sub_category[j].name;
          this.subcategories[sci]=xlabel;
          this.subcat_index[data.category[i].sub_category[j].id] = sci;
        }
      }

        this.resultService.getResultData(COMP).subscribe(res => {
          let formulation_policy : Number[]=[];
          let regulatory_policy : Number[]=[];

          let equitable_access_count = [0,0,0,0];
          let equity_access_labels = [this.translation['yes'], this.translation['no'], this.translation['Unknown'], this.translation['In development']];
          let integrity_train_count = [0,0,0,0];
          let integrity_train_labels = [this.translation['yes'], this.translation['no'], this.translation['Unknown'], this.translation['In development']];

          //maintain state of value for each subcategory(9) of Formulation of Policy
          let count_yes_fp = [0,0,0,0,0,0,0,0,0],count_non_empty_fp=[0,0,0,0,0,0,0,0,0], count_3_5_fp=[0,0,0,0,0,0,0,0,0];
           //maintain state of value for each subcategory(9) of Formulation of Policy
           let count_yes_rp = [0,0,0,0,0,0,0,0,0],count_non_empty_rp=[0,0,0,0,0,0,0,0,0], count_3_5_rp=[0,0,0,0,0,0,0,0,0];

          var subcatlabels_small = ['6.1.1', '6.2.1', '6.3.1', '6.3.2', '6.4.1', '6.4.2', '6.5.1', '6.5.2', '6.6.1'];

          let chart4_labels_count = [0,0,0,0];
          let chart4_labels = [this.translation['yes'], this.translation['no'], this.translation['unknown'], this.translation['in development']];

          let chart5_labels_count = [0,0,0,0];
          let chart5_labels = [this.translation['yes'], this.translation['no'], this.translation['unknown'], this.translation['in development']];

          let chart6_labels_count = [0,0,0,0];
          let chart6_labels = [this.translation['yes'], this.translation['no'], this.translation['unknown'], this.translation['in development']];

          let chart7_labels_count = [0,0,0,0];
          let chart7_labels = [this.translation['yes'], this.translation['no'], this.translation['unknown'], this.translation['in development']];

          let chart8_labels_count = [0,0,0,0];
          let chart8_labels = [this.translation['yes'], this.translation['no'], this.translation['unknown'], this.translation['in development']];

          //go through each results elements
          for (i=0; i<res.length; i++){
            if(res[i].question_category_group == 'Formulation of Policies'){
              
              //chart 4 contains values of t1a & t1b
              if (res[i].question_type_name=='t1a' || res[i].question_type_name=='t2a'){
                let weight_index = res[i]['value_weight']-1;
                chart4_labels_count[weight_index]+=1;
              }
              //maintains the array of equitable access
              if(res[i].question_type_name=='t2a'){
                var weight_index = res[i]['value_weight']-1;
                equitable_access_count[weight_index]+=1;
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

              //chart 5 contains values of t3a & t7a
              if (res[i].question_type_name=='t3a' || res[i].question_type_name=='t7a'){
                let weight_index = res[i]['value_weight']-1;
                chart5_labels_count[weight_index]+=1;
              }

              count_non_empty_rp[this.subcat_index[res[i].sub_category]]++;
              if(res[i] && res[i].value=='Yes'){//if qtype is none of these
                count_yes_rp[this.subcat_index[res[i].sub_category]]++;
              }
              else if (res[i] && (res[i].value=='Unknown' || res[i].value=='Not applicable') ){
                count_3_5_rp[this.subcat_index[res[i].sub_category]]++;
              }
            }
            else if(res[i].question_category_group == 'Development Cooperation'){
              if(res[i].question_type_name=='t4a' || res[i].question_type_name=='t4b' || res[i].question_type_name=='t4c'){
                var weight_index = res[i]['value_weight']-1;
                chart6_labels_count[weight_index]+=1;
              }
            }
            else if(res[i].question_category_group == 'Public Sector Integrity'){

              if(res[i].question_type_name=='t5a' || res[i].question_type_name=='t5b' || res[i].question_type_name=='t5c'){
                var weight_index = res[i]['value_weight']-1;
                chart7_labels_count[weight_index]+=1;
              }

              if(res[i].question_type_name=='t5a'){
                var weight_index = res[i]['value_weight']-1;
                integrity_train_count[weight_index]+=1;
              }
            }
            else if(res[i].question_category_group == 'Whistle-blower Protection'){

              if(res[i].question_type_name=='t6a' || res[i].question_type_name=='t6b' || res[i].question_type_name=='t6c'){
                var weight_index = res[i]['value_weight']-1;
                chart8_labels_count[weight_index]+=1;
              }
            }
          }
          console.log(chart4_labels_count)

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

            //convert this count array into percentage array to show in pie chart
          for (var i=0; i< equitable_access_count.length; i++)
            equitable_access_count[i]= +((equitable_access_count[i]/9)*100).toFixed(0);

            //convert this count array into percentage array to show in pie chart
          for (var i=0; i< integrity_train_count.length; i++)
            integrity_train_count[i]= +((integrity_train_count[i]/9)*100).toFixed(0);

          for (var i=0; i< chart4_labels_count.length; i++)
            chart4_labels_count[i]= +Math.trunc((chart4_labels_count[i]/18)*100);
          
          for (var i=0; i< chart5_labels_count.length; i++)
            chart5_labels_count[i]= +Math.trunc((chart5_labels_count[i]/18)*100);
                      
          for (var i=0; i< chart6_labels_count.length; i++)
            chart6_labels_count[i]= +Math.trunc((chart6_labels_count[i]/27)*100);
          
          for (var i=0; i< chart7_labels_count.length; i++)
            chart7_labels_count[i]= +Math.trunc((chart7_labels_count[i]/27)*100);

          for (var i=0; i< chart8_labels_count.length; i++)
            chart8_labels_count[i]= +Math.trunc((chart8_labels_count[i]/27)*100);

          var chart1_title = Object.assign({}, cc.chart_title);
          var chart2_title = Object.assign({}, cc.chart_title);
          var chart3_title = Object.assign({}, cc.chart_title);
          var chart4_title = Object.assign({}, cc.chart_title);
          var chart5_title = Object.assign({}, cc.chart_title);
          var chart6_title = Object.assign({}, cc.chart_title);
          var chart7_title = Object.assign({}, cc.chart_title);
          var chart8_title = Object.assign({}, cc.chart_title);

          chart1_title.text = [...this.translation['Transparency in formulation of new policies and implementation']];
          chart2_title.text = [...this.translation['Fair and equitable access of stakeholders to the']];
          chart3_title.text = [...this.translation['Integrity training promoted at least once a year']];
          chart4_title.text = [...this.translation['Integrity assessment of water related policymaking for each SDG 6']];
          chart5_title.text = [...this.translation['Integrity assessment of regulatory processes for achieving SDG 6']];
          chart6_title.text = [...this.translation['Integrity assessment of international funding for achieving SDG 6']];
          chart7_title.text = [...this.translation['Public sector integrity assessment for achieving SDG 6']];
          chart8_title.text = [...this.translation['Whistle-blower protection assessment for achieving SDG 6']];
          
          //translating the legends
          cc.scales_y_score_x_sdg6.xAxes[0].scaleLabel.labelString = this.translation[cc.scales_y_score_x_sdg6.xAxes[0].scaleLabel.labelString]
                        
          this.chart1 = new Chart('canvas1', {
            type: 'bar',
            data:{
              labels: subcatlabels_small,
              datasets: [{
                label: this.translation['Formulation of new policies'],
                data: formulation_policy.slice(0, 9),
                borderWidth: 1,
                backgroundColor: cc.barchart_colors[0],
                datalabels : cc.simple_datalabels
              },
              {
                label: this.translation['Implementation of existing regulations'],
                data: regulatory_policy.slice(0, 9),
                borderWidth: 1,
                backgroundColor: cc.barchart_colors[1],
                datalabels : cc.simple_datalabels
              }]
            },
            options: {
              tooltips: cc.barchart_tooltips,
              layout: cc.barchart_layout,
              responsive: false,
              title : chart1_title,
              legend: cc.barchart_legend_bottom,
              scales: cc.scales_y_score_x_sdg6
            }
          });

          this.chart2 = new Chart('canvas2', {
            type: 'pie',
            data:{
              labels: equity_access_labels,
              datasets: [{
                data: equitable_access_count,
                backgroundColor: cc.piechart_colors_blue,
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
                backgroundColor: cc.piechart_colors_blue5,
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

          this.chart4 = new Chart('canvas4', {
            type: 'pie',
            data:{
              labels: chart4_labels,
              datasets: [{
                datalabels : cc.percentage_datalabels,
                data: chart4_labels_count,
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
              labels: chart5_labels,
              datasets: [{
                datalabels : cc.percentage_datalabels,
                data: chart5_labels_count,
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
              labels: chart6_labels,
              datasets: [{
                datalabels : cc.percentage_datalabels,
                data: chart6_labels_count,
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
            type: 'pie',
            data:{
              labels: chart7_labels,
              datasets: [{
                datalabels : cc.percentage_datalabels,
                data: chart7_labels_count,
                backgroundColor: cc.piechart_colors_blue
              }],
            },
            options: {
              tooltips: cc.piechart_tooltips,
              layout: cc.piechart_layout,
              responsive: false,
              title : chart7_title,
              legend: cc.piechart_legend
            }
          });

          this.chart8 = new Chart('canvas8', {
            type: 'pie',
            data:{
              labels: chart8_labels,
              datasets: [{
                datalabels : cc.percentage_datalabels,
                data: chart8_labels_count,
                backgroundColor: cc.piechart_colors_blue
              }],
            },
            options: {
              tooltips: cc.piechart_tooltips,
              layout: cc.piechart_layout,
              responsive: false,
              title : chart8_title,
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
  this.chart6 = null;
  this.chart7 = null;
  this.chart8 = null;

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
