import React, { useEffect, useRef } from 'react';
import { Chart } from 'chart.js/auto';

const BarChart = ({ shipments }) => {
    const chartRef = React.useRef(null);

    useEffect(() => {
        const data = {
            verified: [12, 19, 15, 25, 22, 30, 26],
            disputed: [1, 0, 2, 1, 0, 1, 0],
        };

        const chartInstance = new Chart(chartRef.current, {
            type: 'bar',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [
                    { label: 'Verified', data: data.verified, backgroundColor: 'rgba(52, 211, 153, 0.7)', borderColor: 'rgba(5, 150, 105, 1)', borderWidth: 1, borderRadius: 4, },
                    { label: 'Disputed', data: data.disputed, backgroundColor: 'rgba(239, 68, 68, 0.7)', borderColor: 'rgba(185, 28, 28, 1)', borderWidth: 1, borderRadius: 4, }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: { beginAtZero: true, ticks: { stepSize: 5 } }
                },
                plugins: {
                    legend: { position: 'top' }
                }
            }
        });
        return () => chartInstance.destroy();
    }, [shipments]);

    return <div className="chart-container"><canvas ref={chartRef}></canvas></div>;
};

export default BarChart;