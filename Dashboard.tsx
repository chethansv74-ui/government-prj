import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Volume2, RefreshCw, BarChart3 } from "lucide-react";
import { Users, IndianRupee, Building2 } from "lucide-react";
import { getDistrictData } from "@/data/mockData";
import { HealthScoreCard } from "@/components/HealthScoreCard";
import { MetricCard } from "@/components/MetricCard";
import { TrendChart } from "@/components/TrendChart";
import { toast } from "sonner";

const Dashboard = () => {
  const { district } = useParams<{ district: string }>();
  const navigate = useNavigate();
  const data = getDistrictData(district || "Udupi");

  const handleHearSummary = () => {
    if ('speechSynthesis' in window) {
      const text = `District ${data.district} performance summary. Health score is ${data.health_score} out of 100. 
        Total workers employed: ${data.workers.toLocaleString('en-IN')}. 
        Total wages paid: Rupees ${(data.wages / 100000).toFixed(2)} lakhs. 
        Works completed: ${data.works_completed}. 
        The district is performing ${data.health_score >= 80 ? 'excellently' : data.health_score >= 60 ? 'well' : 'below expectations'}.`;
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-IN';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
      toast.success("Playing audio summary");
    } else {
      toast.error("Text-to-speech is not supported in your browser");
    }
  };

  const handleRefresh = () => {
    toast.success("Data refreshed successfully");
    window.location.reload();
  };

  const formatCurrency = (amount: number) => {
    return `₹${(amount / 100000).toFixed(2)}L`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4 py-6 max-w-6xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-1">
              {data.district}, {data.state}
            </h1>
            <p className="text-muted-foreground">Performance Report - {data.month}</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleRefresh} className="border-2">
              <RefreshCw className="mr-2 h-4 w-4" />
              Refresh
            </Button>
            <Button variant="outline" onClick={() => navigate("/")} className="border-2">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
          </div>
        </div>

        {/* Health Score */}
        <div className="mb-6">
          <HealthScoreCard score={data.health_score} />
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <MetricCard
            title="Workers Employed"
            value={data.workers}
            icon={Users}
            previousValue={data.previousMonth.workers}
          />
          <MetricCard
            title="Wages Paid"
            value={data.wages}
            icon={IndianRupee}
            previousValue={data.previousMonth.wages}
            formatValue={formatCurrency}
          />
          <MetricCard
            title="Works Completed"
            value={data.works_completed}
            icon={Building2}
            previousValue={data.previousMonth.works_completed}
          />
        </div>

        {/* Trend Chart */}
        <div className="mb-6">
          <TrendChart data={data.trend} />
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Button 
            onClick={handleHearSummary}
            size="lg"
            className="h-16 text-lg font-semibold bg-accent hover:bg-accent/90"
          >
            <Volume2 className="mr-2 h-6 w-6" />
            🔊 Hear Summary
          </Button>
          <Button 
            onClick={() => navigate(`/comparison/${district}`)}
            size="lg"
            variant="outline"
            className="h-16 text-lg font-semibold border-2"
          >
            <BarChart3 className="mr-2 h-6 w-6" />
            Compare Districts
          </Button>
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center space-y-2 text-sm text-muted-foreground">
          <p>Compared to Last Month: {data.workers > data.previousMonth.workers ? '↑' : '↓'} Trending</p>
          <p className="text-xs">Data Source: data.gov.in • Updated Daily</p>
        </footer>
      </div>
    </div>
  );
};

export default Dashboard;
