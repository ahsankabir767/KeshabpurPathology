(function () {
  var site = window.SITE;
  if (!site) return;

  var bn = "০১২৩৪৫৬৭৮৯";

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function clear(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  function digits(value) {
    return String(value || "").replace(/\D/g, "");
  }

  function telPlus(raw) {
    var d = digits(raw);
    if (!d) return "";
    if (d.indexOf("00") === 0) d = d.slice(2);
    if (d.charAt(0) === "0") d = "88" + d;
    if (d.indexOf("880") !== 0 && d.length === 10) d = "880" + d;
    return "+" + d;
  }

  function displayOne(display, tel) {
    if (display) return display;
    var plus = telPlus(tel);
    if (!plus) return "";
    var d = plus.replace("+", "");
    if (d.indexOf("880") === 0) return "0" + d.slice(3);
    return plus;
  }

  function displayPhone() {
    return displayOne(site.phoneDisplay, site.phoneTel);
  }

  function displayPhone2() {
    return displayOne(site.phone2Display, site.phone2Tel);
  }

  function bothPhones() {
    var a = displayPhone();
    var b = displayPhone2();
    if (a && b) return a + " · " + b;
    return a || b || "";
  }

  function waNumber(raw) {
    var d = digits(raw);
    if (!d) return "";
    if (d.charAt(0) === "0") d = "88" + d;
    if (d.indexOf("880") !== 0 && d.length === 10) d = "880" + d;
    return d;
  }

  function contactHref() {
    var page = document.body.getAttribute("data-page");
    if (page === "home" || page === "contact") return "#visit";
    return "contact.html#visit";
  }

  function phoneHref() {
    var plus = telPlus(site.phoneTel);
    if (!plus) return contactHref();
    return "tel:" + plus;
  }

  function waHref() {
    var n = waNumber(site.whatsapp);
    if (!n) return contactHref();
    var text = encodeURIComponent(site.whatsappMessage || "");
    return "https://wa.me/" + n + (text ? "?text=" + text : "");
  }

  function safeHttp(url) {
    try {
      var parsed = new URL(url, window.location.href);
      if (parsed.protocol === "https:" || parsed.protocol === "http:") return parsed.href;
    } catch (err) {
      return "";
    }
    return "";
  }

  function embedSrc(value) {
    var raw = String(value || "").trim();
    if (!raw) return "";
    var match = raw.match(/src\s*=\s*["']([^"']+)["']/i);
    var src = safeHttp(match ? match[1] : raw);
    if (!src) return "";
    if (src.indexOf("https://www.google.com/maps/") === 0) return src;
    if (src.indexOf("https://maps.google.com/") === 0) return src;
    return "";
  }

  function bindExternal(anchor, href) {
    anchor.href = href;
    if (href.indexOf("http") === 0) {
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
    } else {
      anchor.removeAttribute("target");
    }
  }

  var tel = phoneHref();
  var phones = document.querySelectorAll("[data-phone]");
  for (var i = 0; i < phones.length; i++) {
    phones[i].href = tel;
    phones[i].removeAttribute("target");
  }

  var shown = bothPhones();
  var shown1 = displayPhone();
  var shown2 = displayPhone2();
  var phonePlaceholder = "[অফিশিয়াল ফোন ও হোয়াটসঅ্যাপ নম্বর প্লেসহোল্ডার]";
  var numbered = document.querySelectorAll("[data-show-number]");
  for (var n = 0; n < numbered.length; n++) {
    numbered[n].textContent = shown || phonePlaceholder;
    if (shown) numbered[n].setAttribute("aria-label", "কল করুন " + shown);
  }
  var utilityPhones = document.querySelectorAll(".utility-phone");
  for (var u = 0; u < utilityPhones.length; u++) {
    if (shown) utilityPhones[u].hidden = false;
  }
  var hotlines = document.querySelectorAll("[data-hotline]");
  for (var hl = 0; hl < hotlines.length; hl++) {
    hotlines[hl].textContent = shown
      ? "হটলাইন: " + shown
      : "হটলাইন: " + phonePlaceholder;
  }
  var tel2 = telPlus(site.phone2Tel);
  var phone2Links = document.querySelectorAll("[data-phone2]");
  for (var p2 = 0; p2 < phone2Links.length; p2++) {
    if (tel2) phone2Links[p2].href = "tel:" + tel2;
    if (shown2) phone2Links[p2].textContent = shown2;
  }
  var waShown = document.querySelectorAll("[data-wa-label]");
  for (var wl = 0; wl < waShown.length; wl++) {
    waShown[wl].textContent = site.whatsapp
      ? "WhatsApp: " + site.whatsapp
      : "WhatsApp: " + phonePlaceholder;
  }

  var wa = waHref();
  var waLinks = document.querySelectorAll("[data-wa]");
  for (var w = 0; w < waLinks.length; w++) {
    bindExternal(waLinks[w], wa);
    waLinks[w].setAttribute("aria-label", "WhatsApp-এ মেসেজ করুন");
  }

  var mapHref = safeHttp(site.mapLink);
  var mapLinks = document.querySelectorAll("[data-map]");
  for (var m = 0; m < mapLinks.length; m++) {
    if (mapHref) bindExternal(mapLinks[m], mapHref);
  }

  var addresses = document.querySelectorAll("[data-address]");
  for (var a = 0; a < addresses.length; a++) {
    addresses[a].textContent = site.address || site.area || "";
  }

  var dghsNodes = document.querySelectorAll("[data-dghs]");
  for (var dg = 0; dg < dghsNodes.length; dg++) {
    dghsNodes[dg].textContent = site.dghsCode || "";
  }

  var payLines = document.querySelectorAll("[data-payments]");
  var payList = site.payments && site.payments.length ? site.payments : ["ক্যাশ", "বিকাশ", "নগদ"];
  for (var pl = 0; pl < payLines.length; pl++) {
    payLines[pl].hidden = false;
    payLines[pl].textContent = "পেমেন্ট: " + payList.join(", ");
  }
  var merchantNodes = document.querySelectorAll("[data-merchant]");
  for (var mer = 0; mer < merchantNodes.length; mer++) {
    var kind = merchantNodes[mer].getAttribute("data-merchant");
    var value = kind === "nagad" ? site.nagadMerchant : site.bkashMerchant;
    merchantNodes[mer].textContent = value
      ? value
      : (kind === "nagad"
        ? "[নগদ মার্চেন্ট নম্বর প্লেসহোল্ডার]"
        : "[বিকাশ মার্চেন্ট নম্বর প্লেসহোল্ডার]");
  }

  var areas = document.querySelectorAll("[data-area]");
  for (var ar = 0; ar < areas.length; ar++) {
    areas[ar].textContent = site.area || "";
  }

  if (site.email) {
    var emails = document.querySelectorAll("[data-email]");
    for (var e = 0; e < emails.length; e++) {
      emails[e].textContent = site.email;
      emails[e].href = "mailto:" + site.email;
    }
    var emailRows = document.querySelectorAll("[data-email-row]");
    for (var er = 0; er < emailRows.length; er++) emailRows[er].hidden = false;
  }

  function renderHours(target) {
    clear(target);
    var hours = site.hours || [];
    if (!hours.length) {
      target.appendChild(el("p", "hours-empty", "সময়সূচি: [খোলার ও বন্ধের সময় প্লেসহোল্ডার]"));
      return;
    }
    var ul = el("ul", "hours-list");
    for (var h = 0; h < hours.length; h++) {
      var li = el("li");
      li.appendChild(el("span", "hours-day", hours[h].label || ""));
      li.appendChild(el("span", "hours-time", hours[h].time || ""));
      ul.appendChild(li);
    }
    target.appendChild(ul);
  }

  var hourSlots = document.querySelectorAll(".js-hours");
  for (var hs = 0; hs < hourSlots.length; hs++) renderHours(hourSlots[hs]);

  var brief = document.querySelector("[data-hours-brief]");
  if (brief && site.hours && site.hours.length) {
    var parts = [];
    var limit = Math.min(site.hours.length, 2);
    for (var b = 0; b < limit; b++) {
      parts.push((site.hours[b].label || "") + " " + (site.hours[b].time || ""));
    }
    brief.textContent = parts.join(" · ");
    brief.hidden = false;
  }

  function bnDigits(num) {
    return String(num).replace(/\d/g, function (d) {
      return bn.charAt(Number(d));
    });
  }

  function actionLinks() {
    var wrap = el("p", "cat-actions");
    var book = el("a", "btn btn-call", "টেস্ট বুক করুন");
    book.href = "index.html#doctors";
    var chat = el("a", "btn btn-wa", "WhatsApp");
    bindExternal(chat, waHref());
    wrap.appendChild(book);
    wrap.appendChild(chat);
    return wrap;
  }

  function testType(catId) {
    if (catId === "clinical") return "PathologyTest";
    return "BloodTest";
  }

  var homeGrid = document.getElementById("home-categories");
  if (homeGrid && !homeGrid.querySelector(".cat-card")) {
    var cats = site.categories || [];
    for (var c = 0; c < cats.length; c++) {
      var cat = cats[c];
      var card = el("a", "cat-card");
      card.href = "services.html#" + cat.id;
      card.appendChild(el("span", "cat-index", bnDigits(c + 1)));
      card.appendChild(el("span", "cat-title", cat.name));
      card.appendChild(el("span", "cat-summary", cat.summary || ""));
      var names = [];
      var tests = cat.tests || [];
      var previewCount = Math.min(tests.length, 3);
      for (var p = 0; p < previewCount; p++) names.push(tests[p].name);
      if (names.length) card.appendChild(el("span", "cat-preview", names.join(" · ")));
      homeGrid.appendChild(card);
    }
  }

  var jumps = document.getElementById("service-jumps");
  var filterBar = document.getElementById("category-filter");
  var catalog = document.getElementById("service-catalog");
  var activeCat = "all";
  if (filterBar) {
    function setFilter(id) {
      activeCat = id;
      var buttons = filterBar.querySelectorAll("button");
      for (var fb = 0; fb < buttons.length; fb++) {
        buttons[fb].classList.toggle("is-on", buttons[fb].getAttribute("data-cat") === id);
      }
      applyTestFilter();
    }
    if (!filterBar.querySelector("button")) {
      var allBtn = el("button", "is-on", "সব");
      allBtn.type = "button";
      allBtn.setAttribute("data-cat", "all");
      filterBar.appendChild(allBtn);
    }
    var filterBtns = filterBar.querySelectorAll("button");
    for (var fbi = 0; fbi < filterBtns.length; fbi++) {
      filterBtns[fbi].addEventListener("click", function () {
        setFilter(this.getAttribute("data-cat"));
      });
    }
  }
  if (catalog && !catalog.querySelector(".catalog-block")) {
    var list = site.categories || [];
    for (var s = 0; s < list.length; s++) {
      var blockCat = list[s];
      if (jumps) {
        var jump = el("a", null, blockCat.name);
        jump.href = "#" + blockCat.id;
        jumps.appendChild(jump);
      }
      if (filterBar && !filterBar.querySelector("[data-cat='" + blockCat.id + "']")) {
        (function (catId, catName) {
          var fbtn = el("button", null, catName);
          fbtn.type = "button";
          fbtn.setAttribute("data-cat", catId);
          fbtn.addEventListener("click", function () { setFilter(catId); });
          filterBar.appendChild(fbtn);
        })(blockCat.id, blockCat.name);
      }
      var section = el("section", "catalog-block");
      section.id = blockCat.id;
      section.appendChild(el("h2", null, blockCat.name));
      if (blockCat.summary) section.appendChild(el("p", "lede", blockCat.summary));
      var items = blockCat.tests || [];
      if (!items.length) {
        section.appendChild(el("p", null, "এই বিভাগের পরীক্ষা জানতে কল করুন।"));
      } else {
        var ulTests = el("ul", "test-list");
        for (var t = 0; t < items.length; t++) {
          var test = items[t];
          var liTest = el("li");
          var copy = el("span", "test-copy");
          copy.appendChild(el("span", "test-name", test.name || ""));
          if (test.prep) copy.appendChild(el("span", "test-prep", test.prep));
          liTest.appendChild(copy);
          liTest.setAttribute("data-search", ((test.name || "") + " " + (test.prep || "")).toLowerCase());
          if (test.price) liTest.appendChild(el("span", "price", String(test.price)));
          ulTests.appendChild(liTest);
        }
        section.appendChild(ulTests);
      }
      section.appendChild(actionLinks());
      catalog.appendChild(section);
    }
  }

  function applyTestFilter() {
    if (!catalog) return;
    var query = "";
    if (testSearch) query = testSearch.value.trim().toLowerCase();
    var blocks = catalog.querySelectorAll(".catalog-block");
    var visible = 0;
    for (var bi = 0; bi < blocks.length; bi++) {
      var catOk = activeCat === "all" || blocks[bi].id === activeCat;
      var rows = blocks[bi].querySelectorAll(".test-list li");
      var shownRows = 0;
      for (var ri = 0; ri < rows.length; ri++) {
        var hay = rows[ri].getAttribute("data-search") || "";
        var match = catOk && (!query || hay.indexOf(query) !== -1);
        rows[ri].hidden = !match;
        if (match) shownRows += 1;
      }
      blocks[bi].hidden = shownRows === 0;
      visible += shownRows;
    }
    var emptyNote = document.getElementById("search-empty");
    if (emptyNote) emptyNote.hidden = visible !== 0;
  }
  var testSearch = document.getElementById("test-search");
  if (testSearch && catalog) {
    testSearch.addEventListener("input", applyTestFilter);
  }

  var packageGrid = document.getElementById("package-catalog");
  if (packageGrid && !packageGrid.querySelector(".why-card")) {
    var packs = site.packages || [];
    for (var pk = 0; pk < packs.length; pk++) {
      var pack = packs[pk];
      var packCard = el("article", "why-card");
      packCard.appendChild(el("h3", null, pack.name || ""));
      if (pack.nameEn) packCard.appendChild(el("p", null, pack.nameEn));
      var includes = pack.includes || [];
      if (includes.length) {
        var includeList = el("ul", "note-list");
        for (var inc = 0; inc < includes.length; inc++) {
          includeList.appendChild(el("li", null, includes[inc]));
        }
        packCard.appendChild(includeList);
      }
      if (pack.price) packCard.appendChild(el("p", "price", String(pack.price)));
      packageGrid.appendChild(packCard);
    }
  }

  var slot = document.getElementById("pathologist-slot");
  var pathName = site.pathologist && String(site.pathologist.name || "").trim();
  var pathDegrees = site.pathologist && String(site.pathologist.degrees || "").trim();
  if (slot && pathName) {
    clear(slot);
    slot.appendChild(el("p", "eyebrow", "প্যাথলজিস্ট"));
    slot.appendChild(el("h2", null, pathName));
    if (pathDegrees) slot.appendChild(el("p", "lede", pathDegrees));
  }

  var facts = document.getElementById("about-facts");
  if (facts) {
    var rows = [];
    if (site.dghsCode) rows.push(["ডিজিএইচএস কোড", site.dghsCode]);
    if (site.license) rows.push(["লাইসেন্স নম্বর", site.license]);
    if (site.licenseCategory) rows.push(["ক্যাটাগরি", site.licenseCategory]);
    if (site.licenseExpiry) rows.push(["মেয়াদ", site.licenseExpiry]);
    if (site.established) rows.push(["প্রতিষ্ঠা", site.established]);
    if (pathName) {
      var factValue = pathDegrees ? pathName + " — " + pathDegrees : pathName;
      rows.push(["প্যাথলজিস্ট", factValue]);
    }
    if (rows.length) {
      facts.hidden = false;
      for (var f = 0; f < rows.length; f++) {
        facts.appendChild(el("dt", null, rows[f][0]));
        facts.appendChild(el("dd", null, rows[f][1]));
      }
    }
  }

  var doctorGrid = document.getElementById("doctor-grid");
  var booking = document.getElementById("booking");
  var doctorList = site.doctors || [];
  function doctorTitle(doc, order) {
    var named = String(doc.name || "").trim();
    if (named) return named;
    return "ডাক্তার " + bnDigits(order);
  }
  if (doctorGrid && !doctorGrid.querySelector(".doctor-card")) {
    for (var di = 0; di < doctorList.length; di++) {
      (function (doc, order) {
        var card = el("article", "doctor-card");
        if (doc.image) {
          var photo = document.createElement("img");
          photo.className = "doctor-face";
          photo.src = doc.image;
          photo.alt = doctorTitle(doc, order);
          photo.width = 800;
          photo.height = 1000;
          photo.loading = "lazy";
          card.appendChild(photo);
        }
        card.appendChild(el("h3", null, doctorTitle(doc, order)));
        var deg = String(doc.degrees || "").trim();
        var spec = String(doc.specialty || "").trim();
        card.appendChild(el("p", deg ? null : "placeholder", deg || "[স্বীকৃত ডিগ্রি প্লেসহোল্ডার]"));
        var bmdc = String(doc.bmdc || "").trim();
        card.appendChild(el("p", bmdc ? null : "placeholder", "বিএমডিসি নিবন্ধন: " + (bmdc || "[বিএমডিসি নম্বর প্লেসহোল্ডার]")));
        if (spec) card.appendChild(el("p", "lede", spec));
        var schedule = String(doc.schedule || "").trim();
        if (schedule) card.appendChild(el("p", "lede", schedule));
        if (!deg && !spec && !bmdc && !schedule && !String(doc.name || "").trim()) {
          card.appendChild(el("p", "lede", "সিরিয়াল নিতে নিচের বাটন চাপুন।"));
        }
        var pick = el("button", "btn btn-call", "সিরিয়াল");
        pick.type = "button";
        pick.addEventListener("click", function () {
          if (!booking) return;
          booking.doctor.value = doctorTitle(doc, order);
          booking.scrollIntoView({ block: "start" });
          booking.patient.focus();
        });
        card.appendChild(pick);
        doctorGrid.appendChild(card);
      })(doctorList[di], di + 1);
    }
  }
  var pickButtons = document.querySelectorAll("[data-pick-doctor]");
  for (var pb = 0; pb < pickButtons.length; pb++) {
    pickButtons[pb].addEventListener("click", function () {
      if (!booking) return;
      booking.doctor.value = this.getAttribute("data-pick-doctor");
      booking.scrollIntoView({ block: "start" });
      booking.patient.focus();
    });
  }
  if (booking) {
    bindPayment(booking);
    var doctorSelect = booking.querySelector("[name=doctor]");
    if (doctorSelect && !doctorSelect.options.length) {
      for (var ds = 0; ds < doctorList.length; ds++) {
        var option = el("option", null, doctorTitle(doctorList[ds], ds + 1));
        option.value = doctorTitle(doctorList[ds], ds + 1);
        doctorSelect.appendChild(option);
      }
    }
    booking.addEventListener("submit", function (event) {
      event.preventDefault();
      var status = document.getElementById("book-status");
      var lines = [
        "অ্যাপয়েন্টমেন্ট চাই।",
        "রোগীর নাম: " + booking.patient.value.trim(),
        "মোবাইল: " + booking.mobile.value.trim(),
        "ডাক্তার: " + booking.doctor.value,
        "বিষয়: " + (booking.reason.value.trim() || "—"),
        "পছন্দের দিন: " + (booking.day.value.trim() || "—"),
        "পেমেন্ট: " + ((booking.payment && booking.payment.value) || "ক্যাশ")
      ];
      if (booking.txn) {
        lines.push("লেনদেন আইডি: " + (booking.txn.value.trim() || "—"));
      }
      var number = waNumber(site.whatsapp);
      if (!number) {
        if (status) status.textContent = "ল্যাবের WhatsApp নম্বর এখনো যোগ হয়নি। নম্বর বসালে এখান থেকে মেসেজ যাবে।";
        return;
      }
      window.location.href = "https://wa.me/" + number + "?text=" + encodeURIComponent(lines.join("\n"));
    });
  }

  var officerSlot = document.getElementById("officer-slot");
  var officer = site.officer || {};
  var officerName = String(officer.name || "").trim();
  var officerPhone = String(officer.phone || "").trim();
  if (officerSlot && !officerSlot.querySelector("h3")) {
    clear(officerSlot);
    officerSlot.className = "officer-box";
    if (officer.image) {
      var officerPhoto = document.createElement("img");
      officerPhoto.src = officer.image;
      officerPhoto.alt = officerName || "নির্ধারিত তথ্য কর্মকর্তা";
      officerPhoto.width = 320;
      officerPhoto.height = 400;
      officerPhoto.loading = "lazy";
      officerPhoto.className = "officer-photo";
      officerSlot.appendChild(officerPhoto);
    } else {
      officerSlot.appendChild(el("div", "officer-photo", "[তথ্য কর্মকর্তার ছবি প্লেসহোল্ডার]"));
    }
    var officerCopy = el("div");
    officerCopy.appendChild(el("p", "eyebrow", officer.title || "নির্ধারিত তথ্য কর্মকর্তা"));
    officerCopy.appendChild(el("h3", officerName ? null : "placeholder", officerName || "[তথ্য কর্মকর্তার নাম প্লেসহোল্ডার]"));
    if (officerPhone) {
      var officerLink = el("a", null, officer.phoneDisplay || officerPhone);
      var officerTel = telPlus(officerPhone);
      officerLink.href = officerTel ? "tel:" + officerTel : "#visit";
      officerCopy.appendChild(officerLink);
    } else {
      officerCopy.appendChild(el("p", "placeholder", "মোবাইল: [তথ্য কর্মকর্তার মোবাইল প্লেসহোল্ডার]"));
    }
    officerCopy.appendChild(el("p", "lede", "ডিজিএইচএস নির্দেশনা অনুযায়ী সেবা ও তথ্য সংক্রান্ত অনুসন্ধান বা অভিযোগের জন্য এই কর্মকর্তার সাথে যোগাযোগ করুন।"));
    officerSlot.appendChild(officerCopy);
  }

  function sendWhatsApp(lines, status) {
    var number = waNumber(site.whatsapp);
    if (!number) {
      if (status) status.textContent = "ল্যাবের WhatsApp নম্বর এখনো যোগ হয়নি। নম্বর বসালে এখান থেকে মেসেজ যাবে।";
      return;
    }
    window.location.href = "https://wa.me/" + number + "?text=" + encodeURIComponent(lines.join("\n"));
  }

  function bindPayment(form) {
    if (!form) return;
    var extra = form.querySelector("[data-pay-extra]");
    var radios = form.querySelectorAll("[name=payment]");
    function sync() {
      var chosen = form.payment ? form.payment.value : "ক্যাশ";
      if (extra) extra.hidden = chosen === "ক্যাশ";
    }
    for (var r = 0; r < radios.length; r++) {
      radios[r].addEventListener("change", sync);
    }
    sync();
  }

  var reportForm = document.getElementById("report-form");
  if (reportForm) {
    bindPayment(reportForm);
    reportForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var status = document.getElementById("report-status");
      var lines = [
        "অনলাইন রিপোর্ট যাচাই চাই।",
        "ইনভয়েস আইডি: " + reportForm.invoice.value.trim(),
        "নিবন্ধিত মোবাইল: " + reportForm.mobile.value.trim(),
        "পেমেন্ট: " + (reportForm.payment ? reportForm.payment.value : "ক্যাশ")
      ];
      if (reportForm.txn && reportForm.txn.value.trim()) {
        lines.push("লেনদেন আইডি: " + reportForm.txn.value.trim());
      }
      if (status) {
        status.textContent = "এই সাইটে রিপোর্ট সার্ভার সংযুক্ত নেই। অনুরোধ WhatsApp-এ পাঠান। চিকিৎসকের কাছে জমা দিতে কনসালট্যান্ট-স্বাক্ষরিত মূল কপি ল্যাব ডেস্ক থেকে সংগ্রহ করুন।";
      }
      sendWhatsApp(lines, status);
    });
  }

  var homeForm = document.getElementById("home-form");
  if (homeForm) {
    bindPayment(homeForm);
    var areaSelect = homeForm.querySelector("[name=area]");
    var areas = site.serviceAreas || [];
    if (areaSelect && !areaSelect.options.length) {
      for (var ai = 0; ai < areas.length; ai++) {
        var opt = el("option", null, areas[ai]);
        opt.value = areas[ai];
        areaSelect.appendChild(opt);
      }
    }
    homeForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var status = document.getElementById("home-status");
      var lines = [
        "হোম স্যাম্পল কালেকশন বুকিং চাই।",
        "রোগীর নাম: " + homeForm.patient.value.trim(),
        "মোবাইল: " + homeForm.mobile.value.trim(),
        "এলাকা: " + homeForm.area.value,
        "ঠিকানা: " + homeForm.address.value.trim(),
        "পরীক্ষা: " + homeForm.tests.value.trim(),
        "পছন্দের সময়: " + (homeForm.when.value.trim() || "—"),
        "পেমেন্ট: " + (homeForm.payment ? homeForm.payment.value : "ক্যাশ")
      ];
      if (homeForm.txn && homeForm.txn.value.trim()) {
        lines.push("লেনদেন আইডি: " + homeForm.txn.value.trim());
      }
      sendWhatsApp(lines, status);
    });
  }

  var mapSlots = document.querySelectorAll(".js-map");
  var src = embedSrc(site.mapEmbed);
  for (var ms = 0; ms < mapSlots.length; ms++) {
    var mapSlot = mapSlots[ms];
    if (!src && mapSlot.getAttribute("data-map-optional") === "true") {
      continue;
    }
    if (mapSlot.querySelector("iframe") && src) continue;
    clear(mapSlot);
    if (src) {
      var iframe = document.createElement("iframe");
      iframe.src = src;
      iframe.title = "কেশবপুর প্যাথলজির অবস্থান";
      iframe.loading = "lazy";
      iframe.referrerPolicy = "no-referrer-when-downgrade";
      iframe.setAttribute("allowfullscreen", "");
      mapSlot.appendChild(iframe);
    } else {
      mapSlot.className += " is-fallback";
      mapSlot.appendChild(el("p", null, site.area || "কেশবপুর, যশোর"));
      var openMap = el("a", "btn btn-ghost", "Google ম্যাপে দেখুন");
      if (mapHref) bindExternal(openMap, mapHref);
      else openMap.href = "#visit";
      mapSlot.appendChild(openMap);
    }
  }

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  var origin = String(site.url || "https://keshabpurpathology.com").replace(/\/$/, "");
  var schema = {
    "@context": "https://schema.org",
    "@type": ["DiagnosticLab", "MedicalClinic"],
    "@id": origin + "/#lab",
    name: site.name,
    alternateName: site.nameEn,
    url: origin + "/",
    image: origin + "/images/exterior.jpg",
    medicalSpecialty: "Pathology",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.streetAddress || site.address || "",
      addressLocality: site.locality || "Keshabpur",
      addressRegion: site.region || "Jashore",
      postalCode: site.postalCode || "7450",
      addressCountry: site.country || "BD"
    },
    areaServed: {
      "@type": "AdministrativeArea",
      name: "কেশবপুর উপজেলা, যশোর"
    }
  };
  if (site.dghsCode) {
    schema.identifier = {
      "@type": "PropertyValue",
      propertyID: "DGHS Facility Code",
      value: site.dghsCode
    };
  }
  if (site.youtube) schema.sameAs = [site.youtube];
  if (site.payments && site.payments.length) schema.paymentAccepted = site.payments.join(", ");
  var schemaTel = telPlus(site.phoneTel);
  var schemaTel2 = telPlus(site.phone2Tel);
  if (schemaTel && schemaTel2) schema.telephone = [schemaTel, schemaTel2];
  else if (schemaTel) schema.telephone = schemaTel;
  else if (schemaTel2) schema.telephone = schemaTel2;
  if (site.email) schema.email = site.email;
  if (mapHref) schema.hasMap = mapHref;
  var lat = parseFloat(site.lat);
  var lng = parseFloat(site.lng);
  if (isFinite(lat) && isFinite(lng)) {
    schema.geo = { "@type": "GeoCoordinates", latitude: lat, longitude: lng };
  }
  var specs = [];
  var hourRows = site.hours || [];
  for (var oh = 0; oh < hourRows.length; oh++) {
    var row = hourRows[oh];
    if (row.opens && row.closes && row.days && row.days.length) {
      specs.push({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: row.days,
        opens: row.opens,
        closes: row.closes
      });
    }
  }
  if (specs.length) schema.openingHoursSpecification = specs;

  var available = [];
  var allCats = site.categories || [];
  for (var ac = 0; ac < allCats.length; ac++) {
    var catTests = allCats[ac].tests || [];
    for (var at = 0; at < catTests.length; at++) {
      if (catTests[at].name) {
        available.push({ "@type": testType(allCats[ac].id), name: catTests[at].name });
      }
    }
  }
  if (available.length) schema.availableTest = available;
  var staff = [];
  var doctorRows = site.doctors || [];
  for (var st = 0; st < doctorRows.length; st++) {
    var staffName = String(doctorRows[st].name || "").trim();
    if (!staffName) continue;
    var person = { "@type": "Physician", name: staffName };
    var staffSpec = String(doctorRows[st].specialty || "").trim();
    if (staffSpec) person.medicalSpecialty = staffSpec;
    staff.push(person);
  }
  if (staff.length) schema.employee = staff;

  schema["@type"] = ["DiagnosticLab", "MedicalClinic"];
  if (!document.getElementById("lab-schema")) {
    var script = document.createElement("script");
    script.id = "lab-schema";
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  }

  var carousel = document.querySelector(".carousel");
  if (carousel) {
    var slides = carousel.querySelectorAll(".slide");
    var dotsWrap = carousel.querySelector(".carousel-dots");
    var index = 0;
    var timer = null;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function showSlide(n) {
      index = (n + slides.length) % slides.length;
      for (var i = 0; i < slides.length; i++) {
        var on = i === index;
        slides[i].classList.toggle("is-active", on);
        slides[i].setAttribute("aria-hidden", on ? "false" : "true");
      }
      if (dotsWrap) {
        var dots = dotsWrap.querySelectorAll("button");
        for (var d = 0; d < dots.length; d++) {
          dots[d].setAttribute("aria-selected", d === index ? "true" : "false");
        }
      }
    }

    function stopCarousel() {
      if (timer) clearInterval(timer);
      timer = null;
    }

    function startCarousel() {
      if (reduce) return;
      stopCarousel();
      timer = setInterval(function () {
        showSlide(index + 1);
      }, 6500);
    }

    function restartCarousel() {
      stopCarousel();
      startCarousel();
    }

    var prev = carousel.querySelector(".carousel-prev");
    var next = carousel.querySelector(".carousel-next");
    if (prev) {
      prev.addEventListener("click", function () {
        showSlide(index - 1);
        restartCarousel();
      });
    }
    if (next) {
      next.addEventListener("click", function () {
        showSlide(index + 1);
        restartCarousel();
      });
    }

    if (dotsWrap) {
      var existingDots = dotsWrap.querySelectorAll("button");
      if (existingDots.length !== slides.length) {
        clear(dotsWrap);
        for (var s = 0; s < slides.length; s++) {
          var newDot = document.createElement("button");
          newDot.type = "button";
          newDot.setAttribute("aria-label", "ছবি " + (s + 1));
          dotsWrap.appendChild(newDot);
        }
      }
      var dotButtons = dotsWrap.querySelectorAll("button");
      for (var s = 0; s < dotButtons.length; s++) {
        (function (n, dot) {
          dot.type = "button";
          if (!dot.getAttribute("aria-label")) dot.setAttribute("aria-label", "ছবি " + (n + 1));
          dot.addEventListener("click", function () {
            showSlide(n);
            restartCarousel();
          });
        })(s, dotButtons[s]);
      }
    }

    carousel.addEventListener("mouseenter", stopCarousel);
    carousel.addEventListener("mouseleave", startCarousel);
    carousel.addEventListener("focusin", stopCarousel);
    carousel.addEventListener("focusout", function (event) {
      if (!carousel.contains(event.relatedTarget)) startCarousel();
    });

    var touchX = 0;
    carousel.addEventListener("touchstart", function (event) {
      touchX = event.changedTouches[0].clientX;
    }, { passive: true });
    carousel.addEventListener("touchend", function (event) {
      var delta = event.changedTouches[0].clientX - touchX;
      if (Math.abs(delta) < 40) return;
      showSlide(index + (delta < 0 ? 1 : -1));
      restartCarousel();
    }, { passive: true });

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stopCarousel();
      else startCarousel();
    });

    showSlide(0);
    startCarousel();
  }
})();
