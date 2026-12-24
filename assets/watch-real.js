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

  window.YS_REAL_SCENES = [
    { id: 'fan', name: 'Ceiling fan', label: 'A ceiling fan with five wooden blades turning slowly round on a cream ceiling.', icon: '<rect width="64" height="64" rx="10" fill="#ead9bd"/>' + '<image href="' + DIR + 'fan.webp" x="3" y="3" width="58" height="58"/>',
      draw: function (c, w, h, t) {
        back(c, w, h, 'ceiling', '#ead2ab');
        var a = t * 0.8, f = pic('fan'), s = pic('fan-shadow'), D = 560;
        [[s, 26, 34], [f, 0, 0]].forEach(function (L) { if (!L[0]) return; c.save(); c.translate(w / 2 + L[1], h / 2 + L[2]); c.rotate(a); c.drawImage(L[0], -D / 2, -D / 2, D, D); c.restore(); });
        // The metal cap in the middle keeps still light on it, so it reads as real metal.
        glow(c, w / 2 - 14, h / 2 - 16, 40, '255,255,255', 0.28);
      } },
    { id: 'lights', name: 'Christmas lights', label: 'A Christmas tree in a dark room. Its small colored lights slowly glow brighter and dimmer.', icon: thumb('tree'),
      draw: function (c, w, h, t) {
        back(c, w, h, 'tree', '#17130f');
        c.fillStyle = 'rgba(8,8,14,.28)'; c.fillRect(0, 0, w, h);
        c.save(); c.globalCompositeOperation = 'lighter';
        glow(c, 420, 300, 330, '255,190,110', 0.07 + 0.03 * Math.sin(t * 0.35));
        LIGHTS.forEach(function (p, i) {
          var b = 0.5 + 0.5 * Math.sin(t * (0.45 + (i % 5) * 0.06) + i * 2.4);
          glow(c, p[0], p[1], 9 + 13 * b, HUES[i % 5], 0.2 + 0.72 * b);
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
  ['ceiling', 'fan', 'fan-shadow', 'tree', 'meadow', 'lava', 'balloon-red', 'balloon-blue', 'balloon-yellow', 'balloon-green'].forEach(pic);
}());
