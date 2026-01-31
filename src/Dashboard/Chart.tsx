import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';

interface ChartProps {
    data: number[];
    delay?: number;
}

export const Chart: React.FC<ChartProps> = ({ data, delay = 0 }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    return (
        <div
            className="bg-brand-surface p-6 rounded-xl border border-white/10 shadow-xl flex items-end gap-2 h-64"
            role="img"
            aria-label="Data visualization chart"
        >
            {data.map((val, i) => {
                const height = spring({
                    frame: frame - delay - i * 3,
                    fps,
                    config: {
                        stiffness: 100,
                        damping: 20,
                    },
                });

                return (
                    <div
                        key={i}
                        className="flex-1 bg-gradient-to-t from-brand-primary to-brand-secondary rounded-t-lg"
                        style={{
                            height: `${height * val * 100}%`,
                        }}
                    />
                );
            })}
        </div>
    );
};
