// Mock URL analysis functions - replace with actual API calls to Flask backend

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
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  // Parse URL
  const parsedUrl = new URL(url);
  const domain = parsedUrl.hostname;
  const subdomains = domain.split('.').length - 2;
  const isIp = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(domain);
  const hasHyphen = domain.includes('-');
  const hasAtSymbol = url.includes('@');
  const urlLength = url.length;
  const hasHttps = parsedUrl.protocol === 'https:';
  
  // Calculate risk factors
  let riskScore = 0;
  if (!hasHttps) riskScore += 20;
  if (isIp) riskScore += 30;
  if (subdomains > 2) riskScore += 15;
  if (hasHyphen) riskScore += 10;
  if (hasAtSymbol) riskScore += 25;
  if (urlLength > 75) riskScore += 15;
  if (parsedUrl.search.length > 50) riskScore += 10;

  const isPhishing = riskScore > 40;
  const confidence = isPhishing ? Math.min(95, 60 + riskScore * 0.5) : Math.max(60, 95 - riskScore);

  const getRiskLevel = (): "Low" | "Medium" | "High" => {
    if (riskScore < 20) return "Low";
    if (riskScore < 50) return "Medium";
    return "High";
  };

  const getExplanation = (): string => {
    const issues: string[] = [];
    if (!hasHttps) issues.push("lack of HTTPS encryption");
    if (isIp) issues.push("use of IP address instead of domain");
    if (subdomains > 2) issues.push("excessive subdomains");
    if (hasAtSymbol) issues.push("presence of @ symbol");
    if (urlLength > 75) issues.push("unusually long URL");

    if (issues.length === 0) {
      return "This URL follows standard web conventions and shows no signs of phishing attempts.";
    }
    return `This URL is flagged due to ${issues.join(", ")}.`;
  };

  const features = [
    {
      name: "URL Length",
      description: urlLength > 75 ? "Unusually long URLs can hide malicious content" : "URL length is within normal range",
      status: urlLength > 75 ? "Suspicious" : "Safe" as "Safe" | "Suspicious" | "Risky",
      value: `${urlLength} chars`,
    },
    {
      name: "HTTPS Protocol",
      description: hasHttps ? "Connection is encrypted and secure" : "No encryption - data can be intercepted",
      status: hasHttps ? "Safe" : "Risky" as "Safe" | "Suspicious" | "Risky",
      value: hasHttps ? "Yes" : "No",
    },
    {
      name: "@ Symbol",
      description: hasAtSymbol ? "@ symbol can be used to obscure real destination" : "No deceptive @ symbol found",
      status: hasAtSymbol ? "Risky" : "Safe" as "Safe" | "Suspicious" | "Risky",
      value: hasAtSymbol ? "Present" : "Absent",
    },
    {
      name: "Domain Hyphens",
      description: hasHyphen ? "Hyphens sometimes used in fake domains" : "Clean domain without hyphens",
      status: hasHyphen ? "Suspicious" : "Safe" as "Safe" | "Suspicious" | "Risky",
      value: hasHyphen ? "Yes" : "No",
    },
    {
      name: "Subdomain Count",
      description: subdomains > 2 ? "Many subdomains can indicate phishing" : "Normal subdomain structure",
      status: subdomains > 2 ? "Suspicious" : "Safe" as "Safe" | "Suspicious" | "Risky",
      value: subdomains.toString(),
    },
    {
      name: "IP Address",
      description: isIp ? "Using IP instead of domain name is suspicious" : "Uses proper domain name",
      status: isIp ? "Risky" : "Safe" as "Safe" | "Suspicious" | "Risky",
      value: isIp ? "Yes" : "No",
    },
  ];

  const chartData = [
    { name: "URL Length", score: urlLength > 75 ? 80 : 20, status: urlLength > 75 ? "suspicious" : "safe" as "safe" | "suspicious" | "risky" },
    { name: "HTTPS", score: hasHttps ? 10 : 90, status: hasHttps ? "safe" : "risky" as "safe" | "suspicious" | "risky" },
    { name: "Subdomains", score: subdomains > 2 ? 70 : 15, status: subdomains > 2 ? "suspicious" : "safe" as "safe" | "suspicious" | "risky" },
    { name: "Hyphens", score: hasHyphen ? 50 : 10, status: hasHyphen ? "suspicious" : "safe" as "safe" | "suspicious" | "risky" },
    { name: "IP Usage", score: isIp ? 95 : 5, status: isIp ? "risky" : "safe" as "safe" | "suspicious" | "risky" },
  ];

  return {
    prediction: isPhishing ? "Phishing" : "Safe",
    confidence,
    riskLevel: getRiskLevel(),
    explanation: getExplanation(),
    urlBreakdown: {
      protocol: parsedUrl.protocol.replace(':', ''),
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
