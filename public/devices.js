const WM_IMG = "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=900&q=85";
const commonIoT = { wifi: "Wi-Fi 802.11 b/g/n (2.4 GHz)", ble: "Bluetooth LE 5.0 (setup)", cloud: "Alexa Smart Home Skill (cloud-to-cloud)", setup: "Frustration-Free Setup / Works with Alexa", auth: "OAuth 2.0 account linking" };
const devices = [
  { id: "washer", icon: "🧺", img: WM_IMG, brand: "IFB", name: "IFB 8 kg 5 Star Front Load Washing Machine", price: 28990, mrp: 35990, rating: "4.3", ratings: "2,481", file: "washing-machine",
    bullets: ["8 kg capacity, suitable for families", "5 Star energy rating", "In-built heater and 15 wash programs", "2 year product warranty (demo data)"],
    iot: { ...commonIoT, model: "IFB-EXEC-PLUS-VX-IOT", protocol: "Wi-Fi + BLE", interfaces: "Alexa.PowerController, Alexa.ModeController (wash program), Alexa.EndpointHealth", events: "Cycle complete, Error E4, Door open", voice: ["Alexa, start the quick wash.", "Alexa, ask IFB when the cycle ends."] } },
  { id: "chimney", icon: "🍳", brand: "Faber", name: "Faber 90 cm 1200 m³/h Auto-Clean Kitchen Chimney", price: 18490, mrp: 29995, rating: "4.4", ratings: "1,326", file: "chimney",
    bullets: ["1200 m³/h suction capacity", "Auto-clean thermal oil collector", "Gesture and touch control", "Filterless baffle design"],
    iot: { ...commonIoT, model: "FABER-HOOD-90-IOT", protocol: "Wi-Fi + BLE", interfaces: "Alexa.PowerController, Alexa.RangeController (fan speed), Alexa.ToggleController (light)", events: "Auto-clean due, Filter/oil cup full", voice: ["Alexa, turn on the chimney.", "Alexa, set chimney speed to 3.", "Alexa, switch on the chimney light."] } },
  { id: "ac", icon: "❄️", brand: "Daikin", name: "Daikin 1.5 Ton 5 Star Inverter Split AC", price: 44990, mrp: 62400, rating: "4.2", ratings: "5,902", file: "split-ac",
    bullets: ["1.5 ton, 5 Star inverter", "Copper condenser, PM 2.5 filter", "Dew Clean technology", "Wi-Fi smart control"],
    iot: { ...commonIoT, model: "DAIKIN-FTKM50-IOT", protocol: "Wi-Fi + BLE", interfaces: "Alexa.ThermostatController, Alexa.PowerController, Alexa.ModeController (fan/swing), Alexa.TemperatureSensor", events: "Filter clean reminder, Gas low alert", voice: ["Alexa, set the AC to 24 degrees.", "Alexa, turn off the bedroom AC."] } },
  { id: "fridge", icon: "🧊", brand: "Samsung", name: "Samsung 650 L Side-by-Side Smart Refrigerator", price: 79990, mrp: 104900, rating: "4.5", ratings: "3,118", file: "refrigerator",
    bullets: ["650 L side-by-side", "Twin cooling plus", "Convertible freezer mode", "Door-open and temperature alerts"],
    iot: { ...commonIoT, model: "SAMSUNG-RS-650-IOT", protocol: "Wi-Fi + BLE", interfaces: "Alexa.ThermostatController (fridge/freezer), Alexa.ContactSensor (door), Alexa.TemperatureSensor", events: "Door left open, Power cut recovery", voice: ["Alexa, is the fridge door open?", "Alexa, set the freezer to -18 degrees."] } },
  { id: "purifier", icon: "🌬️", brand: "Philips", name: "Philips Smart Air Purifier AC2958 (Wi-Fi)", price: 12995, mrp: 18995, rating: "4.3", ratings: "9,044", file: "air-purifier",
    bullets: ["Covers up to 333 sq ft", "HEPA + active carbon filter", "Real-time PM2.5 display", "Auto mode with air quality sensor"],
    iot: { ...commonIoT, model: "PHILIPS-AC2958-IOT", protocol: "Wi-Fi + BLE", interfaces: "Alexa.PowerController, Alexa.RangeController (fan), Alexa.AirQualitySensor", events: "Filter replacement due, Air quality poor", voice: ["Alexa, turn on the air purifier.", "Alexa, what is the air quality?"] } },
  { id: "geyser", icon: "🚿", brand: "Havells", name: "Havells 15 L Smart Wi-Fi Storage Water Heater", price: 11490, mrp: 16990, rating: "4.1", ratings: "1,870", file: "water-heater",
    bullets: ["15 L vertical storage", "App and voice scheduling", "Auto-cut and thermal protection", "5 Star energy rating"],
    iot: { ...commonIoT, model: "HAVELLS-GEYSER-15-IOT", protocol: "Wi-Fi + BLE", interfaces: "Alexa.PowerController, Alexa.ThermostatController, Alexa.TemperatureSensor", events: "Water ready, Fault detected", voice: ["Alexa, turn on the geyser.", "Alexa, set the geyser to 55 degrees."] } },
  { id: "dishwasher", icon: "🍽️", brand: "Bosch", name: "Bosch 13 Place Setting Smart Dishwasher", price: 42990, mrp: 55990, rating: "4.4", ratings: "742", file: "dishwasher",
    bullets: ["13 place settings", "Home Connect enabled", "Extra dry and Eco modes", "Auto door-open drying"],
    iot: { ...commonIoT, model: "BOSCH-SMS-13-IOT", protocol: "Wi-Fi + BLE", interfaces: "Alexa.ModeController (program), Alexa.PowerController, Alexa.TimeHoldController", events: "Cycle complete, Salt/rinse aid low", voice: ["Alexa, start the dishwasher on Eco.", "Alexa, when will the dishwasher finish?"] } },
  { id: "light", icon: "💡", brand: "Wipro", name: "Wipro 12W Smart Color LED Bulb (Pack of 2)", price: 899, mrp: 1799, rating: "4.2", ratings: "28,411", file: "smart-bulb",
    bullets: ["16 million colours", "Tunable white 2700K to 6500K", "Schedules and scenes", "Works with Alexa, no hub needed"],
    iot: { ...commonIoT, model: "WIPRO-NS-12W-IOT", protocol: "Wi-Fi + BLE", interfaces: "Alexa.PowerController, Alexa.BrightnessController, Alexa.ColorController, Alexa.ColorTemperatureController", events: "Device offline", voice: ["Alexa, turn the lights blue.", "Alexa, dim the living room to 30 percent."] } }
];
