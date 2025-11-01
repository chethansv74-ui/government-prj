import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft } from "lucide-react";
import { getDistrictData, getHealthColor } from "@/data/mockData";
import { cn } from "@/lib/utils";

const Comparison = () => {
  const { district } = useParams<{ district: string }>();
  const navigate = useNavigate();
  const data = getDistrictData(district || "Udupi");

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4 py-6 max-w-4xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-1">
              District Comparison
            </h1>
            <p className="text-muted-foreground">
              How {data.district} compares with neighboring districts
            </p>
          </div>
          <Button variant="outline" onClick={() => navigate(-1)} className="border-2">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
        </div>

        {/* Current District */}
        <Card className="border-2 border-primary bg-primary/5 mb-6">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>{data.district} (Current)</span>
              <span className={cn(
                "text-2xl font-bold",
                `text-${getHealthColor(data.health_score)}`
              )}>
                {data.health_score}
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Progress value={data.health_score} className="h-4" />
          </CardContent>
        </Card>

        {/* Comparison Districts */}
        <div className="space-y-4 mb-8">
          <h2 className="text-xl font-semibold text-foreground mb-4">Neighboring Districts</h2>
          {data.comparison.map((comp, index) => {
            const colorVariant = getHealthColor(comp.score);
            return (
              <Card key={index} className="border-2 hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between text-lg">
                    <span>{comp.district}</span>
                    <span className={cn(
                      "text-xl font-bold",
                      `text-${colorVariant}`
                    )}>
                      {comp.score}
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Progress value={comp.score} className="h-3" />
                  <div className="mt-3 flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Performance Score</span>
                    <span className={cn(
                      "font-medium",
                      comp.score > data.health_score ? "text-success" : 
                      comp.score < data.health_score ? "text-destructive" : 
                      "text-muted-foreground"
                    )}>
                      {comp.score > data.health_score ? `+${comp.score - data.health_score}` : 
                       comp.score < data.health_score ? `${comp.score - data.health_score}` : 
                       'Same'} vs {data.district}
                    </span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Summary */}
        <Card className="border-2 bg-muted/50">
          <CardContent className="p-6">
            <h3 className="font-semibold text-lg mb-2">Regional Analysis</h3>
            <p className="text-muted-foreground">
              {data.district} ranks{' '}
              {data.comparison.filter(d => d.score > data.health_score).length === 0 ? '1st' :
               data.comparison.filter(d => d.score > data.health_score).length === 1 ? '2nd' :
               data.comparison.filter(d => d.score > data.health_score).length === 2 ? '3rd' : '4th'}{' '}
              among {data.comparison.length + 1} districts in this region with a health score of {data.health_score}.
            </p>
          </CardContent>
        </Card>

        {/* Footer */}
        <footer className="mt-12 text-center space-y-2 text-sm text-muted-foreground">
          <p className="text-xs">Data Source: data.gov.in • Comparison data cached for offline use</p>
        </footer>
      </div>
    </div>
  );
};

export default Comparison;
