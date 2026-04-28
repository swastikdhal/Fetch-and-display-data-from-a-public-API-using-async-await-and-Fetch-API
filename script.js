const apiKey = "438b3ce8d1961d4d4f58d0bfa6e2c552"; 
const btn = document.getElementById('btn');
async function fetchWeather() {
    const city = document.getElementById('cityInput').value;    
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    try {
        const response = await fetch(url);
        if (!response.ok) {
            alert("City not found. Please check the name.");
            return;
        }
        const data = await response.json();
        document.getElementById('cityName').innerText = data.name;
        document.getElementById('temp').innerText = data.main.temp;
        document.getElementById('desc').innerText = data.weather[0].description;
        document.getElementById('humidity').innerText = data.main.humidity;

    } catch (error) {
        console.log("Error:", error);
        alert("Could not connect to the API.");
    }
}

btn.addEventListener('click', fetchWeather);