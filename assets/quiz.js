/* Reusable quiz widget for the Effect DI course.
   Usage in a lesson:
     <div class="quiz">
       <div class="q" data-answer="1">
         <p class="q-prompt">Question text?</p>
         <ul class="q-opts">
           <li class="q-opt" data-i="0">option a</li>
           <li class="q-opt" data-i="1">option b</li>
           <li class="q-opt" data-i="2">option c</li>
         </ul>
         <div class="q-feedback">
           <span class="tag right">Correct</span> explanation…
         </div>
       </div>
       …
     </div>
   data-answer is the 0-based index of the correct option.
   Clicking reveals immediate feedback. Wrong picks stay clickable
   so the learner can retry (desirable difficulty). */

(function () {
  function init() {
    document.querySelectorAll(".quiz .q").forEach(function (q) {
      if (q.dataset.ready) return;
      q.dataset.ready = "1";
      var correct = q.dataset.answer;
      var opts = q.querySelectorAll(".q-opt");
      var fb = q.querySelector(".q-feedback");
      opts.forEach(function (opt) {
        opt.addEventListener("click", function () {
          if (q.querySelector(".q-opt.correct")) return; // already solved
          if (opt.classList.contains("correct")) return;
          var i = opt.dataset.i;
          if (i === correct) {
            opt.classList.add("correct");
            if (fb) {
              fb.innerHTML =
                '<span class="tag right">Correct</span>' + fb.innerHTML.replace(/^<span class="tag[^>]*>[^<]*<\/span>/, "");
              fb.classList.add("show");
            }
          } else {
            opt.classList.add("wrong");
            if (fb) {
              fb.innerHTML =
                '<span class="tag miss">Not quite</span>' + fb.innerHTML.replace(/^<span class="tag[^>]*>[^<]*<\/span>/, "");
              fb.classList.add("show");
            }
          }
        });
      });
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
