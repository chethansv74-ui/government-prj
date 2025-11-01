import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Globe, Heart } from "lucide-react";
import { toast } from "sonner";

const About = () => {
  const navigate = useNavigate();

  const handleLanguageChange = (language: string) => {
    toast.success(`Language changed to ${language}`);
    // In production, this would change the app language
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4 py-6 max-w-3xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">
            About MGNREGA
          </h1>
          <Button variant="outline" onClick={() => navigate("/")} className="border-2">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
        </div>

        {/* What is MGNREGA */}
        <Card className="border-2 mb-6">
          <CardContent className="p-8 space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-4 text-primary">
                What is MGNREGA?
              </h2>
              <p className="text-lg text-foreground leading-relaxed mb-4">
                The Mahatma Gandhi National Rural Employment Guarantee Act (MGNREGA) provides rural employment and wage security to millions of Indians across the country.
              </p>
              <p className="text-lg text-foreground leading-relaxed">
                This app helps citizens track how their district is performing in implementing MGNREGA schemes and delivering benefits to workers.
              </p>
            </div>

            <div className="border-t pt-6">
              <h3 className="text-xl font-semibold mb-3 text-foreground">Key Benefits</h3>
              <ul className="space-y-3 text-foreground">
                <li className="flex items-start gap-3">
                  <span className="text-success text-xl">✓</span>
                  <span>Guaranteed 100 days of wage employment per year</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-success text-xl">✓</span>
                  <span>Legal right to demand work</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-success text-xl">✓</span>
                  <span>Equal wages for men and women</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-success text-xl">✓</span>
                  <span>Creation of durable rural assets</span>
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Language Selection */}
        <Card className="border-2 mb-6">
          <CardContent className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <Globe className="h-5 w-5 text-primary" />
              <h3 className="text-xl font-semibold text-foreground">Select Language</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <Button 
                variant="outline" 
                className="h-14 text-base border-2"
                onClick={() => handleLanguageChange("English")}
              >
                English
              </Button>
              <Button 
                variant="outline" 
                className="h-14 text-base border-2"
                onClick={() => handleLanguageChange("हिंदी")}
              >
                हिंदी (Hindi)
              </Button>
              <Button 
                variant="outline" 
                className="h-14 text-base border-2"
                onClick={() => handleLanguageChange("ಕನ್ನಡ")}
              >
                ಕನ್ನಡ (Kannada)
              </Button>
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              More languages coming soon: Tamil, Telugu, Malayalam, Bengali, Marathi
            </p>
          </CardContent>
        </Card>

        {/* App Information */}
        <Card className="border-2 bg-primary/5">
          <CardContent className="p-6 space-y-4">
            <h3 className="text-xl font-semibold text-foreground">About This App</h3>
            <div className="space-y-2 text-foreground">
              <p className="flex items-center gap-2">
                <span className="font-semibold">Data Source:</span> 
                <span className="text-muted-foreground">data.gov.in</span>
              </p>
              <p className="flex items-center gap-2">
                <span className="font-semibold">Update Frequency:</span> 
                <span className="text-muted-foreground">Daily (cached for offline use)</span>
              </p>
              <p className="flex items-center gap-2">
                <span className="font-semibold">Features:</span> 
                <span className="text-muted-foreground">District tracking, audio summaries, offline support</span>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <footer className="mt-12 text-center space-y-3 pb-8">
          <div className="flex items-center justify-center gap-2 text-lg text-foreground">
            <span>Made with</span>
            <Heart className="h-5 w-5 text-destructive fill-destructive" />
            <span>for Rural India</span>
          </div>
          <p className="text-sm text-muted-foreground">Data refreshed daily — cached for offline use</p>
          <p className="text-sm text-muted-foreground font-medium">Prototype by Chethan Kumar V</p>
        </footer>
      </div>
    </div>
  );
};

export default About;
