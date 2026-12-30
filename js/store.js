// Saves practice attempts in this browser only (localStorage).
(function () {
  var KEY = "pmp.v1";

  function load() {
    try {
      var data = JSON.parse(localStorage.getItem(KEY));
      if (data && Array.isArray(data.attempts)) return data;
    } catch (e) { /* bad or missing data: start fresh */ }
    return { attempts: [] };
  }

  function save(data) {
    try { localStorage.setItem(KEY, JSON.stringify(data)); return true; }
    catch (e) { return false; }
  }

  window.PMP_STORE = {
    all: function () { return load().attempts; },
    get: function (id) {
      return load().attempts.find(function (a) { return a.id === id; }) || null;
    },
    put: function (attempt) {
      var data = load();
      var i = data.attempts.findIndex(function (a) { return a.id === attempt.id; });
      if (i >= 0) data.attempts[i] = attempt; else data.attempts.push(attempt);
      return save(data);
    },
    clear: function () { return save({ attempts: [] }); }
  };
})();
