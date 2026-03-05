// Terrorism Analysis Dashboard JavaScript
class TerrorismDashboard {
    constructor() {
        this.data = {
            main: [
                {Year: 2018, Total_Incidents: 477, Civilians_Killed: 217, Security_Forces_Killed: 183, Terrorists_Killed: 539, Total_Fatalities: 939, JK_Terrorism_Incidents: 597, Violence_Intensity: 1.97},
                {Year: 2019, Total_Incidents: 332, Civilians_Killed: 159, Security_Forces_Killed: 132, Terrorists_Killed: 330, Total_Fatalities: 621, JK_Terrorism_Incidents: 369, Violence_Intensity: 1.87},
                {Year: 2020, Total_Incidents: 299, Civilians_Killed: 100, Security_Forces_Killed: 106, Terrorists_Killed: 385, Total_Fatalities: 591, JK_Terrorism_Incidents: 415, Violence_Intensity: 1.98},
                {Year: 2021, Total_Incidents: 314, Civilians_Killed: 116, Security_Forces_Killed: 104, Terrorists_Killed: 365, Total_Fatalities: 585, JK_Terrorism_Incidents: 460, Violence_Intensity: 1.86},
                {Year: 2022, Total_Incidents: 281, Civilians_Killed: 100, Security_Forces_Killed: 47, Terrorists_Killed: 267, Total_Fatalities: 415, JK_Terrorism_Incidents: 457, Violence_Intensity: 1.48},
                {Year: 2023, Total_Incidents: 274, Civilians_Killed: 144, Security_Forces_Killed: 82, Terrorists_Killed: 227, Total_Fatalities: 460, JK_Terrorism_Incidents: 267, Violence_Intensity: 1.68},
                {Year: 2024, Total_Incidents: 278, Civilians_Killed: 165, Security_Forces_Killed: 53, Terrorists_Killed: 404, Total_Fatalities: 626, JK_Terrorism_Incidents: 210, Violence_Intensity: 2.25},
                {Year: 2025, Total_Incidents: 128, Civilians_Killed: 66, Security_Forces_Killed: 35, Terrorists_Killed: 365, Total_Fatalities: 469, JK_Terrorism_Incidents: 97, Violence_Intensity: 3.66}
            ],
            states: [
                {State: "Jammu & Kashmir", Total_Incidents: 2872, Violence_Level: "Very High", Region: "North"},
                {State: "Chhattisgarh", Total_Incidents: 4141, Violence_Level: "Very High", Region: "Central"},
                {State: "Jharkhand", Total_Incidents: 563, Violence_Level: "High", Region: "East"},
                {State: "Odisha", Total_Incidents: 373, Violence_Level: "High", Region: "East"},
                {State: "Bihar", Total_Incidents: 243, Violence_Level: "Medium", Region: "East"},
                {State: "West Bengal", Total_Incidents: 191, Violence_Level: "Medium", Region: "East"},
                {State: "Assam", Total_Incidents: 164, Violence_Level: "Medium", Region: "Northeast"},
                {State: "Manipur", Total_Incidents: 113, Violence_Level: "Medium", Region: "Northeast"}
            ],
            attacks: [
                {Attack_Type: "IED/Bombing", Total_Incidents: 1168, Fatalities: 1876, Percentage: 35.2},
                {Attack_Type: "Armed Assault", Total_Incidents: 836, Fatalities: 1254, Percentage: 25.1},
                {Attack_Type: "Ambush", Total_Incidents: 501, Fatalities: 902, Percentage: 15.1},
                {Attack_Type: "Kidnapping", Total_Incidents: 267, Fatalities: 320, Percentage: 8.0}
            ],
            monthly: [
                {Month: "January", Avg_Incidents: 42},
                {Month: "February", Avg_Incidents: 38},
                {Month: "March", Avg_Incidents: 48},
                {Month: "April", Avg_Incidents: 52},
                {Month: "May", Avg_Incidents: 58},
                {Month: "June", Avg_Incidents: 55},
                {Month: "July", Avg_Incidents: 47},
                {Month: "August", Avg_Incidents: 43},
                {Month: "September", Avg_Incidents: 46},
                {Month: "October", Avg_Incidents: 41},
                {Month: "November", Avg_Incidents: 32},
                {Month: "December", Avg_Incidents: 28}
            ]
        };
        
        this.charts = {};
        this.colors = ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545', '#D2BA4C', '#964325', '#944454', '#13343B'];
        
        this.init();
    }

