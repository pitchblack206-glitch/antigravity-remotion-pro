import { useEffect, useState } from 'react';
import { continueRender, delayRender } from 'remotion';

export interface Metrics {
    totalViews: string;
    avgDuration: string;
    conversion: string;
    chartData: number[];
}

export const useMetrics = () => {
    const [handle] = useState(() => delayRender('metrics-fetch'));
    const [metrics, setMetrics] = useState<Metrics>({
        totalViews: '0',
        avgDuration: '00:00',
        conversion: '0%',
        chartData: [0, 0, 0, 0, 0, 0, 0],
    });

    useEffect(() => {
        // Simulating a real-time update from a source like Supabase MCP
        const timeout = setTimeout(() => {
            setMetrics({
                totalViews: '142.8K',
                avgDuration: '05:12',
                conversion: '14.2%',
                chartData: [0.5, 0.8, 0.4, 0.9, 0.7, 0.6, 1.0],
            });
            continueRender(handle);
        }, 500);

        return () => clearTimeout(timeout);
    }, [handle]);

    return metrics;
};
