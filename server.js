const express = require("express");
const path = require("path");
const app = express();

app.use(express.json());
app.use(express.static("public"));

function temperatureLogic(temp) {

  if (temp <= -500) {
    return {
      zone: "CRYOGENIC ZONE",
      message: "Extreme freezing condition. Metal brittleness risk.",
      fan: "OFF",
      heater: "MAX",
      ac: "OFF"
    };
  }

  if (temp <= 10) {
    return {
      zone: "VERY COLD",
      message: "Environment is too cold. Heating required.",
      fan: "OFF",
      heater: "ON",
      ac: "OFF"
    };
  }

  if (temp <= 30) {
    return {
      zone: "COLD / STABLE",
      message: "Temperature is low but stable.",
      fan: "SLOW",
      heater: "ON",
      ac: "OFF"
    };
  }

  if (temp <= 60) {
    return {
      zone: "NORMAL OPERATING RANGE",
      message: "System running under safe conditions.",
      fan: "MEDIUM",
      heater: "OFF",
      ac: "OFF"
    };
  }

  if (temp <= 100) {
    return {
      zone: "WARM",
      message: "Temperature rising. Cooling preparation active.",
      fan: "FAST",
      heater: "OFF",
      ac: "ON"
    };
  }

  if (temp <= 200) {
    return {
      zone: "HIGH TEMPERATURE",
      message: "High thermal load detected. Cooling intensified.",
      fan: "TURBO",
      heater: "OFF",
      ac: "HIGH"
    };
  }

  if (temp <= 400) {
    return {
      zone: "DANGER ZONE",
      message: "Critical temperature. Equipment safety at risk.",
      fan: "MAX",
      heater: "OFF",
      ac: "MAX"
    };
  }

  return {
    zone: "EXTREME EMERGENCY",
    message: "System overheating beyond limits. Shutdown recommended.",
    fan: "MAX",
    heater: "OFF",
    ac: "MAX"
  };
}

app.post("/api/check", (req, res) => {
  const temp = Number(req.body.temperature);
  if (isNaN(temp)) {
    return res.status(400).json({ error: "Invalid temperature value" });
  }
  res.json({ temperature: temp, ...temperatureLogic(temp) });
});

app.listen(3000, () => {
  console.log("Industrial system running at http://localhost:3000");
});