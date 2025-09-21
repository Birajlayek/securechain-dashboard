import React, { useEffect, useRef } from 'react';
import { Chart } from 'chart.js/auto';

const DoughnutChart = ({ shipments, setActiveTab, setLedgerFilter }) => {
    const chartRef = useRef(null);

    useEffect(() => {
        if (!chartRef.current || !shipments) return;

        const verifiedCount = shipments.filter(s => s.status === 'Verified').length;
        const disputedCount = shipments.filter(s => s.status === 'Disputed').length;

        const chartInstance = new Chart(chartRef.current, {
            type: 'doughnut',
            data: {
                labels: ['Verified', 'Disputed'],
                datasets: [{
                    data: [verifiedCount, disputedCount],
                    backgroundColor: ['rgba(52, 211, 153, 0.8)', 'rgba(239, 68, 68, 0.8)'],
                    borderColor: ['#ffffff'],
                    borderWidth: 2,
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'bottom' },
                    datalabels: {
                        display: true,
                        color: 'white',
                        font: { weight: 'bold', size: 14 },
                        formatter: (value) => value > 0 ? value : ''
                    }
                },
                onClick: (e, elements) => {
                    if (elements.length > 0) {
                        const clickedLabel = e.chart.data.labels[elements[0].index];
                        setLedgerFilter(clickedLabel);
                        setActiveTab('shipment-ledger');
                    }
                }
            }
        });
        return () => chartInstance.destroy();
    }, [shipments, setActiveTab, setLedgerFilter]);

    if (shipments.length === 0) {
        return <div className="flex items-center justify-center h-full text-gray-500">No shipment data available.</div>;
    }

    return <div className="chart-container"><canvas ref={chartRef}></canvas></div>;
};

export default DoughnutChart;