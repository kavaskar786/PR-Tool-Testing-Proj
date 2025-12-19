import { PRRiskHeatmap } from "@/components/charts";
import { AppLayout } from "@/components/layout";

export default function RiskHeatmapPage() {
  return (
    <AppLayout
      title="PR Risk Heatmap"
      description="Visual matrix showing risk dimensions across pull requests"
    >
      <PRRiskHeatmap />
    </AppLayout>
  );
}