    init() {
        console.log('Initializing Dashboard...');
        this.setupTabNavigation();
        this.setupControls();
        this.updateMetrics();
        this.createExportButton();
        // Wait for DOM to be fully loaded before initializing charts
        setTimeout(() => {
            this.initializeCharts();
        }, 100);
    }

    setupTabNavigation() {
        console.log('Setting up tab navigation...');
        const tabs = document.querySelectorAll('.nav-tab');
        const contents = document.querySelectorAll('.tab-content');

        console.log(`Found ${tabs.length} tabs and ${contents.length} content sections`);

        tabs.forEach((tab, index) => {
            console.log(`Setting up tab ${index}: ${tab.dataset.tab}`);
            tab.addEventListener('click', (e) => {
                e.preventDefault();
                const targetTab = tab.dataset.tab;
                console.log(`Tab clicked: ${targetTab}`);
                
                // Remove active class from all tabs and contents
                tabs.forEach(t => {
                    t.classList.remove('active');
                });
                contents.forEach(c => {
                    c.classList.remove('active');
                });
                
                // Add active class to clicked tab and corresponding content
                tab.classList.add('active');
                const targetContent = document.getElementById(targetTab);
                if (targetContent) {
                    targetContent.classList.add('active');
                    console.log(`Activated tab: ${targetTab}`);
                    
                    // Initialize charts for the active tab with delay
                    setTimeout(() => {
                        this.initializeTabCharts(targetTab);
                    }, 50);
                } else {
                    console.error(`Target content not found: ${targetTab}`);
                }
            });
        });
    }

    setupControls() {
        console.log('Setting up controls...');
        
        // Year range slider
        const yearRange = document.getElementById('year-range');
        const yearDisplay = document.getElementById('year-display');
        
        if (yearRange && yearDisplay) {
            yearRange.addEventListener('input', (e) => {
                const maxYear = parseInt(e.target.value);
                yearDisplay.textContent = `2018-${maxYear}`;
                this.updateTrendsChart(maxYear);
            });
        }

        // Metric selector
        const metricSelector = document.getElementById('metric-selector');
        if (metricSelector) {
            metricSelector.addEventListener('change', (e) => {
                this.updateTrendsChart(2025, e.target.value);
            });
        }

        // Region filter
        const regionFilter = document.getElementById('region-filter');
        if (regionFilter) {
            regionFilter.addEventListener('change', (e) => {
                this.updateGeographicCharts(e.target.value);
            });
        }

        // Forecast metric selector
        const forecastMetric = document.getElementById('forecast-metric');
        if (forecastMetric) {
            forecastMetric.addEventListener('change', (e) => {
                this.updateForecastDisplay(e.target.value);
            });
        }
    }

