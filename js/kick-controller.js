window.Notorious = window.Notorious || {};

Notorious.createKickController = function createKickController(options) {
  const timing = Notorious.TIMING;
  const experience = options.experience;
  const stage = options.stage;
  const avatar = options.avatar;
  const counter = options.counter;
  const reducedMotionQuery = options.reducedMotionQuery;

  const timers = [];
  let isBusy = false;

  const clearTimers = () => {
    timers.forEach((id) => window.clearTimeout(id));
    timers.length = 0;
  };

  const schedule = (fn, delay) => {
    const id = window.setTimeout(fn, delay);
    timers.push(id);
    return id;
  };

  const resetVisualState = () => {
    experience.classList.remove("is-impact", "is-flash", "is-pow", "is-taunt-line");
    stage.classList.remove("is-shake", "is-shake-soft");
    avatar.classList.remove(
      "is-anticipate",
      "is-kick",
      "is-recover",
      "is-busy",
      "is-punch-anticipate",
      "is-punch",
      "is-taunt-anticipate",
      "is-taunt",
    );
  };

  const finish = () => {
    resetVisualState();
    isBusy = false;
  };

  const playFullKick = () => {
    avatar.classList.add("is-busy", "is-anticipate");

    schedule(() => {
      avatar.classList.remove("is-anticipate");
      avatar.classList.add("is-kick");
    }, timing.anticipationMs);

    schedule(() => {
      experience.classList.add("is-impact", "is-flash");
      stage.classList.add("is-shake");
      counter.increment();
    }, timing.impactMs);

    schedule(() => {
      experience.classList.remove("is-flash");
      stage.classList.remove("is-shake");
      avatar.classList.remove("is-kick");
      avatar.classList.add("is-recover");
    }, timing.impactMs + timing.flashMs);

    schedule(() => {
      experience.classList.remove("is-impact");
    }, timing.impactMs + timing.boomMs);

    schedule(finish, timing.recoveryMs);
  };

  const playReducedKick = () => {
    avatar.classList.add("is-busy", "is-kick");
    experience.classList.add("is-impact");
    counter.increment();

    schedule(() => {
      experience.classList.remove("is-impact");
      finish();
    }, 320);
  };

  const playPunch = () => {
    const punch = timing.punch;
    avatar.classList.add("is-busy", "is-punch-anticipate");

    schedule(() => {
      avatar.classList.remove("is-punch-anticipate");
      avatar.classList.add("is-punch");
    }, punch.anticipationMs);

    schedule(() => {
      experience.classList.add("is-pow");
      stage.classList.add("is-shake-soft");
      counter.increment();
    }, punch.impactMs);

    schedule(() => {
      stage.classList.remove("is-shake-soft");
    }, punch.impactMs + punch.flashMs);

    schedule(() => {
      avatar.classList.remove("is-punch");
      avatar.classList.add("is-recover");
    }, punch.impactMs + punch.flashMs);

    schedule(() => {
      experience.classList.remove("is-pow");
    }, punch.impactMs + punch.lineMs);

    schedule(finish, punch.recoveryMs);
  };

  const playReducedPunch = () => {
    avatar.classList.add("is-busy", "is-punch");
    experience.classList.add("is-pow");
    counter.increment();

    schedule(() => {
      experience.classList.remove("is-pow");
      finish();
    }, 280);
  };

  const playTaunt = () => {
    const taunt = timing.taunt;
    avatar.classList.add("is-busy", "is-taunt-anticipate");

    schedule(() => {
      avatar.classList.remove("is-taunt-anticipate");
      avatar.classList.add("is-taunt");
      experience.classList.add("is-taunt-line");
      counter.increment();
    }, taunt.anticipationMs);

    schedule(() => {
      experience.classList.remove("is-taunt-line");
      avatar.classList.remove("is-taunt");
      avatar.classList.add("is-recover");
    }, taunt.holdMs);

    schedule(finish, taunt.recoveryMs);
  };

  const playReducedTaunt = () => {
    avatar.classList.add("is-busy", "is-taunt");
    experience.classList.add("is-taunt-line");
    counter.increment();

    schedule(() => {
      experience.classList.remove("is-taunt-line");
      finish();
    }, 320);
  };

  const playByAction = (action) => {
    if (reducedMotionQuery.matches) {
      if (action === "punch") {
        playReducedPunch();
        return;
      }
      if (action === "taunt") {
        playReducedTaunt();
        return;
      }
      playReducedKick();
      return;
    }

    if (action === "punch") {
      playPunch();
      return;
    }
    if (action === "taunt") {
      playTaunt();
      return;
    }
    playFullKick();
  };

  return {
    get isBusy() {
      return isBusy;
    },
    trigger(action) {
      if (isBusy) {
        return false;
      }

      isBusy = true;
      clearTimers();
      resetVisualState();
      playByAction(action || "kick");
      return true;
    },
  };
};
