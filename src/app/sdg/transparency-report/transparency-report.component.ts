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

          var subcatlabels_small = ['6.1.1', '6.2.1', '6.3.1', '6.3.2', '6.4.1', '6.4.2', '6.5.1', '6.5.2', '6.6.1'];

          let chart1_labels_count = [0,0,0,0];
          let chart1_labels = [this.translation['yes'], this.translation['no'], this.translation['unknown'], this.translation['in development']];
          let chart1_labels_count_test = [];
          let chart2_labels_count = [0,0,0,0];
          let chart2_labels = [this.translation['yes'], this.translation['no'], this.translation['unknown'], this.translation['in development']];
          let chart2_labels_count_test = [];

          let chart3_labels_count = [0,0,0,0];
          let chart3_labels = [this.translation['yes'], this.translation['no'], this.translation['unknown'], this.translation['in development']];
          let chart3_labels_count_test = [];
          let chart4_labels_count = [0,0,0,0];
          let chart4_labels = [this.translation['yes'], this.translation['no'], this.translation['unknown'], this.translation['in development']];
          let chart4_labels_count_test = [];


          let chart5_labels_count = [0,0,0,0];
          let chart5_labels = [this.translation['yes'], this.translation['no'], this.translation['unknown'], this.translation['in development']];
          let chart5_labels_count_test = [];

          let chart6_labels_count = [0,0,0,0];
          let chart6_labels = [this.translation['yes'], this.translation['no'], this.translation['unknown'], this.translation['in development']];

          //go through each results elements
          for (i=0; i<res.length; i++){
             if (res[i].question_type_name=='t1a')
            {
              if(res[i].value==="Yes"){

                chart1_labels_count_test.push(res[i]['value_weight']);


              }
              else if(res[i].value==="No"){
                chart1_labels_count_test.push(res[i]['value_weight']);

              }
              else if(res[i].value==="Unknown"){
                chart1_labels_count_test.push(res[i]['value_weight']);

              }
              else if(res[i].value==="In development"){
                chart1_labels_count_test.push(res[i]['value_weight']);

              }
            }
            else  if (res[i].question_type_name=='t2a')
            {
              if(res[i].value==="Yes"){

                chart2_labels_count_test.push(res[i]['value_weight']);


              }
              else if(res[i].value==="No"){
                chart2_labels_count_test.push(res[i]['value_weight']);

              }
              else if(res[i].value==="Unknown"){
                chart2_labels_count_test.push(res[i]['value_weight']);

              }
              else if(res[i].value==="In development"){
                chart2_labels_count_test.push(res[i]['value_weight']);

              }

            }
            else  if (res[i].question_type_name=='t3a')
            {
              if(res[i].value==="Yes"){

                chart3_labels_count_test.push(res[i]['value_weight']);


              }
              else if(res[i].value==="No"){
                chart3_labels_count_test.push(res[i]['value_weight']);

              }
              else if(res[i].value==="Unknown"){
                chart3_labels_count_test.push(res[i]['value_weight']);

              }
              else if(res[i].value==="In development"){
                chart3_labels_count_test.push(res[i]['value_weight']);

              }

            }
            else  if (res[i].question_type_name=='t7a')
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
            }
              // if(res[i].question_type_name=='t4a' || res[i].question_type_name=='t4b' || res[i].question_type_name=='t4c'){
              //   var weight_index = res[i]['value_weight']-1;
              //   chart6_labels_count[weight_index]+=1;
              // }



            else  if (res[i].question_type_name=='t4a')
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

          for (var i=0; i< chart1_labels_count.length; i++)
            chart1_labels_count[i]= +Math.trunc((chart1_labels_count[i]/18)*100);

          for (var i=0; i< chart2_labels_count.length; i++)
            chart2_labels_count[i]= +Math.trunc((chart2_labels_count[i]/18)*100);

          for (var i=0; i< chart3_labels_count.length; i++)
            chart3_labels_count[i]= +Math.trunc((chart3_labels_count[i]/27)*100);

          for (var i=0; i< chart4_labels_count.length; i++)
            chart4_labels_count[i]= +Math.trunc((chart4_labels_count[i]/27)*100);

          for (var i=0; i< chart5_labels_count.length; i++)
            chart5_labels_count[i]= +Math.trunc((chart5_labels_count[i]/27)*100);

            for (var i=0; i< chart6_labels_count.length; i++)
            chart6_labels_count[i]= +Math.trunc((chart6_labels_count[i]/27)*100);

          var chart1_title = Object.assign({}, cc.chart_title);
            var chart2_title = Object.assign({}, cc.chart_title);
          var chart3_title = Object.assign({}, cc.chart_title);
          var chart4_title = Object.assign({}, cc.chart_title);
          var chart5_title = Object.assign({}, cc.chart_title);
          var chart6_title = Object.assign({}, cc.chart_title);

          chart1_title.text = [...this.translation['Mechanisms of accountability to prevent and detect']];
          chart2_title.text = [...this.translation['Fair and equitable access to the development and implementation']];
          chart3_title.text = [...this.translation['Regulatory processes are simple and transparent ']];
          chart4_title.text = [...this.translation['Anti-corruption action plans shared between government and ']];
          chart5_title.text = [...this.translation['Public financial management and procurement used to prevent']];
          chart6_title.text = [...this.translation['Public financial management and procurement used to prevent']];

          //translating the legends
          cc.scales_y_score_x_sdg6.xAxes[0].scaleLabel.labelString = this.translation[cc.scales_y_score_x_sdg6.xAxes[0].scaleLabel.labelString]

          let arr=[4,2,1,3];
