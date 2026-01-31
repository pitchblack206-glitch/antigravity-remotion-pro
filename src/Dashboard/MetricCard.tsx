import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

interface MetricCardProps {
    title: string;
    value: string;
    delay?: number;
}

export const MetricCard: React.FC<MetricCardProps> = ({ title, value, delay = 0 }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const anim = spring({
        frame: frame - delay,
        fps,
        config: {
            damping: 12,
        },
    });

    const opacity = interpolate(anim, [0, 1], [0, 1]);
    const scale = interpolate(anim, [0, 1], [0.8, 1]);
    const translateY = interpolate(anim, [0, 1], [20, 0]);

    return (
        <div
            className="bg-brand-surface p-4 rounded-xl border border-white/10 shadow-xl"
            style={{
                opacity,
                transform: `scale(${scale}) translateY(${translateY}px)`,
            }}
        >
            <h3 className="text-white/60 text-sm font-medium uppercase tracking-wider mb-1">
                {title}
            </h3>
            <div className="text-brand-text text-3xl font-bold font-mono">
                {value}
            </div>
        </div>
    );
};
