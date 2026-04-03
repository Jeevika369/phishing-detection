# from flask import Flask, request, jsonify
# from flask_cors import CORS
# import joblib
# import pandas as pd
# import re
# from urllib.parse import urlparse

# app = Flask(__name__)
# CORS(app)

# # =========================
# # LOAD MODEL
# # =========================
# model = joblib.load("best_phishing_model1.pkl")

# # =========================
# # LOAD DATASET FOR FEATURE ORDER
# # =========================
# df_ref = pd.read_csv("dataset.csv")
# model_columns = df_ref.drop("Result", axis=1).columns


# # =========================
# # FEATURE EXTRACTION
# # =========================
# def extract_features(url):

#     parsed = urlparse(url)
#     hostname = parsed.netloc.lower()
#     full_url = url.lower()

#     f = {}

#     # basic structural features
#     f["having_IPhaving_IP_Address"] = 0 if re.search(r'(\d{1,3}\.){3}\d{1,3}', hostname) else 1

#     if len(full_url) < 54:
#         f["URLURL_Length"] = 1
#     elif len(full_url) <= 75:
#         f["URLURL_Length"] = 0
#     else:
#         f["URLURL_Length"] = -1

#     f["Shortining_Service"] = 0 if re.search(r"bit\.ly|tinyurl|goo\.gl|t\.co", full_url) else 1
#     f["having_At_Symbol"] = 0 if "@" in full_url else 1
#     f["double_slash_redirecting"] = 0 if full_url.count("//") > 1 else 1
#     f["Prefix_Suffix"] = 0 if "-" in hostname else 1
#     f["having_Sub_Domain"] = 0 if hostname.count('.') > 3 else 1
#     f["SSLfinal_State"] = 1 if parsed.scheme == "https" else 0

#     # risk score logic
#     suspicious_words = ["login","verify","secure","update","bank","account","confirm"]
#     risk = 0

#     if re.search(r'(\d{1,3}\.){3}\d{1,3}', hostname):
#         risk += 3
#     if hostname.count('.') > 4:
#         risk += 2
#     if "-" in hostname:
#         risk += 1
#     if any(w in full_url for w in suspicious_words):
#         risk += 2
#     if len(full_url) > 75:
#         risk += 1
#     if parsed.scheme != "https":
#         risk += 1

#     # trust signals
#     if risk >= 3:
#         f["Domain_registeration_length"] = 0
#         f["DNSRecord"] = 0
#         f["web_traffic"] = 0
#         f["Page_Rank"] = 0
#         f["Google_Index"] = 0
#         f["Abnormal_URL"] = 0
#         f["Links_pointing_to_page"] = 0
#         f["age_of_domain"] = 0
#     else:
#         f["Domain_registeration_length"] = 1
#         f["DNSRecord"] = 1
#         f["web_traffic"] = 1
#         f["Page_Rank"] = 1
#         f["Google_Index"] = 1
#         f["Abnormal_URL"] = 1
#         f["Links_pointing_to_page"] = 1
#         f["age_of_domain"] = 1

#     # remaining defaults
#     f["Favicon"] = 1
#     f["port"] = 1
#     f["HTTPS_token"] = 0 if "https" in hostname else 1
#     f["Request_URL"] = 1
#     f["URL_of_Anchor"] = 1
#     f["Links_in_tags"] = 1
#     f["SFH"] = 1
#     f["Submitting_to_email"] = 0 if "mailto:" in full_url else 1
#     f["Redirect"] = 1
#     f["on_mouseover"] = 1
#     f["RightClick"] = 1
#     f["popUpWidnow"] = 1
#     f["Iframe"] = 1
#     f["Statistical_report"] = 1

#     df_feat = pd.DataFrame([f])
#     df_feat = df_feat.reindex(columns=model_columns, fill_value=0)

#     return df_feat


# # =========================
# # PREDICTION ROUTE
# # =========================
# @app.route("/predict", methods=["POST"])
# def predict():

#     data = request.json
#     url = data.get("url")
#     url_lower = url.lower()

