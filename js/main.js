const keys = "551924e49350d8820ebf445f7b69f4a5";

const search = document.querySelector(".search");
const input = document.querySelector("input");
const weather = document.querySelector(".weather");
const error = document.querySelector(".error");

search.addEventListener("submit", (e) => {
  e.preventDefault();
  const apiLink = `https://api.openweathermap.org/data/2.5/weather?q=${input.value}&appid=${keys}&&units=metric`;

  getData(apiLink);
});

const getData = async (link) => {
  var req = await fetch(link);
  var data = await req.json();
  writeData(data);
  input.value = "";
};

const weatherImg = (item) => {
  if (item == "Clear") {
    return "./images/clear.png";
  } else if (item == "Clouds") {
    return "./images/clouds.png";
  } else if (item == "Drizzle") {
    return "./images/drizzle.png";
  } else if (item == "Mist") {
    return "./images/mist.png";
  } else if (item == "snow") {
    return "./images/Snow.png";
  } else if (item == "Wind") {
    return "./images/wind.png";
  }
};

const writeData = (item) => {
  weather.innerHTML = "";
  error.innerHTML = ""
  if(item.cod == "404"){
     error.innerHTML = "xatolik bor"
  }else{
    weather.innerHTML = `
    <img src=${weatherImg(item.weather[0].main)} class="weather-icon" alt="" />
    <h1 class="temp">${Math.floor(item.main.temp)}</h1>
    <h2 class="city">${item.name}</h2>
    <div class="details">
      <div class="col">
        <img src="./images/humidity.png" alt="" />
        <div>
          <p class="humidity">${Math.floor(item.main.humidity)}%</p>
          <p>humidity</p>
        </div>
      </div>
      <div class="col">
        <img src="./images/wind.png" alt="" />
        <div>
          <p class="wind">${item.wind.speed} km/h</p>
          <p>wind speed</p>
        </div>
      </div>
    </div>
    `;
  }
  
};
