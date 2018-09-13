export const ChartConfig = {
    chart_title : {
      padding:30,
      display: true,
      fontSize: 25,
      text: []
    },
    barchart_layout : {
        padding: {
            left: 50,
            right: 50,
            top: 50,
            bottom: 50
        }
    },
    piechart_layout : {
        padding: {
            left: 150,
            right: 150,
            top: 50,
            bottom: 50
        }
    },
    piechart_colors : [
        'rgba(255, 99, 132, 1)',
        'rgba(54, 162, 235, 1)',
        'rgba(255, 206, 86, 1)',
        'rgba(75, 192, 192, 1)',
        'rgba(153, 102, 255, 1)',
        'rgba(255, 159, 64, 1)'
    ],
    blue_shades : [
        'rgba(202,223,232, 1)',
        'rgba(180,212,224, 1)',
        'rgba(156,200,216, 1)',
        'rgba(124,187,207, 1)',
        'rgba(75,172,198, 1)',
        'rgba(70,160,185, 1)',
        'rgba(64,148,171, 1)',
        'rgba(57,134,155, 1)',
        'rgba(49,118,137, 1)'
    ],
    piechart_legend : {
        display: true,
        position: 'right'
    },
    barchart_legend : {
        display: false
    },
    barchart_legend_bottom : {
        display: true,
        position: 'bottom'
    },
    barchart_tooltips : {
        enabled: true,
        mode: 'single',
        callbacks: {
            label: function(tooltipItems, data) {
                return data.datasets[tooltipItems.datasetIndex].data[tooltipItems.index] + '%';
            }
        }
    },
    barchart_tooltips_labels : {
        enabled: true,
        mode: 'single',
        callbacks: {
            label: function(tooltipItems, data) {
                return data.datasets[tooltipItems.datasetIndex].label + ':' + data.datasets[tooltipItems.datasetIndex].data[tooltipItems.index] + '%';
            }
        }
    },
    barchart_tooltips_usd : {
        enabled: true,
        mode: 'single',
        callbacks: {
            label: function(tooltipItems, data) {
                return data.datasets[tooltipItems.datasetIndex].data[tooltipItems.index] + ' (000,000 USD)';
            }
        }
    },
    piechart_tooltips : {
        enabled: true,
        mode: 'single',
        callbacks: {
            label: function(tooltipItems, data) {
                return data.labels[tooltipItems.index] + ': ' + data.datasets[tooltipItems.datasetIndex].data[tooltipItems.index] + '%';
            }
        }
    },
    percentage_datalabels : {
        display: true,
        align	: 'end',
        anchor : 'end',
        borderRadius: 4,
        color: '#001f3f',
        font: {
            weight: 'bold'
        },
        backgroundColor: function(context) {
            return context.dataset.backgroundColor;
        },
        formatter: function(value, context) {
            return value + '%';
        }
    },
    simple_datalabels : {
        display: true,
        align	: 'end',
        anchor : 'end',
        borderRadius: 4,
        color: '#001f3f',
        font: {
            weight: 'bold'
        },
        backgroundColor: function(context) {
            return context.dataset.backgroundColor;
        }
    },
    percentage_ticks : {
        beginAtZero:true,
        stepSize: 20,
        min:0,
        max:100,
        callback: function(value, index, values) {
            return value + '%';
        }
    },
    barchart_scales : {
        xAxes: [{
            display: true,
            ticks: {
              autoSkip: false
            }
        }],
        yAxes: [{
            display: true,
            ticks: {
                beginAtZero:true,
                stepSize: 20,
                min:0,
                max:100,
                callback: function(value, index, values) {
                    return value + '%';
                }
            },
            gridLines: {
                display: true
            }
        }]
    },
    horizontal_barchart_scales : {
        yAxes: [{
            display: true,
            ticks: {
              autoSkip: false
            }
        }],
        xAxes: [{
            display: true,
            ticks: {
                beginAtZero:true,
                stepSize: 20,
                min:0,
                max:100,
                callback: function(value, index, values) {
                    return value + '%';
                }
            },
            gridLines: {
                display: true
            }
        }]
    },
    barchart_scales_simple_y : {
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
        }]
    },
    barchart_scales_simple_x : {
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
};