#     features = extract_features(url)

#     pred = model.predict(features)[0]
#     prob = model.predict_proba(features)[0][pred]

#     # ⭐ STRONG RULE ENGINE
#     if re.search(r'(\d{1,3}\.){3}\d{1,3}', url_lower):
#         result = "Phishing"

#     elif any(short in url_lower for short in ["bit.ly","tinyurl","goo.gl","t.co"]):
#         result = "Phishing"

#     elif url_lower.count(".") > 4:
#         result = "Phishing"

#     elif re.search(r"(login|verify|secure|update|bank|confirm|account)", url_lower) and "-" in url_lower:
#         result = "Phishing"

#     elif re.search(r"(google|paypal|amazon|facebook|microsoft|netflix)", url_lower) and ".com." in url_lower:
#         result = "Phishing"

#     else:
#         result = "Phishing" if pred == 0 else "Legitimate"

#     return jsonify({
#         "prediction": result,
#         "confidence": float(prob)
#     })


# if __name__ == "__main__":
#     app.run(debug=True)





# -----2nd------

# from flask import Flask, request, jsonify
# from flask_cors import CORS
# import joblib
# import pandas as pd
# import re
# from urllib.parse import urlparse

# app = Flask(__name__)
# CORS(app)

# # =========================
# # LOAD MODEL
# # =========================
# model = joblib.load("best_phishing_model1.pkl")

# # =========================
# # LOAD DATASET FOR FEATURE ORDER
# # =========================
# df_ref = pd.read_csv("dataset.csv")
# model_columns = df_ref.drop("Result", axis=1).columns


# # =========================
# # SIMPLE SIMILARITY CHECK
# # =========================
# def is_typosquatting(domain):
#     brands = ["google", "amazon", "paypal", "facebook", "microsoft", "netflix"]

#     # normalize tricks
#     replacements = {
#         "0": "o",
#         "1": "l",
#         "3": "e",
#         "@": "a"
#     }

#     normalized = domain
#     for k, v in replacements.items():
#         normalized = normalized.replace(k, v)

#     for brand in brands:
#         if brand in normalized:
#             # exact match safe
#             if brand in domain:
#                 return False
#             return True

#         # allow 1 char variation (simple)
#         for i in range(len(brand)):
#             temp = brand[:i] + brand[i+1:]
#             if temp in normalized:
#                 return True

#     return False


# # =========================
# # FEATURE EXTRACTION
# # =========================
# def extract_features(url):

#     parsed = urlparse(url)
#     hostname = parsed.netloc.lower()
#     full_url = url.lower()

#     f = {}

#     f["having_IPhaving_IP_Address"] = 0 if re.search(r'(\d{1,3}\.){3}\d{1,3}', hostname) else 1

#     if len(full_url) < 54:
#         f["URLURL_Length"] = 1
#     elif len(full_url) <= 75:
#         f["URLURL_Length"] = 0
#     else:
#         f["URLURL_Length"] = -1

#     f["Shortining_Service"] = 0 if re.search(r"bit\.ly|tinyurl|goo\.gl|t\.co", full_url) else 1
#     f["having_At_Symbol"] = 0 if "@" in full_url else 1
#     f["double_slash_redirecting"] = 0 if full_url.count("//") > 1 else 1
#     f["Prefix_Suffix"] = 0 if "-" in hostname else 1
#     f["having_Sub_Domain"] = 0 if hostname.count('.') > 3 else 1
#     f["SSLfinal_State"] = 1 if parsed.scheme == "https" else 0

#     suspicious_words = ["login","verify","secure","update","bank","account","confirm"]

#     risk = 0
#     if re.search(r'(\d{1,3}\.){3}\d{1,3}', hostname):
#         risk += 3
#     if hostname.count('.') > 4:
#         risk += 2
#     if "-" in hostname:
#         risk += 1
#     if any(w in full_url for w in suspicious_words):
#         risk += 2
#     if len(full_url) > 75:
#         risk += 1
#     if parsed.scheme != "https":
#         risk += 1

