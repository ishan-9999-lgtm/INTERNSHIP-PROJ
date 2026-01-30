let history = [];

function analyzeTemperature(temp) {
  let result = {};
  
  if (temp <= -1000) {
    result = { status: "Cryogenic Extreme", fan: "OFF", system: "Heater MAX" };
  } else if (temp <= -500) {
    result = { status: "Deep Cryogenic Zone", fan: "OFF", system: "Heater Very High" };
  } else if (temp <= -100) {
    result = { status: "Extreme Cold", fan: "OFF", system: "Heater High" };
  } else if (temp <= -50) {
    result = { status: "Severe Cold", fan: "OFF", system: "Heater Medium-High" };
  } else if (temp <= -25) {
    result = { status: "Cold Zone", fan: "OFF", system: "Heater Medium" };
  } else if (temp <= -10) {
    result = { status: "Low Cold", fan: "OFF", system: "Heater Low" };
  } else if (temp <= 0) {
    result = { status: "Freezing Point", fan: "OFF", system: "Stabilizing Heater" };
  } else if (temp <= 5) {
    result = { status: "Cool Stable", fan: "OFF", system: "Minimal Heater" };
  } else if (temp <= 20) {
    result = { status: "Optimal Temperature", fan: "OFF", system: "All Systems Idle" };
  } else if (temp <= 30) {
    result = { status: "Slightly Warm", fan: "Low Speed", system: "Passive Cooling" };
  } else if (temp <= 50) {
    result = { status: "Warm Alert", fan: "Medium Speed", system: "Cooling ON" };
  } else if (temp <= 100) {
    result = { status: "High Heat", fan: "High Speed", system: "Active Cooling" };
  } else if (temp <= 1000) {
    result = { status: "Extreme Thermal Load", fan: "MAX", system: "Industrial Cooling" };
  } else {
    result = { status: "CRITICAL MELTDOWN RISK", fan: "MAX + Backup", system: "Emergency Cooling" };
  }

  history.push({ temp, status: result.status });
  return result;
}