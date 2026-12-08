(function () {
  try {
    localStorage.setItem("language", "en");
    document.cookie = "language=en; path=/; SameSite=Lax";
  } catch (error) {
    // Ignore storage restrictions.
  }

  function prepareRatings(ratings) {
    if (!ratings || ratings.dataset.summerReady) {
      return;
    }

    var up = ratings.querySelector(".fa-thumbs-up");
    var down = ratings.querySelector(".fa-thumbs-down");

    if (up && up.parentElement) {
      up.parentElement.dataset.summerRating = "1";
      up.parentElement.setAttribute("role", "button");
      up.parentElement.setAttribute("tabindex", "0");
      up.parentElement.setAttribute("title", "Like challenge");
    }

    if (down && down.parentElement) {
      down.parentElement.dataset.summerRating = "-1";
      down.parentElement.setAttribute("role", "button");
      down.parentElement.setAttribute("tabindex", "0");
      down.parentElement.setAttribute("title", "Dislike challenge");
    }

    ratings.dataset.summerReady = "1";
  }

  function getChallengeScope(target) {
    var root = target.closest('[x-data="Challenge"]');
    if (!root || !window.Alpine || !window.Alpine.$data) {
      return null;
    }
    return window.Alpine.$data(root);
  }

  document.addEventListener("click", function (event) {
    var ratings = event.target.closest(".challenge-ratings");
    prepareRatings(ratings);

    var rating = event.target.closest(".challenge-ratings [data-summer-rating]");
    if (!rating) {
      return;
    }

    event.preventDefault();
    var scope = getChallengeScope(rating);
    if (!scope || typeof scope.submitRating !== "function") {
      return;
    }

    scope.selectedRating = Number(rating.dataset.summerRating);
    scope.submitRating();
  });

  document.addEventListener("mouseover", function (event) {
    prepareRatings(event.target.closest(".challenge-ratings"));
  });

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Enter" && event.key !== " ") {
      return;
    }

    var rating = event.target.closest(".challenge-ratings [data-summer-rating]");
    if (!rating) {
      return;
    }

    event.preventDefault();
    rating.click();
  });

  var observer = new MutationObserver(function () {
    document.querySelectorAll(".challenge-ratings").forEach(prepareRatings);
  });

  if (document.body) {
    observer.observe(document.body, { childList: true, subtree: true });
  } else {
    document.addEventListener("DOMContentLoaded", function () {
      observer.observe(document.body, { childList: true, subtree: true });
    });
  }
})();
