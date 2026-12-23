/* The way out of a warehouse page that lives inside the portal: the page asks the
   portal to go to «المستودع»; opened on its own, it goes there itself. */
window.lwHome = function () {
  try { if (window.parent !== window && window.parent.lwLeaveTool) { window.parent.lwLeaveTool(); return } } catch (e) { /* not ours */ }
  location.href = '/warehouse'
}
/* who is signed in: the pages keep their plan and their caches per person */
window.lwUid = (function () {
  try {
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i)
      if (/^sb-.+-auth-token$/.test(k)) { var u = JSON.parse(localStorage.getItem(k)); return (u && u.user && u.user.id) || 'anon' }
    }
  } catch (e) { /* private mode */ }
  return 'anon'
})()
/* a tap or a key in here is a sign of life for the portal around it: without it «who is
   using this?» covers a stock count every five minutes */
;['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach(function (t) {
  window.addEventListener(t, function () {
    try { if (window.parent !== window) window.parent.dispatchEvent(new Event(t)) } catch (e) { /* not ours */ }
  }, { passive: true, capture: true })
})
