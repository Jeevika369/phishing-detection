export interface AnalysisResult {
  prediction: "Safe" | "Phishing";
  confidence: number;
  riskLevel: "Low" | "Medium" | "High";
  explanation: string;
  urlBreakdown: {
    protocol: string;
    domain: string;
    subdomainCount: number;
    path: string;
    hasQueryParams: boolean;
    usesIpAddress: boolean;
  };
  features: {
    name: string;
    description: string;
    status: "Safe" | "Suspicious" | "Risky";
    value: string;
  }[];
  chartData: {
    name: string;
    score: number;
    status: "safe" | "suspicious" | "risky";
  }[];
}

export const analyzeUrl = async (url: string): Promise<AnalysisResult> => {

  console.log("🔥 Calling ML backend...");

  let backend;

  try {
    const res = await fetch("http://127.0.0.1:5000/predict", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ url }),
    });

    backend = await res.json();

    console.log("✅ Backend response:", backend);

  } catch (err) {
    console.error("❌ Backend connection failed:", err);
    alert("Backend not connected. Make sure Flask is running.");
    throw err;
  }

  const isPhishing = backend.prediction === "Phishing";
  const confidence = backend.confidence * 100;

  // ---------- UI VISUAL LOGIC ----------
  const parsedUrl = new URL(url);
  const domain = parsedUrl.hostname;
  const subdomains = domain.split('.').length - 2;
  const isIp = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(domain);
  const hasHttps = parsedUrl.protocol === "https:";

  const getRiskLevel = (): "Low" | "Medium" | "High" => {
    if (confidence < 60) return "Low";
    if (confidence < 85) return "Medium";
    return "High";
  };

  const explanation = isPhishing
    ? "Machine Learning model detected phishing characteristics in this URL."
    : "Machine Learning model predicts this URL is safe and legitimate.";

  const features = [
    {
      name: "HTTPS Protocol",
      description: hasHttps ? "Secure encrypted connection" : "Connection is not encrypted",
      status: hasHttps ? "Safe" : "Risky" as "Safe" | "Suspicious" | "Risky",
      value: hasHttps ? "Yes" : "No",
    },
    {
      name: "Subdomain Count",
      description: subdomains > 2 ? "Too many subdomains detected" : "Normal domain hierarchy",
      status: subdomains > 2 ? "Suspicious" : "Safe" as "Safe" | "Suspicious" | "Risky",
      value: subdomains.toString(),
    },
    {
      name: "IP Address Usage",
      description: isIp ? "URL uses IP instead of domain name" : "Proper domain name used",
      status: isIp ? "Risky" : "Safe" as "Safe" | "Suspicious" | "Risky",
      value: isIp ? "Yes" : "No",
    },
  ];

  const chartData = [
    {
      name: "ML Risk Score",
      score: confidence,
      status: isPhishing ? "risky" : "safe" as "safe" | "suspicious" | "risky",
    },
    {
      name: "HTTPS",
      score: hasHttps ? 10 : 85,
      status: hasHttps ? "safe" : "risky" as "safe" | "suspicious" | "risky",
    },
    {
      name: "Subdomains",
      score: subdomains > 2 ? 60 : 20,
      status: subdomains > 2 ? "suspicious" : "safe" as "safe" | "suspicious" | "risky",
    },
  ];

  return {
    prediction: isPhishing ? "Phishing" : "Safe",
    confidence,
    riskLevel: getRiskLevel(),
    explanation,
    urlBreakdown: {
      protocol: parsedUrl.protocol.replace(":", ""),
      domain,
      subdomainCount: Math.max(0, subdomains),
      path: parsedUrl.pathname,
      hasQueryParams: parsedUrl.search.length > 0,
      usesIpAddress: isIp,
    },
    features,
    chartData,
  };
};