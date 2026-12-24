// GoSki's invite links, shared by three pages: /add/ (a friend), /family/ and /group/. Each page's <html> says which it is
// (data-kind). The link is sent from GoSki's Send Invite Link button, or a friend's code is scanned:
//   https://goskiapp.com/group/#ABC234
//   https://goskiapp.com/family/#ABC234
//   https://goskiapp.com/add/#K7Q2M-ABCDEFGHJKMN (the sender's tag, then their private code; a scanned code has the tag alone)
// What comes after the "#" is never sent to a server, so this site does not learn who invites whom.
//
// A phone whose GoSki is registered with goskiapp.com (from 2.3.9; /.well-known/) opens the link in GoSki itself and never
// shows these pages. For every other phone the page does it:
// - Android: the phone is asked to open GoSki; when GoSki is not on it, the same step lands on Google Play.
// - iPhone: a web page cannot tell whether an app is installed. Safari can, so its own banner at the top of the page reads
//   OPEN or VIEW.
// Add ?stay to the address to see the page without being sent on.
(function () {
  // On since 2026-12-23 (Kevin: "Turn it on"): GoSki has been registered with goskiapp.com since 2.3.9, live on both stores. So an iPhone that still lands
  // here has no GoSki (or an old one), so it goes straight to the App Store; and a friend's private code is handed on too,
  // which builds before 2.3.9 do not understand.
  var APP_OPENS_LINKS_ITSELF = true;
  var APP_ID = '6759206548', PLAY_ID = 'com.GoSki.myapp';
  var root = document.documentElement, kind = root.getAttribute('data-kind');
  var campaign = { friend: 'add-friend', family: 'family-invite', group: 'group-invite' }[kind];
  var shape = kind === 'friend' ? /^#?([A-Za-z0-9]{5})(?:-([A-Za-z0-9]{12}))?$/ : /^#?([A-Za-z0-9]{6})$/;
  var found = shape.exec(location.hash || '');
  var code = found ? found[1].toUpperCase() : null;
  var secret = found && found[2] ? found[2].toUpperCase() : null;
  var stay = new URLSearchParams(location.search).has('stay');
  var ua = navigator.userAgent || '';
  var ios = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var android = !ios && /Android/i.test(ua);
  var path = code && kind + '/' + code + (secret && APP_OPENS_LINKS_ITSELF ? '-' + secret : '');
  var appStore = 'https://apps.apple.com/app/apple-store/id' + APP_ID + '?pt=127637101&ct=' + campaign + '&mt=8';
  var play = 'https://play.google.com/store/apps/details?id=' + PLAY_ID + '&referrer=' + encodeURIComponent('utm_source=' + campaign + '&utm_medium=link');
  // Safari's own banner: OPEN hands the link to GoSki, VIEW goes to the App Store.
  document.write('<meta name="apple-itunes-app" content="app-id=' + APP_ID + (path ? ', app-argument=com.goski.app://' + path : '') + '">');
  if (ios || android) root.setAttribute('data-phone', ios ? 'ios' : 'android');
  var open = null;
  if (path) {
    root.setAttribute('data-code', code);
    open = android
      ? 'intent://' + path + '#Intent;scheme=com.goski.app;package=' + PLAY_ID + ';S.browser_fallback_url=' + encodeURIComponent(play) + ';end'
      : 'com.goski.app://' + path;
  }
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-app-store]').forEach(function (link) { link.href = appStore; });
    document.querySelectorAll('[data-play]').forEach(function (link) { link.href = play; });
    if (!open) return;
    var shown = kind === 'friend' ? '#' + code : code.slice(0, 3) + ' ' + code.slice(3);
    document.querySelectorAll('[data-show-code]').forEach(function (node) { node.textContent = shown; });
    document.getElementById('open').href = open;
  });
  if (!open || stay) return;
  if (android) { root.setAttribute('data-going', 'app'); location.href = open; }
  else if (ios && APP_OPENS_LINKS_ITSELF) { root.setAttribute('data-going', 'store'); location.replace(appStore); }
})();
