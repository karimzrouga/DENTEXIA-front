import { Component } from '@angular/core';
import { statData } from './data';
import { StatestiqueService } from 'src/app/core/services/statestique.service';
import { StatData } from 'src/app/core/models/StatData';
import { ClientStats } from 'src/app/core/models/ClientStats';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {

  breadCrumbItems!: Array<{}>;
  statData: any;
  filteredData: any;
  chartData: { name: string, value: number }[] = [];
  propertytypeChart: any;
  selectedYear: string = '';
  availableYears: string[] = [];
  balance_overviewChart: any;
  clientStats: ClientStats | null = null;

  totalRevenue: number = 0;
  revenueChange: number = 0;
  lastYear: string = '';
  currentYear: string = '';

  constructor(private statestiqueService: StatestiqueService) { }

  ngOnInit(): void {
    /**
     * BreadCrumb
     */
    this.breadCrumbItems = [
      { label: 'Dashboards' },
      { label: 'ANALYTIQUE', active: true }
    ];

    // Fetch Data
    this.loadCommandeStatistiques();
    this.loadChartData();
    this.loadRevenueChart();

    this.loadClientStats();



  }
  loadClientStats() {
    this.statestiqueService.getClientStats().subscribe(
      (data) => {
        this.clientStats = data;
      },
      (error) => {
        console.error('Erreur lors du chargement des stats clients', error);
      }
    );
  }
  loadRevenueChart() {
    this.statestiqueService.getRevenusParAnnee().subscribe((data) => {
      const years = Object.keys(data);
      const values = Object.values(data);
      if (years.length >= 2) {
        const prev = values[values.length - 2];
        const current = values[values.length - 1];

        this.totalRevenue = current;
        this.lastYear = years[years.length - 2];
        this.currentYear = years[years.length - 1];
        this.revenueChange = ((current - prev) / prev) * 100;
      } else {
        this.totalRevenue = values[0];
        this.revenueChange = 0;
      }

      this._balance_overviewChart(years, values, ["#556ee6", "#34c38f", "#f46a6a", "#50a5f1"]);
    });
  }

  private _balance_overviewChart(categories: string[], seriesData: number[], colors: any) {
    colors = this.getChartColorsArray(colors);

    this.balance_overviewChart = {
      series: [{
        name: 'Total Revenue',
        data: seriesData
      }],
      chart: {
        height: 300,
        type: 'line', // ou 'line' si tu préfères
        toolbar: { show: false },
      },
      xaxis: {
        categories: categories,
        title: { text: 'Année' }
      },
      yaxis: {
        title: { text: 'Revenus (en €)' }
      },
      dataLabels: { enabled: true },
      colors: colors,
      stroke: { width: 2, curve: 'smooth' },
      grid: { borderColor: '#f1f1f1' },
    };
  }




  private loadChartData(): void {
    this.statestiqueService.getCommandesByType().subscribe(data => {
      this.chartData = Object.entries(data).map(([key, value]) => ({
        name: key,
        value: Number(value)
      }));

      this._propertytypeChart(["#556ee6", "#34c38f", "#f46a6a", "#50a5f1"]);
    });
  }
  private getChartColorsArray(colors: any): string[] {
    if (!Array.isArray(colors)) {
      return ["#556ee6", "#34c38f", "#f46a6a", "#50a5f1"];
    }
    return colors.map((color: string) => color.trim());
  }


  loadCommandeStatistiques() {
    this.statestiqueService.globales().subscribe(
      (data) => {
        this.statData = data;
        this.availableYears = Array.from(
          new Set(
            data
              .filter(d => !!d.year)
              .map(d => d.year)
          )
        )


        if (this.availableYears.length > 0) {
          this.selectedYear = this.availableYears[0];
        }
        this.filterByYear();
      },
      (error) => {
        console.error('Error fetching statistics:', error);
      }
    );
  } filterByYear(): void {
    if (!this.selectedYear) return;
    if (this.selectedYear === 'ALL') {
      this.filteredData = this.statData;
      return;
    }

    this.filteredData = this.statData.filter((stat: StatData) => stat.year === this.selectedYear);
  }

  onYearChange(): void {
    this.filterByYear();
  }

  private _propertytypeChart(colors: any) {
    colors = this.getChartColorsArray(colors);

    const total = this.chartData.reduce((sum, item) => sum + item.value, 0);

    this.propertytypeChart = {
      tooltip: {
        trigger: 'item'
      },
      legend: {
        bottom: '0%',
        left: 'center',
        selectedMode: false,
        textStyle: { color: "#87888a" }
      },
      series: [
        {
          type: 'pie',
          radius: ['70%', '100%'],
          center: ['50%', '70%'],
          startAngle: 180,
          label: {
            color: "#87888a",
            formatter(param: any) {
         
              return `${param.name} (${(param.percent * 2).toFixed(1)}%)`;
            }
          },
          itemStyle: {
            borderWidth: 4
          },
          data: [
            ...this.chartData,
            {
              value: total,
              itemStyle: { color: 'none', decal: { symbol: 'none' } },
              label: { show: false }
            }
          ]
        }
      ],
      color: colors
    };
  }
}