function style(theme, width) {
  function combineTheme(obj) {
    if (typeof obj[theme] === "string") {
      return obj[theme];
    } else {
      return Object.assign({}, obj.base, obj[theme]);
    }
  }

  function combineState(obj) {
    var states = {
      playing: [],
      cashed: [],
      lost: [],
      starting: [],
      startingBetting: ["starting", "playing"],
      progress: [],
      progressPlaying: ["progress", "playing"],
      progressCashed: ["progress", "cashed"],
      ended: [],
      endedCashed: ["ended", "cashed"],
      connecting: [],
    };
    var ret = {};
    Object.keys(states).forEach(function (state) {
      var sups = states[state];
      var res = Object.assign({}, obj.base || {});
      sups.forEach(function (sup) {
        Object.assign(res, obj[sup] || {});
      });
      Object.assign(res, obj[state]);
      ret[state] = res;
    });
    return ret;
  }

  function fontSizeNum(times) {
    return (times * width) / 100;
  }

  function fontSizePx(times) {
    var fontSize = fontSizeNum(times);
    return fontSize.toFixed(2) + "px";
  }
  var fillStyle = combineTheme({
    white: "black",
    black: "#7a7f99",
  });
  return {
    fontSizeNum: fontSizeNum,
    fontSizePx: fontSizePx,
    axis: {
      lineWidth: 1,
      font: "11px 'Inter', 'Poppins', sans-serif",
      textAlign: "center",
      strokeStyle: "rgba(255, 255, 255, 0.04)",
      fillStyle: fillStyle,
    },
    data: combineState({
      base: {
        textAlign: "center",
        textBaseline: "middle",
      },
      starting: {
        font: fontSizePx(5) + " Verdana",
        fillStyle: "grey",
      },
      progress: {
        font: fontSizePx(20) + " Verdana",
        fillStyle: "#aaa",
      },
      ended: {
        font: fontSizePx(15) + " Verdana",
        fillStyle: "#f55046",
      },
      connecting: {
        font: fontSizePx(10) + " Verdana",
        fillStyle: "#9370db",
      },
    }),
    graph: combineState({
      base: {
        strokeStyle: "grey",
      },
      progress: {
        strokeStyle: "#FFFFFF",
      },
      ended: {
        strokeStyle: "#D4AF3C",
      },
    }),
  };
}
let Engine = {
  gameState: "IN_PROGRESS", // either: STARTING, IN_PROGRESS,  ENDED, CONECTING
  gameCrash: 0,
  graphPayout: 1,
  visualMode: "chart",
};

function getEmHeight(font) {
  var sp = document.createElement("span");
  sp.style.font = font;
  sp.style.display = "inline";
  sp.textContent = "Hello world!";
  document.body.appendChild(sp);
  var emHeight = sp.offsetHeight;
  document.body.removeChild(sp);
  return emHeight;
}

function tickSeparation(s) {
  if (!Number.isFinite(s)) {
    throw new Error("Is not a number: ", s);
  }
  var r = 1;
  while (true) {
    if (r > s) {
      return r;
    }
    r *= 2;
    if (r > s) {
      return r;
    }
    r *= 5;
  }
}

function Graph() {
  this.canvas = null;
  this.ctx = null;
  this.animRequest = null;
  this.renderBound = this.render.bind(this);
}

Graph.prototype.startRendering = function (canvasNode, config) {
  console.assert(!this.canvas && !this.ctx);
  if (!canvasNode.getContext) {
    return console.error("No canvas");
  }
  this.ctx = canvasNode.getContext("2d");
  this.canvas = canvasNode;
  this.configPlotSettings(config, true);
  this.animRequest = window.requestAnimationFrame(this.renderBound);
};

Graph.prototype.stopRendering = function () {
  window.cancelAnimationFrame(this.animRequest);
  this.canvas = this.ctx = null;
};

