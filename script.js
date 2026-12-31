// Optional personalization through URL parameters:
//   ?name=Sara&chat=Your%20message&wish=Your%20birthday%20wish
// Defaults in index.html are used when no parameters are given.
(function () {
  var params = new URLSearchParams(window.location.search);

  function setText(id, value) {
    if (!value) return;
    var el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  setText('name', params.get('name'));
  setText('greetingText', params.get('greeting'));
  setText('wishText', params.get('wish'));

  var chat = params.get('chat');
  if (chat) {
    var chatBox = document.getElementsByClassName('hbd-chatbox')[0];
    if (chatBox) chatBox.textContent = '   ' + chat + '   ';
  }
})();
