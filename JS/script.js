document.getElementById("text").addEventListener("keydown", e => {
    if (e.key === "Enter") ch();
});

async function ch() {
    const city = document.getElementById("text").value.trim();
    if (!city) {
        alert("Please enter city name");
        return;
    }

    const API_KEY = "924b8191bc8f4c58f55831106c529461"; // 🔑 Replace with valid key
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;

    try {
        const res = await fetch(url);
        if (!res.ok) throw new Error("City not found");

        const data = await res.json();

        // Text update
        document.querySelector(".weather-temp").innerText =
            `${Math.round(data.main.temp)} °C`;

        document.querySelector(".weather-city").innerText =
            data.name.toUpperCase();

        document.querySelectorAll(".detail-value")[0].innerText =
            `${data.main.humidity}%`;

        document.querySelectorAll(".detail-value")[1].innerText =
            `${Math.round(data.wind.speed * 3.6)} KM/HR`;

        // Weather image
        const condition = data.weather[0].main;
        const icons = {
            Clear: "clear.png",
            Clouds: "clouds.png",
            Rain: "rain.png",
            Drizzle: "drizzle.png",
            Snow: "snow.png",
            Mist: "mist.png",
            Haze: "mist.png",
            Fog: "mist.png"
        };

        document.querySelector(".weather-icon").src =
            `./IMAGES/${icons[condition] || "clear.png"}`;

        // Background by temperature
        const card = document.querySelector(".weather-card");
        const temp = data.main.temp;

        card.classList.remove("cold", "normal", "hot");

        if (temp < 10) {
            card.classList.add("cold");
        }
        else if (temp < 25) {
            card.classList.add("normal");
        }
        else {
            card.classList.add("hot");
        }


    } catch (err) {
        alert("City not found");
        console.error(err);
    }
}
