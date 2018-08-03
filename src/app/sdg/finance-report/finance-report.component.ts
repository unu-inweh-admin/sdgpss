import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Chart } from 'chart.js';
import { error } from 'util';
import { SDGComponent, Result, ResultData, QuestionCategoryGroup, QuestionCategoryType, QuestionType } from '../../_models/index';
import { AlertService, SDGComponentService, ResultService } from '../../_services/index';
import { Observable } from 'rxjs/Rx';
import { environment } from '../../../environments/environment';

var COMP = environment.component.finance;

@Component({
  selector: 'app-finance-report',
  templateUrl: './finance-report.component.html',
  styleUrls: ['./finance-report.component.css']
})
export class FinanceReportComponent implements OnInit {
  chart = []; // This will hold our chart info
  chart1 = [];
  chart2 = [];
  chart3 = [];
  chart4 = [];
  subcategories: String[] = [];
  subcategories_format: String[][] = [];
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
          this.subcategories.push(xlabel);          
          let xlabel_format = this.formatLabel(xlabel, 15);
          this.subcategories_format.push(xlabel_format);
          this.subcat_index[data.category[i].sub_category[j].id] = count;
          count++;}
      console.log(this.subcategories);

      this.resultService.getResultData(COMP)
        .subscribe(res => {
          console.log(res);
          let qt_f3 : Number[]=[];
          let qt_f11 : Number[]=[];
          let qt_f1 : Number[]=[];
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
          		qt_f1[this.subcat_index[res[i].sub_category]]= Number(res[i].value)
          	}
          	else if(res[i].question_type_name == 'f2'){
          		available_funds = Number(res[i].value);
          	}else if(res[i].question_type_name == 'f3'){
          		qt_f3[this.subcat_index[res[i].sub_category]] = Number(((available_funds/Number(res[i].value)) * 100).toFixed(2));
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
	                qt_f11[this.subcat_index[res[i].sub_category]] = Number((res_val*100).toFixed(2));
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
            // if (res[i].question_type_name=='r11')
            //   qt_r11_labels_perc[this.subcat_index[res[i].sub_category]] = parseFloat(res[i].value);
            // else if (res[i].question_type_name=='r12')
            //   qt_r12_labels_perc[this.subcat_index[res[i].sub_category]] = parseFloat(res[i].value);
            // else if (res[i].question_type_name=='r13')
            //   {
            //     var index=qt_r13_labels.indexOf(res[i].value);
            //     if(index > -1)
            //       {
            //         qt_r13_labels_count[index]+=1;
            //         r13_count++;
            //       }
            //     else
            //       {
            //         qt_r13_labels_count.push(1);
            //         qt_r13_labels.push(res[i].value);
            //         r13_count++;
            //       }
            //   }


          }

          for (var i=0; i< qt_f12_labels_count.length; i++)
            //convert this count array into percentage array to show in pie chart
            qt_f12_labels_count[i]= +((qt_f12_labels_count[i]/f12_count)*100).toFixed(2);

          console.log(qt_r11_labels_perc);
          console.log(qt_r12_labels_perc);



          this.chart = new Chart('canvas', {
            type: 'bar',
            data:{
              labels: this.subcategories_format,
              datasets: [{
                  label: 'Percentage',
                  data: qt_f3,
                  borderWidth: 1,
                  backgroundColor: 'orange'
              },{
                label: 'Percentage',
                data: qt_f11,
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
                text: 'Availability of Financial Flows for SDG 6 Indicators in 2017'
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





          this.chart3 = new Chart('canvas3', {
            type: 'pie',
            data:{
              labels: qt_f12_labels,

              datasets: [{

                  data: qt_f12_labels_count,
                  backgroundColor: [
                      'rgba(255, 99, 132, 1)',
                      'rgba(54, 162, 235, 1)',
                      'rgba(255, 206, 86, 1)',
                      'rgba(75, 192, 192, 1)',
                      'rgba(153, 102, 255, 1)',
                      'rgba(255, 159, 64, 1)'
                  ],

              }],
            },
            options: {
              tooltips: {
                enabled: true,
                mode: 'single',
                callbacks: {
                    label: function(tooltipItems, data) { 
                        return data.datasets[tooltipItems.datasetIndex].data[tooltipItems.index] + ' %';
                    }
                }
              },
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
                fontSize: 25,
                text: 'Are there are formalised mechanisms for including civil society in the financial planning process  as related to this indicator?'
              },
              legend: {
                display: true,
                position: 'right',
              },
            }
          });


          this.chart1 = new Chart('canvas1', {
            type: 'horizontalBar',
            data:{
              labels: this.subcategories,
              datasets: [{
                  label: 'Percentage',
                  data: qt_f1,
                  borderWidth: 1,
                  backgroundColor: 'orange'
              }]
            },
            options: {
              layout: {
                  padding: {
                      left: 50,
                      right: 50,
                      top: 50,
                      bottom: 50
                  }
              },
              responsive: true,
              title : {
                display: true,
                fontSize: 25,
                text: 'What proportion of state and private critical infrastructure are located in high hazard/disaster risk areas for each SDG 6 indicator?'
              },
              legend: {
                display: false
              },
              scales: {
                xAxes: [{
                  display: true
                }],
                yAxes: [{
                  display: true,
                  ticks: {
                      beginAtZero:true
                  }
                }],
              }
            }
          });


          this.chart1 = new Chart('canvas2', {
            type: 'horizontalBar',
            data:{
              labels: this.subcategories,
              datasets: [{
                  label: 'Percentage',
                  data: qt_r12_labels_perc,
                  borderWidth: 1,
                  backgroundColor: 'orange'
              }]
            },
            options: {
              layout: {
                  padding: {
                      left: 50,
                      right: 50,
                      top: 50,
                      bottom: 50
                  }
              },
              responsive: true,
              title : {
                display: true,
                fontSize: 25,
                text: 'Proportion of State and Private Critical Infrastructure that Have Hazard, Risk and Vulnerability Analysis Completed'
              },
              legend: {
                display: false
              },
              scales: {
                xAxes: [{
                  display: true
                }],
                yAxes: [{
                  display: true,
                  ticks: {
                      beginAtZero:true
                  }
                }],
              }
            }
          });

     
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

    financeBtnClick(){
        this.router.navigateByUrl('/sdg/finance')
    }

}
