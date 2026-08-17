window.Notorious = window.Notorious || {};

Notorious.initExperience = function initExperience() {
  const selectors = Notorious.SELECTORS;
  const experience = document.querySelector(selectors.experience);
  const stage = document.querySelector(selectors.stage);
  const avatar = document.querySelector(selectors.avatar);
  const hitZones = document.querySelector(selectors.hitZones);
  const readyCue = document.querySelector(selectors.readyCue);
  const kickCount = document.querySelector(selectors.kickCount);

  if (!experience || !stage || !avatar || !hitZones || !readyCue || !kickCount) {
    return;
  }

  const hoverMedia = window.matchMedia("(hover: hover) and (pointer: fine)");
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  const counter = Notorious.createCounter(kickCount);
  const kick = Notorious.createKickController({
    experience,
    stage,
    avatar,
    counter,
    reducedMotionQuery,
  });

  let pointerHandled = false;

  const canHover = () => hoverMedia.matches;

  const syncHitZones = () => {
    const rect = avatar.getBoundingClientRect();
    const naturalW = Notorious.SPRITE.width;
    const naturalH = Notorious.SPRITE.height;
    const scale = Math.min(rect.width / naturalW, rect.height / naturalH);
    const drawW = naturalW * scale;
    const drawH = naturalH * scale;
    const left = (rect.width - drawW) / 2;
    const top = rect.height - drawH;

    hitZones.style.left = `${left}px`;
    hitZones.style.top = `${top}px`;
    hitZones.style.width = `${drawW}px`;
    hitZones.style.height = `${drawH}px`;
  };

  const showReady = (action) => {
    if (!canHover() || kick.isBusy || !action) {
      return;
    }
    readyCue.textContent = Notorious.ZONE_LABELS[action] || "";
    readyCue.dataset.zone = action;
    avatar.classList.add("is-ready");
    avatar.dataset.hover = action;
  };

  const hideReady = () => {
    avatar.classList.remove("is-ready");
    avatar.removeAttribute("data-hover");
    readyCue.dataset.zone = "";
  };

  const actionFromEvent = (event) => {
    const zone = event.target.closest("[data-action]");
    return zone ? zone.dataset.action : null;
  };

  const activate = (action) => {
    if (!action) {
      return false;
    }
    hideReady();
    return kick.trigger(action);
  };

  hitZones.addEventListener("pointerenter", (event) => {
    showReady(actionFromEvent(event));
  }, true);

  hitZones.addEventListener("pointermove", (event) => {
    const action = actionFromEvent(event);
    if (!action) {
      hideReady();
      return;
    }
    showReady(action);
  });

  hitZones.addEventListener("pointerleave", hideReady);

  hitZones.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) {
      return;
    }
    const action = actionFromEvent(event);
    if (!action) {
      return;
    }
    pointerHandled = true;
    activate(action);
  });

  hitZones.addEventListener("click", (event) => {
    const action = actionFromEvent(event);
    if (pointerHandled) {
      event.preventDefault();
      return;
    }
    activate(action);
  });

  hitZones.addEventListener("pointerup", () => {
    window.setTimeout(() => {
      pointerHandled = false;
    }, 80);
  });

  hitZones.addEventListener("pointercancel", () => {
    pointerHandled = false;
  });

  hoverMedia.addEventListener("change", () => {
    if (!canHover()) {
      hideReady();
    }
  });

  window.addEventListener("resize", syncHitZones);
  if (window.ResizeObserver) {
    new ResizeObserver(syncHitZones).observe(avatar);
  }

  syncHitZones();
  experience.classList.add("is-booted");
};
