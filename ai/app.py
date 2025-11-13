from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# ----------------------------
# ORGANIC SUGGESTIONS FEATURE
# ----------------------------
def organic_suggestions(crop, soil, climate):
    suggestions = []

    # Soil-based suggestions
    if soil.lower() == "loamy":
        suggestions.append("Add 20–30% compost to improve moisture retention.")
        suggestions.append("Use vermicompost (1–1.5 tons per acre).")
    elif soil.lower() == "sandy":
        suggestions.append("Apply compost + cocopeat to increase water holding capacity.")
        suggestions.append("Use biochar for better nutrient retention.")
    elif soil.lower() == "clay":
        suggestions.append("Use leaf compost to lighten heavy soil.")
        suggestions.append("Mix sand + organic manure to improve drainage.")

    # Climate-based suggestions
    if climate.lower() == "rainy":
        suggestions.append("Use neem cake to prevent fungal infections in wet climate.")
    elif climate.lower() == "dry":
        suggestions.append("Use compost tea to increase moisture absorption.")
    elif climate.lower() == "humid":
        suggestions.append("Use organic antifungal manure (neem cake / turmeric mix).")

    # Crop-based suggestions
    if crop.lower() in ["tomato", "chilli", "brinjal"]:
        suggestions.append("Use bone meal to improve phosphorus levels.")
    if crop.lower() in ["rice", "wheat"]:
        suggestions.append("Add green manure like Sunn hemp before sowing.")
    if crop.lower() in ["banana", "sugarcane"]:
        suggestions.append("Use cow dung manure for continuous nutrient release.")

    return suggestions


# ----------------------------
# FERTILIZER RECOMMENDATION API
# ----------------------------
@app.route("/recommend", methods=["POST"])
def recommend():
    data = request.get_json()

    crop = data["crop"].lower()
    soil = data["soil"].lower()
    climate = data["climate"].lower()
    temp = float(data["temperature"])

    # RULE-BASED AI LOGIC
    if crop == "rice":
        if soil == "clay" and temp > 28:
            recommendation = "Use Urea + DAP for improved nitrogen absorption."
        else:
            recommendation = "Use DAP + Potash."

    elif crop == "wheat":
        if soil == "loam" or soil == "loamy":
            recommendation = "Apply MOP + Single Super Phosphate."
        else:
            recommendation = "Use NPK 20:20:0."

    elif crop == "maize":
        if temp > 30:
            recommendation = "Use NPK 15:15:15 (Maize grade)."
        else:
            recommendation = "Use NPK 10:26:26 starter dose."

    else:
        recommendation = "Apply Balanced NPK fertilizer."

    # GET ORGANIC SUGGESTIONS
    organic = organic_suggestions(crop, soil, climate)

    return jsonify({
        "crop": crop,
        "soil": soil,
        "climate": climate,
        "temperature": temp,
        "recommendation": recommendation,
        "organic_alternatives": organic
    })


# ----------------------------
# RUN FLASK APP
# ----------------------------
if __name__ == "__main__":
    app.run(debug=True)
