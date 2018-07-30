import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Chart } from 'chart.js';
import { error } from 'util';
import { SDGComponent, Result, ResultData, QuestionCategoryGroup, QuestionCategoryType, QuestionType } from '../../_models/index';
import { AlertService, SDGComponentService, ResultService } from '../../_services/index';
import { Observable } from 'rxjs/Rx';
import { environment } from '../../../environments/environment';

var COMP = environment.component.resilience;

@Component({
  selector: 'app-resilience-report',
  templateUrl: './resilience-report.component.html',
  styleUrls: ['./resilience-report.component.css']
})
export class ResilienceReportComponent implements OnInit {
  chart = []; // This will hold our chart info
  chart1 = [];
  chart2 = [];
  chart3 = [];
  chart4 = [];
  subcategories: String[][] = [];
  subcat_index : Array<number>=[];
  constructor(private router: Router,
    private sdgComponentService: SDGComponentService,
    private alertService: AlertService,
    private resultService: ResultService) { }

  ngOnInit() {


    this.sdgComponentService.getAll(COMP)
    .subscribe(data => {
      console.log(data);
      let count=0;
      for (var i=0; i<data.category.length; i++)
        for(var j=0; j<data.category[i].sub_category.length; j++)
          {
          let xlabel= data.category[i].sub_category[j].name;
          let xlabel_format = this.formatLabel(xlabel, 15);
          this.subcategories.push(xlabel_format);
          this.subcat_index[data.category[i].sub_category[j].id] = count;
          count++;}
      console.log(this.subcategories);

      this.resultService.getResultData(COMP)
        .subscribe(res => {
          console.log(res);
          let qt_r14 : Number[]=[];
          let qt_r15b : Number[]=[];
          let qt_r13_labels_count: number[]=[];
          let qt_r13_labels: string[]=[];
          
          for (i=0; i<res.length; i++){
            if(res[i].question_type_name=='r14')
              qt_r14[this.subcat_index[res[i].sub_category]] = Number(res[i].value);
            else if (res[i].question_type_name=='r15b')
              qt_r15b[this.subcat_index[res[i].sub_category]] = Number(res[i].value);
            else if (res[i].question_type_name=='r13')
              {
                var index=qt_r13_labels.indexOf(res[i].value);
                if(index > -1)
                  {
                    qt_r13_labels_count[index]+=1;
                  }
                else
                  {
                    qt_r13_labels_count.push(1);
                    qt_r13_labels.push(res[i].value);
                  }
              }

          }

          // console.log(qt_r14);
          // console.log(qt_r13_labels_count);
          // console.log(qt_r13_labels);
          // console.log(this.formatLabel(qt_r13_labels[0],3))
          // console.log(res);
          // var chart_quest_type = '';
          // var chart_quest_type_array = [];
          // var chart_sum_type: number = 0;
          // var chart_sum_type_array = [];
          // var chart_count = 1;

          // var chart1_quest_type = '';
          // var chart1_quest_type_array = [];
          // var chart1_sum_type: number = 0;
          // var chart1_sum_type_array = [];
          // var chart1_count = 1;

          // var chart2_count = 0;
          // var chart2_count_array = [];
          // var chart2_label: string = '';
          // var chart2_label_array = [];

          // var chart3_count = 0;
          // var chart3_count_array = [];
          // var chart3_label: string = '';
          // var chart3_label_array = [];

          // var chart4_count = 0;
          // var chart4_count_array = [];
          // var chart4_label: string = '';
          // var chart4_label_array = [];

          // for(var i = 0; i< res.length; i++){
          //   /*console.log(res[i]);*/
          //   if(res[i]['question_category_type'] == 'c1' && res[i]['question_type'] != chart_quest_type){

          //     if(res[i]['question_type'] == 'Human/ skills'){
          //       chart2_label = res[i]['value'];
          //       chart2_count = 1;

          //     }
          //     else if(res[i]['question_type'] == 'Knowledge and data'){
          //       chart3_label = res[i]['value'];
          //       chart3_count = 1;

          //     }
          //     else if(res[i]['question_type'] == 'Policy'){
          //       chart4_label = res[i]['value'];
          //       chart4_count = 1;

          //     }
          //     chart_quest_type = res[i]['question_type']
          //     chart_quest_type_array.push(chart_quest_type)
          //     chart_sum_type = ((chart_sum_type/chart_count)/4) * 100;
          //     chart_sum_type_array.push(chart_sum_type)
          //     chart_sum_type = 0
          //     chart_sum_type = res[i]['value_weight']
          //     chart_count = 1;
          //   }

          //   else if(res[i]['question_category_type'] == 'c1' && res[i]['question_type'] == chart_quest_type){

          //     if(res[i]['question_type'] == 'Human/ skills' && chart2_label == res[i]['value']){
          //       chart2_count = chart2_count + 1;
          //     }

          //     if(res[i]['question_type'] == 'Knowledge and data' && chart3_label == res[i]['value']){
          //       chart3_count = chart3_count + 1;
          //     }

          //     if(res[i]['question_type'] == 'Policy' && chart4_label == res[i]['value']){
          //       chart4_count = chart4_count + 1;
          //     }

          //     else if(res[i]['question_type'] == 'Human/ skills' && chart2_label != res[i]['value']){
          //       chart2_label_array.push(chart2_label);
          //       chart2_count_array.push(chart2_count);
          //       chart2_label = res[i]['value'];
          //       chart2_count = 1;
          //     }
          //     else if(res[i]['question_type'] == 'Knowledge and data' && chart3_label != res[i]['value']){
          //       chart3_label_array.push(chart3_label);
          //       chart3_count_array.push(chart3_count);
          //       chart3_label = res[i]['value'];
          //       chart3_count = 1;
          //     }
          //     else if(res[i]['question_type'] == 'Policy' && chart4_label != res[i]['value']){
          //       chart4_label_array.push(chart4_label);
          //       chart4_count_array.push(chart4_count);
          //       chart4_label = res[i]['value'];
          //       chart4_count = 1;
          //     }

          //     else{

          //     }

          //     chart_count = chart_count + 1;
          //     chart_sum_type = chart_sum_type + res[i]['value_weight'];

          //   }

          //   else if(res[i]['question_category_type'] == 'c3' && res[i]['question_type'] != chart1_quest_type){
          //     chart1_quest_type = res[i]['question_type']
          //     chart1_quest_type_array.push(chart1_quest_type)
          //     chart1_sum_type = ((chart1_sum_type/chart1_count)/4) * 100;
          //     chart1_sum_type_array.push(chart1_sum_type)
          //     chart1_sum_type = 0
          //     chart1_sum_type = res[i]['value_weight']
          //     chart1_count = 1;
          //   }else if(res[i]['question_category_type'] == 'c3' && res[i]['question_type'] == chart1_quest_type){
          //     chart1_count = chart1_count + 1;
          //     chart1_sum_type = chart1_sum_type + res[i]['value_weight'];
          //   }
          //   else{

          //   }
          // }

          // chart_sum_type = ((chart_sum_type/chart_count)/4) * 100;
          // chart_sum_type_array.push(chart_sum_type)

          // chart1_sum_type = ((chart1_sum_type/chart1_count)/4) * 100;
          // chart1_sum_type_array.push(chart1_sum_type)

          // chart2_label_array.push(chart2_label);
          // chart2_count_array.push(chart2_count);

          // chart3_label_array.push(chart3_label);
          // chart3_count_array.push(chart3_count);

          // chart4_label_array.push(chart4_label);
          // chart4_count_array.push(chart4_count);

          // console.log(chart_quest_type_array);
          // console.log(chart_sum_type_array);

          this.chart = new Chart('canvas', {
            type: 'bar',
            data:{
              labels: this.subcategories,
              //labels: ["a \n f",'b','c','d','e','f'],
              datasets: [{
                  label: 'Percentage',
                  data: qt_r14,
                  borderWidth: 1,
                  backgroundColor: 'orange'
              },{
                label: 'Percentage',
                data: qt_r15b,
                borderWidth: 1,
                backgroundColor: 'yellow'
            }]
            },
            options: {
              layout: {
                  padding: {
                      left: 150,
                      right: 150,
                      top: 50,
                      bottom: 50
                  }
              },
              responsive: true,
              title : {
                display: true,
                fontSize: 15,
                text: 'In which categories is it most critical to build capaciy in lead Ministries/Agencies for SDG 6?'
              },
              legend: {
                display: false
              },
              scales: {
                xAxes: [{
                  display: true,
                  ticks: {
                    autoSkip: false,
                    maxRotation: 0,
                    minRotation: 0
                }
                }],
                yAxes: [{
                  display: true,
                  ticks: {
                      beginAtZero:true
                  }
                }],
              },
            }
          });
          // console.log(chart1_quest_type_array);
          // console.log(chart1_sum_type_array);

          // this.chart1 = new Chart('canvas1', {
          //   type: 'bar',
          //   data:{
          //     labels: chart1_quest_type_array,
          //     datasets: [{
          //         label: 'Percentage',
          //         data: chart1_sum_type_array.splice(1),
          //         borderWidth: 1,
          //         backgroundColor: 'orange'
          //     }]
          //   },
          //   options: {
          //     layout: {
          //         padding: {
          //             left: 150,
          //             right: 150,
          //             top: 50,
          //             bottom: 50
          //         }
          //     },
          //     responsive: true,
          //     title : {
          //       display: true,
          //       fontSize: 25,
          //       text: 'Which mechanisms have been adopted to build capacity at national level and/or adjust it to new challenges under SDG 6?'
          //     },
          //     legend: {
          //       display: false
          //     },
          //     scales: {
          //       xAxes: [{
          //         display: true
          //       }],
          //       yAxes: [{
          //         display: true,
          //         ticks: {
          //             beginAtZero:true
          //         }
          //       }],
          //     }
          //   }
          // });

          // console.log(chart2_label_array);
          // console.log(chart2_count_array);

          // this.chart2 = new Chart('canvas2', {
          //   type: 'pie',
          //   data:{
          //     labels: chart2_label_array,

          //     datasets: [{

          //         data: chart2_count_array,
          //         backgroundColor: [
          //             'rgba(255, 99, 132, 1)',
          //             'rgba(54, 162, 235, 1)',
          //             'rgba(255, 206, 86, 1)',
          //             'rgba(75, 192, 192, 1)',
          //             'rgba(153, 102, 255, 1)',
          //             'rgba(255, 159, 64, 1)'
          //         ],

          //     }],
          //   },
          //   options: {
          //     layout: {
          //         padding: {
          //             left: 150,
          //             right: 150,
          //             top: 50,
          //             bottom: 50
          //         }
          //     },
          //     responsive: true,
          //     title : {
          //       display: true,
          //       fontSize: 25,
          //       text: 'How critical an issue is human capacity for the implementation of SDG 6?'
          //     },

          //     legend: {
          //       display: true,
          //       position: 'right',
          //     },
          //   }
          // });

          // console.log(chart3_label_array);
          // console.log(chart3_count_array);

          // this.chart3 = new Chart('canvas3', {
          //   type: 'pie',
          //   data:{
          //     labels: qt_r13_labels,

          //     datasets: [{

          //         data: qt_r13_labels_count,
          //         backgroundColor: [
          //             'rgba(255, 99, 132, 1)',
          //             'rgba(54, 162, 235, 1)',
          //             'rgba(255, 206, 86, 1)',
          //             'rgba(75, 192, 192, 1)',
          //             'rgba(153, 102, 255, 1)',
          //             'rgba(255, 159, 64, 1)'
          //         ],

          //     }],
          //   },
          //   options: {
          //     layout: {
          //         padding: {
          //             left: 150,
          //             right: 150,
          //             top: 50,
          //             bottom: 50
          //         }
          //     },
          //     responsive: true,
          //     title : {
          //       display: true,
          //       fontSize: 25,
          //       text: 'How critical an issue is the capacity to manage knowledge for the implementation of SDG 6?'
          //     },
          //     legend: {
          //       display: true,
          //       position: 'right',
          //     },
          //   }
          // });

          // console.log(chart4_label_array);
          // console.log(chart4_count_array);

          // this.chart4 = new Chart('canvas4', {
          //   type: 'pie',
          //   data:{
          //     labels: chart4_label_array,

          //     datasets: [{

          //         data: chart4_count_array,
          //         backgroundColor: [
          //             'rgba(255, 99, 132, 1)',
          //             'rgba(54, 162, 235, 1)',
          //             'rgba(255, 206, 86, 1)',
          //             'rgba(75, 192, 192, 1)',
          //             'rgba(153, 102, 255, 1)',
          //             'rgba(255, 159, 64, 1)'
          //         ],

          //     }],
          //   },
          //   options: {
          //     layout: {
          //         padding: {
          //             left: 150,
          //             right: 150,
          //             top: 50,
          //             bottom: 50
          //         }
          //     },
          //     responsive: true,
          //     title : {
          //       display: true,
          //       fontSize: 25,
          //       text: 'How critical an issue is the capacity to make policy for the implementation of SDG 6?'
          //     },
          //     legend: {
          //       display: true,
          //       position: 'right'
          //     },
          //   }
          // });
        },error =>{
          this.alertService.error(error);      
        });

    },error => {
      this.alertService.error(error);
    });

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

    capacityBtnClick(){
        this.router.navigateByUrl('/sdg/resilience')
    }

}
