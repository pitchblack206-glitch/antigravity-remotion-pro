import React from 'react';
import { MetricCard } from './MetricCard';
import { Chart } from './Chart';
import { useMetrics } from './useMetrics';

export const DashboardLayout: React.FC = () => {
    const metrics = useMetrics();

    return (
        <div className="w-full h-full p-8 flex flex-col gap-8">
            <header className="flex justify-between items-center">
                <div>
                    <h1 className="text-4xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-secondary">
                        REMOTION PRO
                    </h1>
                    <p className="text-white/40 text-sm font-medium">Real-time Performance Visualization</p>
                </div>
                <div className="px-4 py-2 bg-white/5 rounded-full border border-white/10 text-xs font-mono text-white/60">
                    SYSTEM_STATUS: OK
                </div>
            </header>

            <div className="grid grid-cols-3 gap-6">
                <MetricCard title="Total Views" value={metrics.totalViews} delay={10} />
                <MetricCard title="Avg Duration" value={metrics.avgDuration} delay={20} />
                <MetricCard title="Conversion" value={metrics.conversion} delay={30} />
            </div>

            <div className="flex-1">
                <Chart data={metrics.chartData} delay={40} />
            </div>

            <footer className="text-white/20 text-[10px] font-mono tracking-widest text-center mt-auto">
                GEN_UUID: 6C2C231C-AF37-4D72-AD1F-CD18F358ACA7
            </footer>
        </div>
    );
};
