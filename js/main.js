// Mosco Explains — video play control only. Page works without JavaScript.
(function () {
  var video = document.getElementById("explainer-video");
  var button = document.getElementById("play-button");
  if (!video || !button) return;

  button.addEventListener("click", function () {
    video.controls = true;
    button.hidden = true;
    var played = video.play();
    if (played && played.catch) played.catch(function () {});
  });

  video.addEventListener("pause", function () {
    if (!video.ended) button.hidden = false;
  });
  video.addEventListener("play", function () {
    button.hidden = true;
  });
})();
