
// Other-1 chart
const SessionChart: any = {
    series: [{
        name: 'Total Sessions',
        data: [31, 40, 28, 51, 42, 109, 103]
    }],
    chart: {
        height: 124,
        type: 'line',
        toolbar: {
            show: false
        }
    },
    legend: {
        show: false,
    },
    dataLabels: {
        enabled: false
    },
    grid: {
        show: false,
        yaxis: {
            lines: {
                show: false
            }
        },
    },
    stroke: {
        width: 2,
        curve: 'smooth'
    },
    colors: ['#3762ea', '#1e1a22'],
    xaxis: {
        categories: ['S', 'M', 'T', 'W', 'T', 'F', 'S'],
        labels: {
            style: {
                fontSize: '10px',
            },
        }
    },
    yaxis: {
        show: false,
    },
};

const DurationChart: any = {
    series: [{
        name: 'Avg. Visit Duration',
        data: [29, 43, 71, 58, 99, 93, 130]
    }],
    chart: {
        height: 124,
        type: 'line',
        toolbar: {
            show: false
        }
    },
    legend: {
        show: false,
    },
    dataLabels: {
        enabled: false
    },
    grid: {
        show: false,
        yaxis: {
            lines: {
                show: false
            }
        },
    },
    stroke: {
        width: 2,
        curve: 'smooth'
    },
    colors: ['#3762ea', '#1e1a22'],
    xaxis: {
        categories: ['S', 'M', 'T', 'W', 'T', 'F', 'S'],
        labels: {
            style: {
                fontSize: '10px',
            },
        }
    },
    yaxis: {
        show: false,
    },
};

const ImpressionChart: any = {
    series: [{
        name: 'Impressions',
        data: [50, 18, 47, 32, 84, 110, 93]
    }],
    chart: {
        height: 124,
        type: 'line',
        toolbar: {
            show: false
        }
    },
    legend: {
        show: false,
    },
    dataLabels: {
        enabled: false
    },
    grid: {
        show: false,
        yaxis: {
            lines: {
                show: false
            }
        },
    },
    stroke: {
        width: 2,
        curve: 'smooth'
    },
    colors: ["#1e1a22"],
    xaxis: {
        categories: ['S', 'M', 'T', 'W', 'T', 'F', 'S'],
        labels: {
            style: {
                fontSize: '10px',
            },
        }
    },
    yaxis: {
        show: false,
    },
};

const ViewChart: any = {
    series: [{
        name: 'Total Views',
        data: [72, 58, 30, 51, 42, 95, 119]
    }],
    chart: {
        height: 124,
        type: 'line',
        toolbar: {
            show: false
        }
    },
    legend: {
        show: false,
    },
    dataLabels: {
        enabled: false
    },
    grid: {
        show: false,
        yaxis: {
            lines: {
                show: false
            }
        },
    },
    stroke: {
        width: 2,
        curve: 'smooth'
    },
    colors: ["#3762ea"],
    xaxis: {
        categories: ['S', 'M', 'T', 'W', 'T', 'F', 'S'],
        labels: {
            style: {
                fontSize: '10px',
            },
        }
    },
    yaxis: {
        show: false,
    },
};
const statData = [
    {
        title: 'Total Commandes',
        count: 30,
        icon: 'bi-arrow-up',
        iconType: 'bi-cart-check',
        color: 'primary',
        percentage: 6.41,
        trendText: 'vs mois dernier',
        progress: 65,
        description: 'Toutes les commandes confondues'
    },
    {
        title: 'En Attente',
        count: 20,
        icon: 'bi-arrow-up',
        iconType: 'bi-clock-history',
        color: 'warning',
        percentage: 12.5,
        trendText: 'augmentation',
        progress: 45,
        description: 'En attente de traitement'
    },
    {
        title: 'En Cours',
        count: 16,
        icon: 'bi-arrow-down',
        iconType: 'bi-arrow-repeat',
        color: 'info',
        percentage: -3.2,
        trendText: 'diminution',
        progress: 35,
        description: 'En cours de traitement'
    },
    {
        title: 'Rejetés',
        count: 7,
        icon: 'bi-dash',
        iconType: 'bi-x-circle',
        color: 'danger',
        percentage: 0,
        trendText: 'stable',
        progress: 15,
        description: 'Commandes rejetées'
    },
    {
        title: 'Terminés',
        count: 5,
        icon: 'bi-arrow-up',
        iconType: 'bi-check-circle',
        color: 'success',
        percentage: 8.2,
        trendText: 'augmentation',
        progress: 25,
        description: 'Commandes livrées'
    },
    {
        title: 'Valeur Totale',
        count: 12500,
        icon: 'bi-arrow-up',
        iconType: 'bi-currency-euro',
        color: 'success',
        percentage: 15.3,
        trendText: 'vs mois dernier',
        progress: 80,
        description: 'Montant total des commandes',
        isCurrency: true
    },
    {
        title: 'Taux Conversion',
        count: 42,
        icon: 'bi-arrow-up',
        iconType: 'bi-percent',
        color: 'success',
        percentage: 5.7,
        trendText: 'augmentation',
        progress: 42,
        description: 'Taux de conversion visiteurs → commandes',
        suffix: '%'
    },
    {
        title: 'Client Moyen',
        count: 2.3,
        icon: 'bi-arrow-up',
        iconType: 'bi-person',
        color: 'info',
        percentage: 2.1,
        trendText: 'légère hausse',
        progress: 60,
        description: 'Commandes par client',
        decimal: 1
    }
];

const browserData = [
    {
        id: '1',
        img: 'assets/images/brands/chrome.png',
        browsers: 'Google Chrome',
        click: '640',
        rate: '86.01%'
    },
    {
        id: '2',
        img: 'assets/images/brands/firefox.png',
        browsers: 'Firefox',
        click: '274',
        rate: '59.22%'
    },
    {
        id: '3',
        img: 'assets/images/brands/safari.png',
        browsers: 'Safari',
        click: '591',
        rate: '71.36%'
    },
    {
        id: '4',
        img: 'assets/images/brands/opera.png',
        browsers: 'Opera',
        click: '456',
        rate: '63.82%'
    },
    {
        id: '5',
        img: 'assets/images/brands/microsoft.png',
        browsers: 'Microsoft Edge',
        click: '312',
        rate: '57.48%'
    },
    {
        id: '6',
        img: 'assets/images/brands/microsoft2.png',
        browsers: 'Internet Explorer',
        click: '164',
        rate: '77.21%'
    },
    {
        id: '7',
        img: 'assets/images/brands/chromium.png',
        browsers: 'Chromium',
        click: '36',
        rate: '18.90%'
    }
]

const topPageData = [
    {
        activepage: '/themesbrand/velzon',
        active: '299',
        users: '25.3%'
    },
    {
        activepage: '/skote/index.html',
        active: '240',
        users: '22.7%'
    },
    {
        activepage: '/hybrix/timeline',
        active: '190',
        users: '18.7%'
    },
    {
        activepage: '/themesbrand/minia',
        active: '135',
        users: '14.2%'
    },
    {
        activepage: '/dashon/dashboard',
        active: '118',
        users: '12.6%'
    },
    {
        activepage: '/doot/chats',
        active: '90',
        users: '10.9%'
    },
    {
        activepage: '/steex/learning',
        active: '75',
        users: '07.3%'
    }
]

export { statData, browserData, topPageData }