import { Shield, Github, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer id="about" className="py-12 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Shield className="w-6 h-6 text-primary" />
            <span className="text-xl font-bold text-gradient">CyberSafe</span>
          </div>

          <p className="text-muted-foreground text-sm text-center">
            AI-Powered Phishing Detection • Built with{" "}
            <Heart className="w-4 h-4 inline text-destructive" /> for cybersecurity
          </p>

          <div className="flex items-center gap-4">
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <Github className="w-5 h-5" />
              <span className="text-sm">GitHub</span>
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} CyberSafe. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