//temp_sol
let a1=chart1_labels_count_test[0];
let a2=chart1_labels_count_test[1];
let a3=chart1_labels_count_test[2];
let a4=chart1_labels_count_test[3];
let a5=chart1_labels_count_test[4];
let a6=chart1_labels_count_test[5];
let a7=chart1_labels_count_test[6];
let a8=chart1_labels_count_test[7];
let a9=chart1_labels_count_test[8];

let chart1_labels_count_test_new=[a2,a1,a3,a4,a5,a6,a7,a8,a9];

          chart1_labels_count_test_new = chart1_labels_count_test_new.map(item=>arr[item-1]);
          this.chart1 = new Chart('canvas1', {
            type: 'polarArea',
            data:{

              labels:subcatlabels_small,
              datasets: [{
              //  datalabels : chart2_labels_test,
               labels : subcatlabels_small,
               type:'polarArea',
                data: chart1_labels_count_test_new,
                backgroundColor: chart1_labels_count_test_new.map(item => cc.polarArea_colors_col1[item-1])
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
console.log('chart1',chart1_labels_count_test_new);

let b1=chart2_labels_count_test[0];
let b2=chart2_labels_count_test[1];
let b3=chart2_labels_count_test[2];
let b4=chart2_labels_count_test[3];
let b5=chart2_labels_count_test[4];
let b6=chart2_labels_count_test[5];
let b7=chart2_labels_count_test[6];
let b8=chart2_labels_count_test[7];
let b9=chart2_labels_count_test[8];

let chart2_labels_count_test_new=[b2,b1,b3,b4,b5,b6,b7,b8,b9];


          chart2_labels_count_test_new=chart2_labels_count_test_new.map(item=>arr[item-1]);
          this.chart2 = new Chart('canvas2', {
            type: 'polarArea',
            data:{

              labels:subcatlabels_small,
              datasets: [{
              //  datalabels : chart2_labels_test,
               labels : subcatlabels_small,
                data: chart2_labels_count_test_new,
                backgroundColor: chart2_labels_count_test_new.map(item => cc.polarArea_colors_col1[item-1])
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
          console.log('chart2',chart2_labels_count_test_new);

let c1=chart3_labels_count_test[0];
let c2=chart3_labels_count_test[1];
let c3=chart3_labels_count_test[2];
let c4=chart3_labels_count_test[3];
let c5=chart3_labels_count_test[4];
let c6=chart3_labels_count_test[5];
let c7=chart3_labels_count_test[6];
let c8=chart3_labels_count_test[7];
let c9=chart3_labels_count_test[8];

let chart3_labels_count_test_new=[c2,c1,c3,c4,c5,c6,c7,c8,c9];

          chart3_labels_count_test_new = chart3_labels_count_test_new.map(item=>arr[item-1]);
          this.chart3 = new Chart('canvas3', {
            type: 'polarArea',
            data:{

              labels:subcatlabels_small,
              datasets: [{
              //  datalabels : chart2_labels_test,
               labels : subcatlabels_small,
                data: chart3_labels_count_test_new,
                backgroundColor: chart3_labels_count_test_new.map(item => cc.polarArea_colors_col1[item-1])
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
          console.log('chart3',chart3_labels_count_test_new);

let d1=chart4_labels_count_test[0];
let d2=chart4_labels_count_test[1];
let d3=chart4_labels_count_test[2];
let d4=chart4_labels_count_test[3];
let d5=chart4_labels_count_test[4];
let d6=chart4_labels_count_test[5];
let d7=chart4_labels_count_test[6];
let d8=chart4_labels_count_test[7];
let d9=chart4_labels_count_test[8];

let chart4_labels_count_test_new=[d2,d1,d3,d4,d5,d6,d7,d8,d9];

          chart4_labels_count_test_new=chart4_labels_count_test_new.map(item=>arr[item-1]);
          this.chart4 = new Chart('canvas4', {
            type: 'polarArea',
            data:{

              labels:subcatlabels_small,
              datasets: [{
              //  datalabels : chart2_labels_test,
               labels : subcatlabels_small,
                data: chart4_labels_count_test_new,
                backgroundColor: chart4_labels_count_test_new.map(item => cc.polarArea_colors_col1[item-1])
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
              title : chart4_title,
              legend:{
                display:false
              },
            }
          });
          console.log('chart4',chart4_labels_count_test_new);

let e1=chart5_labels_count_test[0];
let e2=chart5_labels_count_test[1];
let e3=chart5_labels_count_test[2];
let e4=chart5_labels_count_test[3];
let e5=chart5_labels_count_test[4];
let e6=chart5_labels_count_test[5];
let e7=chart5_labels_count_test[6];
let e8=chart5_labels_count_test[7];
let e9=chart5_labels_count_test[8];

let chart5_labels_count_test_new=[e2,e1,e3,e4,e5,e6,e7,e8,e9];

          chart5_labels_count_test_new = chart5_labels_count_test_new.map(item=>arr[item-1]);
              this.chart5 = new Chart('canvas5', {
                type: 'polarArea',
                data:{

                  labels:subcatlabels_small,
                  datasets: [{
                  //  datalabels : chart2_labels_test,
                   labels : subcatlabels_small,
                    data: chart5_labels_count_test_new,
                    backgroundColor: chart5_labels_count_test_new.map(item => cc.polarArea_colors_col1[item-1])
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
                  title : chart5_title,
                  legend:{
                    display:false
                  },
                }
              });
              console.log('chart5',chart5_labels_count_test_new);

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
       doc.setFillColor(35,149,97);  //green
       doc.rect(230, 90, 6, 6, 'F');
       var ade=this.translation['Adequate'];
       doc.text(ade,240,95);
       doc.setFillColor(171,217,214);  //blue
       doc.rect(230, 100, 6, 6, 'F');
<<<<<<< HEAD
       doc.text('In development',240,105);
       doc.setFillColor(203,51,31);   //red
       doc.rect(230, 110, 6, 6, 'F');
       doc.text('Inadequate',240,115);
=======
       var ind=this.translation['In development'];
       doc.text(ind,240,105);
       doc.setFillColor(203,51,31);   //red
       doc.rect(230, 110, 6, 6, 'F');
       var inad=this.translation['Inadequate'];
       doc.text(inad,240,115);
>>>>>>> 021dd8b658486abfb8775efaa1d76798d893a5b1
       doc.setFillColor(59,61,62);    //black
       doc.rect(230, 120, 6, 6, 'F');
       var unk=this.translation['Unknown/No Data'];
       doc.text(unk,240,125);
       if(i<(canvas.length-1))
          doc.addPage();
      }
  doc.save('Transparency Report.pdf');
}
}
