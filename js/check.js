// The checklist logic: pre-ticks, score and word count.
// Pre-ticks are only hints from simple word checks; the user decides.
(function () {
  function hasWord(text, word) {
    // Short plain words (like "but", "user") must match a whole word,
    // so "but" doesn't match "attribute". Longer hints match anywhere.
    if (/^[a-z]+$/.test(word) && word.length <= 4) {
      return new RegExp("\\b" + word + "\\b").test(text);
    }
    return text.indexOf(word) !== -1;
  }

  function preTicks(answer, checklist) {
    var text = " " + String(answer || "").toLowerCase().replace(/\s+/g, " ") + " ";
    var ticks = {};
    checklist.forEach(function (item) {
      ticks[item.id] = item.words.some(function (w) { return hasWord(text, w); });
    });
    return ticks;
  }

  function score(ticks, checklist) {
    return checklist.filter(function (item) { return ticks[item.id]; }).length;
  }

  function wordCount(text) {
    var t = String(text || "").trim();
    return t ? t.split(/\s+/).length : 0;
  }

  function label(points) {
    if (points >= 5) return "Strong answer";
    if (points >= 3) return "Good start";
    if (points >= 1) return "Needs work";
    return "Let's build it up";
  }

  window.PMP_CHECK = { preTicks: preTicks, score: score, wordCount: wordCount, label: label, hasWord: hasWord };
})();
