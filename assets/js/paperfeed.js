// Reloads the build-time paper list (layouts/shortcodes/paperfeed.html) from
// the live RSS feed, so the page stays current between site builds. If the
// feed can't be loaded, the build-time list is left as it is.
(function () {
  document.querySelectorAll(".cc-feed[data-feed]").forEach(function (box) {
    var limit = parseInt(box.dataset.limit, 10) || 25;
    var site = box.dataset.site;
    var list = box.querySelector(".cc-papers");
    var DC = "http://purl.org/dc/elements/1.1/";
    var fmt = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

    function text(el, tag) {
      var n = el.getElementsByTagName(tag)[0];
      return n ? n.textContent.trim() : "";
    }
    function link(href, label, cls) {
      var a = document.createElement("a");
      a.href = href;
      a.textContent = label;
      if (cls) a.className = cls;
      return a;
    }

    fetch(box.dataset.feed, { cache: "no-cache" })
      .then(function (r) {
        if (!r.ok) throw new Error(r.status);
        return r.text();
      })
      .then(function (xml) {
        var doc = new DOMParser().parseFromString(xml, "application/xml");
        var items = Array.prototype.slice.call(doc.getElementsByTagName("item"), 0, limit);
        var rows = [];
        items.forEach(function (it) {
          // Only well-formed entries: an arXiv id and a summary page on the feed's own site.
          var m = /^arxiv:(\d{4}\.\d{4,5})$/.exec(text(it, "guid"));
          var summary = text(it, "link");
          if (!m || summary.indexOf(site) !== 0) return;
          var li = document.createElement("li");
          li.appendChild(link("https://arxiv.org/abs/" + m[1], text(it, "title"), "cc-paper-title"));
          var meta = document.createElement("span");
          meta.className = "cc-paper-meta";
          var creator = it.getElementsByTagNameNS(DC, "creator")[0];
          var parts = [];
          if (creator) parts.push(creator.textContent.trim());
          var d = new Date(text(it, "pubDate"));
          if (!isNaN(d)) parts.push(fmt.format(d));
          parts.push("arXiv:" + m[1]);
          meta.appendChild(document.createTextNode(parts.join(" · ") + " · "));
          meta.appendChild(link(summary, "summary"));
          li.appendChild(meta);
          rows.push(li);
        });
        if (rows.length) list.replaceChildren.apply(list, rows);
      })
      .catch(function () {
        if (!list.children.length) {
          var s = box.querySelector(".cc-feed-status");
          s.hidden = false;
          s.textContent = "The paper feed couldn't be loaded. ";
          s.appendChild(link(site, "See it on The Cross Section"));
          s.appendChild(document.createTextNode("."));
        }
      });
  });
})();
