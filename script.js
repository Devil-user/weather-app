function getWeather() {

let apiKey = "d4af5054a6a98d95d1fe9579bf887918";

let city = document.getElementById("cityInput").value;

let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

fetch(url)
.then(response => response.json())
.then(data => {

document.getElementById("location").innerText =
"Location: " + data.name;

document.getElementById("temp").innerText =
"Temperature: " + data.main.temp + " °C";

document.getElementById("weather").innerText =
"Weather: " + data.weather[0].description;

})

.catch(error => {
console.log("Error:", error);
});

}