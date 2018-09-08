import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Chart } from 'chart.js';
import 'chartjs-plugin-datalabels';
import { ResultService } from '../../_services/index';
import { environment } from '../../../environments/environment';
import * as jsPDF from 'jspdf';

var COMP = environment.component.gender;

@Component({
  selector: 'app-gender-report',
  templateUrl: './gender-report.component.html',
  styleUrls: ['./gender-report.component.css']
})

export class GenderReportComponent implements OnInit {

  chart = []; // This will hold our chart info
  chart1 = [];
  chart2 = [];
  chart3 = [];
  chart4 = [];
  chart5 = [];
  constructor(private router: Router,private result: ResultService) { }

  ngOnInit() {

    this.result.getAll(COMP)
      .subscribe(res => {
        console.log(res);
        var chart_quest_type = '';

        var chart1_obj_array = [];
        var chart1_label_array = [];
        var chart1_staff_array = [];
        var chart1_rep_array = [];

        var chart2_count_array = [];
        var chart2_label_array = [];

        var chart3_count_array = [];
        var chart3_label_array = [];

        var chart4_count_array = [];
        var chart4_label_array = [];

        var chart5_count = 0;
        var chart5_count_array = [];
        var chart5_label: string = '';
        var chart5_label_array = [];

        for(var i = 0; i< res.length; i++){
          //For Chart1
          if(res[i]['question_category_type'] == 'g9'){
          	// console.log(res[i]);
      		var found = false;
          	if (chart1_obj_array.length > 0){
          		for (let j = 0; j < chart1_obj_array.length; j++){
          			if (chart1_obj_array[j].cat == res[i]['sub_category_name']){
          				if (res[i]['question_type'] == 'g9m'){
			          		chart1_obj_array[j].staff_male = res[i]['value'];
			          	} else {
			          		chart1_obj_array[j].staff_female = res[i]['value'];
			          	}
			          	found = true;
			          	break;
          			}
          		}
          	}
          	if (!found){
	          	var chartObj = {'cat':res[i]['sub_category_name'],'val':res[i]['value'],
	          				 'cat_order':res[i]['category_order'], 'sub_cat_order':res[i]['sub_category_order'],
	          				 'staff_male':'0', 'staff_female':'0', 'rep_male':'0', 'rep_female':'0'};
	          	if (res[i]['question_type'] == 'g9m'){
	          		chartObj.staff_male = res[i]['value'];
	          	} else {
	          		chartObj.staff_female = res[i]['value'];
	          	}
	          	chart1_obj_array.push(chartObj);
          	}
          }
          if(res[i]['question_category_type'] == 'g10'){
          	console.log(res[i]);
          	for (let j = 0; j < chart1_obj_array.length; j++){
      			if (chart1_obj_array[j].cat == res[i]['sub_category_name']){
      				if (res[i]['question_type'] == 'g10m'){
		          		chart1_obj_array[j].rep_male = res[i]['value'];
		          	} else {
		          		chart1_obj_array[j].rep_female = res[i]['value'];
		          	}
		          	break;
      			}
      		}
          }
          //For Chart2
          if(res[i]['question_category_type'] == 'g2'){
			  var index = chart2_label_array.indexOf(res[i]['value']);
	          if(index > -1){
	              chart2_count_array[index]+=1;
	          }
	          else {
	              chart2_count_array.push(1);
	              chart2_label_array.push(res[i]['value']);
	          }
          }
          // For chart3 & chart4
          if(res[i]['question_category_type'] == 'g1'){
          	  if(res[i]['question_type'] == 'g1b'){
			  	var index = chart3_label_array.indexOf(res[i]['value']);
		        if(index > -1){
		            chart3_count_array[index]+=1;
		        }
		        else {
		            chart3_count_array.push(1);
		            chart3_label_array.push(res[i]['value']);
		        }
	          } else if(res[i]['question_type'] == 'g1e'){
			  	var index = chart4_label_array.indexOf(res[i]['value']);
		        if(index > -1){
		            chart4_count_array[index]+=1;
		        }
		        else {
		            chart4_count_array.push(1);
		            chart4_label_array.push(res[i]['value']);
		        }
	          }
          }
          // For chart5
          else if(res[i]['question_category_type'] == 'g8' && res[i]['question_type'] != chart_quest_type){
            if(res[i]['question_type'] == 'g8'){
              chart5_label = res[i]['value'];
              chart5_count = 1;
            }
            chart_quest_type = res[i]['question_type']
          }

          else if(res[i]['question_category_type'] == 'g8' && res[i]['question_type'] == chart_quest_type){
            if(res[i]['question_type'] == 'g8' && chart5_label == res[i]['value']){
              chart5_count = chart5_count + 1;
            } else if(res[i]['question_type'] == 'g8' && chart5_label != res[i]['value']){
              chart5_label_array.push(chart5_label);
              chart5_count_array.push(chart5_count);
              chart5_label = res[i]['value'];
              chart5_count = 1;
            }
          }
        }
        //Sorting Chart1 subcategories
        chart1_obj_array.sort((obj1, obj2) => {
          if (obj1.cat_order == obj2.cat_order){
          	if (obj1.sub_cat_order > obj2.sub_cat_order) {
			  return 1;
			}
			if (obj1.sub_cat_order < obj2.sub_cat_order) {
		      return -1;
		    }
		    return 0;
          }
		  if (obj1.cat_order > obj2.cat_order) {
		    return 1;
		  }
		  if (obj1.cat_order < obj2.cat_order) {
		    return -1;
		  }
		  return 0;
		})

        for (let i=0; i<chart1_obj_array.length; i++){
          chart1_label_array.push(this.formatLabel(chart1_obj_array[i].cat,75));
          var staff_per = (parseInt(chart1_obj_array[i].staff_female)) / (parseInt(chart1_obj_array[i].staff_female) + parseInt(chart1_obj_array[i].staff_male));
          chart1_staff_array.push((staff_per * 100).toFixed(2));
          var rep_per = (parseInt(chart1_obj_array[i].rep_female)) / (parseInt(chart1_obj_array[i].rep_female) + parseInt(chart1_obj_array[i].rep_male));
                chart1_rep_array.push((rep_per * 100).toFixed(2));
        }


        var chart2_total = 0;
        for (let v of chart2_count_array) chart2_total += v;
        for (let i in chart2_count_array) chart2_count_array[i] = (chart2_count_array[i]/chart2_total*100).toFixed(2);

        var chart3_total = 0;
        for (let v of chart3_count_array) chart3_total += v;
        for (let i in chart3_count_array) chart3_count_array[i] = (chart3_count_array[i]/chart3_total*100).toFixed(2);

        var chart4_total = 0;
        for (let v of chart4_count_array) chart4_total += v;
        for (let i in chart4_count_array) chart4_count_array[i] = (chart4_count_array[i]/chart4_total*100).toFixed(2);

        var chart5_total = 0;
        for (let v of chart5_count_array) chart5_total += v;
        for (let i in chart5_count_array) chart5_count_array[i] = (chart5_count_array[i]/chart5_total*100).toFixed(2);

        chart5_label_array.push(chart5_label);
        chart5_count_array.push(chart5_count);

        console.log("chart1_label_array",chart1_label_array);
        console.log("chart1_staff_array",chart1_staff_array);
        console.log("chart1_rep_array",chart1_rep_array);

        this.chart1 = new Chart('canvas1', {
          type: 'horizontalBar',
          data:{
            labels: chart1_label_array,
            datasets: [{
	                label: 'The proportion of staff who are female, who are responsible for gender issues in the lead Ministry /agency for this target',
	                data: chart1_staff_array,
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
                    borderRadius: 2,
                    color: '#001f3f',
                    font: {
                      size: 10,
                      weight: 'bold'
                    }
                  },
            	},
            	{
	                label: 'What is the proportion of female representation on all national and international scientific or advisory boards that exist for this indicator?',
	                data: chart1_rep_array,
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
                    borderRadius: 2,
                    color: '#001f3f',
                    font: {
                      size:10,
                      weight: 'bold'
                    }
                  },
            	}
            ]
          },
          options: {
            tooltips:false,
            responsive: false,
            title : {
              padding:30,
              display: true,
              fontSize: 25,
              text: ['Organizational Gender Mainstreaming in lead Minsitries/Agencies - ','Comparative Progress for SDG 6 Targets']
            },
            legend: {
              display: true,
              position: 'bottom',
            },
            layout: {
                padding: {
                    left: 50,
                    right: 50,
                    top: 50,
                    bottom: 50
                }
            },
            scales: {
              xAxes: [{
                display: true,
                ticks: {
                    callback: function(value, index, values) {
                          return value + '%';
                    },
                    beginAtZero:true,
                    stepSize: 20,
                    min:0,
                    max:100
                }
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
          type: 'pie',
          data:{
            labels: chart2_label_array,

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
                data: chart2_count_array,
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
              text: ['Perception: Do national level stakeholders regularly incorporate gender considerations',
                      'in reviews or research commissioned for SDG 6 overall?']
            },
            legend: {
              display: true,
              position: 'right',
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
          }
        });

        console.log(chart3_label_array);
        console.log(chart3_count_array);

        this.chart3 = new Chart('canvas3', {
          type: 'pie',
          data:{
            labels: chart3_label_array,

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
                data: chart3_count_array,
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
              text: ['Has gender analysis been undertaken to inform national policy','responses to gender issues for SDG 6 overall?']
            },
            legend: {
              display: true,
              position: 'right',
            },
            tooltips: {
              enabled: true,
              mode: 'single',
              callbacks: {
                  label: function(tooltipItems, data) {
                      return data.datasets[tooltipItems.datasetIndex].data[tooltipItems.index] + '%';
                  }
              }
            }
            }
        });

        this.chart4 = new Chart('canvas4', {
          type: 'pie',
          data:{
            labels: chart4_label_array,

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
                data: chart4_count_array,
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
              text: ['Do lead Ministry/Institutions allocate resources to implement','their gender strategies for SDG 6 overall?']
            },
            legend: {
              display: true,
              position: 'right'
            },
            tooltips: {
              enabled: true,
              mode: 'single',
              callbacks: {
                  label: function(tooltipItems, data) {
                      return data.datasets[tooltipItems.datasetIndex].data[tooltipItems.index] + '%';
                  }
              }
            }
            }
        });

        this.chart5 = new Chart('canvas5', {
          type: 'pie',
          data:{
            labels: chart5_label_array,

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
                data: chart5_count_array,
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
              text: ['Are there concrete mechanisms in place to compel staff to pursue','gender mainstreaming and incentives to reward them for doing so?']
            },
            legend: {
              display: true,
              position: 'right'
            },
            tooltips: {
              enabled: true,
              mode: 'single',
              callbacks: {
                  label: function(tooltipItems, data) {
                      return data.datasets[tooltipItems.datasetIndex].data[tooltipItems.index] + '%';
                  }
              }
            }
          }
        });

      });
  }

    genderBtnClick(){
        this.router.navigateByUrl('/sdg/gender')
    }

    formatLabel(str, maxwidth){
    var sections = [];
    var words = str.split(" ");
    var temp = "";

    words.forEach(function(item, index){
        if(temp.length > 0){
            var concat = temp + ' ' + item;
            if(concat.length > maxwidth){
                sections.push(temp);
                temp = "";
            }
            else{
                if(index == (words.length-1)){
                    sections.push(concat);
                    return;
                }
                else{
                    temp = concat;
                    return;
                }
            }
        }
        if(index == (words.length-1)){
            sections.push(item);
            return;
        }
        if(item.length < maxwidth)
            temp = item;
        else
            sections.push(item);
    });
    return sections;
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
    doc.save('Gender Report.pdf');
  }
}
