import { AbsoluteFill } from 'remotion';
import { DashboardLayout } from './Dashboard/Layout';
import './index.css';

export const MyComposition = () => {
  return (
    <AbsoluteFill className="bg-brand-background">
      <DashboardLayout />
    </AbsoluteFill>
  );
};
