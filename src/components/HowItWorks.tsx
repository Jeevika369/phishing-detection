import { Search, Cpu, Shield, FileText } from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      icon: Search,
      title: "Enter URL",
      description: "Paste any suspicious URL into our analyzer to begin the security check.",
    },
    {
      icon: Cpu,
      title: "ML Analysis",
      description: "Our machine learning model extracts and analyzes 15+ security features from the URL.",
    },
    {
      icon: Shield,
      title: "Threat Detection",
      description: "Advanced algorithms identify phishing patterns and calculate risk scores.",
    },
    {
      icon: FileText,
      title: "Get Report",
      description: "Receive a detailed breakdown with actionable insights and safety recommendations.",
    },
  ];

  return (
    <section id="how-it-works" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            How <span className="text-gradient">CyberSafe</span> Works
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our AI-powered system uses exploratory data analysis (EDA) features and 
            machine learning to detect phishing attempts with high accuracy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div 
              key={step.title}
              className="glass rounded-2xl p-6 text-center transition-all hover:scale-105 hover:glow-primary"
            >
              <div className="inline-flex p-4 rounded-xl bg-primary/10 mb-4">
                <step.icon className="w-8 h-8 text-primary" />
              </div>
              <div className="text-sm text-primary font-medium mb-2">Step {index + 1}</div>
              <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
              <p className="text-muted-foreground text-sm">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
