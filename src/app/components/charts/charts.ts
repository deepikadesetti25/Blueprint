import { Component, ElementRef, Input, OnChanges, SimpleChanges, ViewChild, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-compliance-chart',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="h-64 relative">
      <canvas #canvasRef></canvas>
    </div>
  `
})
export class ComplianceChartComponent implements AfterViewInit, OnChanges, OnDestroy {
  @Input() data: any = {};
  @ViewChild('canvasRef') canvasRef!: ElementRef<HTMLCanvasElement>;
  private chart?: Chart;

  ngAfterViewInit() {
    this.createChart();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['data'] && this.chart) {
      this.updateChart();
    }
  }

  ngOnDestroy() {
    this.chart?.destroy();
  }

  private createChart() {
    const labels = this.data?.labels || ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];
    const scores = this.data?.scores || [75, 78, 82, 80, 85, 87, 91];

    this.chart = new Chart(this.canvasRef.nativeElement, {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: 'Average Compliance Score (%)',
            data: scores,
            borderColor: '#2563EB',
            backgroundColor: 'rgba(37, 99, 235, 0.08)',
            fill: true,
            tension: 0.35,
            pointBackgroundColor: '#2563EB',
            pointBorderColor: '#FFFFFF',
            pointBorderWidth: 2,
            pointHoverRadius: 6,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            padding: 10,
            backgroundColor: '#1E293B',
            titleFont: { size: 11, weight: 'bold' },
            bodyFont: { size: 12 },
            callbacks: {
              label: (context: any) => `Score: ${context.parsed.y}%`,
            },
          },
        },
        scales: {
          y: {
            min: 50,
            max: 100,
            grid: { color: '#F1F5F9' },
            ticks: {
              color: '#94A3B8',
              font: { size: 10, weight: 'bold' },
              callback: (value) => `${value}%`,
            },
          },
          x: {
            grid: { display: false },
            ticks: {
              color: '#94A3B8',
              font: { size: 10, weight: 'bold' },
            },
          },
        },
      },
    });
  }

  private updateChart() {
    if (!this.chart) return;
    this.chart.data.labels = this.data?.labels || [];
    this.chart.data.datasets[0].data = this.data?.scores || [];
    this.chart.update();
  }
}

@Component({
  selector: 'app-status-pie-chart',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="h-64 relative flex items-center justify-center">
      <canvas #canvasRef></canvas>
      <div class="absolute flex flex-col items-center pointer-events-none">
        <span class="text-2xl font-bold text-slate-800">{{ total }}</span>
        <span class="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Total Active</span>
      </div>
    </div>
  `
})
export class StatusPieChartComponent implements AfterViewInit, OnChanges, OnDestroy {
  @Input() high: number = 4;
  @Input() medium: number = 6;
  @Input() low: number = 8;
  @ViewChild('canvasRef') canvasRef!: ElementRef<HTMLCanvasElement>;
  private chart?: Chart;

  get total(): number {
    return this.high + this.medium + this.low;
  }

  ngAfterViewInit() {
    this.createChart();
  }

  ngOnChanges(changes: SimpleChanges) {
    if ((changes['high'] || changes['medium'] || changes['low']) && this.chart) {
      this.chart.destroy();
      this.createChart();
    }
  }

  ngOnDestroy() {
    this.chart?.destroy();
  }

  private createChart() {
    this.chart = new Chart(this.canvasRef.nativeElement, {
      type: 'doughnut',
      data: {
        labels: ['High Severity', 'Medium Severity', 'Low Severity'],
        datasets: [
          {
            data: [this.high, this.medium, this.low],
            backgroundColor: ['#EF4444', '#F59E0B', '#2563EB'],
            borderColor: '#FFFFFF',
            borderWidth: 2,
            hoverOffset: 4,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '70%',
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              color: '#64748B',
              font: { size: 10, weight: 'bold' },
              boxWidth: 8,
              boxHeight: 8,
              usePointStyle: true,
              padding: 15,
            },
          },
          tooltip: {
            backgroundColor: '#1E293B',
            padding: 10,
            titleFont: { size: 11, weight: 'bold' },
            bodyFont: { size: 12 },
          },
        },
      },
    });
  }
}

