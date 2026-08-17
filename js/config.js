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
    anticipationMs: 150,
    impactMs: 400,
    flashMs: 90,
    lineMs: 240,
    recoveryMs: 700,
  },
  taunt: {
    anticipationMs: 200,
    poseMs: 600,
    holdMs: 1000,
    lineHideMs: 1000,
    recoveryMs: 1300,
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
