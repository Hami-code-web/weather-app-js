// گرفتن المان‌ها از HTML
var cityInput = document.getElementById("cityInput");
var addInput = document.getElementById("add");
var cityOutput = document.getElementById("cityoutput");
var descOutput = document.getElementById("description");
var tempOutput = document.getElementById("temp");
var windOutput = document.getElementById("wind");
var errorOutPut = document.getElementById("errorOutPut");
var descArea = document.getElementById("desc");

const apiKey = "a85edc4be7f8d843254bce7f84068013";

async function GetWeather() {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${cityInput.value}&appid=${apiKey}&units=metric&lang=fa`
    );

    function eraseAll() {
      descArea.classList.add("disActive");
      errorOutPut.classList.remove("show");
      errorOutPut.innerText = "";
    }

    if (!response.ok) {
      eraseAll();
      if (response.status === 404) {
        errorOutPut.innerText = "شهر مورد نظر پیدا نشد";
      } else {
        errorOutPut.innerText = "خطا در دریافت اطلاعات";
      }
      errorOutPut.classList.add("show");
      return;
    }

    const weatherResult = await response.json();
    setInfo(weatherResult);

    descArea.classList.remove("disActive");
    errorOutPut.classList.remove("show");
    errorOutPut.innerText = "";

  } catch (error) {
    errorOutPut.innerText = "خطا در اتصال به اینترنت یا سرور";
    errorOutPut.classList.add("show");
    descArea.classList.add("disActive");
    console.error(error);
  }
}

function setInfo(data) {
  var cityName = data.name;
  var description = data.weather[0].description;
  var temp = data.main.temp;
  var wind = data.wind.speed;

  cityOutput.innerHTML = `شهر : ${cityName}`;
  descOutput.innerHTML = `توضیحات : ${description}`;
  tempOutput.innerHTML = `دما : ${temp.toFixed(1)} °C`;
  windOutput.innerHTML = `سرعت باد : ${wind} m/s`;
}

cityInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    GetWeather();
  }
});
addInput.addEventListener("click", GetWeather);
