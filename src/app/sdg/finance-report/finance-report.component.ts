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


      let formulation_policy : Number[]=[];
      let regulatory_policy : Number[]=[];


        //maintain state of value for each subcategory(9) of Formulation of Policy
      let count_yes_fp = [0,0,0,0,0,0,0,0,0],count_non_empty_fp=[0,0,0,0,0,0,0,0,0], count_3_5_fp=[0,0,0,0,0,0,0,0,0];
        //maintain state of value for each subcategory(9) of Formulation of Policy
      let count_yes_rp = [0,0,0,0,0,0,0,0,0],count_non_empty_rp=[0,0,0,0,0,0,0,0,0], count_3_5_rp=[0,0,0,0,0,0,0,0,0];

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
          let funds_needed : Number[]=[];
          let financial_flows : Number[]=[];
          let qt_f1 : Number[]=[];
          let qt_f2 : Number[]=[];
          let qt_f3 : Number[]=[];
          //count each labels number of occurence in an index position
          let qt_r13_labels_count: number[]=[];
          //save each labels in an index position
          let qt_r13_labels: string[]=[];
          //count all labels number of occurence
          let r13_count=0;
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
            }
            if(res[i].question_type_name == "f12" || res[i].question_type_name == "f13a" || res[i].question_type_name == "f13b" ||
            res[i].question_type_name == "f13c" || res[i].question_type_name == "f14d"){
              //Count the total column in a group
              count_non_empty_fp[this.subcat_index[res[i].sub_category]]++;
              if(res[i] && res[i].value=='Yes'){
                count_yes_fp[this.subcat_index[res[i].sub_category]]++;
              }
              else if (res[i] && (res[i].value=='Unknown' || res[i].value=='Not applicable') ){
                count_3_5_fp[this.subcat_index[res[i].sub_category]]++;
              }
            }
            else if(res[i].question_type_name == "f14" || res[i].question_type_name == "f15" || res[i].question_type_name == "f16" ||
            res[i].question_type_name == "f17" || res[i].question_type_name == "f18"){
              //Count the total column in a group
              count_non_empty_rp[this.subcat_index[res[i].sub_category]]++;
              if(res[i] && res[i].value=='Yes'){
                count_yes_rp[this.subcat_index[res[i].sub_category]]++;
              }
              else if (res[i] && (res[i].value=='Unknown' || res[i].value=='Not applicable') ){
                count_3_5_rp[this.subcat_index[res[i].sub_category]]++;
              }
            }


          }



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


          for (var i=0; i< qt_r13_labels_count.length; i++)
            //convert this count array into percentage array to show in pie chart
            qt_r13_labels_count[i]= +((qt_r13_labels_count[i]/r13_count)*100).toFixed(2);

          console.log(qt_r11_labels_perc);
          console.log(qt_r12_labels_perc);



          this.chart = new Chart('canvas', {
            type: 'bar',
            data:{
              labels: this.subcategories_format,
              datasets: [{
                  label: 'Percentage',
                  data: funds_needed,
                  borderWidth: 1,
                  backgroundColor: 'orange'
              },{
                label: 'Percentage',
                data: financial_flows,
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
              labels: qt_r13_labels,

              datasets: [{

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
                text: 'How critical an issue is the capacity to manage knowledge for the implementation of SDG 6?'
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
                text: 'Total Expense Estimate to Reach SDG 6 Indicators in 2030 (\'000,000 USD)'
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


          this.chart2 = new Chart('canvas2', {
            type: 'bar',
            data:{
              labels: this.subcategories_format,
              datasets: [{
                  label: 'Percentage',
                  data: formulation_policy,
                  borderWidth: 1,
                  backgroundColor: 'orange'
              },{
                label: 'Percentage',
                data: regulatory_policy,
                borderWidth: 1,
                backgroundColor: 'yellow'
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
                text: 'Annual Funding Needed vs Funding Available for SDG 6 Indicators in 2017'
              },
              legend: {
                display: true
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

        

          this.chart4 = new Chart('canvas4', {
            type: 'bar',
            data:{
              labels: this.subcategories_format,
              datasets: [{
                  label: 'Percentage',
                  data: qt_f2,
                  borderWidth: 1,
                  backgroundColor: 'orange'
              },{
                label: 'Percentage',
                data: qt_f3,
                borderWidth: 1,
                backgroundColor: 'yellow'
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
                text: 'Annual Funding Needed vs Funding Available for SDG 6 Indicators in 2017'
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
