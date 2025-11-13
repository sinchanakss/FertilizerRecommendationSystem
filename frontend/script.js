// ----------------------------
// IDEAL SOIL
// ----------------------------
function getIdealSoil(crop) {
    const soil = {
        "rice": "Clay Soil or Clay Loam",
        "wheat": "Loamy Soil or Sandy Loam",
        "maize": "Loamy Soil or Sandy Loam",
        "sugarcane": "Loamy Soil or Black Soil",
        "cotton": "Black Soil or Loamy Soil"
    };
    return soil[crop.toLowerCase()];
}

// ----------------------------
// IDEAL CLIMATE
// ----------------------------
function getIdealClimate(crop) {
    const climate = {
        "rice": "Rainy or Humid Climate",
        "wheat": "Dry or Cool Climate",
        "maize": "Warm or Humid Climate",
        "sugarcane": "Warm, Humid or Rainy Climate",
        "cotton": "Dry and Warm Climate"
    };
    return climate[crop.toLowerCase()];
}

// ----------------------------
// IDEAL TEMPERATURE
// ----------------------------
function getIdealTemperature(crop) {
    const temp = {
        "rice": "20°C – 35°C",
        "wheat": "10°C – 25°C",
        "maize": "18°C – 27°C",
        "sugarcane": "20°C – 38°C",
        "cotton": "20°C – 30°C"
    };
    return temp[crop.toLowerCase()];
}

// ----------------------------
// FERTILIZER FOR EACH GROWTH STAGE
// ----------------------------
function getGrowthStageFertilizer(crop) {
    const stages = {
        "rice": {
            seedling: "Apply 20:20:20 NPK + organic compost",
            vegetative: "Urea + DAP (Nitrogen rich)",
            flowering: "Potash-rich fertilizer (MOP)",
            harvest: "Light organic manure only"
        },
        "wheat": {
            seedling: "DAP + light nitrogen application",
            vegetative: "Urea split dose",
            flowering: "NPK 10:26:26",
            harvest: "No fertilizer needed"
        },
        "maize": {
            seedling: "NPK 10:26:26 starter dose",
            vegetative: "NPK 15:15:15",
            flowering: "Potash-based fertilizer",
            harvest: "Organic compost only"
        },
        "sugarcane": {
            seedling: "Apply FYM + 20:20:20 NPK",
            vegetative: "Urea top dressing",
            flowering: "Potash-rich fertilizer",
            harvest: "No fertilizer required"
        },
        "cotton": {
            seedling: "Apply DAP + light nitrogen",
            vegetative: "NPK 20:20:20",
            flowering: "NPK 12:32:16",
            harvest: "Organic manure"
        }
    };

    return stages[crop.toLowerCase()];
}

// ----------------------------
// SHOW INFO WHEN CROP SELECTED
// ----------------------------
document.getElementById("crop").addEventListener("change", function () {
    const crop = this.value.toLowerCase();
    const infoBox = document.getElementById("cropInfo");
    const stageBox = document.getElementById("growthStages");

    if (!crop) {
        infoBox.style.display = "none";
        stageBox.style.display = "none";
        return;
    }

    // Show ideal conditions
    infoBox.style.display = "block";
    infoBox.innerHTML = `
        <h3>🌱 Ideal Conditions for ${crop.charAt(0).toUpperCase() + crop.slice(1)}</h3>
        <p><b>Soil:</b> ${getIdealSoil(crop)}</p>
        <p><b>Climate:</b> ${getIdealClimate(crop)}</p>
        <p><b>Temperature:</b> ${getIdealTemperature(crop)}</p>
    `;

    // Show fertilizer for each growth stage
    const fert = getGrowthStageFertilizer(crop);
    stageBox.style.display = "block";
    stageBox.innerHTML = `
        <h3>🌾 Fertilizer Recommendations by Growth Stage</h3>
        <p><b>Seedling Stage:</b> ${fert.seedling}</p>
        <p><b>Vegetative Stage:</b> ${fert.vegetative}</p>
        <p><b>Flowering Stage:</b> ${fert.flowering}</p>
        <p><b>Harvest Stage:</b> ${fert.harvest}</p>
    `;
});

// ----------------------------
// THE REST OF YOUR WARNING + BACKEND LOGIC REMAINS SAME
// ----------------------------

// climate suitability
function getClimateSuitability(crop) {
    const climates = {
        "rice": ["rainy", "humid"],
        "wheat": ["dry", "cool"],
        "maize": ["warm", "humid"],
        "sugarcane": ["humid", "rainy", "warm"],
        "cotton": ["dry", "warm"]
    };
    return climates[crop.toLowerCase()] || [];
}

// temperature range
function getTemperatureRange(crop) {
    const ranges = {
        "rice": [20, 35],
        "wheat": [10, 25],
        "maize": [18, 27],
        "cotton": [20, 30],
        "sugarcane": [20, 38]
    };
    return ranges[crop.toLowerCase()] || [0, 100];
}

// main recommendation function (unchanged)
async function getRecommendation() {
    const crop = document.getElementById("crop").value;
    const soil = document.getElementById("soil").value;
    const climate = document.getElementById("climate").value.toLowerCase();
    const temperature = Number(document.getElementById("temperature").value);

    if (!crop || !soil || !climate || !temperature) {
        alert("Please fill all inputs");
        return;
    }

    const suitableClimates = getClimateSuitability(crop);
    if (!suitableClimates.includes(climate)) {
        const warn = document.getElementById("climateWarning");
        warn.style.display = "block";
        warn.innerHTML =
            `⚠ ${crop} does NOT grow well in ${climate} climate.<br>
             Recommended Climate: ${suitableClimates.join(", ")}`;
        return;
    } else {
        document.getElementById("climateWarning").style.display = "none";
    }

    const [minTemp, maxTemp] = getTemperatureRange(crop);
    if (temperature < minTemp || temperature > maxTemp) {
        document.getElementById("result").innerHTML =
            `<h3 style="color:red;">⚠ Temperature Warning:</h3>
             ${crop} cannot grow at ${temperature}°C.<br>
             Ideal Temperature: ${minTemp}°C – ${maxTemp}°C`;
        return;
    }

    try {
        const response = await fetch("http://127.0.0.1:5000/recommend", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ crop, soil, climate, temperature })
        });

        const data = await response.json();

        document.getElementById("result").innerHTML =
            `<h3>Recommended Fertilizer:</h3><p>${data.recommendation}</p>`;

        let organicHtml = "<h3>Organic Alternatives:</h3><ul>";
        data.organic_alternatives.forEach(item => organicHtml += `<li>${item}</li>`);
        organicHtml += "</ul>";

        document.getElementById("organic").innerHTML = organicHtml;

    } catch {
        document.getElementById("result").innerText = "Error connecting to backend!";
    }
}
