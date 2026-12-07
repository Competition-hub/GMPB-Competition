// Figure lightbox and table-of-contents highlighting, shared by all edition pages.
(function () {
    // Click a figure to see it full size.
    var box = document.createElement("div");
    box.id = "lightbox";
    box.innerHTML = '<img alt="">';
    document.body.appendChild(box);
    box.addEventListener("click", function () { box.classList.remove("show"); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") box.classList.remove("show"); });
    document.querySelectorAll("figure img").forEach(function (img) {
        img.addEventListener("click", function () {
            box.firstChild.src = img.src;
            box.firstChild.alt = img.alt;
            box.classList.add("show");
        });
    });

    // Mark the section currently being read in the side table of contents.
    var links = document.querySelectorAll(".toc a");
    var sections = document.querySelectorAll(".content section[id]");
    if (!links.length) return;
    function update() {
        var current = sections[0].id;
        sections.forEach(function (s) { if (s.getBoundingClientRect().top <= 140) current = s.id; });
        if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = sections[sections.length - 1].id;
        links.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + current); });
    }
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
})();