Graph.prototype.configPlotSettings = function (config, forceUpdate) {
  const canvas = this.canvas;
  const parent = canvas.parentElement;

  var devicePixelRatio = window.devicePixelRatio || 1;
  var backingStoreRatio =
    this.ctx.webkitBackingStorePixelRatio ||
    this.ctx.mozBackingStorePixelRatio ||
    this.ctx.msBackingStorePixelRatio ||
    this.ctx.oBackingStorePixelRatio ||
    this.ctx.backingStorePixelRatio ||
    1;
  var ratio = devicePixelRatio / backingStoreRatio;
  
  if (
    this.canvasWidth !== config.width ||
    this.canvasHeight !== config.height ||
    this.devicePixelRatio !== devicePixelRatio ||
    this.backingStoreRatio !== backingStoreRatio ||
    forceUpdate
  ) {
    // this.canvasWidth = config.width;

    // this.canvasHeight = config.height;
    //  // Use actual canvas dimensions
    this.canvasWidth = parent.clientWidth;
    this.canvasHeight = parent.clientHeight;
    this.devicePixelRatio = devicePixelRatio;
    this.backingStoreRatio = backingStoreRatio;
    this.canvas.style.width = parent.clientWidth + "px";
    this.canvas.style.height = parent.clientHeight + "px";
    this.canvas.width = parent.clientWidth * ratio;
        this.canvas.height = parent.clientHeight * ratio;
  }
  this.ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  this.style = style(config.currentTheme, this.canvasWidth);
  this.xMinTickSeparation = 1 * this.ctx.measureText("10000").width;
    this.yMinTickSeparation =
    getEmHeight(this.style.axis.font) *
      (config.controlsSize === "small" ? 1.75 : 4) +
    25;
  var isMobile = this.canvasWidth < 768;
  this.xStart = isMobile ? 30 : 60;
  this.yStart = isMobile ? 50 : 80;
  this.plotWidth = this.canvasWidth - this.xStart - (isMobile ? 60 : 100);
  this.plotHeight = this.canvasHeight - this.yStart - (isMobile ? 50 : 80);
  this.XDA = 5000;
  this.YDA = 200;
};

Graph.prototype.calculatePlotValues = function () {
  this.growth = calcGrowthFromMulti(Engine.multi);
  this.XBEG = 1;
  this.YBEG = Math.max(this.XDA, this.growth);
  this.YPayoutBeg = 100;
  this.YPayoutEnd = Math.max(this.YDA, 100 * Engine.multi);
  this.XScale = this.plotWidth / (this.YBEG - this.XBEG);
  
  this.YScale = this.plotHeight / (this.YPayoutEnd - this.YPayoutBeg);

  Engine.graphPayout = 100 * Engine.multi;
};

Graph.prototype.trX = function (t) {
  return this.XScale * (t - this.XBEG);
};

Graph.prototype.trY = function (p) {
  return -(this.YScale * (p - this.YPayoutBeg));
};

Graph.prototype.render = function () {
  this.calculatePlotValues();
  this.clean();
  this.ctx.save();
  this.ctx.translate(this.xStart, this.canvasHeight - this.yStart);
  this.drawAxes();
  this.drawGraph();
  this.ctx.restore();

  this.drawGameData();
  this.animRequest = window.requestAnimationFrame(this.renderBound);
};

Graph.prototype.clean = function () {
  this.ctx.clearRect(0, 0, this.canvasWidth, this.canvasHeight);
};

