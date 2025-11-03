from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route('/predict', methods=['POST'])
def predict():
    data = request.get_json()
    nitrogen = data['nitrogen']
    phosphorus = data['phosphorus']
    potassium = data['potassium']

    # Very simple AI logic — later can replace with ML model
    if nitrogen < 30:
        fertilizer = "Urea (High Nitrogen)"
    elif phosphorus < 30:
        fertilizer = "DAP (High Phosphorus)"
    elif potassium < 30:
        fertilizer = "MOP (High Potassium)"
    else:
        fertilizer = "NPK 20-20-20 (Balanced Fertilizer)"

    return jsonify({'recommendation': fertilizer})


if __name__ == '__main__':
    app.run(port=5000)