#     if risk >= 3:
#         f["Domain_registeration_length"] = 0
#         f["DNSRecord"] = 0
#         f["web_traffic"] = 0
#         f["Page_Rank"] = 0
#         f["Google_Index"] = 0
#         f["Abnormal_URL"] = 0
#         f["Links_pointing_to_page"] = 0
#         f["age_of_domain"] = 0
#     else:
#         f["Domain_registeration_length"] = 1
#         f["DNSRecord"] = 1
#         f["web_traffic"] = 1
#         f["Page_Rank"] = 1
#         f["Google_Index"] = 1
#         f["Abnormal_URL"] = 1
#         f["Links_pointing_to_page"] = 1
#         f["age_of_domain"] = 1

#     # defaults
#     f["Favicon"] = 1
#     f["port"] = 1
#     f["HTTPS_token"] = 0 if "https" in hostname else 1
#     f["Request_URL"] = 1
#     f["URL_of_Anchor"] = 1
#     f["Links_in_tags"] = 1
#     f["SFH"] = 1
#     f["Submitting_to_email"] = 0 if "mailto:" in full_url else 1
#     f["Redirect"] = 1
#     f["on_mouseover"] = 1
#     f["RightClick"] = 1
#     f["popUpWidnow"] = 1
#     f["Iframe"] = 1
#     f["Statistical_report"] = 1

#     df_feat = pd.DataFrame([f])
#     df_feat = df_feat.reindex(columns=model_columns, fill_value=0)

#     return df_feat


# # =========================
# # PREDICTION
# # =========================
# @app.route("/predict", methods=["POST"])
# def predict():

#     data = request.json
#     url = data.get("url")
#     url_lower = url.lower()
#     hostname = urlparse(url).netloc.lower()

#     features = extract_features(url)

#     pred = model.predict(features)[0]
#     prob = model.predict_proba(features)[0][pred]

#     # ⭐ FINAL HYBRID LOGIC
#     if re.search(r'(\d{1,3}\.){3}\d{1,3}', url_lower):
#         result = "Phishing"

#     elif any(s in url_lower for s in ["bit.ly","tinyurl","goo.gl","t.co"]):
#         result = "Phishing"

#     elif is_typosquatting(hostname):
#         result = "Phishing"

#     elif url_lower.count(".") > 4:
#         result = "Phishing"

#     elif re.search(r"(login|verify|secure|update|bank|confirm|account)", url_lower) and "-" in url_lower:
#         result = "Phishing"

#     elif re.search(r"(google|paypal|amazon|facebook|microsoft)", url_lower) and ".com." in url_lower:
#         result = "Phishing"

#     else:
#         result = "Phishing" if pred == 0 else "Legitimate"

#     return jsonify({
#         "prediction": result,
#         "confidence": float(prob)
#     })


# if __name__ == "__main__":
#     app.run(debug=True)




# -----3rd--------
# from flask import Flask, request, jsonify
# from flask_cors import CORS
# import joblib
# import pandas as pd
# import re
# from urllib.parse import urlparse

# app = Flask(__name__)
# CORS(app)

# # =========================
# # LOAD MODEL
# # =========================
# model = joblib.load("best_phishing_model1.pkl")

# # =========================
# # LOAD DATASET FOR FEATURE ORDER
# # =========================
# df_ref = pd.read_csv("dataset.csv")
# model_columns = df_ref.drop("Result", axis=1).columns


