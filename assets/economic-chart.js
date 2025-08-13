document.addEventListener('DOMContentLoaded', function() {
    // Set Chart.js defaults
    Chart.defaults.font.family = "'Inter', sans-serif";
    Chart.defaults.color = '#4b5563';
    Chart.defaults.scale.grid.color = '#e5e7eb';
    Chart.defaults.elements.line.tension = 0.4;
    
    // Create GDP growth chart
    createGDPChart();
    
    // Create unemployment rate chart
    createUnemploymentChart();
    
    // Create trade deficit chart
    createTradeDeficitChart();
    
    // Create Dow Jones chart
    createDowJonesChart();
    
    // Create military spending chart
    createMilitarySpendingChart();
    
    // Create approval rating chart
    createApprovalRatingChart();
    
    // Create party approval chart
    createPartyApprovalChart();
});

function createGDPChart() {
    const ctx = document.getElementById('gdpChart');
    if (!ctx) return;
    
    const gdpData = {
        labels: ['Q1 2017', 'Q2 2017', 'Q3 2017', 'Q4 2017', 
                 'Q1 2018', 'Q2 2018', 'Q3 2018', 'Q4 2018', 
                 'Q1 2019', 'Q2 2019', 'Q3 2019', 'Q4 2019',
                 'Q1 2020', 'Q2 2020', 'Q3 2020', 'Q4 2020'],
        datasets: [{
            label: 'GDP Growth (%)',
            data: [1.9, 2.3, 3.2, 3.5, 2.5, 3.5, 2.9, 1.1, 2.9, 1.5, 2.6, 2.4, -5.1, -31.2, 33.8, 4.5],
            backgroundColor: 'rgba(30, 64, 175, 0.2)',
            borderColor: 'rgba(30, 64, 175, 1)',
            pointBackgroundColor: 'rgba(30, 64, 175, 1)',
            borderWidth: 2
        }]
    };
    
    new Chart(ctx, {
        type: 'line',
        data: gdpData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `GDP Growth: ${context.raw}%`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    title: {
                        display: true,
                        text: 'Growth Rate (%)'
                    },
                    suggestedMin: -35,
                    suggestedMax: 35
                }
            }
        }
    });
}

function createUnemploymentChart() {
    const ctx = document.getElementById('unemploymentChart');
    if (!ctx) return;
    
    const unemploymentData = {
        labels: ['Jan 2017', 'Jul 2017', 'Jan 2018', 'Jul 2018', 'Jan 2019', 'Jul 2019', 'Jan 2020', 'Apr 2020', 'Jul 2020', 'Jan 2021'],
        datasets: [{
            label: 'Unemployment Rate (%)',
            data: [4.7, 4.3, 4.0, 3.9, 4.0, 3.7, 3.5, 14.7, 10.2, 6.3],
            backgroundColor: 'rgba(220, 38, 38, 0.2)',
            borderColor: 'rgba(220, 38, 38, 1)',
            pointBackgroundColor: 'rgba(220, 38, 38, 1)',
            borderWidth: 2
        }]
    };
    
    new Chart(ctx, {
        type: 'line',
        data: unemploymentData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `Unemployment Rate: ${context.raw}%`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    title: {
                        display: true,
                        text: 'Unemployment Rate (%)'
                    },
                    suggestedMin: 0,
                    suggestedMax: 16
                }
            }
        }
    });
}

function createTradeDeficitChart() {
    const ctx = document.getElementById('tradeDeficitChart');
    if (!ctx) return;
    
    const tradeDeficitData = {
        labels: ['2017', '2018', '2019', '2020'],
        datasets: [{
            label: 'US-China Trade Deficit (Billions $)',
            data: [375.2, 418.9, 345.2, 310.8],
            backgroundColor: [
                'rgba(30, 64, 175, 0.6)',
                'rgba(30, 64, 175, 0.6)',
                'rgba(30, 64, 175, 0.6)',
                'rgba(30, 64, 175, 0.6)'
            ],
            borderColor: [
                'rgba(30, 64, 175, 1)',
                'rgba(30, 64, 175, 1)',
                'rgba(30, 64, 175, 1)',
                'rgba(30, 64, 175, 1)'
            ],
            borderWidth: 1
        }]
    };
    
    new Chart(ctx, {
        type: 'bar',
        data: tradeDeficitData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `Deficit: $${context.raw} billion`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    title: {
                        display: true,
                        text: 'Deficit (Billions $)'
                    },
                    suggestedMin: 0,
                    suggestedMax: 450
                }
            }
        }
    });
}

