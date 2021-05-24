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
    
    this.lang = GlobalVariables.findTranslationOptionsIndex(window);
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
     //     console.log( ["data.category[i].sub_category[j].id]"+data.category[i].sub_category[j].id]);
        }
      }

        this.resultService.getResultData(COMP).subscribe(res => {
          let formulation_policy : Number[]=[];
          let regulatory_policy : Number[]=[];

          let equitable_access_count = [0,0,0,0];
          let equity_access_labels = [this.translation['Adequate'], this.translation['In development'], this.translation['Unknown'], this.translation['Inadequate']];
          let integrity_train_count = [0,0,0,0];
          let integrity_train_labels = [this.translation['yes'], this.translation['no'], this.translation['Unknown'], this.translation['In development']];

          //maintain state of value for each subcategory(9) of Formulation of Policy
          let count_yes_fp = [0,0,0,0,0,0,0,0,0],count_non_empty_fp=[0,0,0,0,0,0,0,0,0], count_3_5_fp=[0,0,0,0,0,0,0,0,0];
           //maintain state of value for each subcategory(9) of Formulation of Policy
           let count_yes_rp = [0,0,0,0,0,0,0,0,0],count_non_empty_rp=[0,0,0,0,0,0,0,0,0], count_3_5_rp=[0,0,0,0,0,0,0,0,0];

          var subcatlabels_small = ['6.5.1', '6.5.2', '6.6.1', '6.1.1', '6.2.1', '6.3.1', '6.3.2', '6.4.1', '6.4.2'];

          let chart4_labels_count = [0,0,0,0];
          let chart4_labels = [this.translation['yes'], this.translation['no'], this.translation['unknown'], this.translation['in development']];
          let chart4_labels_count_test = [];
          let chart5_labels_count = [0,0,0,0];
          let chart5_labels = [this.translation['yes'], this.translation['no'], this.translation['unknown'], this.translation['in development']];
          let chart5_labels_count_test = [];

          let chart6_labels_count = [0,0,0,0];
          let chart6_labels = [this.translation['yes'], this.translation['no'], this.translation['unknown'], this.translation['in development']];
          let chart6_labels_count_test = [];
          let chart7_labels_count = [0,0,0,0];
          let chart7_labels = [this.translation['yes'], this.translation['no'], this.translation['unknown'], this.translation['in development']];
          let chart7_labels_count_test = [];


          let chart8_labels_count = [0,0,0,0];
          let chart8_labels = [this.translation['yes'], this.translation['no'], this.translation['unknown'], this.translation['in development']];
          let chart8_labels_count_test = [];


          //go through each results elements
          for (i=0; i<res.length; i++){
             if (res[i].question_category_type_name=='t1')
            {
              if(res[i].value==="Yes"){
                
                chart4_labels_count_test.push(res[i]['value_weight']);


              }
              else if(res[i].value==="No"){
                chart4_labels_count_test.push(res[i]['value_weight']);
  
              }
              else if(res[i].value==="Unknown"){
                chart4_labels_count_test.push(res[i]['value_weight']);
  
              }
              else if(res[i].value==="In development"){
                chart4_labels_count_test.push(res[i]['value_weight']);
  
              }
             var myIndices = [1,3,5,7,9,10,12,14,17];
             var result = [];
             myIndices.forEach(i => result.push(chart4_labels_count_test[i]));
             console.log("result==>",result);
            }
            else  if (res[i].question_category_type_name=='t2')
            {
              if(res[i].value==="Yes"){
                
                chart5_labels_count_test.push(res[i]['value_weight']);


              }
              else if(res[i].value==="No"){
                chart5_labels_count_test.push(res[i]['value_weight']);
  
              }
              else if(res[i].value==="Unknown"){
                chart5_labels_count_test.push(res[i]['value_weight']);
  
              }
              else if(res[i].value==="In development"){
                chart5_labels_count_test.push(res[i]['value_weight']);
  
              }

            }
            else  if (res[i].question_category_type_name=='t3')
            {
              if(res[i].value==="Yes"){
                
                chart6_labels_count_test.push(res[i]['value_weight']);


              }
              else if(res[i].value==="No"){
                chart6_labels_count_test.push(res[i]['value_weight']);
  
              }
              else if(res[i].value==="Unknown"){
                chart6_labels_count_test.push(res[i]['value_weight']);
  
              }
              else if(res[i].value==="In development"){
                chart6_labels_count_test.push(res[i]['value_weight']);
  
              }

              var myIndices1=[3,7,11,15,19,23,27,31,35];
              var result1=[];
              myIndices1.forEach(i=>result1.push(chart6_labels_count_test[i]));
              console.log(result1);
             
            }
            else  if (res[i].question_category_type_name=='t7')
            {
              if(res[i].value==="Yes"){
              chart7_labels_count_test.push(res[i]['value_weight']);
              }
              else if(res[i].value==="No"){
                chart7_labels_count_test.push(res[i]['value_weight']);
              }
              else if(res[i].value==="Unknown"){
                chart7_labels_count_test.push(res[i]['value_weight']);
              }
              else if(res[i].value==="In development"){
                chart7_labels_count_test.push(res[i]['value_weight']);
  
              }
             console.log('chart7_labels_count_test',chart7_labels_count_test);
             

            }
            else  if (res[i].question_category_type_name=='t4')
            {
              if(res[i].value==="Yes"){
                
                chart8_labels_count_test.push(res[i]['value_weight']);


              }
              else if(res[i].value==="No"){
                chart8_labels_count_test.push(res[i]['value_weight']);
  
              }
              else if(res[i].value==="Unknown"){
                chart8_labels_count_test.push(res[i]['value_weight']);
  
              }
              else if(res[i].value==="In development"){
                chart8_labels_count_test.push(res[i]['value_weight']);
  
              }
             var myIndices2=[4,9,14,19,24,29,34,39,44];
             var result2=[];
             myIndices2.forEach(i=>result2.push(chart8_labels_count_test[i]));


             console.log("chart8_labels_count_test",chart8_labels_count_test);
             

            }
          }
          //Calculation of Proportion using above array of values
          for (var i=0; i< this.subcat_index.length; i++){
            console.log("this.subcat_index"+this.subcat_index);

            let avg_value_fp, avg_value_rp;
            //calculate proportion of response of formulation policy
            if (count_non_empty_fp[i]==count_3_5_fp[i]){
              avg_value_fp=0;
            }
            else {
              avg_value_fp = count_yes_fp[i]/(count_non_empty_fp[i]);
              // console.log("else avg_value===="+avg_value_fp);
              // console.log("count_yes_fp[i]============"+count_yes_fp[i]);
              // console.log(("count_non_empty_fp[i]========"+count_non_empty_fp[i]));

              avg_value_fp*=100;
            }
            formulation_policy[i]=avg_value_fp.toFixed(0);
            // console.log(avg_value_fp.toFixed(0)+"avg_value_fp.toFixed(0)");
            // console.log("avg_value_fp"+avg_value_fp)
            // //calcualte proportion of response of regulatory policy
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
          //[2,5,1,1]
          //4
            equitable_access_count[i]= +((equitable_access_count[i]/9)*100).toFixed(0);
            //2=+2/9*100
           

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

          chart1_title.text = [...this.translation['Mechanism of accountability to prevent and detect']];
          chart2_title.text = [...this.translation['Fair and equitable access of stakeholders to the']];
          chart3_title.text = [...this.translation['Regulatory process are simple and transparent']];
          chart4_title.text = [...this.translation['Mechanism Of accountability to prevent and detect']];
          chart5_title.text = [...this.translation['Fair and equitable access to the development and implementation']];
          chart6_title.text = [...this.translation['Regulatory process are simple and transparent ']];
          chart7_title.text = [...this.translation['Anti-corruption action plans shared between government and ']];
          chart8_title.text = [...this.translation['Public financial Management and procurement used to prevent']];
          
          //translating the legends
          cc.scales_y_score_x_sdg6.xAxes[0].scaleLabel.labelString = this.translation[cc.scales_y_score_x_sdg6.xAxes[0].scaleLabel.labelString]
          
          this.chart1 = new Chart('canvas1', {
            type: 'polarArea',
            data:{
              labels: equity_access_labels,
              datasets: [{
                label: this.translation['Formulation of new policies'],
                data: formulation_policy.slice(0, 9),
                borderWidth: 1,
                backgroundColor: cc.polarArea_colors_col1,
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
              //layout: cc.barchart_layout,
              responsive: false,
              title : chart1_title,
              // legend: cc.barchart_legend_bottom,
              // scales: cc.scales_y_score_x_sdg6
            }
          });
          console.log(formulation_policy.slice(0, 9));

          this.chart2 = new Chart('canvas2', {
            type: 'polarArea',
            data:{
              labels: equity_access_labels,
              datasets: [{
                data: equitable_access_count,
                backgroundColor: cc.polarArea_colors_col1,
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
          console.log("chart2==============\n"+equitable_access_count)

        this.chart3 = new Chart('canvas3', {
            type: 'polarArea',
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
          let arr=[4,3,2,1]; 
          result=result.map(item=>arr[item-1]);
          this.chart4 = new Chart('canvas4', {
            type: 'radar',
            data:{
              
              labels:subcatlabels_small,
              datasets: [{
              //  datalabels : chart5_labels_test,
               labels : subcatlabels_small,
               type:'polarArea',
                data: result,
                backgroundColor: result.map(item => cc.polarArea_colors_col1[item-1])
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
              title : chart4_title,
              legend:{
                display:false
              },
            }
          });

          chart5_labels_count_test=chart5_labels_count_test.map(item=>arr[item-1]);
          this.chart5 = new Chart('canvas5', {
            type: 'radar',
            data:{
              
              labels:subcatlabels_small,
              datasets: [{
              //  datalabels : chart5_labels_test,
               labels : subcatlabels_small,
               type:'polarArea',
                data: chart5_labels_count_test,
                backgroundColor: chart5_labels_count_test.map(item => cc.polarArea_colors_col1[item-1])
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
              title : chart5_title,
              legend:{
                display:false
              },
            }
          });
          
          result1=result1.map(item=>arr[item-1]);
          this.chart6 = new Chart('canvas6', {
            type: 'radar',
            data:{
              
              labels:subcatlabels_small,
              datasets: [{
              //  datalabels : chart5_labels_test,
               labels : subcatlabels_small,
               type:'polarArea',
                data: result1,
                backgroundColor: result1.map(item => cc.polarArea_colors_col1[item-1])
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
              title : chart6_title,
              legend:{
                display:false
              },
            }
          });
          chart7_labels_count_test=chart7_labels_count_test.map(item=>arr[item-1]);
          this.chart7 = new Chart('canvas7', {
            type: 'radar',
            data:{
              
              labels:subcatlabels_small,
              datasets: [{
              //  datalabels : chart5_labels_test,
               labels : subcatlabels_small,
               type:'polarArea',
                data: chart7_labels_count_test,
                backgroundColor: chart7_labels_count_test.map(item => cc.polarArea_colors_col1[item-1])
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
              title : chart7_title,
              legend:{
                display:false
              },
            }
          });
          result2=result2.map(item=>arr[item-1]);
              this.chart8 = new Chart('canvas8', {
                type: 'radar',
                data:{
                  
                  labels:subcatlabels_small,
                  datasets: [{
                  //  datalabels : chart5_labels_test,
                   labels : subcatlabels_small,
                   type:'polarArea',
                    data: result2,
                    backgroundColor: result2.map(item => cc.polarArea_colors_col1[item-1])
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
                  title : chart8_title,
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