Graph.prototype.drawGraph = function () {
  var ctx = this.ctx;

  var isEnded = Engine.gameState === "ENDED";
  var lineColor = isEnded ? "#ff4757" : "#ffbc00";
  var glowColor = isEnded ? "rgba(255, 71, 87, 0.55)" : "rgba(255, 188, 0, 0.45)";
  var fillTop = isEnded ? "rgba(255, 71, 87, 0.32)" : "rgba(255, 188, 0, 0.28)";
  var fillBottom = isEnded ? "rgba(255, 71, 87, 0)" : "rgba(255, 188, 0, 0)";

  var step = Math.max(0.5, 2 / this.XScale);

  var points = [];
  var t;
  for (t = this.XBEG; t < this.growth; t += step) {
    points.push([this.trX(t), this.trY(100 * Math.pow(Math.E, 0.00006 * t))]);
  }
  points.push([
    this.trX(this.growth),
    this.trY(100 * Math.pow(Math.E, 0.00006 * this.growth)),
  ]);
  var lastX = points[points.length - 1][0];
  var lastY = points[points.length - 1][1];

  ctx.save();
  var fillGrad = ctx.createLinearGradient(0, this.trY(this.YPayoutEnd), 0, 0);
  fillGrad.addColorStop(0, fillTop);
  fillGrad.addColorStop(1, fillBottom);
  ctx.fillStyle = fillGrad;
  ctx.beginPath();
  ctx.moveTo(points[0][0], 0);
  for (var i = 0; i < points.length; i++) {
    ctx.lineTo(points[i][0], points[i][1]);
  }
  ctx.lineTo(lastX, 0);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.shadowColor = glowColor;
  ctx.shadowBlur = 14;
  ctx.strokeStyle = lineColor;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (var j = 1; j < points.length; j++) {
    ctx.lineTo(points[j][0], points[j][1]);
  }
  ctx.stroke();
  ctx.restore();

  if (Engine.gameState === "IN_PROGRESS" || isEnded) {
    ctx.save();
    ctx.shadowColor = glowColor;
    ctx.shadowBlur = 16;
    ctx.fillStyle = lineColor;
    ctx.beginPath();
    ctx.arc(lastX, lastY, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(lastX, lastY, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
};

Graph.prototype.drawAxes = function () {
  var ctx = this.ctx;
  Object.assign(ctx, this.style.axis);

  var payoutSeparation = tickSeparation(this.yMinTickSeparation / this.YScale);
  var timeSeparation = Math.max(1000, tickSeparation(this.xMinTickSeparation / this.XScale));

  var x, y, payout, time;

  ctx.save();
  ctx.strokeStyle = "rgba(255, 255, 255, 0.04)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  payout = this.YPayoutBeg + payoutSeparation;
  for (; payout < this.YPayoutEnd; payout += payoutSeparation) {
    y = this.trY(payout);
    ctx.moveTo(0, y);
    ctx.lineTo(this.plotWidth, y);
  }
  time = timeSeparation;
  for (; time < this.YBEG; time += timeSeparation) {
    x = this.trX(time);
    ctx.moveTo(x, 0);
    ctx.lineTo(x, -this.plotHeight);
  }
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = "#5e6478";
  ctx.font = "11px 'Inter', 'Poppins', sans-serif";
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  payout = this.YPayoutBeg + payoutSeparation;
  for (; payout < this.YPayoutEnd; payout += payoutSeparation) {
    y = this.trY(payout);
    ctx.fillText(payout / 100 + "x", this.plotWidth + 14, y);
  }

  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  time = timeSeparation;
  for (; time < this.YBEG; time += timeSeparation) {
    x = this.trX(time);
    ctx.fillText(time / 1000 + "s", x, 14);
  }
};

Graph.prototype.drawGameData = function () {
  var style = this.style.data;
  var ctx = this.ctx;

  if (Engine.gameState === "STARTING") {
    Object.assign(ctx, style.starting);
  } else if (Engine.gameState === "IN_PROGRESS") {
    Object.assign(ctx, style.progress);
  } else if (Engine.gameState === "ENDED") {
    Object.assign(ctx, style.ended);
  }
};

function calcGrowthFromMulti(multi) {
  return Math.log(multi) / Math.log(Math.E) / 0.00006;
}

module.exports = {
  Engine,
  Graph,
};
