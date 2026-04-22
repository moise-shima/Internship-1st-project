const key = "6c5fd5696dcdadeed3bf4ddeb5f482d0";

function getWeather() {
  let city = document.getElementById("city").value;

  if (city === "") {
    document.getElementById("error").innerText = "Enter city";
    return;
  }

  document.getElementById("loading").innerText = "Loading...";

  fetch("https://api.openweathermap.org/data/2.5/weather?q=" + city + "&units=metric&appid=" + key)
  .then(res => res.json())
  .then(data => {

    if (data.cod != 200) {
      document.getElementById("error").innerText = "Location not found";
      document.getElementById("loading").innerText = "";
      return;
    }

    document.getElementById("name").innerText = data.name;
    document.getElementById("temp").innerText = data.main.temp + "°C";
    document.getElementById("desc").innerText = data.weather[0].description;
    document.getElementById("humidity").innerText = "Humidity: " + data.main.humidity + "%";
    document.getElementById("wind").innerText = "Wind: " + data.wind.speed;
    document.getElementById("feels").innerText = "Feels like: " + data.main.feels_like;

    document.getElementById("loading").innerText = "";
  });
}