function createDowJonesChart() {
    const ctx = document.getElementById('dowJonesChart');
    if (!ctx) return;
    
    const dowJonesData = {
        labels: ['Jan 2017', 'Jul 2017', 'Jan 2018', 'Jul 2018', 'Jan 2019', 'Jul 2019', 'Jan 2020', 'Mar 2020', 'Jul 2020', 'Jan 2021'],
        datasets: [{
            label: 'Dow Jones Industrial Average',
            data: [19827, 21349, 26149, 25415, 23346, 26864, 28256, 21917, 26428, 30606],
            backgroundColor: 'rgba(30, 64, 175, 0.2)',
            borderColor: 'rgba(30, 64, 175, 1)',
            pointBackgroundColor: 'rgba(30, 64, 175, 1)',
            borderWidth: 2
        }]
    };
    
    new Chart(ctx, {
        type: 'line',
        data: dowJonesData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: false
                }
            },
            scales: {
                y: {
                    title: {
                        display: true,
                        text: 'DJIA Value'
                    }
                }
            }
        }
    });
}

function createMilitarySpendingChart() {
    const ctx = document.getElementById('militarySpendingChart');
    if (!ctx) return;
    
    const militarySpendingData = {
        labels: ['2017', '2018', '2019', '2020'],
        datasets: [{
            label: 'US Military Budget (Billions $)',
            data: [606, 647, 686, 714],
            backgroundColor: [
                'rgba(30, 64, 175, 0.6)',
                'rgba(30, 64, 175, 0.6)',
                'rgba(30, 64, 175, 0.6)',
                'rgba(30, 64, 175, 0.6)'
            ],
            borderColor: [
                'rgba(30, 64, 175, 1)',
                'rgba(30, 64, 175, 1)',
                'rgba(30, 64, 175, 1)',
                'rgba(30, 64, 175, 1)'
            ],
            borderWidth: 1
        }]
    };
    
    new Chart(ctx, {
        type: 'bar',
        data: militarySpendingData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `Budget: $${context.raw} billion`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    title: {
                        display: true,
                        text: 'Spending (Billions $)'
                    },
                    suggestedMin: 0
                }
            }
        }
    });
}

function createApprovalRatingChart() {
    const ctx = document.getElementById('approvalRatingChart');
    if (!ctx) return;
    
    const approvalRatingData = {
        labels: ['Jan 2017', 'Jul 2017', 'Dec 2017', 'Jun 2018', 'Dec 2018', 'Jun 2019', 'Dec 2019', 'Jan 2020', 'Jun 2020', 'Jan 2021'],
        datasets: [{
            label: 'Approval Rating (%)',
            data: [44, 38, 33, 42, 39, 43, 45, 49, 38, 34],
            backgroundColor: 'rgba(220, 38, 38, 0.2)',
            borderColor: 'rgba(220, 38, 38, 1)',
            pointBackgroundColor: 'rgba(220, 38, 38, 1)',
            borderWidth: 2
        }, {
            label: 'Disapproval Rating (%)',
            data: [53, 57, 61, 53, 56, 52, 51, 48, 57, 62],
            backgroundColor: 'rgba(30, 64, 175, 0.2)',
            borderColor: 'rgba(30, 64, 175, 1)',
            pointBackgroundColor: 'rgba(30, 64, 175, 1)',
            borderWidth: 2
        }]
    };
    
    new Chart(ctx, {
        type: 'line',
        data: approvalRatingData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `${context.dataset.label}: ${context.raw}%`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    title: {
                        display: true,
                        text: 'Percentage (%)'
                    },
                    suggestedMin: 0,
                    suggestedMax: 100
                }
            }
        }
    });
}

function createPartyApprovalChart() {
    const ctx = document.getElementById('partyApprovalChart');
    if (!ctx) return;
    
    const partyApprovalData = {
        labels: ['Republicans', 'Independents', 'Democrats'],
        datasets: [{
            label: 'Average Approval (%)',
            data: [85, 38, 8],
            backgroundColor: [
                'rgba(220, 38, 38, 0.6)',
                'rgba(234, 179, 8, 0.6)',
                'rgba(30, 64, 175, 0.6)'
            ],
            borderColor: [
                'rgba(220, 38, 38, 1)',
                'rgba(234, 179, 8, 1)',
                'rgba(30, 64, 175, 1)'
            ],
            borderWidth: 1
        }]
    };
    
    new Chart(ctx, {
        type: 'bar',
        data: partyApprovalData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            indexAxis: 'y',
            plugins: {
                title: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `Approval: ${context.raw}%`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Approval (%)'
                    },
                    suggestedMin: 0,
                    suggestedMax: 100
                }
            }
        }
    });
}
