const features = {
  gps: {
    kicker: "Live location",
    title: "Know where every vehicle is, right now.",
    description:
      "See route history, geofence movement, idle time, trip playback, speed events, and arrival alerts from one clean dashboard.",
  },
  eta: {
    kicker: "Customer ETA sharing",
    title: "Send clients a live arrival link.",
    description:
      "Give your customer a branded tracking link with the driver location, updated ETA, arrival status, and notifications without exposing your full fleet dashboard.",
  },
  diagnostics: {
    kicker: "Vehicle readings",
    title: "Turn the vehicle into a live data source.",
    description:
      "Connect onboard smart units to monitor battery voltage, engine health, fuel readings, fault codes, temperature, and maintenance signals.",
  },
  camera: {
    kicker: "Dash cameras",
    title: "Add video context when events happen.",
    description:
      "Pair camera status and event footage with location data so hard braking, impacts, and driver incidents are easier to review.",
  },
  weight: {
    kicker: "Weight tracking",
    title: "Watch load status before the road does.",
    description:
      "Bring weight sensors into the same system to help monitor payload, trailers, equipment, and overloaded vehicle risks.",
  },
};

const tabs = document.querySelectorAll(".tab");
const kicker = document.getElementById("feature-kicker");
const title = document.getElementById("feature-title");
const description = document.getElementById("feature-description");
const form = document.querySelector(".contact-form");
const note = document.getElementById("form-note");
const vehicleMarker = document.getElementById("vehicle-marker");
const demoClock = document.getElementById("demo-clock");
const demoSpeed = document.getElementById("demo-speed");
const demoEta = document.getElementById("demo-eta");
const demoSignal = document.getElementById("demo-signal");
const demoEngine = document.getElementById("demo-engine");
const demoProgressBar = document.getElementById("demo-progress-bar");
const demoStatus = document.getElementById("demo-status");
const customerEta = document.getElementById("customer-eta");
const customerMessage = document.getElementById("customer-message");
const sendEtaButton = document.getElementById("send-eta-button");

const trackingFrames = [
  {
    left: "12%",
    top: "81%",
    speed: "18 mph",
    eta: "22 min",
    signal: "97%",
    engine: "Normal",
    progress: "18%",
    status: "Vehicle left depot and is moving inside the assigned route.",
    customerEta: "Arriving in 22 min",
    customerMessage: "Customer link ready to send.",
  },
  {
    left: "23%",
    top: "72%",
    speed: "36 mph",
    eta: "18 min",
    signal: "99%",
    engine: "Normal",
    progress: "34%",
    status: "Driver is on route. Smart unit reports normal battery and engine readings.",
    customerEta: "Arriving in 18 min",
    customerMessage: "Text sent: Track your technician live.",
  },
  {
    left: "37%",
    top: "51%",
    speed: "42 mph",
    eta: "14 min",
    signal: "98%",
    engine: "Normal",
    progress: "51%",
    status: "Geofence check passed. Dispatch can see route progress in real time.",
    customerEta: "Arriving in 14 min",
    customerMessage: "Customer ETA updated automatically.",
  },
  {
    left: "61%",
    top: "35%",
    speed: "31 mph",
    eta: "9 min",
    signal: "96%",
    engine: "Normal",
    progress: "68%",
    status: "Dash camera and tracker are online. No harsh driving events detected.",
    customerEta: "Arriving in 9 min",
    customerMessage: "Customer notified: Driver is nearby.",
  },
  {
    left: "88%",
    top: "26%",
    speed: "24 mph",
    eta: "4 min",
    signal: "100%",
    engine: "Normal",
    progress: "86%",
    status: "Approaching job site. Arrival alert is ready for the dispatcher.",
    customerEta: "Arriving in 4 min",
    customerMessage: "Final ETA sent with live map link.",
  },
];

let trackingIndex = 0;

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const feature = features[tab.dataset.feature];

    tabs.forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");

    kicker.textContent = feature.kicker;
    title.textContent = feature.title;
    description.textContent = feature.description;
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  note.textContent = "Thanks. Your request is captured in this demo form.";
});

function updateTrackingDemo() {
  const frame = trackingFrames[trackingIndex];
  const now = new Date();

  vehicleMarker.style.left = frame.left;
  vehicleMarker.style.top = frame.top;
  demoClock.textContent = now.toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
  });
  demoSpeed.textContent = frame.speed;
  demoEta.textContent = frame.eta;
  demoSignal.textContent = frame.signal;
  demoEngine.textContent = frame.engine;
  demoProgressBar.style.width = frame.progress;
  demoStatus.textContent = frame.status;
  customerEta.textContent = frame.customerEta;
  customerMessage.textContent = frame.customerMessage;

  trackingIndex = (trackingIndex + 1) % trackingFrames.length;
}

if (vehicleMarker) {
  updateTrackingDemo();
  setInterval(updateTrackingDemo, 1800);
}

if (sendEtaButton) {
  sendEtaButton.addEventListener("click", () => {
    customerMessage.textContent = "ETA link sent to the customer by text.";
  });
}
