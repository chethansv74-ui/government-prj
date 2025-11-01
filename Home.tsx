import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Search, MapPin, Info } from "lucide-react";
import { statesAndDistricts } from "@/data/mockData";
import { toast } from "sonner";

const Home = () => {
  const navigate = useNavigate();
  const [selectedState, setSelectedState] = useState<string>("");
  const [selectedDistrict, setSelectedDistrict] = useState<string>("");

  const handleAutoDetect = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        () => {
          // Mock auto-detection - set to Udupi
          setSelectedState("Karnataka");
          setSelectedDistrict("Udupi");
          toast.success("Location detected: Udupi, Karnataka");
        },
        () => {
          toast.error("Unable to detect location. Please select manually.");
        }
      );
    } else {
      toast.error("Geolocation is not supported by your browser.");
    }
  };

  const handleViewPerformance = () => {
    if (!selectedState || !selectedDistrict) {
      toast.error("Please select both state and district");
      return;
    }
    navigate(`/dashboard/${selectedDistrict}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <div className="text-center mb-12 space-y-4">
          <div className="inline-block p-3 bg-primary/10 rounded-full mb-4">
            <Search className="h-12 w-12 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">
            MGNREGA District Dashboard
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Track rural employment and development in your district
          </p>
        </div>

        <Card className="border-2 shadow-xl">
          <CardContent className="p-8 space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Select State</label>
                <Select value={selectedState} onValueChange={(value) => {
                  setSelectedState(value);
                  setSelectedDistrict("");
                }}>
                  <SelectTrigger className="h-12 text-base border-2">
                    <SelectValue placeholder="Choose your state" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover">
                    {Object.keys(statesAndDistricts).map((state) => (
                      <SelectItem key={state} value={state} className="text-base">
                        {state}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Select District</label>
                <Select 
                  value={selectedDistrict} 
                  onValueChange={setSelectedDistrict}
                  disabled={!selectedState}
                >
                  <SelectTrigger className="h-12 text-base border-2">
                    <SelectValue placeholder="Choose your district" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover">
                    {selectedState && statesAndDistricts[selectedState as keyof typeof statesAndDistricts]?.map((district) => (
                      <SelectItem key={district} value={district} className="text-base">
                        {district}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <Button 
                onClick={handleViewPerformance}
                size="lg"
                className="w-full h-14 text-lg font-semibold"
              >
                <Search className="mr-2 h-5 w-5" />
                View Performance
              </Button>

              <Button 
                onClick={handleAutoDetect}
                variant="outline"
                size="lg"
                className="w-full h-14 text-lg border-2"
              >
                <MapPin className="mr-2 h-5 w-5" />
                Auto-Detect My Location
              </Button>

              <Button 
                onClick={() => navigate("/about")}
                variant="ghost"
                size="lg"
                className="w-full h-12"
              >
                <Info className="mr-2 h-4 w-4" />
                About MGNREGA
              </Button>
            </div>
          </CardContent>
        </Card>

        <footer className="mt-12 text-center space-y-2 text-sm text-muted-foreground">
          <p>Last updated: October 2025</p>
          <p>Powered by Government Open API</p>
          <p className="text-xs">Data Source: data.gov.in</p>
        </footer>
      </div>
    </div>
  );
};

export default Home;
