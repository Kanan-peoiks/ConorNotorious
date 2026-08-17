window.Notorious = window.Notorious || {};

Notorious.TIMING = {
  firstVisualMaxMs: 50,
  anticipationMs: 200,
  kickMs: 500,
  impactMs: 500,
  flashMs: 110,
  boomMs: 280,
  shakeMs: 120,
  recoveryMs: 800,
  punch: {
    anticipationMs: 70,
    impactMs: 180,
    flashMs: 90,
    lineMs: 220,
    recoveryMs: 480,
  },
  taunt: {
    anticipationMs: 90,
    peakMs: 200,
    lineMs: 240,
    recoveryMs: 640,
  },
};

Notorious.ZONE_LABELS = {
  punch: "PUNCH",
  taunt: "TAUNT",
  kick: "KICK",
};

Notorious.SPRITE = {
  width: 768,
  height: 1024,
};

Notorious.COUNTER = {
  initial: 7,
  minDigits: 3,
};

Notorious.SELECTORS = {
  experience: "#experience",
  stage: "#stage",
  avatar: "#avatar",
  hitZones: "#hitZones",
  readyCue: "#readyCue",
  kickCount: "#kickCount",
  grain: "#grain",
};
