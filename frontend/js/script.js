// script.js - robust repeatable handler with logging + protection
window.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("recommendBtn");
  const resultEl = document.getElementById("result");

  // make sure handler is attached only once
  function safeAttach() {
    // remove any existing listener to prevent duplicates
    btn.removeEventListener("click", onClickHandler);
    btn.addEventListener("click", onClickHandler);
  }

  async function onClickHandler(e) {
    // prevent default in case button inside a form in some version of file
    if (e && typeof e.preventDefault === "function") e.preventDefault();

    // read fresh values every click
    const crop = document.getElementById("crop").value;
    const soil = document.getElementById("soil").value;
    const temperature = document.getElementById("temperature").value;

    console.log("Clicked: payload", { crop, soil, temperature });

    if (!crop || !soil || !temperature) {
      resultEl.textContent = "⚠️ Please select all fields.";
      return;
    }

    // UI state
    btn.disabled = true;
    btn.textContent = "Fetching...";

    try {
      const resp = await fetch("http://127.0.0.1:5000/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          crop,
          soil,
          temperature: parseFloat(temperature)
        }),
      });

      if (!resp.ok) {
        const txt = await resp.text().catch(()=>"");
        throw new Error(`HTTP ${resp.status} ${txt}`);
      }

      const data = await resp.json();
      console.log("Response:", data);

      // defensive: handle missing fields
      const rec = data && (data.recommendation || data.fertilizers || data.recommended_fertilizer);
      if (!rec) {
        resultEl.innerHTML = "⚠️ Backend returned no recommendation. Check console for details.";
        console.warn("No recommendation field in response:", data);
      } else {
        if (Array.isArray(data.fertilizers)) {
          resultEl.innerHTML = `<strong>Recommended fertilizers:</strong><ul>${data.fertilizers.map(f=>`<li>${f}</li>`).join('')}</ul><p>${data.recommendation||""}</p>`;
        } else if (typeof rec === "string") {
          resultEl.innerHTML = `<p>${rec}</p>`;
        } else {
          resultEl.innerText = JSON.stringify(rec);
        }
      }
    } catch (err) {
      console.error("Fetch error:", err);
      resultEl.textContent = "❌ Error connecting to backend. Check Flask terminal and console.";
    } finally {
      // always re-enable for next click
      btn.disabled = false;
      btn.textContent = "Get Recommendation";
    }
  }

  safeAttach();
});
