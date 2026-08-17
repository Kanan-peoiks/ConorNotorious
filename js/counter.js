window.Notorious = window.Notorious || {};

Notorious.createCounter = function createCounter(valueElement) {
  const settings = Notorious.COUNTER;
  let count = settings.initial;

  const format = (value) => {
    const digits = Math.max(settings.minDigits, String(value).length);
    return String(value).padStart(digits, "0");
  };

  const render = () => {
    valueElement.textContent = format(count);
  };

  render();

  return {
    increment() {
      count += 1;
      render();
      return count;
    },
    get value() {
      return count;
    },
  };
};
