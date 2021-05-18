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

  lang = 1;
  translation: any;
  loading = true;
  subscription1:Subscription;
  subscription2:Subscription;
  subcategories: String[] = [];
  subcat_index : Array<number>=[];
  chart1 = [];
  chart2 = [];
  chart3 = [];
  chart4 = [];
  chart5 = [];
  chart6 = [];
  chart7 = [];
  chart8 = [];
  chart9 = [];
  chart10 = [];
  chart11 = [];
  chart12 = [];


  constructor(private router: Router,
    private sdgComponentService: SDGComponentService,
    private alertService: AlertService,
    private resultService: ResultService,
    private chRef: ChangeDetectorRef
    ) { }

  ngOnInit() {
    $(".header_active").removeClass("header_active")
    $(".resilience-click").addClass("header_active")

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
         console.log(res)
          let qt_r14 = [];
          let qt_r15b = [];
          var qt_r13_labels_count = [0,0,0,0];
          var qt_r13_labels = [this.translation['yes'], this.translation['no'], this.translation['unknown'], this.translation['in development']];
         
          var qt_r13_labels_count_test = [];
          var qt_r13_labels_test = [this.translation['yes'], this.translation['no'], this.translation['unknown'], this.translation['in development']];



          var chart5_labels_count = [0,0,0,0];
          var chart5_labels = [this.translation['Adequate'], this.translation['In development'], this.translation['Inadequate'], this.translation['Unknown/No Data']];

          var chart5_labels_count_test = [];
          var chart5_labels_test = [this.translation['Adequate'], this.translation['In development'], this.translation['Inadequate'], this.translation['Unknown/No Data']];
          
          var chart6_labels_count = [0,0,0,0];
          var chart6_labels = [this.translation['yes'], this.translation['no'], this.translation['unknown'], this.translation['in development']];


          var chart6_labels_count_test = [0,0,0,0];
          var chart6_labels_test = [this.translation['yes'], this.translation['no'], this.translation['unknown'], this.translation['in development']];

          var chart7_labels_count = [0,0,0,0];
          var chart7_labels = [this.translation['yes'], this.translation['no'], this.translation['unknown'], this.translation['in development']];


          var chart7_labels_count_test = [];
          var chart7_labels_test = [this.translation['yes'], this.translation['no'], this.translation['unknown'], this.translation['in development']];

          var chart8_labels_count = [0,0,0,0];
          var chart8_labels = [this.translation['yes'], this.translation['no'], this.translation['unknown'], this.translation['in development']];

          var chart8_labels_count_test = [];
          var chart8_labels_test = [this.translation['yes'], this.translation['no'], this.translation['unknown'], this.translation['in development']];


          var chart9_labels_count = [0,0,0,0];
          var chart9_labels = [this.translation['yes'], this.translation['no'], this.translation['unknown'], this.translation['in development']];

          var chart9_labels_count_test = [];
          

          var chart10_labels_count = [0,0,0,0];
          var chart10_labels = [this.translation['yes'], this.translation['no'], this.translation['unknown'], this.translation['in development']];

          var chart11_labels_count = [0,0,0,0];
          var chart11_labels = [this.translation['yes'], this.translation['no'], this.translation['unknown'], this.translation['in development']];

          var chart12_labels_count = [0,0,0,0];
          var chart12_labels = [this.translation['Adequate'], this.translation['In development'], this.translation['Inadequate'], this.translation['Unknown/No Data']];


          //count all labels number of occurence
          let r13_count=0;
          let qt_r11_labels_perc : Number[]=[];
          let qt_r12_labels_perc : Number[]=[];

          //go through each results elements
          for (i=0; i<res.length; i++){
            if(res[i].question_type_name=='r14')
              qt_r14[this.subcat_index[res[i].sub_category]] = parseInt(res[i].value);
            else if (res[i].question_type_name=='r15b_new')
              qt_r15b[this.subcat_index[res[i].sub_category]] = parseInt(res[i].value);
            else if (res[i].question_type_name=='r11')
              qt_r11_labels_perc[this.subcat_index[res[i].sub_category]] = parseFloat(res[i].value);
            else if (res[i].question_type_name=='r12')
              qt_r12_labels_perc[this.subcat_index[res[i].sub_category]] = parseFloat(res[i].value);



            else if (res[i].question_category_type_name=='r13')
            {
              if(res[i].value==="Yes"){
                
                qt_r13_labels_count_test.push(res[i]['value_weight']);


              }
              else if(res[i].value==="No"){
                qt_r13_labels_count_test.push(res[i]['value_weight']);
  
              }
              else if(res[i].value==="Unknown"){
                qt_r13_labels_count_test.push(res[i]['value_weight']);
  
              }
              else if(res[i].value==="In development"){
                qt_r13_labels_count_test.push(res[i]['value_weight']);
  
              }
            //	var weight_index = res[i]['value_weight']-1;
             // qt_r13_labels_count[weight_index]+=1;
             
             console.log("qt_r13_labels_count_test"+qt_r13_labels_count_test);
             

            }

            
      
            else if (res[i].question_category_type_name=='r1')
            {
          
            
             // var weight_index = res[i]['value_weight']-1;
            //  console.log("weight_index==>"+weight_index)
             // chart5_labels_count[weight_index]+=1;
             // console.log("chart5_labels_count===>"+chart5_labels_count)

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
          




            else if (res[i].question_category_type_name=='r2')
            {
            	// var weight_index = res[i]['value_weight']-1;
              // chart6_labels_count[weight_index]+=1;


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




            }
            else if (res[i].question_category_type_name=='r3')
            {
           // 	var weight_index = res[i]['value_weight']-1;
            //  chart7_labels_count[weight_index]+=1;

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

            }


            else if (res[i].question_category_type_name=='r4')
            {
            	// var weight_index = res[i]['value_weight']-1;
              // chart8_labels_count[weight_index]+=1;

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
  


            }
            else if (res[i].question_category_type_name=='r8')
            {
            	// var weight_index = res[i]['value_weight']-1;
              // chart9_labels_count[weight_index]+=1;
              if(res[i].value==="Yes"){
                chart9_labels_count_test.push(res[i]['value_weight']);
                
              }
              else if(res[i].value==="No"){
                chart9_labels_count_test.push(res[i]['value_weight']);
              }
              else if(res[i].value==="Unknown"){
                chart9_labels_count_test.push(res[i]['value_weight']);
              }
              else if(res[i].value==="In development"){
                chart9_labels_count_test.push(res[i]['value_weight']);
                            }
  
            }
            else if (res[i].question_category_type_name=='r9')
            {
            	var weight_index = res[i]['value_weight']-1;
              chart10_labels_count[weight_index]+=1;
            }
            else if (res[i].question_category_type_name=='r10')
            {
            	var weight_index = res[i]['value_weight']-1;
              chart11_labels_count[weight_index]+=1;
            }
            else if (res[i].question_category_type_name=='r15' && res[i].question_type_name=='r15a')
            {
            	var weight_index = res[i]['value_weight']-1;
              chart12_labels_count[weight_index]+=1;
            }
          }

          //convert this count array into percentage array to show in pie chart
          for (var i=0; i< qt_r13_labels_count.length; i++)
            qt_r13_labels_count[i]= +((qt_r13_labels_count[i]/9)*100).toFixed(0);
            
          for (var i=0; i< chart5_labels_count.length; i++)
            chart5_labels_count[i]= +((chart5_labels_count[i])).toFixed(0);
           

          for (var i=0; i< chart5_labels_count.length; i++)
            chart6_labels_count[i]= +((chart6_labels_count[i]/9)*100).toFixed(0);

          for (var i=0; i< chart5_labels_count.length; i++)
            chart7_labels_count[i]= +((chart7_labels_count[i]/9)*100).toFixed(0);
          
          for (var i=0; i< chart5_labels_count.length; i++)
            chart8_labels_count[i]= +((chart8_labels_count[i]/9)*100).toFixed(0);
        
          for (var i=0; i< chart5_labels_count.length; i++)
            chart9_labels_count[i]= +((chart9_labels_count[i]/9)*100).toFixed(0);
          
          for (var i=0; i< chart5_labels_count.length; i++)
            chart10_labels_count[i]= +((chart10_labels_count[i]/9)*100).toFixed(0);
          
          for (var i=0; i< chart5_labels_count.length; i++)
            chart11_labels_count[i]= +((chart11_labels_count[i]/9)*100).toFixed(0);
          
          for (var i=0; i< chart5_labels_count.length; i++)
            chart12_labels_count[i]= +((chart12_labels_count[i]/9)*100).toFixed(0);

          var step = 1, max = 0, residue_factor, datalabel_fontsize, extra, extra_steps;
          for(var i=0; i<qt_r14.length; i++){
            if(qt_r14[i] > max)
              max = qt_r14[i];
          }
          for(var i=0; i<qt_r15b.length; i++){
            if(qt_r15b[i] > max)
              max = qt_r15b[i];
          }
          if(max<10)       {residue_factor = 1;datalabel_fontsize = 12;}
          else if(max<100) {residue_factor = 10;datalabel_fontsize = 12;}
          else if(max<1000) {residue_factor = 100;datalabel_fontsize = 11;}
          else if(max<10000) {residue_factor = 1000;datalabel_fontsize = 10;}
          else if(max>=10000) {residue_factor = 10000;datalabel_fontsize = 9;}
          extra = max % residue_factor;
          max = max - extra;
          step = max / 5;
          extra_steps = Math.ceil(extra / step);
          if (extra > 0)
            max += step * extra_steps;

              var subcatlabels = [];
              var subcatlabels_small = ['6.1.1', '6.2.1', '6.3.1', '6.3.2', '6.4.1', '6.4.2', '6.5.1', '6.5.2', '6.6.1'];

              for(let cr of this.subcategories){
                subcatlabels.push(this.formatLabel(cr,80));
              }

              var chart1_title = Object.assign({}, cc.chart_title);
              var chart2_title = Object.assign({}, cc.chart_title);
              var chart3_title = Object.assign({}, cc.chart_title);
              var chart4_title = Object.assign({}, cc.chart_title);
              var chart5_title = Object.assign({}, cc.chart_title);
              var chart6_title = Object.assign({}, cc.chart_title);
              var chart7_title = Object.assign({}, cc.chart_title);
              var chart8_title = Object.assign({}, cc.chart_title);
              var chart9_title = Object.assign({}, cc.chart_title);
              var chart10_title = Object.assign({}, cc.chart_title);
              var chart11_title = Object.assign({}, cc.chart_title);
              var chart12_title = Object.assign({}, cc.chart_title);


              chart1_title.text = [...this.translation['Predicted economic loss and funds allocated to address']];
              chart2_title.text = [...this.translation['Protection plans implemented for critical']];
              chart3_title.text = [...this.translation['Proportion of critical public infrastructure located in']]
              chart4_title.text = [...this.translation['Proportion of critical public infrastructure with hazard, risk and']]
              chart5_title.text = [...this.translation['Status of national DRR strategies adopted in line with the ']]
              chart6_title.text = [...this.translation['Status of integrating climate change adaptation into ']]
              chart7_title.text = [...this.translation['Status of national funding mechanisms for DRR in support of SDG 6']]
              chart8_title.text = [...this.translation['Status of independent reviews of the implementation of ']]
              chart9_title.text = [...this.translation['Availability status of multi-hazard national risk assessments for SDG 6']]
              chart10_title.text = [...this.translation['Status of policies and mechanisms to make hazard and ']]
              chart11_title.text = [...this.translation['Programmes to enhance awareness on water-related disaster risks for SDG 6']]
              chart12_title.text = [...this.translation['Status of funding for post-disaster infrastructure rehabilitation for SDG 6']]

              this.chart1 = new Chart('canvas1', {
                type: 'bar',
                data:{
                  
                  labels: subcatlabels_small,
                  datasets: [{
                    label: this.translation['Predicted economic loss'],
                    data: qt_r14,
                    borderWidth: 1,
                    backgroundColor: cc.barchart_colors1[1],
                    datalabels : cc.usd_datalabels
                  },
                  {
                    label: this.translation['Funds allocated for post-disaster infrastructure reconstruction'],
                    data: qt_r15b,
                    borderWidth: 1,
                    backgroundColor: cc.barchart_colors[1],
                    datalabels : cc.usd_datalabels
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
                        categoryPercentage: 0.8,
                        barPercentage: 0.9,
                        display: true,
                        ticks: {
                          fontSize: 18,
                          autoSkip: false
                        },
                        scaleLabel: {
                            fontSize: 20,
                            display: true,
                            labelString: this.translation['SDG 6 indicator']
                        },
                    }],
                    yAxes: [{
                      display: true,
                      ticks: {
                        fontSize: 18,
                        beginAtZero:true,
                        callback: function(value, index, values) {
                          return '$' + value;
                        },
                        min:0,
                        step: step,
                        max:max
                      },
                      scaleLabel: {
                          fontSize: 20,
                          display: true,
                          labelString: '(\'000,000 USD)'
                      }
                    }]
                  },
                }
              });
             


           let arr=[4,3,2,1];
            qt_r13_labels_count_test=qt_r13_labels_count_test.map(item=>arr[item-1]);
              this.chart2 = new Chart('canvas2', {
                type: 'radar',
                data:{
                  
                  labels:subcatlabels_small,
                  datasets: [{
                  //  datalabels : chart5_labels_test,
                   labels : subcatlabels_small,
                   type:'polarArea',
                    data: qt_r13_labels_count_test,
                    backgroundColor: qt_r13_labels_count_test.map(item => cc.polarArea_colors_col1[item-1])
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
                  title : chart2_title,
                  legend:{
                    display:false
                  },
                }
              });
                // ================================================================
                // let arr=[4,3,2,1];
               
                // let color = qt_r13_labels_count_test.map(item => cc.polarArea_colors_col1[item-1]);
                // // color[0] = '#abd9d6';
                // let dddata = chart5_labels_test.map(item=>{ let dataset = { label: item,  type:'polarArea', data: qt_r13_labels_count_test, backgroundColor: color} })
                //   this.chart2 = new Chart('canvas2', {
                //     type: 'radar',
                //     data:{
                      
                //       labels:subcatlabels_small,
                //       datasets: [{
                //         type:'polarArea',
                //         data: qt_r13_labels_count_test,
                //         backgroundColor: color,
                                      
                //       }
                //     ],
                //     },
                //     options: {
                //       legend: {
                //         display: false
                //     },
                  
                //       scale:{
                //                 ticks:{
                //                   display:false,
                //                   beginAtZero:true
                      
                //                 }
                //               },
                //       plugins: {
                //                   datalabels: {
                //                     display: false
                //                   }
                //                 },
                //       tooltips: {
                //                   enabled:false
                //                 },
                //       layout: cc.piechart_layout,
                //       responsive: false,
                //       title : chart2_title,
                //     }
                //   });
                // // ========================================================

              // translating the legends
                cc.scales_y_percent_x_sdg6.xAxes[0].scaleLabel.labelString = this.translation[cc.scales_y_percent_x_sdg6.xAxes[0].scaleLabel.labelString]
                // this.chart3 = new Chart('canvas3', {
              //   type: 'bar',
              //   data:{
              //     labels: chart5_labels,
              //     datasets: [{
              //       label: 'Percentage',
              //       data: qt_r11_labels_perc,
              //       borderWidth: 1,
              //       backgroundColor: cc.barchart_colors[0],
              //       datalabels : cc.percentage_datalabels_small_white
              //     }]
              //   },
              //   options: {
              //     tooltips: cc.barchart_tooltips,
              //     layout: cc.barchart_layout,
              //     responsive: false,
              //     title : chart3_title,
              //     //legend: cc.barchart_legend,
              //     //scales: cc.scales_y_percent_x_sdg6
              //   }
              // });

              this.chart4 = new Chart('canvas4', {
                type: 'polarArea',
                data:{
                  labels: subcatlabels_small,
                  datasets: [{
                    label: 'Percentage',
                    data: qt_r12_labels_perc,
                    borderWidth: 1,
                    backgroundColor: cc.barchart_colors[0],
                    datalabels : cc.percentage_datalabels_small_white
                  }]
                },
                options: {
                  tooltips: cc.barchart_tooltips,
                  layout: cc.barchart_layout,
                  responsive: false,
                  title : chart4_title,
                 // legend: cc.barchart_legend,
                 // scales: cc.scales_y_percent_x_sdg6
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
                  title : chart6_title,
                  legend:{
                    display:false
                  },
                }
              });
              


              // let dd = [4,3,2,1];
              // chart5_labels_count_test = chart5_labels_count_test.map(item => dd[item-1]);
              // this.chart5 = new Chart('canvas5', {
              //   type: 'polarArea',
              //   data:{
              //     labels: chart5_labels_test,
              //     datasets: [{
              //    //   datalabels : chart5_labels,
              //       data: chart5_labels_count_test,
              //       backgroundColor:chart5_labels_count_test.map(item => cc.polarArea_colors_col1[item-1])
              //     }],
              //   },
              //   tooltips: cc.piechart_tooltips,
              //   options: {
              //     layout: cc.piechart_layout,
              //     responsive: false,
              //     title : chart5_title,
              //    legend: cc.piechart_legend
              //   }
              // });
             

              chart6_labels_count_test=chart6_labels_count_test.map(item=>arr[item-1]);
              this.chart6 = new Chart('canvas6', {
                type: 'radar',
                data:{
                  
                  labels:subcatlabels_small,
                  datasets: [{
                  //  datalabels : chart5_labels_test,
                   labels : subcatlabels_small,
                   type:'polarArea',
                    data: chart6_labels_count_test,
                    backgroundColor: chart6_labels_count_test.map(item => cc.polarArea_colors_col1[item-1])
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
              // this.chart6 = new Chart('canvas6', {
              //   type: 'polarArea',
              //   data:{
              //     labels: chart6_labels,
              //     datasets: [{
              //       datalabels : cc.percentage_datalabels,
              //       data: chart6_labels_count,
              //       backgroundColor: cc.polarArea_colors_col1
              //     }],
              //   },
              //   options: {
              //     tooltips: cc.piechart_tooltips,
              //     layout: cc.piechart_layout,
              //     responsive: false,
              //     title : chart6_title,
              //   legend: cc.piechart_legend
              //   }
              // });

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

              // this.chart7 = new Chart('canvas7', {
              //   type: 'polarArea',
              //   data:{
              //     labels: chart7_labels,
              //     datasets: [{
              //       datalabels : cc.percentage_datalabels,
              //       data: chart7_labels_count,
              //       backgroundColor: cc.polarArea_colors_col1
              //     }],
              //   },
              //   options: {
              //     tooltips: cc.piechart_tooltips,
              //     layout: cc.piechart_layout,
              //     responsive: false,
              //     title : chart7_title,
              //    legend: cc.piechart_legend
              //   }
              // });


              chart8_labels_count_test=chart8_labels_count_test.map(item=>arr[item-1]);
              this.chart8 = new Chart('canvas8', {
                type: 'radar',
                data:{
                  
                  labels:subcatlabels_small,
                  datasets: [{
                  //  datalabels : chart5_labels_test,
                   labels : subcatlabels_small,
                   type:'polarArea',
                    data: chart8_labels_count_test,
                    backgroundColor: chart8_labels_count_test.map(item => cc.polarArea_colors_col1[item-1])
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
              // this.chart8 = new Chart('canvas8', {
              //   type: 'polarArea',
              //   data:{
              //     labels: chart8_labels,
              //     datasets: [{
              //       datalabels : cc.percentage_datalabels,
              //       data: chart8_labels_count,
              //       backgroundColor: cc.polarArea_colors_col1
              //     }],
              //   },
              //   options: {
              //     tooltips: cc.piechart_tooltips,
              //     layout: cc.piechart_layout,
              //     responsive: false,
              //     title : chart8_title,
              //     legend: cc.piechart_legend
              //   }
              // });

              chart9_labels_count_test=chart9_labels_count_test.map(item=>arr[item-1]);
              this.chart9 = new Chart('canvas9', {
                type: 'radar',
                data:{
                  
                  labels:subcatlabels_small,
                  datasets: [{
                  //  datalabels : chart5_labels_test,
                   labels : subcatlabels_small,
                   type:'polarArea',
                    data: chart9_labels_count_test,
                    backgroundColor: chart9_labels_count_test.map(item => cc.polarArea_colors_col1[item-1])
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
                  title : chart9_title,
                  legend:{
                    display:false
                  },
                }
              });

              // this.chart9 = new Chart('canvas9', {
              //   type: 'polarArea',
              //   data:{
              //     labels: chart9_labels,
              //     datasets: [{
              //       datalabels : cc.percentage_datalabels,
              //       data: chart9_labels_count,
              //       backgroundColor: cc.polarArea_colors_col1
              //     }],
              //   },
              //   options: {
              //     tooltips: cc.piechart_tooltips,
              //     layout: cc.piechart_layout,
              //     responsive: false,
              //     title : chart9_title,
              //     legend: cc.piechart_legend
              //   }
              // });

              // this.chart10 = new Chart('canvas10', {
              //   type: 'pie',
              //   data:{
              //     labels: chart10_labels,
              //     datasets: [{
              //       datalabels : cc.percentage_datalabels,
              //       data: chart10_labels_count,
              //       backgroundColor: cc.piechart_colors_blue
              //     }],
              //   },
              //   options: {
              //     tooltips: cc.piechart_tooltips,
              //     layout: cc.piechart_layout,
              //     responsive: false,
              //     title : chart10_title,
              //     legend: cc.piechart_legend
              //   }
              // });

              // this.chart11 = new Chart('canvas11', {
              //   type: 'pie',
              //   data:{
              //     labels: chart11_labels,
              //     datasets: [{
              //       datalabels : cc.percentage_datalabels,
              //       data: chart11_labels_count,
              //       backgroundColor: cc.piechart_colors_blue
              //     }],
              //   },
              //   options: {
              //     tooltips: cc.piechart_tooltips,
              //     layout: cc.piechart_layout,
              //     responsive: false,
              //     title : chart11_title,
              //     legend: cc.piechart_legend
              //   }
              // });

              this.chart12 = new Chart('canvas12', {
                type: 'polarArea',
                data:{
                  labels: chart12_labels,
                  datasets: [{
                    datalabels : cc.percentage_datalabels,
                    data: chart12_labels_count,
                    backgroundColor: cc.polarArea_colors_col1
                  }],
                },
                options: {
                  tooltips: cc.polarArea_colors_col1,
                  layout: cc.piechart_layout,
                  responsive: false,
                  title : chart12_title,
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
