/* Awi — the apprentice robot mascot (original artwork, inline SVG).
   mascot(pose) returns an SVG string. Poses: "wave", "cheer", "point", "think". */
(function () {
  "use strict";
  var INK = "#1D2550", BLUE = "#1B45D7", SKY = "#7EE8FF", PINK = "#FF8FAB", SUN = "#FFCE45";

  function arm(d, cls) {
    return '<g class="' + cls + '"><path d="' + d + '" stroke="' + INK + '" stroke-width="20" stroke-linecap="round" fill="none"/>' +
      '<path d="' + d + '" stroke="#fff" stroke-width="10" stroke-linecap="round" fill="none"/></g>';
  }
  function hand(x, y) {
    return '<circle cx="' + x + '" cy="' + y + '" r="11" fill="#fff" stroke="' + INK + '" stroke-width="5"/>';
  }
  function sponge(x, y) {
    return '<g><rect x="' + (x - 16) + '" y="' + (y - 26) + '" width="32" height="20" rx="6" fill="' + SUN + '" stroke="' + INK + '" stroke-width="4"/>' +
      '<rect x="' + (x - 16) + '" y="' + (y - 14) + '" width="32" height="8" rx="3" fill="#5FD3A8" stroke="' + INK + '" stroke-width="4"/>' +
      '<g class="m-bubbles" fill="#fff" stroke="' + INK + '" stroke-width="3">' +
      '<circle cx="' + (x - 22) + '" cy="' + (y - 34) + '" r="6"/><circle cx="' + (x - 8) + '" cy="' + (y - 44) + '" r="4"/><circle cx="' + (x - 26) + '" cy="' + (y - 52) + '" r="3"/></g></g>';
  }

  var POSES = {
    wave: function () {
      return arm("M70 168 Q52 188 58 206", "m-arm-l") + hand(58, 208) +
        '<g class="m-wave">' + arm("M152 170 Q194 164 198 130", "") + hand(198, 124) + sponge(200, 120) + "</g>";
    },
    cheer: function () {
      return '<g class="m-wave-l">' + arm("M68 170 Q26 164 22 130", "") + hand(22, 124) + "</g>" +
        '<g class="m-wave">' + arm("M152 170 Q194 164 198 130", "") + hand(198, 124) + "</g>";
    },
    point: function () {
      return arm("M70 168 Q52 188 58 206", "m-arm-l") + hand(58, 208) +
        '<g class="m-nudge">' + arm("M150 168 Q180 168 196 156", "") + hand(198, 154) + "</g>";
    },
    think: function () {
      return arm("M70 168 Q52 188 58 206", "m-arm-l") + hand(58, 208) +
        arm("M152 172 Q176 168 172 146", "") + hand(170, 142);
    },
  };

  window.mascot = function (pose, label) {
    var arms = (POSES[pose] || POSES.wave)();
    return '<svg class="mascot mascot--' + (pose || "wave") + '" viewBox="0 0 220 260" role="img" aria-label="' + (label || "") + '">' +
      '<ellipse class="m-shadow" cx="110" cy="250" rx="56" ry="7" fill="' + INK + '" opacity=".12"/>' +
      '<g class="m-body">' +
        // legs
        '<rect x="80" y="206" width="22" height="36" rx="10" fill="#fff" stroke="' + INK + '" stroke-width="5"/>' +
        '<rect x="118" y="206" width="22" height="36" rx="10" fill="#fff" stroke="' + INK + '" stroke-width="5"/>' +
        // torso + apron
        '<rect x="62" y="146" width="96" height="76" rx="34" fill="#fff" stroke="' + INK + '" stroke-width="5"/>' +
        '<path d="M80 160 H140 V196 Q140 214 122 214 H98 Q80 214 80 196 Z" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' +
        '<path d="M110 168 L124 192 L96 192 Z" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>' +
        '<path d="M110 180 L116 192 L110 188 L104 192 Z" fill="#fff"/>' +
        // head
        '<g class="m-head">' +
          '<circle cx="40" cy="96" r="13" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="5"/>' +
          '<circle cx="180" cy="96" r="13" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="5"/>' +
          '<g class="m-antenna"><path d="M146 44 L158 16" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>' +
          '<circle cx="160" cy="12" r="9" fill="' + PINK + '" stroke="' + INK + '" stroke-width="4.5"/></g>' +
          '<rect x="44" y="40" width="132" height="110" rx="46" fill="#fff" stroke="' + INK + '" stroke-width="5"/>' +
          // headband + phone (just like a collector)
          '<path d="M47 66 Q110 40 173 66" stroke="' + PINK + '" stroke-width="10" fill="none" stroke-linecap="round"/>' +
          '<rect x="90" y="30" width="40" height="24" rx="6" fill="' + INK + '" stroke="' + INK + '" stroke-width="3"/>' +
          '<circle cx="101" cy="42" r="5" fill="#3a4680" stroke="' + SKY + '" stroke-width="2"/>' +
          '<circle class="m-rec" cx="122" cy="37" r="2.6" fill="#FF5A6E"/>' +
          // face screen
          '<rect x="60" y="68" width="100" height="68" rx="28" fill="' + INK + '"/>' +
          '<g class="m-eyes" fill="' + SKY + '">' +
            '<ellipse cx="89" cy="98" rx="8.5" ry="11"/><ellipse cx="131" cy="98" rx="8.5" ry="11"/>' +
            '<circle cx="92" cy="93" r="3" fill="#fff"/><circle cx="134" cy="93" r="3" fill="#fff"/>' +
          "</g>" +
          '<path d="M102 116 Q110 124 118 116" stroke="' + SKY + '" stroke-width="4" fill="none" stroke-linecap="round"/>' +
          '<ellipse cx="74" cy="117" rx="7" ry="4.5" fill="' + PINK + '" opacity=".85"/>' +
          '<ellipse cx="146" cy="117" rx="7" ry="4.5" fill="' + PINK + '" opacity=".85"/>' +
        "</g>" +
        arms +
      "</g></svg>";
  };
})();
