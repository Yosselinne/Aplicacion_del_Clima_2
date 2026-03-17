const apiUrl = "https://geocoding-api.open-meteo.com/v1/search?name=";
const weatherUrl = "https://api.open-meteo.com/v1/forecast";

// 🔽 AUTOCOMPLETE (dropdown)
async function searchCities() {
    const input = document.getElementById("cityInput").value.trim();
    const suggestions = document.getElementById("suggestions");

    suggestions.innerHTML = "";

    if (input.length < 2) {
    suggestions.style.display = "none";
    return;
    }

    try {
    const response = await fetch(`${apiUrl}${input}&count=5`);
    const data = await response.json();

    if (!data.results) {
        suggestions.style.display = "none";
        return;
    }

    suggestions.style.display = "block";

    data.results.forEach(city => {
        const div = document.createElement("div");
        div.classList.add("dropdown-item");

        div.innerText = `${city.name}, ${city.country}`;

    div.onclick = () => {
        document.getElementById("cityInput").value = city.name;
        suggestions.innerHTML = "";
        suggestions.style.display = "none";
    };

    suggestions.appendChild(div);
    });

    } catch (error) {
    console.error("Error autocomplete:", error);
    suggestions.style.display = "none";
    }
}

// 🌤️ FUNCIÓN PRINCIPAL (clima)
async function getWeather() {
    const cityInput = document.getElementById("cityInput");
    const result = document.getElementById("result");
    const suggestions = document.getElementById("suggestions");

    const city = cityInput.value.trim();

  // 🔹 Ocultar dropdown al buscar
    suggestions.innerHTML = "";
    suggestions.style.display = "none";

  // 🔹 Validación
    if (!city) {
    result.innerText = "Por favor ingresa una ciudad.";
    return;
    }

    result.innerText = "Cargando...";

    try {
    // 🔹 1. Geocodificación
    const geoResponse = await fetch(`${apiUrl}${city}&count=1`);

    if (!geoResponse.ok) {
        throw new Error("Error en geocodificación");
    }

    const geoData = await geoResponse.json();

    if (!geoData.results || geoData.results.length === 0) {
        result.innerText = "Ciudad no encontrada.";
        return;
    }

    const { latitude, longitude, name } = geoData.results[0];

    // 🔹 2. Clima
    const weatherResponse = await fetch(
        `${weatherUrl}?latitude=${latitude}&longitude=${longitude}&current_weather=true`
    );

    if (!weatherResponse.ok) {
        throw new Error("Error en clima");
    }

    const weatherData = await weatherResponse.json();

    if (!weatherData.current_weather) {
        result.innerText = "No se pudo obtener el clima.";
        return;
    }

    const temperature = weatherData.current_weather.temperature;

    // 🔹 Resultado
    result.innerText = `La temperatura en ${name} es ${temperature}°C`;

    } catch (error) {
    console.error(error);

    if (!navigator.onLine) {
        result.innerText = "No tienes conexión a internet.";
    } else {
        result.innerText = "Ocurrió un error. Intenta nuevamente.";
    }
    }
}