    updateMetrics() {
        console.log('Updating metrics...');
        const currentYear = this.data.main[this.data.main.length - 1];
        const previousYear = this.data.main[this.data.main.length - 2];
        
        // Calculate totals
        const totalIncidents = this.data.main.reduce((sum, year) => sum + year.Total_Incidents, 0);
        const totalFatalities = this.data.main.reduce((sum, year) => sum + year.Total_Fatalities, 0);
        const avgIntensity = (this.data.main.reduce((sum, year) => sum + year.Violence_Intensity, 0) / this.data.main.length).toFixed(2);
        const totalJKIncidents = this.data.main.reduce((sum, year) => sum + year.JK_Terrorism_Incidents, 0);

        // Update DOM elements
        this.updateElement('total-incidents', totalIncidents.toLocaleString());
        this.updateElement('total-fatalities', totalFatalities.toLocaleString());
        this.updateElement('violence-intensity', avgIntensity);
        this.updateElement('jk-incidents', totalJKIncidents.toLocaleString());

        // Calculate year-over-year changes
        const incidentChange = ((currentYear.Total_Incidents - previousYear.Total_Incidents) / previousYear.Total_Incidents * 100).toFixed(1);
        const fatalityChange = ((currentYear.Total_Fatalities - previousYear.Total_Fatalities) / previousYear.Total_Fatalities * 100).toFixed(1);
        const intensityChange = ((currentYear.Violence_Intensity - previousYear.Violence_Intensity) / previousYear.Violence_Intensity * 100).toFixed(1);
        const jkChange = ((currentYear.JK_Terrorism_Incidents - previousYear.JK_Terrorism_Incidents) / previousYear.JK_Terrorism_Incidents * 100).toFixed(1);

        this.updateElement('incidents-change', `${incidentChange > 0 ? '+' : ''}${incidentChange}% vs 2023`);
        this.updateElement('fatalities-change', `${fatalityChange > 0 ? '+' : ''}${fatalityChange}% vs 2023`);
        this.updateElement('intensity-change', `${intensityChange > 0 ? '+' : ''}${intensityChange}% vs 2023`);
        this.updateElement('jk-change', `${jkChange > 0 ? '+' : ''}${jkChange}% vs 2023`);
    }

