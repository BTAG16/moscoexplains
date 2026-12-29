// Mosco Explains: the video's play button.
// Without JavaScript the video still works, using the browser's own controls.
(function () {
  var video = document.getElementById("explainer-video");
  var button = document.getElementById("play-button");
  if (!video || !button) return;

  // Show our button first; hand over to the normal controls once it plays.
  function reset() {
    video.controls = false;
    button.hidden = false;
  }

  button.addEventListener("click", function () {
    button.hidden = true;
    video.controls = true;
    video.muted = false;
    video.focus();
    var played = video.play();
    if (played && played.catch) played.catch(function () {});
  });

  video.addEventListener("ended", function () {
    video.load(); // back to the poster image
    reset();
  });

  reset();
})();
