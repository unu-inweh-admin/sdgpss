import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Chart } from 'chart.js';
import 'chartjs-plugin-datalabels';
import { error } from 'util';
import { SDGComponent, Result, ResultData, QuestionCategoryGroup, QuestionCategoryType, QuestionType } from '../../_models/index';
import { AlertService, SDGComponentService, ResultService } from '../../_services/index';
import { Observable } from 'rxjs/Observable';
import { environment } from '../../../environments/environment';
import * as jsPDF from 'jspdf';

var COMP = environment.component.finance;

@Component({
  selector: 'app-finance-report',
  templateUrl: './finance-report.component.html',
  styleUrls: ['./finance-report.component.css']
})
export class FinanceReportComponent implements OnInit {
  chart1 = [];
  chart2 = [];
  chart3 = [];
  chart4 = [];
  chart5 = [];
  subcategories: String[] = [];
  subcategories_format: String[][] = [];
  subcategories_format2: String[][] = [];
  subcat_index : Array<number>=[];
  constructor(private router: Router,
    private sdgComponentService: SDGComponentService,
    private alertService: AlertService,
    private resultService: ResultService) { }

  ngOnInit() {


    this.sdgComponentService.getAll(COMP)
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
          let xlabel_format = this.formatLabel(xlabel, 16);
          let xlabel_format2 = this.formatLabel(xlabel, 75);
          this.subcategories_format.push(xlabel_format);
          this.subcategories_format2.push(xlabel_format2);
          this.subcat_index[data.category[i].sub_category[j].id] = count;
          count++;
          }

      this.resultService.getResultData(COMP)
        .subscribe(res => {
          console.log(res);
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
          		funds_needed[this.subcat_index[res[i].sub_category]] = Number(((available_funds/Number(res[i].value)) * 100).toFixed(2));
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
	                financial_flows[this.subcat_index[res[i].sub_category]] = Number((res_val*100).toFixed(2));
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
debugger;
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
            accountability[i]=avg_value_fp.toFixed(2);

            //calcualte proportion of response of regulatory policy
            if (count_non_empty_fs[i]==count_3_5_fs[i]){
              avg_value_rp=0;
            }
            else {
            avg_value_rp = count_yes_fs[i]/(count_non_empty_fs[i]);
            avg_value_rp*=100;
            }
            funding_sources[i]=avg_value_rp.toFixed(2);

            //calcualte proportion of response of regulatory policy
            //count_non_empty_fe[i]-1 means, we have not count the f20k column
            if (count_non_empty_fe[i]-1==count_3_5_fe[i]){
              avg_value_fe=0;
            }
            else {
            avg_value_fe = count_yes_fe[i]/(count_non_empty_fe[i]);
            avg_value_fe*=100;
            }
            funding_equity[i]=avg_value_fe.toFixed(2);
            }
          }

          console.log(count_yes_fe);
          console.log(count_3_5_fe);
          console.log(count_non_empty_fe);

          for (var i=0; i< qt_f12_labels_count.length; i++)
            //convert this count array into percentage array to show in pie chart
            qt_f12_labels_count[i]= +((qt_f12_labels_count[i]/f12_count)*100).toFixed(2);

          this.chart1 = new Chart('canvas1', {
            type: 'bar',
            data:{
              labels: this.subcategories_format,
              datasets: [{
                  label: 'Total available funds as % of funds needed in 2016',
                  data: funds_needed,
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
              },{
                label: 'Proportion of positive responses for financial flows',
                data: financial_flows,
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
              legend: {
                display: true,
                position: 'bottom'
              },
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
                text: 'Availability of Financial Flows for SDG 6 Indicators in 2017'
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
                  }
                }],
              },
            }
          });

          this.chart2 = new Chart('canvas2', {
            type: 'horizontalBar',
            data:{
              labels: this.subcategories_format2,
              datasets: [{
                  label: '\'000,000 USD',
                  data: qt_f1,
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
              }]
            },
            options: {
            tooltips: {
              enabled: true,
              mode: 'single',
              callbacks: {
                  label: function(tooltipItems, data) {
                      return data.datasets[tooltipItems.datasetIndex].data[tooltipItems.index] + ' (000,000 USD)';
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
                text: 'Total Expense Estimate to Reach SDG 6 Indicators in 2030 (\'000,000 USD)'
              },
              legend: {
                display: false
              },
              scales: {
                xAxes: [{
                  display: true,
                  ticks: {
                      beginAtZero:true,
                      stepSize: 10,
                      min:0
                  }
                }],
                yAxes: [{
                  display: true,
                }],
              }
            }
          });

          this.chart3 = new Chart('canvas3', {
            type: 'bar',
            data:{
              labels: this.subcategories_format,
              datasets: [{
                  label: ['Total Available Funds 2016','(000,000 USD)'],
                  data: qt_f2,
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
              },{
                label: ['Funding needed 2016','(000,000 USD)'],
                data: qt_f3,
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
                text: 'Annual Funding Needed vs Funding Available for SDG 6 Indicators in 2017'
              },
              legend: {
                display: true,
                position: 'bottom',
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
debugger;
          this.chart4 = new Chart('canvas4', {
            type: 'bar',
            data:{
              labels: this.subcategories_format,
              datasets: [{
                  label: 'Proportion of +ve Response (Accountability)',
                  data: accountability,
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
                    size: 10,
                      weight: 'bold'
                    }
                  }
              },{
                label: 'Proportion of +ve Response (Funding Sources)',
                data: funding_sources,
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
                    size: 10,
                      weight: 'bold'
                    }
                  }
              },{
              label: 'Proportion of +ve Response (Funding Equity)',
              data: funding_equity,
              borderWidth: 1,
              backgroundColor: 'lightgreen',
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
                      size: 10,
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
                        return data.datasets[tooltipItems.datasetIndex].label + ':' + data.datasets[tooltipItems.datasetIndex].data[tooltipItems.index] + '%';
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
                text: 'Progress on Accountability, Attracting Funding Sources and Funding for Equity'
              },
              legend: {
                display: true,
                position: 'bottom',
              },
              scales: {
                xAxes: [{
                  display: true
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
                  }
                }],
              }
            }
          });

          this.chart5 = new Chart('canvas5', {
            type: 'pie',
            data:{
              labels: qt_f12_labels,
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
                        return data.labels[tooltipItems.index] + ': ' + data.datasets[tooltipItems.datasetIndex].data[tooltipItems.index] + '%';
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
                text: ['Are there are formalised mechanisms for including civil society',
                'in the financial planning process  as related to this indicator?']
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

    financeBtnClick(){
        this.router.navigateByUrl('/sdg/finance')
    }

  getBase64Image(img){

    var canvas = document.createElement("canvas");
    canvas.width = img.width;
    canvas.height = img.height;
    var ctx = canvas.getContext("2d");
    ctx.drawImage(img, 0, 0, 1000, 600);
    var dataURL = canvas.toDataURL("image/png");
    return dataURL;
  }

  exportBtnClick(){

    let doc = new jsPDF('landscape');
    for(var i=1;i<6;i++){
     let imageData= this.getBase64Image(document.getElementById('canvas'+i));
       doc.addImage(imageData, "JPG",0,0);
       if(i<5)
        doc.addPage();
    }
    doc.save('Finance Report.pdf');
    }
}