    updateElement(id, value) {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = value;
        } else {
            console.warn(`Element not found: ${id}`);
        }
    }

    createExportButton() {
        console.log('Creating export button...');
        // Create export button
        const exportButton = document.createElement('button');
        exportButton.textContent = '📊 Export Data (CSV)';
        exportButton.className = 'btn btn--secondary';
        exportButton.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            z-index: 1000;
            background: var(--color-teal-300);
            color: var(--color-charcoal-800);
            border: none;
            padding: 12px 16px;
            border-radius: 8px;
            font-weight: 500;
            cursor: pointer;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            transition: all 0.2s ease;
        `;
        
        exportButton.addEventListener('mouseenter', () => {
            exportButton.style.transform = 'translateY(-2px)';
            exportButton.style.boxShadow = '0 6px 16px rgba(0,0,0,0.4)';
        });
        
        exportButton.addEventListener('mouseleave', () => {
            exportButton.style.transform = 'translateY(0px)';
            exportButton.style.boxShadow = '0 4px 12px rgba(0,0,0,0.3)';
        });
        
        exportButton.onclick = () => this.exportData('csv');
        
        document.body.appendChild(exportButton);
        console.log('Export button added to DOM');
    }

    initializeCharts() {
        console.log('Initializing charts...');
        // Initialize charts for the overview tab (default active)
        this.initializeTabCharts('overview');
    }

    initializeTabCharts(tabName) {
        console.log(`Initializing charts for tab: ${tabName}`);
        switch (tabName) {
            case 'trends':
                setTimeout(() => {
                    this.createTrendsChart();
                    this.createSeasonalChart();
                }, 100);
                break;
            case 'geographic':
                setTimeout(() => {
                    this.createRegionalChart();
                    this.createViolenceLevelChart();
                }, 100);
                break;
            case 'patterns':
                setTimeout(() => {
                    this.createAttackTypesChart();
                    this.createLethalityChart();
                }, 100);
                break;
        }
    }

    createTrendsChart() {
        const ctx = document.getElementById('trends-chart');
        if (!ctx) {
            console.warn('Trends chart canvas not found');
            return;
        }

        if (this.charts.trends) {
            this.charts.trends.destroy();
        }

        try {
            this.charts.trends = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: this.data.main.map(d => d.Year),
                    datasets: [{
                        label: 'Total Incidents',
                        data: this.data.main.map(d => d.Total_Incidents),
                        borderColor: this.colors[0],
                        backgroundColor: this.colors[0] + '20',
                        fill: true,
                        tension: 0.4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            labels: {
                                color: '#f5f5f5'
                            }
                        }
                    },
                    scales: {
                        x: {
                            ticks: { color: '#a7a9a9' },
                            grid: { color: '#626c7140' }
                        },
                        y: {
                            ticks: { color: '#a7a9a9' },
                            grid: { color: '#626c7140' }
                        }
                    }
                }
            });
            console.log('Trends chart created successfully');
        } catch (error) {
            console.error('Error creating trends chart:', error);
        }
    }

    createSeasonalChart() {
        const ctx = document.getElementById('seasonal-chart');
        if (!ctx) {
            console.warn('Seasonal chart canvas not found');
            return;
        }

        if (this.charts.seasonal) {
            this.charts.seasonal.destroy();
        }

        try {
            this.charts.seasonal = new Chart(ctx, {
                type: 'radar',
                data: {
                    labels: this.data.monthly.map(d => d.Month),
                    datasets: [{
                        label: 'Average Monthly Incidents',
                        data: this.data.monthly.map(d => d.Avg_Incidents),
                        borderColor: this.colors[1],
                        backgroundColor: this.colors[1] + '30',
                        pointBackgroundColor: this.colors[1]
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            labels: {
                                color: '#f5f5f5'
                            }
                        }
                    },
                    scales: {
                        r: {
                            ticks: { color: '#a7a9a9' },
                            grid: { color: '#626c7140' },
                            pointLabels: { color: '#a7a9a9' }
                        }
                    }
                }
            });
            console.log('Seasonal chart created successfully');
        } catch (error) {
            console.error('Error creating seasonal chart:', error);
        }
    }

    createRegionalChart() {
        const ctx = document.getElementById('regional-chart');
        if (!ctx) {
            console.warn('Regional chart canvas not found');
            return;
        }

        if (this.charts.regional) {
            this.charts.regional.destroy();
        }

        const regionalData = this.data.states.reduce((acc, state) => {
            if (!acc[state.Region]) {
                acc[state.Region] = 0;
            }
            acc[state.Region] += state.Total_Incidents;
            return acc;
        }, {});

        try {
            this.charts.regional = new Chart(ctx, {
                type: 'doughnut',
                data: {
                    labels: Object.keys(regionalData),
                    datasets: [{
                        data: Object.values(regionalData),
                        backgroundColor: this.colors.slice(0, Object.keys(regionalData).length)
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: {
                                color: '#f5f5f5'
                            }
                        }
                    }
                }
            });
            console.log('Regional chart created successfully');
        } catch (error) {
            console.error('Error creating regional chart:', error);
        }
    }

    createViolenceLevelChart() {
        const ctx = document.getElementById('violence-level-chart');
        if (!ctx) {
            console.warn('Violence level chart canvas not found');
            return;
        }

        if (this.charts.violenceLevel) {
            this.charts.violenceLevel.destroy();
        }

        const violenceLevels = this.data.states.reduce((acc, state) => {
            if (!acc[state.Violence_Level]) {
                acc[state.Violence_Level] = 0;
            }
            acc[state.Violence_Level]++;
            return acc;
        }, {});

        try {
            this.charts.violenceLevel = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: Object.keys(violenceLevels),
                    datasets: [{
                        label: 'Number of States',
                        data: Object.values(violenceLevels),
                        backgroundColor: ['#DB4545', '#FFC185', '#1FB8CD']
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            labels: {
                                color: '#f5f5f5'
                            }
                        }
                    },
                    scales: {
                        x: {
                            ticks: { color: '#a7a9a9' },
                            grid: { color: '#626c7140' }
                        },
                        y: {
                            ticks: { color: '#a7a9a9' },
                            grid: { color: '#626c7140' }
                        }
                    }
                }
            });
            console.log('Violence level chart created successfully');
        } catch (error) {
            console.error('Error creating violence level chart:', error);
        }
    }

    createAttackTypesChart() {
        const ctx = document.getElementById('attack-types-chart');
        if (!ctx) {
            console.warn('Attack types chart canvas not found');
            return;
        }

        if (this.charts.attackTypes) {
            this.charts.attackTypes.destroy();
        }

        try {
            this.charts.attackTypes = new Chart(ctx, {
                type: 'pie',
                data: {
                    labels: this.data.attacks.map(d => d.Attack_Type),
                    datasets: [{
                        data: this.data.attacks.map(d => d.Percentage),
                        backgroundColor: this.colors.slice(0, this.data.attacks.length)
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: {
                                color: '#f5f5f5'
                            }
                        }
                    }
                }
            });
            console.log('Attack types chart created successfully');
        } catch (error) {
            console.error('Error creating attack types chart:', error);
        }
    }

    createLethalityChart() {
        const ctx = document.getElementById('lethality-chart');
        if (!ctx) {
            console.warn('Lethality chart canvas not found');
            return;
        }

        if (this.charts.lethality) {
            this.charts.lethality.destroy();
        }

        const lethalityRates = this.data.attacks.map(attack => ({
            type: attack.Attack_Type,
            rate: (attack.Fatalities / attack.Total_Incidents).toFixed(2)
        }));

        try {
            this.charts.lethality = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: lethalityRates.map(d => d.type),
                    datasets: [{
                        label: 'Lethality Rate (Fatalities per Incident)',
                        data: lethalityRates.map(d => parseFloat(d.rate)),
                        backgroundColor: this.colors.slice(0, lethalityRates.length)
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    indexAxis: 'y',
                    plugins: {
                        legend: {
                            labels: {
                                color: '#f5f5f5'
                            }
                        }
                    },
                    scales: {
                        x: {
                            ticks: { color: '#a7a9a9' },
                            grid: { color: '#626c7140' }
                        },
                        y: {
                            ticks: { color: '#a7a9a9' },
                            grid: { color: '#626c7140' }
                        }
                    }
                }
            });
            console.log('Lethality chart created successfully');
        } catch (error) {
            console.error('Error creating lethality chart:', error);
        }
    }

    updateTrendsChart(maxYear = 2025, metric = 'incidents') {
        if (!this.charts.trends) return;

        const filteredData = this.data.main.filter(d => d.Year <= maxYear);
        let dataKey, label, color;

        switch (metric) {
            case 'fatalities':
                dataKey = 'Total_Fatalities';
                label = 'Total Fatalities';
                color = this.colors[2];
                break;
            case 'civilians':
                dataKey = 'Civilians_Killed';
                label = 'Civilian Casualties';
                color = this.colors[3];
                break;
            case 'security':
                dataKey = 'Security_Forces_Killed';
                label = 'Security Force Casualties';
                color = this.colors[4];
                break;
            case 'intensity':
                dataKey = 'Violence_Intensity';
                label = 'Violence Intensity';
                color = this.colors[5];
                break;
            default:
                dataKey = 'Total_Incidents';
                label = 'Total Incidents';
                color = this.colors[0];
        }

        this.charts.trends.data.labels = filteredData.map(d => d.Year);
        this.charts.trends.data.datasets[0].data = filteredData.map(d => d[dataKey]);
        this.charts.trends.data.datasets[0].label = label;
        this.charts.trends.data.datasets[0].borderColor = color;
        this.charts.trends.data.datasets[0].backgroundColor = color + '20';
        this.charts.trends.update();
    }

    updateGeographicCharts(region = 'all') {
        const filteredStates = region === 'all' ? 
            this.data.states : 
            this.data.states.filter(state => state.Region === region);

        // Update regional chart if region filter is not 'all'
        if (region !== 'all' && this.charts.regional) {
            const stateData = filteredStates.reduce((acc, state) => {
                acc[state.State] = state.Total_Incidents;
                return acc;
            }, {});

            this.charts.regional.data.labels = Object.keys(stateData);
            this.charts.regional.data.datasets[0].data = Object.values(stateData);
            this.charts.regional.update();
        }
    }

    updateForecastDisplay(metric) {
        // Simple forecast logic - this would be more sophisticated in a real application
        const forecastData = {
            fatalities: [
                { year: 2026, min: 420, max: 480, confidence: 85 },
                { year: 2027, min: 380, max: 440, confidence: 80 },
                { year: 2028, min: 350, max: 420, confidence: 75 }
            ],
            incidents: [
                { year: 2026, min: 250, max: 290, confidence: 85 },
                { year: 2027, min: 230, max: 270, confidence: 80 },
                { year: 2028, min: 210, max: 250, confidence: 75 }
            ],
            intensity: [
                { year: 2026, min: 1.6, max: 1.9, confidence: 80 },
                { year: 2027, min: 1.5, max: 1.8, confidence: 75 },
                { year: 2028, min: 1.4, max: 1.7, confidence: 70 }
            ]
        };

        const data = forecastData[metric];
        const forecastItems = document.querySelectorAll('.forecast-item');
        
        forecastItems.forEach((item, index) => {
            if (data[index]) {
                const yearSpan = item.querySelector('.forecast-year');
                const valueSpan = item.querySelector('.forecast-value');
                const confidenceSpan = item.querySelector('.confidence');
                
                if (yearSpan) yearSpan.textContent = data[index].year;
                if (valueSpan) valueSpan.textContent = `${data[index].min}-${data[index].max} ${metric}`;
                if (confidenceSpan) confidenceSpan.textContent = `${data[index].confidence}% confidence`;
            }
        });
    }

    exportData(format = 'csv') {
        console.log(`Exporting data in ${format} format...`);
        
        if (format === 'csv') {
            const csvData = [
                ['Year', 'Total_Incidents', 'Civilians_Killed', 'Security_Forces_Killed', 'Terrorists_Killed', 'Total_Fatalities', 'JK_Terrorism_Incidents', 'Violence_Intensity'],
                ...this.data.main.map(row => [
                    row.Year, row.Total_Incidents, row.Civilians_Killed, 
                    row.Security_Forces_Killed, row.Terrorists_Killed, 
                    row.Total_Fatalities, row.JK_Terrorism_Incidents, row.Violence_Intensity
                ])
            ];
            
            const csvContent = csvData.map(row => row.join(',')).join('\n');
            const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
            
            // Create download link
            const link = document.createElement('a');
            if (link.download !== undefined) {
                const url = URL.createObjectURL(blob);
                link.setAttribute('href', url);
                link.setAttribute('download', 'india_terrorism_data_2018_2025.csv');
                link.style.visibility = 'hidden';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                
                // Show success message
                this.showMessage('Data exported successfully!', 'success');
            }
        }
    }

    showMessage(text, type = 'info') {
        const messageDiv = document.createElement('div');
        messageDiv.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: ${type === 'success' ? '#1FB8CD' : type === 'error' ? '#DB4545' : '#FFC185'};
            color: white;
            padding: 12px 24px;
            border-radius: 8px;
            z-index: 10000;
            font-weight: 500;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            animation: slideDown 0.3s ease-out;
        `;
        
        messageDiv.textContent = text;
        document.body.appendChild(messageDiv);
        
        // Add CSS animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideDown {
                from { transform: translateX(-50%) translateY(-100%); opacity: 0; }
                to { transform: translateX(-50%) translateY(0); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
        
        // Auto-remove after 3 seconds
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.style.animation = 'slideDown 0.3s ease-out reverse';
                setTimeout(() => {
                    if (messageDiv.parentNode) {
                        messageDiv.parentNode.removeChild(messageDiv);
                    }
                }, 300);
            }
        }, 3000);
    }
}

// Global instance
let dashboardInstance;

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM Content Loaded - Initializing Dashboard');
    dashboardInstance = new TerrorismDashboard();
});

// Error handling
window.addEventListener('error', (e) => {
    console.error('Dashboard Error:', e.error);
    
    if (dashboardInstance) {
        dashboardInstance.showMessage('An error occurred. Please refresh the page.', 'error');
    }
});

// Performance monitoring
if (typeof PerformanceObserver !== 'undefined') {
    const perfObserver = new PerformanceObserver((list) => {
        list.getEntries().forEach((entry) => {
            if (entry.entryType === 'navigation') {
                console.log(`Dashboard loaded in ${entry.loadEventEnd - entry.loadEventStart}ms`);
            }
        });
    });
    perfObserver.observe({ entryTypes: ['navigation'] });
}