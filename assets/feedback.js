// The Feedback page. Sends one message; on any failure the words stay in the form.
(function () {
  var URL_ = "https://hkwhwkrakoikfugsbxzu.supabase.co/functions/v1/site-feedback";
  var form = document.getElementById("form"), ask = document.getElementById("ask"), done = document.getElementById("done"),
      notice = document.getElementById("notice"), send = document.getElementById("send"), label = send.querySelector("span"), busy = false;
  var parts = { product: document.getElementById("f-product"), kind: document.getElementById("f-kind"), message: document.getElementById("f-message") };

  var from = new URLSearchParams(location.search).get("about");
  if (from === "android" || from === "print") form.elements.product.value = from;

  function value(k) { return (form.elements[k].value || "").trim(); }
  function mark(k, bad) {
    parts[k].classList.toggle("bad", bad);
    parts[k].querySelectorAll("input, textarea").forEach(function (el) { if (bad) el.setAttribute("aria-invalid", "true"); else el.removeAttribute("aria-invalid"); });
  }
  form.addEventListener("input", function (e) { if (parts[e.target.name] && value(e.target.name)) mark(e.target.name, false); });

  function failed(title, line) {
    notice.querySelector("b").textContent = title;
    notice.querySelector("p").textContent = line;
    notice.hidden = false;
    label.textContent = "Try again";
    notice.focus();
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (busy) return;
    var first = null;
    Object.keys(parts).forEach(function (k) { var bad = !value(k); mark(k, bad); if (bad && !first) first = parts[k]; });
    if (first) { first.querySelector("input, textarea").focus(); return; }

    busy = true; send.disabled = true; label.textContent = "Sending"; notice.hidden = true;
    var stop = new AbortController(), timer = setTimeout(function () { stop.abort(); }, 20000);
    fetch(URL_, { method: "POST", headers: { "content-type": "application/json" }, signal: stop.signal,
      body: JSON.stringify({ product: value("product"), kind: value("kind"), message: value("message"), contact: value("contact") || null, website: value("website") }) })
      .then(function (r) {
        if (r.ok) { form.reset(); label.textContent = "Send feedback"; ask.hidden = true; done.hidden = false; window.scrollTo(0, 0); done.querySelector("h1").focus(); return; }
        if (r.status === 429) return failed("Not sent yet", "Too many messages came in just now. Your words are still here. Try again in an hour.");
        failed("Not sent yet", "Something went wrong on our side. Your words are still here. Try again, or email us.");
      })
      .catch(function () { failed("Not sent yet", "Your words are still here. Check your connection and try again."); })
      .then(function () { clearTimeout(timer); busy = false; send.disabled = false; });
  });

  document.getElementById("again").addEventListener("click", function () { done.hidden = true; ask.hidden = false; ask.querySelector("h1").focus(); });
})();
