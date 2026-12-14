/* Small inline illustrations used across the page (original line art). */
(function () {
  "use strict";
  var K = 'stroke="#1D2550" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
  window.ICONS = {
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>',
    cross: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>',
    chev: '<svg class="step__chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
    arrow: '<svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    line: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5C6.2 2.5 1.5 6.3 1.5 11c0 4.2 3.7 7.7 8.8 8.4.3.1.8.2.9.5.1.3.1.7 0 1l-.1.9c0 .3-.2 1 .9.6 1.1-.5 6-3.5 8.2-6.1 1.5-1.7 2.3-3.4 2.3-5.3 0-4.7-4.7-8.5-10.5-8.5z"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 01-1-1V4a1 1 0 011-1h10a1 1 0 011 1v1"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3.6 2.2a1.4 1.4 0 00-.6 1.2v17.2c0 .5.2.9.6 1.2L13.4 12 3.6 2.2zM14.5 13.1l2.6 2.6-11.4 6.5 8.8-9.1zm0-2.2L5.7 1.8l11.4 6.5-2.6 2.6zm5.6.3l-2.4-1.4-2.9 2.9 2.9 2.9 2.4-1.4c.9-.5.9-1.9 0-2.4z"/></svg>',
    apple: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.1 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8 0 0-2.5-1-2.5-3.9zM14 5.4c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1 .1 2.1-.6 2.8-1.4z"/></svg>',
    // perks
    mask: '<svg viewBox="0 0 48 48" fill="none" ' + K + '><circle cx="24" cy="20" r="11" fill="#fff"/><path d="M8 42c2-8 8.5-12 16-12s14 4 16 12" fill="#fff"/><path d="M14 8l22 26" stroke="#F0506A" stroke-width="4"/></svg>',
    home: '<svg viewBox="0 0 48 48" fill="none" ' + K + '><path d="M7 22L24 8l17 14" /><path d="M11 19v21h26V19" fill="#fff"/><rect x="20" y="28" width="8" height="12" fill="#FFCE45"/><path d="M33 6v8"/></svg>',
    phone: '<svg viewBox="0 0 48 48" fill="none" ' + K + '><rect x="14" y="5" width="20" height="38" rx="5" fill="#fff"/><circle cx="24" cy="36" r="2" fill="#1D2550"/><circle cx="24" cy="18" r="5" fill="#F0506A"/></svg>',
    yen: '<svg viewBox="0 0 48 48" fill="none" ' + K + '><circle cx="24" cy="24" r="17" fill="#FFCE45"/><path d="M17 14l7 10 7-10M24 24v12M18 26h12M18 31h12"/></svg>',
    // floating chores
    pan: '<svg viewBox="0 0 48 48" fill="none" ' + K + '><ellipse cx="20" cy="27" rx="14" ry="9" fill="#fff"/><path d="M33 24l11-5"/><ellipse cx="20" cy="25" rx="5" ry="3" fill="#FFCE45"/><path d="M14 12c0-3 3-3 3-6M22 12c0-3 3-3 3-6"/></svg>',
    shirt: '<svg viewBox="0 0 48 48" fill="none" ' + K + '><path d="M17 7l-11 6 4 9 5-2v20h18V20l5 2 4-9-11-6c-1 3-4 5-7 5s-6-2-7-5z" fill="#fff"/></svg>',
    plate: '<svg viewBox="0 0 48 48" fill="none" ' + K + '><circle cx="24" cy="24" r="16" fill="#fff"/><circle cx="24" cy="24" r="9"/><path d="M38 8l-4 4M42 14l-3 2" /></svg>',
    spray: '<svg viewBox="0 0 48 48" fill="none" ' + K + '><rect x="14" y="20" width="16" height="22" rx="4" fill="#fff"/><path d="M17 20v-7h10v7M27 13h7l-3 5"/><path d="M38 10h3M38 16h4M38 22h3"/></svg>',
    book: '<svg viewBox="0 0 120 90" fill="none" ' + K + '><path d="M60 18C48 8 24 8 8 12v64c16-4 40-4 52 6 12-10 36-10 52-6V12C96 8 72 8 60 18z" fill="#fff"/><path d="M60 18v64"/><path d="M20 30h26M20 42h22M74 30h26M74 42h20" stroke="#FF8FAB"/><circle cx="34" cy="60" r="8" fill="#FFCE45"/><path d="M78 62l6 6 12-12" stroke="#3FC795" stroke-width="4"/></svg>',
    mount: '<svg viewBox="0 0 100 90" fill="none" ' + K + '><ellipse cx="50" cy="52" rx="34" ry="30" fill="#fff"/><path d="M17 44c10-14 56-14 66 0" stroke="#FF8FAB" stroke-width="8"/><rect x="33" y="22" width="34" height="20" rx="5" fill="#1D2550"/><circle cx="42" cy="32" r="4" fill="#7EE8FF"/></svg>',
  };

  /* Recording-tip illustrations: a featureless head wearing the phone band. */
  function head(extra) {
    return '<svg viewBox="0 0 160 120" fill="none" ' + K + '>' + extra + "</svg>";
  }
  var HEAD = '<ellipse cx="80" cy="62" rx="30" ry="34" fill="#fff"/><path d="M50 54c16-10 44-10 60 0" stroke="#FF8FAB" stroke-width="7"/>';
  var PHONE_L = '<rect x="64" y="34" width="32" height="18" rx="4" fill="#1D2550"/><circle cx="72" cy="43" r="3" fill="#7EE8FF" stroke="none"/>';
  window.TIP_ART = [
    head(HEAD + PHONE_L + '<path d="M120 43h22M120 43l8-6M120 43l8 6" stroke="#1B45D7"/><path d="M18 43h20" stroke-dasharray="4 6"/>'),
    head(HEAD + PHONE_L + '<path d="M80 52L52 108M80 52l28 56" stroke="#3FC795" stroke-dasharray="5 6"/><circle cx="62" cy="104" r="7" fill="#FFCE45"/><circle cx="98" cy="104" r="7" fill="#FFCE45"/>'),
    head('<rect x="22" y="38" width="56" height="34" rx="7" fill="#fff"/><circle cx="34" cy="55" r="4" fill="#1D2550"/><circle cx="50" cy="94" r="12" fill="#3FC795"/><path d="M44 94l4 4 8-8" stroke="#fff"/>' +
      '<rect x="104" y="26" width="30" height="52" rx="7" fill="#fff"/><circle cx="119" cy="38" r="4" fill="#1D2550"/><circle cx="119" cy="98" r="12" fill="#F0506A"/><path d="M114 93l10 10M124 93l-10 10" stroke="#fff"/>'),
    head(HEAD + PHONE_L + '<circle cx="128" cy="30" r="16" fill="#FFF1C2"/><path d="M128 21v9l6 4"/><circle cx="32" cy="92" r="12" fill="#3FC795"/><path d="M26 92l4 4 8-8" stroke="#fff"/>'),
  ];
})();
