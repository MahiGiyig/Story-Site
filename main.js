// Keeps the parts of each looping animation in step with one another.
setInterval(function () {
  [['#top', 30000, 'hPos'], ['.team-stage', 20000, 'tPosM'], ['.stairs', 12000, 'climbT']].forEach(function (cfg) {
    document.querySelectorAll(cfg[0]).forEach(function (root) {
      if (!root.getAnimations) return;
      var an = root.getAnimations({ subtree: true }).filter(function (a) {
        return a.effect && a.effect.getTiming().duration === cfg[1];
      });
      var master = an.find(function (a) { return a.animationName === cfg[2]; });
      if (!master || master.currentTime == null) return;
      var t = master.currentTime;
      an.forEach(function (a) {
        if (a !== master && Math.abs((a.currentTime || 0) - t) > 60) a.currentTime = t;
      });
    });
  });
}, 400);