# # =========================
# # BRAND LIST (100+)
# # =========================
# brands = [
# "google","amazon","microsoft","apple","facebook","instagram","whatsapp","twitter","linkedin","netflix",
# "youtube","gmail","outlook","yahoo","icloud","adobe","zoom","skype","dropbox","github",
# "flipkart","snapdeal","ebay","alibaba","shopify","etsy","walmart","target","bestbuy","ajio",
# "myntra","meesho","nykaa","bigbasket","grofers",
# "paypal","paytm","phonepe","gpay","googlepay","bhim","rupay","visa","mastercard","stripe",
# "razorpay","cashapp","westernunion","wise",
# "sbi","hdfc","icici","axisbank","kotak","yesbank","indusind","pnb","bankofbaroda","canarabank",
# "unionbank","idfc","rblbank","federalbank","bandhanbank",
# "chase","citibank","hsbc","barclays","wellsfargo","bankofamerica","dbs","standardchartered",
# "spotify","hotstar","primevideo","disney","hulu","sonyliv","zee5","voot",
# "makemytrip","goibibo","booking","airbnb","expedia","yatra","oyo",
# "jio","airtel","vodafone","idea","verizon","att","tmobile",
# "coursera","udemy","byjus","unacademy","edx","khanacademy",
# "ola","uber","zomato","swiggy","delhivery","dhl","fedex","bluedart","irctc"
# ]


# # =========================
# # TYPOSQUATTING DETECTION
# # =========================
# def is_typosquatting(domain):

#     replacements = str.maketrans({
#         "0": "o",
#         "1": "l",
#         "3": "e",
#         "@": "a",
#         "$": "s",
#         "5": "s"
#     })

#     normalized = domain.translate(replacements)

#     for brand in brands:

#         if brand in domain:
#             continue

#         if brand in normalized:
#             return True

#         # remove repeated characters
#         simplified = re.sub(r'(.)\1+', r'\1', normalized)
#         if simplified == brand:
#             return True

#         # one character missing
#         for i in range(len(brand)):
#             if brand[:i] + brand[i+1:] in normalized:
#                 return True

#     return False


# # =========================
# # GENERAL SUSPICIOUS CHECK
# # =========================
# def is_suspicious_general(url, hostname):

#     keywords = ["login","verify","secure","update","bank","account","signin"]

#     if hostname.count(".") > 3:
#         return True

#     if any(k in url for k in keywords):
#         if not any(b in url for b in brands):
#             return True

#     if len(hostname) > 30:
#         return True

#     return False


# # =========================
# # FEATURE EXTRACTION
# # =========================
# def extract_features(url):

#     parsed = urlparse(url)
#     hostname = parsed.netloc.lower()
#     full_url = url.lower()

#     f = {}

#     f["having_IPhaving_IP_Address"] = 0 if re.search(r'(\d{1,3}\.){3}\d{1,3}', hostname) else 1

#     if len(full_url) < 54:
#         f["URLURL_Length"] = 1
#     elif len(full_url) <= 75:
#         f["URLURL_Length"] = 0
#     else:
#         f["URLURL_Length"] = -1

#     f["Shortining_Service"] = 0 if re.search(r"bit\.ly|tinyurl|goo\.gl|t\.co", full_url) else 1
#     f["having_At_Symbol"] = 0 if "@" in full_url else 1
#     f["double_slash_redirecting"] = 0 if full_url.count("//") > 1 else 1
#     f["Prefix_Suffix"] = 0 if "-" in hostname else 1
#     f["having_Sub_Domain"] = 0 if hostname.count('.') > 3 else 1
#     f["SSLfinal_State"] = 1 if parsed.scheme == "https" else 0

#     suspicious_words = ["login","verify","secure","update","bank","account","confirm"]

#     risk = 0
#     if re.search(r'(\d{1,3}\.){3}\d{1,3}', hostname):
#         risk += 3
#     if hostname.count('.') > 4:
#         risk += 2
#     if "-" in hostname:
#         risk += 1
#     if any(w in full_url for w in suspicious_words):
#         risk += 2
#     if len(full_url) > 75:
#         risk += 1
#     if parsed.scheme != "https":
#         risk += 1

#     if risk >= 3:
#         f["Domain_registeration_length"] = 0
#         f["DNSRecord"] = 0
#         f["web_traffic"] = 0
#         f["Page_Rank"] = 0
#         f["Google_Index"] = 0
#         f["Abnormal_URL"] = 0
#         f["Links_pointing_to_page"] = 0
#         f["age_of_domain"] = 0
#     else:
#         f["Domain_registeration_length"] = 1
#         f["DNSRecord"] = 1
#         f["web_traffic"] = 1
#         f["Page_Rank"] = 1
#         f["Google_Index"] = 1
#         f["Abnormal_URL"] = 1
#         f["Links_pointing_to_page"] = 1
#         f["age_of_domain"] = 1

