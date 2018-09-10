import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Chart } from 'chart.js';
import 'chartjs-plugin-datalabels';
import { SDGComponent, Result, ResultData, QuestionCategoryGroup, QuestionCategoryType, QuestionType } from '../../_models/index';
import { AlertService, SDGComponentService, ResultService } from '../../_services/index';
import { Observable } from 'rxjs/Observable';
import { environment } from '../../../environments/environment';
import * as jsPDF from 'jspdf';

var COMP = environment.component.transparency;

@Component({
  selector: 'app-transparency-report',
  templateUrl: './transparency-report.component.html',
  styleUrls: ['./transparency-report.component.css']
})
export class TransparencyReportComponent implements OnInit {

  chart1 = [];
  chart2 = [];
  chart3 = [];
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
          let xlabel_format = this.formatLabel(xlabel, 18);
          this.subcategories_format.push(xlabel_format);
          this.subcat_index[data.category[i].sub_category[j].id] = count;
          count++;}
      console.log(this.subcategories);

      this.resultService.getResultData(COMP)
        .subscribe(res => {
          console.log(res);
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
            formulation_policy[i]=avg_value_fp.toFixed(2);

            //calcualte proportion of response of regulatory policy
            if (count_non_empty_rp[i]==count_3_5_rp[i]){
              avg_value_rp=0;
            }
            else {
            avg_value_rp = count_yes_rp[i]/(count_non_empty_rp[i]);
            avg_value_rp*=100;
            }
            regulatory_policy[i]=avg_value_rp.toFixed(2);
          }
          // console.log(count_yes_fp);
          // console.log(count_3_5_fp);
          // console.log(count_non_empty_fp);
          // console.log(formulation_policy);
          // console.log(regulatory_policy);

          for (var i=0; i< equitable_access_count.length; i++)
            //convert this count array into percentage array to show in pie chart
            equitable_access_count[i]= +((equitable_access_count[i]/equity_access_total_count)*100).toFixed(2);

          for (var i=0; i< integrity_train_count.length; i++)
            //convert this count array into percentage array to show in pie chart
            integrity_train_count[i]= +((integrity_train_count[i]/integrity_train_total_count)*100).toFixed(2);

          // console.log(qt_r11_labels_perc);
          // console.log(qt_r12_labels_perc);



          this.chart1 = new Chart('canvas1', {
            type: 'bar',
            data:{
              labels: this.subcategories_format,
              datasets: [{
                  label: 'Proportion of Positive Response for Formulation of Policy',
                  data: formulation_policy.slice(0, 9),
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
                      size:10,
                      weight: 'bold'
                    }
                  }
              },
              {
                label: 'Proportion of Positive Response for Regulatory of Policy',
                data: regulatory_policy.slice(0, 9),
                borderWidth: 1,
                backgroundColor: 'yellow',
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
                text: 'Summary: Transparency of \'Formulation of Polices\' and \'Regulatory Policy\''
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
                        return value + '%';
                    },
                    stepSize: 20,
                    min:0,
                    max:100
                },
                }],
              },
            }
          });






          this.chart2 = new Chart('canvas2', {
            type: 'pie',
            data:{
              labels: equity_access_labels,

              datasets: [{
                  data: equitable_access_count,
                  backgroundColor: [
                      'rgba(255, 99, 132, 1)',
                      'rgba(54, 162, 235, 1)',
                      'rgba(255, 206, 86, 1)',
                      'rgba(75, 192, 192, 1)',
                      'rgba(153, 102, 255, 1)',
                      'rgba(255, 159, 64, 1)'
                  ],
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
                padding:30,
                display: true,
                fontSize: 25,
                text: ['Do all stakeholders have fair and equitable access to',
                'the development and implementation of policies for SDG 6?']
              },
              legend: {
                display: true,
                position: 'right',
              },
            }
          });


          this.chart3 = new Chart('canvas3', {
            type: 'pie',
            data:{
              labels: integrity_train_labels,
              datasets: [{
                  data: integrity_train_count,
                  backgroundColor: [
                      'rgba(255, 99, 132, 1)',
                      'rgba(54, 162, 235, 1)',
                      'rgba(255, 206, 86, 1)',
                      'rgba(75, 192, 192, 1)',
                      'rgba(153, 102, 255, 1)',
                      'rgba(255, 159, 64, 1)'
                  ],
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
                padding:30,
                display: true,
                fontSize: 25,
                text: ['Do the lead agencies for SDG 6 run integrity training',
                'for staff and contractors at least once a year?']
              },
              legend: {
                display: true,
                position: 'right',
              },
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

    transparencyBtnClick(){
        this.router.navigateByUrl('/sdg/transparency')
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
    for(var i=1;i<4;i++){
     let imageData= this.getBase64Image(document.getElementById('canvas'+i));
       doc.addImage(imageData, "JPG",0,0);
       if(i<3)
        doc.addPage();
    }
    doc.save('Transparency Report.pdf');
  }
}
