import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Chart } from 'chart.js';
import { error } from 'util';
import { SDGComponent, Result, ResultData, QuestionCategoryGroup, QuestionCategoryType, QuestionType } from '../../_models/index';
import { AlertService, SDGComponentService, ResultService } from '../../_services/index';
import { Observable } from 'rxjs/Observable';
import { environment } from '../../../environments/environment';
import * as jsPDF from 'jspdf';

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
          let xlabel_format = this.formatLabel(xlabel, 20);
          this.subcategories_format.push(xlabel_format);
          this.subcat_index[data.category[i].sub_category[j].id] = count;
          count++;}
      console.log(this.subcategories);

      this.resultService.getResultData(COMP)
        .subscribe(res => {
          console.log(res);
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
            qt_r13_labels_count[i]= +((qt_r13_labels_count[i]/r13_count)*100).toFixed(2);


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

          this.chart1 = new Chart('canvas1', {
            type: 'bar',
            data:{
              labels: this.subcategories_format,
              datasets: [{
                  label: 'What is the predicted economic loss, based on risk assessments completed, due to damage or destruction of critical infrastructure from disaster impact?',
                  data: qt_r14,
                  borderWidth: 1,
                  backgroundColor: 'orange',
                  datalabels : {
                    align	: 'end',
                    anchor : 'end',
                    display: true,
                    backgroundColor: function(context) {
                      return context.dataset.backgroundColor;
                    },
                    borderRadius: 4,
                    color: '#001f3f',
                    font: {
                      weight: 'bold'
                    }
                  }
              },
              {
                label: 'What amount of funding is allocated towards post-disaster infrastructure reconstruction for this indicator?',
                data: qt_r15b,
                borderWidth: 1,
                backgroundColor: 'yellow',
                datalabels : {
                  align	: 'end',
                  anchor : 'end',
                  display: true,
                  backgroundColor: function(context) {
                    return context.dataset.backgroundColor;
                  },
                  borderRadius: 4,
                  color: '#001f3f',
                  font: {
                    weight: 'bold'
                  }
                }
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
              layout: {
                  padding: {
                      left: 50,
                      right: 50,
                      top: 50,
                      bottom: 50
                  }
              },
              responsive: false,
              title : {
                padding:30,
                display: true,
                fontSize: 25,
                text: ['Predicted Disaster Loss Compared to Allocated Funding:',
                'Infrastructure per SDG 6 Indicator (USD 000,000)']
              },
              legend: {
                display: true,
                position: 'bottom',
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
                  datalabels : {
                    formatter: function(value, context) {
                        return value + '%';
                    },
                    align	: 'end',
                    anchor : 'end',
                    display: true,
                    backgroundColor: function(context) {
                      return context.dataset.backgroundColor;
                    },
                    borderRadius: 4,
                    color: '#001f3f',
                    font: {
                      weight: 'bold'
                    }
                  },
                  data: qt_r13_labels_count,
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
                        return data.labels[tooltipItems.index] +': '+ data.datasets[tooltipItems.datasetIndex].data[tooltipItems.index] + ' %';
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
              responsive: false,
              title : {
                display: true,
                fontSize: 25,
                text: ['Have lead agencies adopted and implemented relevant',
                'critical infrastructure protection plans for SDG 6 overall?']
              },
              legend: {
                display: true,
                position: 'right',
              },
            }
          });

          var subcatlabels = [];
          for(let cr of this.subcategories){
              subcatlabels.push(this.formatLabel(cr,80));
          }

          this.chart3 = new Chart('canvas3', {
            type: 'horizontalBar',
            data:{
              labels: subcatlabels,
              datasets: [{
                  label: 'Percentage',
                  data: qt_r11_labels_perc,
                  borderWidth: 1,
                  backgroundColor: 'orange',
                  datalabels : {
                    formatter: function(value, context) {
                        return value + '%';
                    },
                    align	: 'end',
                    anchor : 'end',
                    display: true,
                    backgroundColor: function(context) {
                      return context.dataset.backgroundColor;
                    },
                    borderRadius: 4,
                    color: '#001f3f',
                    font: {
                      weight: 'bold'
                    }
                  }
              }]
            },
            options: {
              tooltips: {
                enabled: true,
                mode: 'single',
                callbacks: {
                    label: function(tooltipItems, data) {
                        return data.datasets[tooltipItems.datasetIndex].data[tooltipItems.index] + '%';
                    }
                }
              },
              layout: {
                  padding: {
                      left: 50,
                      right: 50,
                      top: 50,
                      bottom: 50
                  }
              },
              responsive: false,
              title : {
                padding:30,
                display: true,
                fontSize: 25,
                text: ['What proportion of state and private critical infrastructure are located',
                      'in high hazard/disaster risk areas for each SDG 6 indicator?']
              },
              legend: {
                display: false
              },
              scales: {
                xAxes: [{
                  display: true,
                  ticks: {
                      beginAtZero:true,
                      callback: function(value, index, values) {
                          return value + '%';
                      },
                      stepSize: 20,
                      min:0,
                      max:100
                  },
                }],
                yAxes: [{
                  display: true,
                }],
              }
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
                  datalabels : {
                    formatter: function(value, context) {
                        return value + '%';
                    },
                    align	: 'end',
                    anchor : 'end',
                    display: true,
                    backgroundColor: function(context) {
                      return context.dataset.backgroundColor;
                    },
                    borderRadius: 4,
                    color: '#001f3f',
                    font: {
                      weight: 'bold'
                    }
                  }
              }]
            },
            options: {
              tooltips: {
                enabled: true,
                mode: 'single',
                callbacks: {
                    label: function(tooltipItems, data) {
                        return data.datasets[tooltipItems.datasetIndex].data[tooltipItems.index] + '%';
                    }
                }
              },
              layout: {
                  padding: {
                      left: 50,
                      right: 50,
                      top: 50,
                      bottom: 50
                  }
              },
              responsive: false,
              title : {
                padding:30,
                display: true,
                fontSize: 25,
                text: ['Proportion of State and Private Critical Infrastructure',
                'that Have Hazard, Risk and Vulnerability Analysis Completed']
              },
              legend: {
                display: false
              },
              scales: {
                xAxes: [{
                  display: true,
                  ticks: {
                      beginAtZero:true,
                      callback: function(value, index, values) {
                          return value + '%';
                      },
                      stepSize: 20,
                      min:0,
                      max:100
                  },
                  }],
                yAxes: [{
                  display: true,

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

  resourcesBtnClick(){
      this.router.navigateByUrl('/sdg/resilience')
  }

  getBase64Image(img){

    var canvas = document.createElement("canvas");
    canvas.width = img.width;
    canvas.height = img.height;
    var ctx = canvas.getContext("2d");
    ctx.drawImage(img, 0, 0, 1000, 500);
    var dataURL = canvas.toDataURL("image/png");
    return dataURL;
  }

  exportBtnClick(){

    let doc = new jsPDF('landscape');
    for(var i=1;i<5;i++){
     let imageData= this.getBase64Image(document.getElementById('canvas'+i));
       doc.addImage(imageData, "JPG",0,0);
       if(i<4)
        doc.addPage();
    }
    doc.save('Resilience Report.pdf');
  }
}