#     f["Favicon"] = 1
#     f["port"] = 1
#     f["HTTPS_token"] = 0 if "https" in hostname else 1
#     f["Request_URL"] = 1
#     f["URL_of_Anchor"] = 1
#     f["Links_in_tags"] = 1
#     f["SFH"] = 1
#     f["Submitting_to_email"] = 0 if "mailto:" in full_url else 1
#     f["Redirect"] = 1
#     f["on_mouseover"] = 1
#     f["RightClick"] = 1
#     f["popUpWidnow"] = 1
#     f["Iframe"] = 1
#     f["Statistical_report"] = 1

#     df_feat = pd.DataFrame([f])
#     df_feat = df_feat.reindex(columns=model_columns, fill_value=0)

#     return df_feat


# # =========================
# # PREDICTION ROUTE
# # =========================
# @app.route("/predict", methods=["POST"])
# def predict():

#     data = request.json
#     url = data.get("url")
#     url_lower = url.lower()
#     hostname = urlparse(url).netloc.lower()

#     features = extract_features(url)

#     pred = model.predict(features)[0]
#     prob = model.predict_proba(features)[0][pred]

#     # FINAL SMART ENGINE
#     if re.search(r'(\d{1,3}\.){3}\d{1,3}', url_lower):
#         result = "Phishing"

#     elif any(s in url_lower for s in ["bit.ly","tinyurl","goo.gl","t.co"]):
#         result = "Phishing"

#     elif is_typosquatting(hostname):
#         result = "Phishing"

#     elif is_suspicious_general(url_lower, hostname):
#         result = "Phishing"

#     elif url_lower.count(".") > 4:
#         result = "Phishing"

#     elif re.search(r"(google|paypal|amazon|facebook|microsoft)", url_lower) and ".com." in url_lower:
#         result = "Phishing"

#     else:
#         result = "Phishing" if pred == 0 else "Legitimate"

#     return jsonify({
#         "prediction": result,
#         "confidence": float(prob)
#     })


# if __name__ == "__main__":
#     app.run(debug=True)



# --------4th------
from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import pandas as pd
import re
from urllib.parse import urlparse

app = Flask(__name__)
CORS(app)

# =========================
# LOAD MODEL
# =========================
model = joblib.load("best_phishing_model1.pkl")

# =========================
# LOAD DATASET
# =========================
df_ref = pd.read_csv("dataset.csv")
model_columns = df_ref.drop("Result", axis=1).columns

# =========================
# TRUSTED ROOT DOMAINS
# =========================
trusted_domains = [
    "google.com","github.com","amazon.com","amazon.in",
    "microsoft.com","linkedin.com","netflix.com",
    "flipkart.com","hdfcbank.com","icicibank.com","sbi.co.in"
]

# =========================
# FULL BRAND LIST (100+)
# =========================
brands = [
"google","amazon","microsoft","apple","facebook","instagram","whatsapp","twitter","linkedin","netflix",
"youtube","gmail","outlook","yahoo","icloud","adobe","zoom","skype","dropbox","github",
"flipkart","snapdeal","ebay","alibaba","shopify","etsy","walmart","target","bestbuy","ajio",
"myntra","meesho","nykaa","bigbasket","grofers",
"paypal","paytm","phonepe","gpay","googlepay","bhim","rupay","visa","mastercard","stripe",
"razorpay","cashapp","westernunion","wise",
"sbi","hdfc","icici","axisbank","kotak","yesbank","indusind","pnb","bankofbaroda","canarabank",
"unionbank","idfc","rblbank","federalbank","bandhanbank",
"chase","citibank","hsbc","barclays","wellsfargo","bankofamerica","dbs","standardchartered",
"spotify","hotstar","primevideo","disney","hulu","sonyliv","zee5","voot",
"makemytrip","goibibo","booking","airbnb","expedia","yatra","oyo",
"jio","airtel","vodafone","idea","verizon","att","tmobile",
"coursera","udemy","byjus","unacademy","edx","khanacademy",
"ola","uber","zomato","swiggy","delhivery","dhl","fedex","bluedart","irctc"
]

