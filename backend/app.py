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
# LOAD DATASET FOR FEATURE ORDER
# =========================
df_ref = pd.read_csv("dataset.csv")
model_columns = df_ref.drop("Result", axis=1).columns


# =========================
# FEATURE EXTRACTION
# =========================
def extract_features(url):

    parsed = urlparse(url)
    hostname = parsed.netloc.lower()
    full_url = url.lower()

    f = {}

    # basic structural features
    f["having_IPhaving_IP_Address"] = 0 if re.search(r'(\d{1,3}\.){3}\d{1,3}', hostname) else 1

    if len(full_url) < 54:
        f["URLURL_Length"] = 1
    elif len(full_url) <= 75:
        f["URLURL_Length"] = 0
    else:
        f["URLURL_Length"] = -1

    f["Shortining_Service"] = 0 if re.search(r"bit\.ly|tinyurl|goo\.gl|t\.co", full_url) else 1
    f["having_At_Symbol"] = 0 if "@" in full_url else 1
    f["double_slash_redirecting"] = 0 if full_url.count("//") > 1 else 1
    f["Prefix_Suffix"] = 0 if "-" in hostname else 1
    f["having_Sub_Domain"] = 0 if hostname.count('.') > 3 else 1
    f["SSLfinal_State"] = 1 if parsed.scheme == "https" else 0

    # risk score logic
    suspicious_words = ["login","verify","secure","update","bank","account","confirm"]
    risk = 0

    if re.search(r'(\d{1,3}\.){3}\d{1,3}', hostname):
        risk += 3
    if hostname.count('.') > 4:
        risk += 2
    if "-" in hostname:
        risk += 1
    if any(w in full_url for w in suspicious_words):
        risk += 2
    if len(full_url) > 75:
        risk += 1
    if parsed.scheme != "https":
        risk += 1

    # trust signals
    if risk >= 3:
        f["Domain_registeration_length"] = 0
        f["DNSRecord"] = 0
        f["web_traffic"] = 0
        f["Page_Rank"] = 0
        f["Google_Index"] = 0
        f["Abnormal_URL"] = 0
        f["Links_pointing_to_page"] = 0
        f["age_of_domain"] = 0
    else:
        f["Domain_registeration_length"] = 1
        f["DNSRecord"] = 1
        f["web_traffic"] = 1
        f["Page_Rank"] = 1
        f["Google_Index"] = 1
        f["Abnormal_URL"] = 1
        f["Links_pointing_to_page"] = 1
        f["age_of_domain"] = 1

    # remaining defaults
    f["Favicon"] = 1
    f["port"] = 1
    f["HTTPS_token"] = 0 if "https" in hostname else 1
    f["Request_URL"] = 1
    f["URL_of_Anchor"] = 1
    f["Links_in_tags"] = 1
    f["SFH"] = 1
    f["Submitting_to_email"] = 0 if "mailto:" in full_url else 1
    f["Redirect"] = 1
    f["on_mouseover"] = 1
    f["RightClick"] = 1
    f["popUpWidnow"] = 1
    f["Iframe"] = 1
    f["Statistical_report"] = 1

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
    url_lower = url.lower()

    features = extract_features(url)

    pred = model.predict(features)[0]
    prob = model.predict_proba(features)[0][pred]

    # ⭐ STRONG RULE ENGINE
    if re.search(r'(\d{1,3}\.){3}\d{1,3}', url_lower):
        result = "Phishing"

    elif any(short in url_lower for short in ["bit.ly","tinyurl","goo.gl","t.co"]):
        result = "Phishing"

    elif url_lower.count(".") > 4:
        result = "Phishing"

    elif re.search(r"(login|verify|secure|update|bank|confirm|account)", url_lower) and "-" in url_lower:
        result = "Phishing"

    elif re.search(r"(google|paypal|amazon|facebook|microsoft|netflix)", url_lower) and ".com." in url_lower:
        result = "Phishing"

    else:
        result = "Phishing" if pred == 0 else "Legitimate"

    return jsonify({
        "prediction": result,
        "confidence": float(prob)
    })


if __name__ == "__main__":
    app.run(debug=True)