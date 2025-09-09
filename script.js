const options = {
    method: 'GET',
    headers: {
        'x-rapidapi-key': '406641aa4fmsh52c2b3706e914c5p1f62c9jsnfb6c866b44f5',
        'x-rapidapi-host': 'yahoo-weather5.p.rapidapi.com'
    }
};

async function fetchData(city) {
    try {
        const url = `https://yahoo-weather5.p.rapidapi.com/weather?location=${city}&format=json&u=c`;

        const response = await fetch(url, options);
        const result = await response.json();
        console.log(result);

        displayData(result);

        if (result.current_observation.condition.text=="Cloudy") {
            document.body.style.backgroundImage = "url(cloudy.jpg)";
        }

        else if (result.current_observation.condition.text=="Partly Cloudy") {
            document.body.style.backgroundImage = "url(cloudy.jpg)";
        }

        else if (result.current_observation.condition.text=="Mostly Cloudy") {
            document.body.style.backgroundImage = "url(mostlyCloudy.jpg)";
        }

        else if (result.current_observation.condition.text=="Sunny") {
            document.body.style.backgroundImage = "url(weather.jpg)";
        }

        else if (result.current_observation.condition.text=="Showers") {
            document.body.style.backgroundImage = "url(showers.jpg)";
        }

        else if (result.current_observation.condition.text=="Rain") {
            document.body.style.backgroundImage = "url(showers.jpg)";
        }

        else if (result.current_observation.condition.text=="Thunderstorms") {
            document.body.style.backgroundImage = "url(showers.jpg)";
        }


        else if (result.current_observation.condition.text=="Scattered Showers") {
            document.body.style.backgroundImage = "url(showers.jpg)";
        }

        else if (result.current_observation.condition.text=="Haze") {
            document.body.style.backgroundImage = "url(haze.jpg)";
        }


        else if (result.current_observation.condition.text=="Fair") {
            document.body.style.backgroundImage = "url(fair.jpg)";
        }

        else if (result.current_observation.condition.text=="Partly Fair") {
            document.body.style.backgroundImage = "url(fair.jpg)";
        }

        else if (result.current_observation.condition.text=="Mostly Fair") {
            document.body.style.backgroundImage = "url(fair.jpg)";
        }

        else if (result.current_observation.condition.text=="Clear") {
            document.body.style.backgroundImage = "url(fair.jpg)";
        }


        else if (result.current_observation.condition.text=="Partly Fair") {
            document.body.style.backgroundImage = "url(fair.jpg)";
        }


        else if (result.current_observation.condition.text=="Mostly Clear") {
            document.body.style.backgroundImage = "url(fair.jpg)";
        }

        else {
            document.body.style.backgroundImage = "url(weather.jpg)";
        }

    } catch (error) {
        console.error('Fetch error:', error);
    }
}

function displayData(result) {
    document.getElementById("temp1").innerHTML = result.current_observation.condition.temperature;
    document.getElementById("condition").innerHTML = result.current_observation.condition.text;

    const pubDate = new Date(result.current_observation.pubDate * 1000);
    document.getElementById("date").innerHTML = `${pubDate.getDate()}/${pubDate.getMonth() + 1}/${pubDate.getFullYear()}`;

    document.getElementById("city").innerHTML = result.location.city;
    document.getElementById("cityHeader").innerHTML = result.location.city;
    document.getElementById("region").innerHTML = result.location.region;
    document.getElementById("country").innerHTML = result.location.country;

    document.getElementById("wind_speed").innerHTML = result.current_observation.wind.speed;
    document.getElementById("wind_direction").innerHTML = result.current_observation.wind.direction;

    document.getElementById("atmosphere_visibility").innerHTML = result.current_observation.atmosphere.visibility;
    document.getElementById("atmosphere_humidity").innerHTML = result.current_observation.atmosphere.humidity;
    document.getElementById("atmosphere_pressure").innerHTML = result.current_observation.atmosphere.pressure;

    document.getElementById("sunset").innerHTML = result.current_observation.astronomy.sunset;
    document.getElementById("sunrise").innerHTML = result.current_observation.astronomy.sunrise;

    document.getElementById("day1").innerHTML = result.forecasts[0].day;
    document.getElementById("day2").innerHTML = result.forecasts[1].day;
    document.getElementById("day3").innerHTML = result.forecasts[2].day;
    document.getElementById("day4").innerHTML = result.forecasts[3].day;
    document.getElementById("day5").innerHTML = result.forecasts[4].day;

    document.getElementById("status1").innerHTML = result.forecasts[0].text;
    document.getElementById("status2").innerHTML = result.forecasts[1].text;
    document.getElementById("status3").innerHTML = result.forecasts[2].text;
    document.getElementById("status4").innerHTML = result.forecasts[3].text;
    document.getElementById("status5").innerHTML = result.forecasts[4].text;

    document.getElementById("max1").innerHTML = result.forecasts[0].high;
    document.getElementById("max2").innerHTML = result.forecasts[1].high;
    document.getElementById("max3").innerHTML = result.forecasts[2].high;
    document.getElementById("max4").innerHTML = result.forecasts[3].high;
    document.getElementById("max5").innerHTML = result.forecasts[4].high;

    document.getElementById("min1").innerHTML = result.forecasts[0].low;
    document.getElementById("min2").innerHTML = result.forecasts[1].low;
    document.getElementById("min3").innerHTML = result.forecasts[2].low;
    document.getElementById("min4").innerHTML = result.forecasts[3].low;
    document.getElementById("min5").innerHTML = result.forecasts[4].low;

}

fetchData("Varanasi");

document.getElementById("submit").addEventListener("click", (e) => {
    e.preventDefault();
    const city = document.getElementById("city").value;
    fetchData(city);
});