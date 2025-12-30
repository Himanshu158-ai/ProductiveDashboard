import React, { useEffect, useState } from "react";
import Cards from "../components/Cards";

const LandingPage = () => {
  const appFeatures = [
    {
      id: 1,
      title: "Task Manager",
      description:
        "Manage your daily tasks efficiently with an easy-to-use todo list.",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",
      path: "/TaskManage",
    },
    {
      id: 2,
      title: "Daily Planner",
      description:
        "Plan your day, set priorities, and stay organized throughout the day.",
      image: "https://images.unsplash.com/photo-1501139083538-0139583c060f",
      path: "/DailyPlanner",
    },
    {
      id: 3,
      title: "Motivation Quotes",
      description:
        "Get daily motivation to stay focused, positive, and goal-oriented.",
      image: "https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d",
      path: "/motivation",
    },
  ];

  const [Theme, setTheme] = useState("dark");
  const [time, settime] = useState("8:40");
  const [city, setCity] = useState("Khatauli");
  const [Temp, setTemp] = useState({
    temp:"",
    wind:"",
    main:"",
    humanity:""
  })

  const day = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
  });

  // ⏰ Live Time (optional – uncomment if needed)
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      settime(
        now.toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  function changeTheme() {
    setTheme(Theme === "light" ? "dark" : "light");
  }

  function changeCity() {
    const newCity = prompt("Change your place:");
    if (newCity && newCity.trim() !== "") {
      setCity(newCity);
    }
  }


  function change(e){
    
  }


  useEffect(() => {
    try {
      fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=8c307ba078aa85acba4d38458a22d978`)
        .then(res => {
          if (!res.ok) {
            throw ("invalid city");
          }
          return res.json();
        })
        .then(data => {
          // console.log("DATA:", data);
          let celcius_temp=data.main.temp - 273.15;
          let c = celcius_temp.toFixed(2)

          setTemp({
            temp:`${c}`,
            wind:`${data.wind.speed}`,
            main:`${data.weather[0].main}`,
            humanity:`${data.main.humidity}`
          })
        })
        .catch(err => {
          console.log("ERROR:", err);
        });
    } catch (err) {
      console.log(err.message);
    }
  },[city])
  // }

  return (
    <div
      className={`${Theme === "dark"
        ? "bg-[#121212] text-white"
        : "bg-[#f3f3f3] text-[#111]"
        } min-h-screen w-screen p-4 sm:p-6 flex flex-col gap-6 sm:gap-8`}
    >
      {/* Navbar */}
      <div
        className={`h-16 sm:h-20 ${Theme === "dark" ? "bg-[#1f1f1f]" : "bg-white"
          } rounded-xl flex justify-between items-center px-4 sm:px-6 shadow-lg`}
      >
        <h1 className="text-xl sm:text-3xl font-bold tracking-wide">
          Productivity <span className="text-amber-500">Dashboard</span> ➥
        </h1>

        <div className="flex gap-3">
          <button
            className="px-4 py-2 sm:px-5 sm:py-3 bg-amber-600 hover:bg-amber-700 active:scale-95 transition rounded-lg font-semibold text-white"
            onClick={changeTheme}
          >
            Change Theme
          </button>

          <button
            className="px-4 py-2 sm:px-5 sm:py-3 bg-sky-600 hover:bg-sky-700 active:scale-95 transition rounded-lg font-semibold text-white"
            onClick={changeCity}
          >
            Change City
          </button>
        </div>
      </div>

      {/* Hero / Weather Section */}
      <div className="relative h-52 sm:h-60 w-full rounded-xl overflow-hidden shadow-lg">
        <img
          className="h-full w-full object-cover"
          src="https://i.pinimg.com/1200x/71/77/98/7177985535ec83dc423241345facaaee.jpg"
          alt="weather"
        />

        {/* Overlay */}
        <div
          className={`absolute inset-0 ${Theme === "dark" ? "bg-black/70" : "bg-black/30"
            }`}
        ></div>

        {/* Content */}
        <div className="absolute inset-0 flex justify-between p-4 sm:p-6 text-white">
          <div className="flex flex-col justify-between">
            <div>
              <h1 className="text-sm sm:text-xl opacity-80">
                {new Date().toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </h1>
              <h1 className="text-xl sm:text-4xl font-bold">
                {day}, {time}
              </h1>
            </div>

            <h1 className="text-lg sm:text-2xl font-semibold">
              {city}
            </h1>
          </div>

          <div className="flex flex-col justify-between text-right">
            <div>
              <h1 className="text-2xl sm:text-4xl font-bold">{Temp.temp}°</h1>
              <h1 className="text-sm sm:text-xl opacity-90">{Temp.main}</h1>
            </div>
            <div className="text-xs sm:text-sm opacity-80">
              <p>Wind: {Temp.wind}km/h</p>
              <p>humidity: {Temp.humanity} %</p>
            </div>
          </div>
        </div>
      </div>

      {/* Cards Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-10">
        {appFeatures.map((e) => (
          <Cards key={e.id} data={e} theme={Theme} />
        ))}
      </div>
    </div>
  );
};

export default LandingPage;