@Component({
  selector: 'app-monthly-reports-chart',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="h-64 relative">
      <canvas #canvasRef></canvas>
    </div>
  `
})
export class MonthlyReportsChartComponent implements AfterViewInit, OnChanges, OnDestroy {
  @Input() data: any = {};
  @ViewChild('canvasRef') canvasRef!: ElementRef<HTMLCanvasElement>;
  private chart?: Chart;

  ngAfterViewInit() {
    this.createChart();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['data'] && this.chart) {
      this.chart.destroy();
      this.createChart();
    }
  }

  ngOnDestroy() {
    this.chart?.destroy();
  }

  private createChart() {
    const labels = this.data?.labels || ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];
    const audited = this.data?.audited || [10, 12, 16, 20, 18, 24, 26];
    const failed = this.data?.failed || [2, 2, 2, 2, 2, 1, 2];

    this.chart = new Chart(this.canvasRef.nativeElement, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label: 'Passed Audits',
            data: audited,
            backgroundColor: '#2563EB',
            borderRadius: 4,
            barThickness: 10,
          },
          {
            label: 'Failed Audits',
            data: failed,
            backgroundColor: '#EF4444',
            borderRadius: 4,
            barThickness: 10,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            labels: {
              color: '#64748B',
              font: { size: 10, weight: 'bold' },
              boxWidth: 8,
              boxHeight: 8,
              usePointStyle: true,
            },
          },
          tooltip: {
            backgroundColor: '#1E293B',
            padding: 10,
          },
        },
        scales: {
          y: {
            grid: { color: '#F1F5F9' },
            ticks: {
              color: '#94A3B8',
              font: { size: 10, weight: 'bold' },
            },
          },
          x: {
            grid: { display: false },
            ticks: {
              color: '#94A3B8',
              font: { size: 10, weight: 'bold' },
            },
          },
        },
      },
    });
  }
}

@Component({
  selector: 'app-violation-chart',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="h-64 relative">
      <canvas #canvasRef></canvas>
    </div>
  `
})
export class ViolationChartComponent implements AfterViewInit, OnChanges, OnDestroy {
  @Input() data: any = {};
  @ViewChild('canvasRef') canvasRef!: ElementRef<HTMLCanvasElement>;
  private chart?: Chart;

  ngAfterViewInit() {
    this.createChart();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['data'] && this.chart) {
      this.chart.destroy();
      this.createChart();
    }
  }

  ngOnDestroy() {
    this.chart?.destroy();
  }

  private createChart() {
    const labels = this.data?.labels || ['Egress Clearance', 'ADA Access', 'Stairs & Railings', 'HVAC Ventilation', 'Electrical Load'];
    const counts = this.data?.counts || [15, 12, 8, 5, 3];

    this.chart = new Chart(this.canvasRef.nativeElement, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label: 'Active Violations',
            data: counts,
            backgroundColor: ['#EF4444', '#2563EB', '#F59E0B', '#10B981', '#6366F1'],
            borderRadius: 6,
            barThickness: 16,
          },
        ],
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#1E293B',
            padding: 10,
            titleFont: { size: 11, weight: 'bold' },
            bodyFont: { size: 12 },
          },
        },
        scales: {
          x: {
            grid: { color: '#F1F5F9' },
            ticks: {
              color: '#94A3B8',
              font: { size: 10, weight: 'bold' },
              stepSize: 2,
            },
          },
          y: {
            grid: { display: false },
            ticks: {
              color: '#475569',
              font: { size: 10, weight: 'bold' },
            },
          },
        },
      },
    });
  }
}