# =========================
# GET ROOT DOMAIN
# =========================
def get_root_domain(hostname):
    parts = hostname.split(".")
    if len(parts) >= 2:
        return parts[-2] + "." + parts[-1]
    return hostname

# =========================
# BRAND MISUSE DETECTION
# =========================
def is_brand_misuse(hostname):
    root = get_root_domain(hostname)

    for brand in brands:
        if brand in hostname:
            if brand not in root:
                return True
    return False

# =========================
# TYPOSQUATTING DETECTION
# =========================
def is_typosquatting(domain):
    replacements = str.maketrans({
        "0": "o","1": "l","3": "e","@": "a","$": "s","5": "s"
    })

    normalized = domain.translate(replacements)

    for brand in brands:
        if brand in domain:
            continue
        if brand in normalized:
            return True
    return False

# =========================
# SUSPICIOUS PATTERN CHECK
# =========================
def is_suspicious(hostname):
    keywords = ["login","verify","secure","update","bank","account"]

    if any(k in hostname for k in keywords):
        return True

    if hostname.count(".") > 4:
        return True

    if len(hostname) > 35:
        return True

    return False

# =========================
# FEATURE EXTRACTION
# =========================
def extract_features(url):
    parsed = urlparse(url)
    hostname = parsed.netloc.lower()
    full_url = url.lower()

    f = {}

    f["having_IPhaving_IP_Address"] = 0 if re.search(r'(\d{1,3}\.){3}\d{1,3}', hostname) else 1
    f["URLURL_Length"] = 1 if len(full_url) < 54 else (0 if len(full_url) <= 75 else -1)
    f["Shortining_Service"] = 0 if re.search(r"bit\.ly|tinyurl|goo\.gl|t\.co", full_url) else 1
    f["having_At_Symbol"] = 0 if "@" in full_url else 1
    f["double_slash_redirecting"] = 0 if full_url.count("//") > 1 else 1
    f["Prefix_Suffix"] = 0 if "-" in hostname else 1
    f["having_Sub_Domain"] = 0 if hostname.count('.') > 3 else 1
    f["SSLfinal_State"] = 1 if parsed.scheme == "https" else 0

    # fill missing features safely
    for col in model_columns:
        if col not in f:
            f[col] = 1

    df_feat = pd.DataFrame([f])
    df_feat = df_feat.reindex(columns=model_columns, fill_value=0)

    return df_feat

# =========================
# PREDICTION ROUTE
# =========================
@app.route("/predict", methods=["POST"])
def predict():

    data = request.json
    url = data.get("url")
    hostname = urlparse(url).netloc.lower()

    features = extract_features(url)

    pred = model.predict(features)[0]
    prob = model.predict_proba(features)[0][pred]

    root = get_root_domain(hostname)

    # =========================
    # FINAL DECISION ENGINE
    # =========================

    # 1. Trusted root domain
    if root in trusted_domains:
        result = "Legitimate"

    # 2. IP address
    elif re.search(r'(\d{1,3}\.){3}\d{1,3}', hostname):
        result = "Phishing"

    # 3. Shorteners
    elif any(s in hostname for s in ["bit.ly","tinyurl","goo.gl","t.co"]):
        result = "Phishing"

    # 4. Brand misuse
    elif is_brand_misuse(hostname):
        result = "Phishing"

    # 5. Typosquatting
    elif is_typosquatting(hostname):
        result = "Phishing"

    # 6. Suspicious pattern
    elif is_suspicious(hostname):
        result = "Phishing"

    # 7. ML fallback
    else:
        result = "Phishing" if pred == 0 else "Legitimate"

    return jsonify({
        "prediction": result,
        "confidence": float(prob)
    })

# =========================
# RUN SERVER
# =========================
if __name__ == "__main__":
    app.run(debug=True)