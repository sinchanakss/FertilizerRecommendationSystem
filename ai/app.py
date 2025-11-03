from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route("/recommend", methods=["POST"])
def recommend():
    data = request.get_json()
    crop = data.get("crop")
    soil = data.get("soil")
    temperature = data.get("temperature")

    # --- AI-like rule-based fertilizer logic ---
    recommendation = ""
    fertilizers = []

    if crop == "Rice":
        if soil == "Clay":
            if temperature >= 30:
                fertilizers = ["Urea (46% N)", "Diammonium Phosphate (DAP)"]
                recommendation = "Boosts nitrogen and phosphorus uptake in clay soil."
            else:
                fertilizers = ["Ammonium Sulphate", "Super Phosphate"]
                recommendation = "Enhances nitrogen availability at moderate temperatures."
        elif soil == "Loamy":
            fertilizers = ["NPK 20-20-0", "Compost"]
            recommendation = "Ensures balanced nutrient supply and soil health."

    elif crop == "Wheat":
        if soil == "Loamy":
            fertilizers = ["NPK 20-20-0", "Urea"]
            recommendation = "Supports strong growth and better grain filling."
        elif soil == "Black":
            fertilizers = ["MOP (Muriate of Potash)", "DAP"]
            recommendation = "Improves yield and protein content in grains."

    elif crop == "Sugarcane":
        fertilizers = ["Potash (K₂O)", "Ammonium Sulphate"]
        recommendation = "Enhances sugar content and root development."

    elif crop == "Maize":
        if soil == "Sandy":
            fertilizers = ["NPK 15-15-15", "Vermicompost"]
            recommendation = "Improves soil structure and balanced nutrition."
        else:
            fertilizers = ["Urea", "Single Super Phosphate (SSP)"]
            recommendation = "Promotes early vegetative growth."

    elif crop == "Cotton":
        fertilizers = ["DAP", "Organic Manure", "NPK 12-32-16"]
        recommendation = "Improves fiber quality and flowering."

    elif crop == "Pulses":
        fertilizers = ["Rhizobium Biofertilizer", "Compost"]
        recommendation = "Improves nitrogen fixation and soil fertility."

    elif crop == "Millet":
        fertilizers = ["NPK 17-17-17", "Farmyard Manure (FYM)"]
        recommendation = "Enhances drought tolerance and soil nutrition."

    else:
        fertilizers = ["Balanced NPK (19-19-19)"]
        recommendation = "General purpose fertilizer for most crops and soils."

    return jsonify({
        "crop": crop,
        "soil": soil,
        "temperature": temperature,
        "fertilizers": fertilizers,
        "recommendation": recommendation
    })


if __name__ == "__main__":
    app.run(debug=True)
