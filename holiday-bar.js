/* Holiday announcement bar: date windows strictly in Moscow time (UTC+3),
   computed from UTC epoch milliseconds, independent of the visitor's timezone. */
(function () {
  var W2 = Date.parse("2026-12-30T12:00:00+03:00"); // 30.12.2026 12:00 MSK
  var W3 = Date.parse("2027-01-03T00:00:00+03:00"); // 03.01.2027 00:00 MSK
  var W4 = Date.parse("2027-01-07T00:00:00+03:00"); // 07.01.2027 00:00 MSK
  var TEXTS = {
    1: "Работаем до 30 декабря (10:00–12:00) и с 3 января с 10:00 · Запись открыта ежедневно, даже 31, 1 и 2 января",
    2: "Работаем с 3 января с 10:00 · Свободные подъёмники без очередей · Запись открыта ежедневно, даже 31, 1 и 2 января",
    3: "Работаем в праздники в обычном режиме 10:00–21:00 · Свободные подъёмники, бесплатная диагностика по 30 пунктам",
  };

  function windowAt(nowMs) {
    var t = typeof nowMs === "number" ? nowMs : Date.now();
    if (t >= W4) return 4;
    if (t >= W3) return 3;
    if (t >= W2) return 2;
    return 1;
  }

  function apply(bar, nowMs) {
    bar = bar || document.getElementById("holiday-bar");
    var w = windowAt(nowMs);
    document.documentElement.setAttribute("data-holiday", String(w));
    if (!bar) return w;
    bar.setAttribute("data-window", String(w));
    if (w === 4) {
      bar.hidden = true;
    } else {
      bar.hidden = false;
      var text = bar.querySelector("[data-holiday-text]");
      if (text && text.textContent !== TEXTS[w]) text.textContent = TEXTS[w];
    }
    return w;
  }

  function nextBoundary(nowMs) {
    if (nowMs < W2) return W2;
    if (nowMs < W3) return W3;
    if (nowMs < W4) return W4;
    return null;
  }

  function schedule() {
    var next = nextBoundary(Date.now());
    if (next === null) return;
    var delay = Math.min(Math.max(next - Date.now() + 1000, 1000), 2147483000);
    window.setTimeout(function () {
      apply();
      schedule();
    }, delay);
  }

  window.AVKHolidayBar = { windowAt: windowAt, apply: apply, texts: TEXTS };

  // Runs in <head>: mark the window before the bar is parsed, so window 4 never flashes.
  document.documentElement.setAttribute("data-holiday", String(windowAt(Date.now())));

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      apply();
      schedule();
    });
  } else {
    apply();
    schedule();
  }
})();
