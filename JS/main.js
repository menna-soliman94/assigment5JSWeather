let searchInput = document.querySelector("#search")


searchInput.addEventListener("input", function () {
  getWeather(searchInput.value)
})


async function getWeather(location) {
  try {
    const response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=4148fa32361b448cbcd81020250211&q=${location}&days=3`)
    const data = await response.json()
    displayLocation(data)

  } catch (error) {
    console.log(error)
  }
}



function displayLocation(data) {
  let locationBox = `
        <div class="col-sm-12 col-md-4">
            <div class="inner">
              <div class="card text-center border-0">
                <div
                  class="card-header-today d-flex justify-content-between pt-3 px-2"
                >
                  <p>${new Date(data.forecast.forecastday[0].date).toLocaleDateString("en-US", { weekday: "long" })}</p>
                  <p>${new Date(data.forecast.forecastday[0].date).toLocaleDateString("en-US", { day: "numeric", month: "long" })}</p>
                </div>
                <div class="card-body-today py-4">
                  <div class="location">${data.location.name}</div>
                  <div class="degree">
                    <div class="numb fs-1 text-white fw-bold">${data.forecast.forecastday[0].day.maxtemp_c}°C</div>
                    <div class="location-icon">
                      <img src=https:${data.forecast.forecastday[0].day.condition.icon} alt="" />
                    </div>
                  </div>
                  <div class="location-desc">${data.forecast.forecastday[0].day.condition.text}</div>
                  <div class="d-flex justify-content-around pt-3">
                    <span
                      ><img
                        class="pe-1"
                        src="icon-umberella.png"
                        alt=""
                      />20%</span
                    >
                    <span
                      ><img
                        class="pe-1"
                        src="icon-wind.png"
                        alt=""
                      />18km/h</span
                    >
                    <span
                      ><img
                        class="pe-1"
                        src="icon-compass.png"
                        alt=""
                      />East</span
                    >
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-sm-12 col-md-4">
            <div class="inner">
              <div class="card first-day text-center border-0">
                <div class="card-header-day pt-3 px-2">
                  <p>${new Date(data.forecast.forecastday[1].date).toLocaleDateString("en-US", { weekday: "long" })}</p>
                </div>
                <div class="card-body-day">
                  <div class="location-icon">
                    <img src=https:${data.forecast.forecastday[1].day.condition.icon} alt="" />
                  </div>
                  <div class="degree pt-3">
                    <div class="numb text-white fw-bold fs-3">${data.forecast.forecastday[1].day.maxtemp_c}°C</div>
                    <div class="numb2 fs-6">${data.forecast.forecastday[1].day.mintemp_c}°C</div>
                  </div>
                  <div class="location-desc pt-3">${data.forecast.forecastday[1].day.condition.text}</div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-sm-12 col-md-4">
            <div class="inner">
              <div class="card second-day text-center border-0">
                <div class="card-header-day pt-3 px-2">
                  <p>${new Date(data.forecast.forecastday[2].date).toLocaleDateString("en-US", { weekday: "long" })}</p>
                </div>
                <div class="card-body-day">
                  <div class="location-icon">
                    <img src=https:${data.forecast.forecastday[2].day.condition.icon} alt="" />
                  </div>
                  <div class="degree pt-3">
                    <div class="numb text-white fw-bold fs-3">${data.forecast.forecastday[2].day.maxtemp_c}°C</div>
                    <div class="numb2 fs-6">${data.forecast.forecastday[2].day.mintemp_c}°C</div>
                  </div>
                  <div class="location-desc pt-3">${data.forecast.forecastday[2].day.condition.text}</div>
                </div>
              </div>
            </div>
          </div>
        `


  document.querySelector(".row").innerHTML = locationBox

}

// getWeather("Alexandria")

function getLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(function (position) {
      const lat = position.coords.latitude
      const lon = position.coords.longitude
      console.log(`${lat},${lon}`)
      getWeather(`${lat},${lon}`)
    }
      , function (error) {
        getWeather("Cairo")
      }
    )
  } else {
    getWeather("Cairo")
  }
}

getLocation()