export function BalconyScene({ timeOfDay = 'morning', weather = 'clear', lampOn = true }) {
  const skyMap = {
    morning: '/assets/balcony/02-sky-morning.png',
    afternoon: '/assets/balcony/02-sky-afternoon.png',
    sunset: '/assets/balcony/02-sky-sunset.png',
    night: '/assets/balcony/02-sky-night.png',
  };

  const cityMap = {
    morning: '/assets/balcony/03-city-day.png',
    afternoon: '/assets/balcony/03-city-day.png',
    sunset: '/assets/balcony/03-city-evening.png',
    night: '/assets/balcony/03-city-night.png',
  };

  return (
    <div
      className={`balcony-stage balcony-stage--${timeOfDay} ${lampOn ? 'lamp-on' : 'lamp-off'}`}
      aria-label={`Animated pixel-art balcony scene during ${timeOfDay} with ${weather} weather`}
    >
      {/* 02. Sky Background */}
      <img
        src={skyMap[timeOfDay] || skyMap.morning}
        alt=""
        className="balcony-layer balcony-layer--sky"
      />

      {/* 05. Night Moon & Stars */}
      {timeOfDay === 'night' && (
        <img
          src="/assets/balcony/05-ambient-moon-stars.png"
          alt=""
          className="balcony-layer balcony-layer--twinkle"
        />
      )}

      {/* 05. Morning/Afternoon Birds */}
      {(timeOfDay === 'morning' || timeOfDay === 'afternoon') && (
        <img
          src="/assets/balcony/05-ambient-birds.png"
          alt=""
          className="balcony-layer balcony-layer--birds"
        />
      )}

      {/* 04. Moving Clouds */}
      <img
        src="/assets/balcony/04-weather-clouds.png"
        alt=""
        className="balcony-layer balcony-layer--clouds"
      />

      {/* 03. City & Mountain Range */}
      <img
        src={cityMap[timeOfDay] || cityMap.morning}
        alt=""
        className="balcony-layer balcony-layer--city"
      />

      {/* 05. Atmospheric Haze */}
      <img
        src="/assets/balcony/05-ambient-haze.png"
        alt=""
        className="balcony-layer balcony-layer--haze"
      />

      {/* 04. Weather Effects */}
      {weather === 'rain' && (
        <img
          src="/assets/balcony/04-weather-rain.png"
          alt=""
          className="balcony-layer balcony-layer--rain"
        />
      )}
      {weather === 'snow' && (
        <img
          src="/assets/balcony/04-weather-snow.png"
          alt=""
          className="balcony-layer balcony-layer--snow"
        />
      )}
      {weather === 'breeze' && (
        <img
          src="/assets/balcony/04-weather-leaves.png"
          alt=""
          className="balcony-layer balcony-layer--leaves"
        />
      )}

      {/* 05. Sunlight Rays */}
      {(timeOfDay === 'morning' || timeOfDay === 'afternoon') && (
        <img
          src="/assets/balcony/05-ambient-sunlight.png"
          alt=""
          className="balcony-layer balcony-layer--sunlight"
        />
      )}

      {/* 01. Static Foreground (Character, Laptop, Chairs, Table, Mug, Plant, Railing, Blinds, Lantern) */}
      <img
        src="/assets/balcony/01-foreground.png"
        alt="Sarthak coding on an HP laptop on the balcony"
        className="balcony-layer balcony-layer--fg"
      />

      {/* Warm Lantern Spill Overlay when lampOn */}
      {lampOn && <div className="balcony-lantern-spill" aria-hidden="true" />}
    </div>
  );
}
