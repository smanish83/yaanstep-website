/* Yaanstep Sprouts, slow things to watch: photo-style scenes (23 Dec 2026).
   Loaded before watch.js. Each scene here replaces the drawn scene with the same id, or is added after "after".
   The pictures were made with AI (assets/scene-photos). All movement is slow and smooth: no flashing, nothing brighter than a soft glow. */
(function () {
  'use strict';
  var TAU = Math.PI * 2, DIR = 'assets/scene-photos/', cache = {};
  function pic(name) {
    if (!cache[name]) { cache[name] = new Image(); cache[name].src = DIR + name + '.webp'; }
    var i = cache[name]; return i.complete && i.naturalWidth ? i : null;
  }
  function back(c, w, h, name, color) {
    c.fillStyle = color; c.fillRect(0, 0, w, h);
    var i = pic(name); if (i) c.drawImage(i, 0, 0, w, h);
    return !!i;
  }
  function glow(c, x, y, r, rgb, a) {
    var g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(' + rgb + ',' + a + ')'); g.addColorStop(.35, 'rgba(' + rgb + ',' + a * .38 + ')'); g.addColorStop(1, 'rgba(' + rgb + ',0)');
    c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
  }
  function thumb(name) { return '<image href="' + DIR + name + '.webp" width="64" height="64" preserveAspectRatio="xMidYMid slice" style="clip-path:inset(0 round 10px)"/>'; }

  var LIGHTS = [[405,85],[426,86],[392,99],[432,100],[449,105],[435,114],[377,118],[450,120],[419,124],[397,133],[374,134],[455,138],[386,143],[365,146],[457,154],[346,155],[433,155],[469,165],[373,168],[397,168],[436,169],[340,172],[358,172],[458,175],[500,177],[374,184],[324,188],[476,190],[460,195],[512,195],[498,198],[485,205],[329,210],[354,211],[472,212],[513,213],[325,224],[348,224],[491,228],[380,234],[337,235],[355,239],[474,239],[494,242],[405,243],[438,247],[340,249],[290,253],[393,253],[464,254],[484,254],[510,255],[314,257],[451,269],[523,270],[311,277],[408,277],[511,278],[484,279],[286,281],[378,285],[456,287],[523,289],[500,290],[301,295],[320,295],[342,295],[547,297],[443,300],[411,302],[276,305],[351,307],[519,307],[536,310],[453,321],[412,322],[312,326],[523,327],[295,330],[273,331],[535,335],[325,338],[420,338],[510,338],[371,340],[279,346],[497,346],[539,349],[518,350],[402,352],[458,354],[557,355],[297,356],[311,360],[522,365],[427,368],[278,369],[367,369],[567,369],[495,371],[444,375],[250,377],[543,378],[480,380],[322,386],[348,387],[591,394],[280,401],[264,402],[562,404],[576,409],[272,414],[537,415],[565,419],[517,423],[430,424],[552,430],[497,431],[305,433],[385,433],[525,435],[253,436],[274,438],[508,440],[352,447],[547,448],[332,457],[316,458],[406,459],[429,459],[452,461],[500,463],[381,465],[474,472],[419,474]];
  var HUES = ['255,214,140', '255,120,96', '120,205,150', '125,170,255', '255,190,90'];

  /* Lava lamp: soft wax worked out on a small grid, then drawn large inside the glass. */
  var GX = 398, GY = 156, GW = 174, GH = 292, NW = 87, NH = 146, small = null, sctx = null, data = null;
  function wax(t) {
    if (!small) { small = document.createElement('canvas'); small.width = NW; small.height = NH; sctx = small.getContext('2d'); data = sctx.createImageData(NW, NH); }
    var B = [[43, NH + 6, 34], [43, -12, 17]], i, x, y;
    for (i = 0; i < 6; i++) {
      var p = t * (0.085 + i * 0.011) + i * 1.9, up = 0.5 - 0.5 * Math.cos(p);
      B.push([43 + Math.sin(t * 0.13 + i * 2.3) * (9 + 9 * (1 - up)), NH - 14 - up * (NH - 30), 10.5 + (i % 3) * 2.6]);
    }
    var d = data.data, k = 0;
    for (y = 0; y < NH; y++) for (x = 0; x < NW; x++, k += 4) {
      var f = 0, nx = 0, ny = 0;
      for (i = 0; i < B.length; i++) { var dx = x - B[i][0], dy = (y - B[i][1]) * 0.9, q = B[i][2] * B[i][2] / (dx * dx + dy * dy + 1); f += q; nx += dx * q; ny += dy * q; }
      var a = (f - 0.92) / 0.16; a = a < 0 ? 0 : a > 1 ? 1 : a;
      if (!a) { d[k + 3] = 0; continue; }
      var edge = Math.min(1, (f - 0.92) / 1.1), lit = 0.62 + 0.38 * (y / NH), hi = Math.max(0, Math.min(1, (-nx - ny) / (14 * f))) * (1 - edge);
      d[k] = Math.min(255, 255 * (0.84 + 0.16 * lit) + 20 * hi); d[k + 1] = (78 + 92 * edge) * lit + 70 * hi; d[k + 2] = (96 - 22 * edge) * lit + 80 * hi; d[k + 3] = 240 * a;
    }
    sctx.putImageData(data, 0, 0); return small;
  }
  function glass(c) { c.beginPath(); c.moveTo(444, 159); c.lineTo(530, 159); c.quadraticCurveTo(546, 245, 560, 320); c.quadraticCurveTo(575, 392, 567, 418); c.lineTo(560, 445); c.lineTo(411, 445); c.lineTo(403, 418); c.quadraticCurveTo(397, 392, 413, 320); c.quadraticCurveTo(429, 245, 444, 159); c.closePath(); }

  // Fish: picture, width, height in the tank, speed, direction, tail speed.
  var FISH = [['yellowtang', 150, 150, 22, 1, 1.9], ['bluetang', 170, 285, 30, -1, 2.3], ['goldfish', 200, 395, 26, 1, 2.1], ['clownfish', 110, 225, 34, 1, 2.8], ['goldfish', 120, 105, 32, -1, 2.6], ['clownfish', 130, 440, 24, -1, 2.4]];
  var SEA = 0.505; // where the water starts in the sea photo

  window.YS_REAL_SCENES = [
    { id: 'fan', name: 'Ceiling fan', label: 'A ceiling fan with five wooden blades turning slowly round on a cream ceiling.', icon: '<rect width="64" height="64" rx="10" fill="#ead9bd"/>' + '<image href="' + DIR + 'fan.webp" x="3" y="3" width="58" height="58"/>',
      draw: function (c, w, h, t) {
        back(c, w, h, 'ceiling', '#ead2ab');
        var a = t * 0.8, f = pic('fan'), s = pic('fan-shadow'), D = 560;
        [[s, 26, 34], [f, 0, 0]].forEach(function (L) { if (!L[0]) return; c.save(); c.translate(w / 2 + L[1], h / 2 + L[2]); c.rotate(a); c.drawImage(L[0], -D / 2, -D / 2, D, D); c.restore(); });
        // The metal cap in the middle keeps still light on it, so it reads as real metal.
        glow(c, w / 2 - 14, h / 2 - 16, 40, '255,255,255', 0.28);
      } },
    { id: 'lights', name: 'Christmas lights', label: 'A Christmas tree in a dark room. Its small colored lights glow and dim in a slow wave that climbs the tree.', icon: thumb('tree'),
      draw: function (c, w, h, t) {
        back(c, w, h, 'tree', '#17130f');
        // The photo's own bulbs are dimmed first, so the glow that climbs the tree can be seen.
        c.fillStyle = 'rgba(6,6,12,.66)'; c.fillRect(0, 0, w, h);
        c.save(); c.globalCompositeOperation = 'lighter';
        glow(c, 420, 300, 330, '255,190,110', 0.06 + 0.04 * Math.sin(t * 0.5));
        LIGHTS.forEach(function (p, i) {
          var wave = 0.5 + 0.5 * Math.sin(t * 1.1 + p[1] / 62 + (i % 3) * 0.5), b = wave * wave * (3 - 2 * wave), hue = HUES[(i + (p[1] > 260 ? 2 : 0)) % 5];
          glow(c, p[0], p[1], 8 + 20 * b, hue, 0.06 + 0.94 * b);
          c.fillStyle = 'rgba(' + hue + ',' + (0.25 + 0.75 * b) + ')'; c.beginPath(); c.arc(p[0], p[1], 1.6 + 2 * b, 0, TAU); c.fill();
        });
        c.restore();
      } },
    { id: 'fireflies', after: 'lights', name: 'Fireflies', label: 'Fireflies drifting over a misty meadow at dusk, each one slowly glowing and fading.', icon: thumb('meadow') + '<circle cx="20" cy="40" r="3" fill="#f3f59a"/><circle cx="40" cy="46" r="2.5" fill="#f3f59a"/><circle cx="47" cy="33" r="2" fill="#f3f59a"/>',
      draw: function (c, w, h, t) {
        back(c, w, h, 'meadow', '#16303a');
        c.save(); c.globalCompositeOperation = 'lighter';
        for (var i = 0; i < 30; i++) {
          var far = (i % 5) / 4, x = w * ((i * 0.618) % 1) + Math.sin(t * 0.11 + i * 1.7) * 80 + Math.sin(t * 0.27 + i) * 22;
          var y = h * (0.5 + 0.42 * ((i * 0.377) % 1)) + Math.sin(t * 0.17 + i * 2.1) * 44;
          var b = Math.max(0, Math.sin(t * (0.42 + (i % 4) * 0.05) + i * 2.7)); b = b * b;
          glow(c, x, y, (16 + 26 * (1 - far)) * (0.6 + 0.4 * b), '214,240,110', 0.85 * b);
          c.fillStyle = 'rgba(255,255,205,' + 0.95 * b + ')'; c.beginPath(); c.arc(x, y, 1.4 + 1.8 * (1 - far), 0, TAU); c.fill();
        }
        c.restore();
      } },
    { id: 'lava', name: 'Lava lamp', label: 'A lava lamp glowing on a table. Soft orange wax slowly rises, joins, parts and sinks again.', icon: '<image href="' + DIR + 'lava.webp" x="-54" y="-16" width="168" height="105" style="clip-path:inset(15% 32% 24% 32% round 6px)"/>',
      draw: function (c, w, h, t) {
        back(c, w, h, 'lava', '#4a3550');
        c.save(); glass(c); c.clip(); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
        c.drawImage(wax(t + 30), GX, GY, GW, GH);
        // The shine of the glass goes back on top of the wax.
        c.globalCompositeOperation = 'lighter';
        var g = c.createLinearGradient(440, 0, 474, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,235,255,.2)'); g.addColorStop(1, 'rgba(255,255,255,0)');
        c.fillStyle = g; c.beginPath(); c.moveTo(462, 165); c.lineTo(470, 165); c.lineTo(456, 418); c.lineTo(436, 418); c.fill();
        c.restore();
      } },
    { id: 'fish', name: 'Fish tank', label: 'A fish tank with green plants and pebbles. A goldfish, a blue tang, a yellow tang and a clownfish swim slowly across and small bubbles rise.', icon: thumb('tank') + '<image href="' + DIR + 'fish-goldfish.webp" x="10" y="16" width="34" height="21"/><image href="' + DIR + 'fish-bluetang.webp" x="28" y="36" width="28" height="13"/>',
      draw: function (c, w, h, t) {
        back(c, w, h, 'tank', '#3c7f86');
        FISH.forEach(function (f, i) {
          var im = pic('fish-' + f[0]); if (!im) return;
          var fw = f[1], fh = fw * im.naturalHeight / im.naturalWidth, span = w + fw * 2, d = f[4];
          var go = (t * f[3] + i * 263) % span, x = d > 0 ? go - fw : w + fw - go, y = f[2] + Math.sin(t * 0.45 + i * 1.7) * 20;
          c.save(); c.translate(x, y); c.rotate(Math.cos(t * 0.45 + i * 1.7) * 0.06 * d); c.scale(-d, 1);
          // The body bends towards the tail: the picture is drawn in thin upright strips that swing a little more each time.
          var n = 26, sw = im.naturalWidth / n, dw = fw / n;
          for (var k = 0; k < n; k++) { var q = k / n, wag = Math.sin(t * f[5] - q * 2.6 + i) * fw * 0.05 * q * q; c.drawImage(im, k * sw, 0, sw, im.naturalHeight, -fw / 2 + k * dw, -fh / 2 + wag, dw + 0.7, fh); }
          c.restore();
        });
        for (var b = 0; b < 16; b++) {
          var by = h - 60 - ((t * (24 + (b % 4) * 7) + b * 61) % (h - 70)), bx = (b % 2 ? 330 : 640) + (b % 5) * 9 + Math.sin(t * 1.1 + b) * 7, r = 2.5 + (b % 3) * 1.8;
          c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 1.3; c.fillStyle = 'rgba(255,255,255,.16)'; c.beginPath(); c.arc(bx, by, r, 0, TAU); c.fill(); c.stroke();
          c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.arc(bx - r * .35, by - r * .35, r * .25, 0, TAU); c.fill();
        }
      } },
    { id: 'snow', name: 'Falling snow', label: 'Snow falling slowly past a wooden cabin with warm windows, on a hill with snowy trees at dusk.', icon: thumb('snow') + '<g fill="#fff"><circle cx="12" cy="14" r="2"/><circle cx="27" cy="24" r="1.6"/><circle cx="50" cy="12" r="2"/><circle cx="18" cy="40" r="1.8"/><circle cx="55" cy="44" r="2"/></g>',
      draw: function (c, w, h, t) {
        back(c, w, h, 'snow', '#2c4058');
        for (var i = 0; i < 170; i++) {
          var near = i % 9 === 0 ? 1 : (i % 3) / 4, r = 1 + near * 4.2, fall = 18 + near * 44;
          var y = ((i * 0.7548 % 1) * h + t * fall) % (h + 30) - 15, x = (((i * 0.5698 % 1) * w + Math.sin(t * 0.35 + i) * (14 + near * 30) + t * 5) % (w + 40) + w + 40) % (w + 40) - 20;
          if (near === 1) glow(c, x, y, r * 1.7, '255,255,255', 0.75); else { c.fillStyle = 'rgba(255,255,255,' + (0.5 + near * 0.45) + ')'; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
        }
      } },
    { id: 'waves', name: 'Sea waves', label: 'Gentle sea waves at sunset, with a small wooden sailing boat rocking slowly.', icon: thumb('sea') + '<image href="' + DIR + 'boat.webp" x="10" y="16" width="26" height="29"/>',
      draw: function (c, w, h, t) {
        back(c, w, h, 'sea', '#c58a6a');
        var im = pic('sea'), hy = Math.round(h * SEA); if (!im) return;
        // The photo of the water is drawn again in thin flat strips. Each strip moves a little, more near the bottom, so the sea rolls.
        for (var y = hy; y < h; y += 3) {
          var q = (y - hy) / (h - hy), wob = Math.sin(t * 0.9 - 26 * Math.sqrt(q + .02)) , dx = Math.sin(t * 0.6 + 14 / (q + .16)) * (1 + 9 * q), dy = wob * (0.4 + 13 * q);
          var sy = Math.max(hy, Math.min(h - 4, hy + (y - hy) * 0.95 + dy)); c.drawImage(im, 0, sy, w, 3, dx - 12, y, w + 24, 3.6);
        }
        var b = pic('boat'), bx = w * 0.27 + Math.sin(t * 0.09) * 90, by = h * SEA + 74 + Math.sin(t * 0.8) * 5;
        if (b) {
          var bw = 150, bh = bw * b.naturalHeight / b.naturalWidth;
          c.save(); c.translate(bx, by + 2); c.scale(1, -0.32); c.globalAlpha = 0.2; c.drawImage(b, -bw / 2 + Math.sin(t * 1.1) * 3, -bh * 0.96, bw, bh); c.restore();
          c.save(); c.beginPath(); c.rect(0, 0, w, by - 5); c.clip(); c.translate(bx, by); c.rotate(Math.sin(t * 0.7) * 0.045); c.drawImage(b, -bw / 2, -bh * 0.96, bw, bh); c.restore();
          c.strokeStyle = 'rgba(255,226,196,.5)'; c.lineWidth = 2; for (var k = 0; k < 3; k++) { c.beginPath(); c.ellipse(bx, by - 3 + k * 5, 62 + k * 13 + Math.sin(t + k) * 5, 3 + k, 0, 0.1, Math.PI - 0.1); c.stroke(); }
        }
      } },
    { id: 'pinwheel', name: 'Pinwheel', label: 'A shiny red, yellow, blue and green pinwheel turning slowly on a stick in a sunny garden.', icon: thumb('garden') + '<image href="' + DIR + 'pinwheel.webp" x="8" y="5" width="48" height="48"/>',
      draw: function (c, w, h, t) {
        back(c, w, h, 'garden', '#9dbb86');
        var im = pic('pinwheel'), x = w / 2, y = h * 0.47, D = 430; if (!im) return;
        c.save(); c.translate(x, y); c.rotate(t * 0.75); c.drawImage(im, -D / 2, -D / 2, D, D); c.restore();
        glow(c, x - 3, y - 4, 10, '255,255,255', 0.6);
      } },
    { id: 'balloons', name: 'Floating balloons', label: 'Shiny red, blue, yellow and green balloons floating slowly up into a pale sky.', icon: '<rect width="64" height="64" rx="10" fill="#cfe6f5"/><image href="' + DIR + 'balloon-red.webp" x="6" y="8" width="30" height="40"/><image href="' + DIR + 'balloon-blue.webp" x="29" y="18" width="28" height="37"/>',
      draw: function (c, w, h, t) {
        var g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#9cc9ea'); g.addColorStop(1, '#eef6fb'); c.fillStyle = g; c.fillRect(0, 0, w, h);
        for (var i = 0; i < 9; i++) {
          var im = pic('balloon-' + ['red', 'blue', 'yellow', 'green'][i % 4]), bw = 84 + (i % 3) * 26, bh = bw * 1.33, span = h + bh + 220;
          var y = h + bh - ((t * (15 + (i % 3) * 5) + i * span / 9 + 200) % span), x = w * (0.08 + 0.84 * ((i * 0.618) % 1)) + Math.sin(t * 0.3 + i) * 18, a = Math.sin(t * 0.4 + i) * 0.05;
          c.save(); c.translate(x, y); c.rotate(a);
          c.strokeStyle = 'rgba(80,95,105,.7)'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(0, bh / 2 - 4); c.bezierCurveTo(8, bh / 2 + 40, -8, bh / 2 + 70, 3, bh / 2 + 120); c.stroke();
          if (im) c.drawImage(im, -bw / 2, -bh / 2, bw, bh);
          c.restore();
        }
      } }
  ];
  ['ceiling', 'fan', 'fan-shadow', 'tree', 'meadow', 'lava', 'balloon-red', 'balloon-blue', 'balloon-yellow', 'balloon-green', 'tank', 'fish-goldfish', 'fish-bluetang', 'fish-yellowtang', 'fish-clownfish', 'snow', 'sea', 'boat', 'garden', 'pinwheel'].forEach(pic);
}());
