const input = document.querySelector('.city');
const button = document.querySelector('.search-btn');
const errorShow = document.querySelector('.error-msg');
var loadingImg = document.getElementById('loading-img');
var temp = document.getElementById('temperature');
var maindata = document.getElementById('main-data');
var humidity = document.getElementById('humidity');
var windspeed = document.getElementById('wind-speed');
var feelslike = document.getElementById('feels-like');
const apiKey = '67628a56d86688eadc7e67b7a58ecf62';
var cityName;

button.addEventListener('click', function () {
   cityName = input.value.trim();
   if(cityName === ""){
      errorShow.innerText = "Please Enter Valid City Name";
      
   }else{
   const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`;


   //apicall
   loadingImg.style.display = 'block'
   const response = fetch(apiUrl)
      .then((response) => {
         loadingImg.style.display = 'none'
         return response.json()
      })
      .then((data) => {
         if(data.cod === "404"){
            errorShow.innerText = "❌ City not found. Please enter a valid city name!";
            return;
         }
         errorShow.innerText = ""
         const temperature = (data.main.temp);
         const main = (data.weather[0].description);
         const hum = (data.main.humidity);
         const wind =(data.wind.speed);
         const feel = (data.main.feels_like)


         temp.innerText = temperature;
         maindata.innerText = main;
         humidity.innerText = hum;
         windspeed.innerText = wind;
         feelslike.innerText = feel;
      })
      .catch((error) => {
         errorShow.innerText = "⚠️ Something went wrong. Please try again!";
      })}
      


})



