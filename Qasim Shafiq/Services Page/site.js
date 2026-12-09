/* =====================================================
   INTERIO HUB - site.js  (shared by every page)
   Navbar hover effect, cart, category filter, filter bar.
   Load it just before </body>:  <script src="site.js"></script>
   ===================================================== */

document.addEventListener("DOMContentLoaded", function () {

  /* ---------- elements (any of these can be missing on a page) ---------- */
  var categoryList = document.getElementById("categoryList");
  var productList = document.getElementById("productList");
  var pageTitle = document.getElementById("pageTitle");
  var pageDesc = document.getElementById("pageDesc");
  var backBtn = document.getElementById("backBtn");
  var cartCount = document.getElementById("cartCount");
  var cartLink = document.getElementById("cartLink");
  var products = productList ? productList.querySelectorAll(".product") : [];

  /* ---------- 1. CART ---------- */
  var cartItems = [];

  if (productList) {
    productList.addEventListener("click", function (e) {
      var button = e.target.closest(".add-cart-btn");
      if (!button) return;
      var card = button.closest(".product");
      if (!card) return;

      var name = card.querySelector("h3")
        ? card.querySelector("h3").textContent.trim()
        : "Unnamed Product";
      cartItems.push(name);
      if (cartCount) cartCount.textContent = cartItems.length;

      button.innerHTML = '<i class="fa-solid fa-check"></i> Added to Cart';
      button.classList.add("added");
      window.setTimeout(function () {
        button.innerHTML = '<i class="fa-solid fa-cart-plus"></i> Add to Cart';
        button.classList.remove("added");
      }, 1200);
    });
  }

  if (cartLink) {
    cartLink.addEventListener("click", function (e) {
      e.preventDefault();
      if (cartItems.length === 0) {
        alert("Your cart is empty. Add some products first!");
        return;
      }
      var summary = cartItems.map(function (name, i) {
        return (i + 1) + ". " + name;
      }).join("\n");
      alert("YOUR CART (" + cartItems.length + " items)\n\n" + summary);
    });
  }

  /* ---------- 2. CATEGORY FILTER (products page only) ---------- */
  /* On every other page categoryList is missing, so this whole section is
     skipped. That keeps the page title and the dropdown links working. */
  if (categoryList) {

    var categories = {
      cafe: { title: "Cafe & Restaurant", desc: "Stylish furniture for cafes and restaurants." },
      commercial: { title: "Commercial & Display", desc: "Display and decor pieces for shops and showrooms." },
      custom: { title: "Custom Furniture", desc: "Made-to-order furniture designed around you." },
      home: { title: "Home", desc: "Comfortable and elegant ideas for your home." },
      kitchen: { title: "Kitchen", desc: "Modern and functional kitchen designs." },
      office: { title: "Office", desc: "Productive and professional workspaces." },
      school: { title: "School", desc: "Durable furniture for classrooms and students." }
    };

    var showCategory = function (cat) {
      if (cat === "all" || !categories[cat]) {
        categoryList.classList.remove("hidden");
        if (productList) productList.classList.add("hidden");
        if (backBtn) backBtn.style.display = "none";
        if (pageTitle) pageTitle.innerHTML = "Our <span>Products</span>";
        if (pageDesc) pageDesc.textContent = "Explore our furniture and interior design collection.";
        document.title = "Products - Interio Hub";
        return;
      }

      categoryList.classList.add("hidden");
      if (productList) productList.classList.remove("hidden");
      if (backBtn) backBtn.style.display = "inline-block";

      for (var i = 0; i < products.length; i++) {
        products[i].classList.toggle("hidden", products[i].getAttribute("data-category") !== cat);
      }

      if (pageTitle) pageTitle.innerHTML = "<span>" + categories[cat].title + "</span> Collection";
      if (pageDesc) pageDesc.textContent = categories[cat].desc;
      document.title = categories[cat].title + " - Interio Hub";
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    document.querySelectorAll("[data-cat]").forEach(function (link) {
      link.addEventListener("click", function (e) {
        var cat = this.getAttribute("data-cat");
        if (!categories[cat] && cat !== "all") return;
        e.preventDefault();
        history.pushState(null, "", "#" + cat);
        showCategory(cat);
        if (document.activeElement) document.activeElement.blur();
      });
    });

    if (backBtn) {
      backBtn.addEventListener("click", function (e) {
        e.preventDefault();
        history.pushState(null, "", "#all");
        showCategory("all");
      });
    }

    window.addEventListener("popstate", function () {
      showCategory(location.hash.replace("#", "") || "all");
    });

    showCategory(location.hash.replace("#", "") || "all");
  }

  /* ---------- 3. NEWSLETTER ---------- */
  var newsletterForm = document.getElementById("newsletterForm");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", function (e) {
      e.preventDefault();
      alert("Thank you for subscribing!");
      this.reset();
    });
  }

  /* ---------- 4. NAVBAR HOVER ANIMATION (one pill, top-level items only) ---------- */
  var header = document.querySelector(".site-header");
  var inner = header ? header.querySelector(".inner") : null;

  if (header && inner) {
    var search = header.querySelector(".search-bar");

    /* "#nav > li" = only the main menu items, NOT the dropdown links inside them */
    var items = Array.from(header.querySelectorAll("#nav > li, #signin-logo, #cart"));

    var pill = document.createElement("i");
    pill.className = "pill";
    inner.prepend(pill);

    items.forEach(function (el) { el.classList.add("fx"); });

    var place = function (r, b) {
      pill.style.width = r.width + "px";
      pill.style.height = r.height + "px";
      pill.style.transform = "translate(" + (r.left - b.left) + "px," + (r.top - b.top) + "px)";
    };

    var moveTo = function (el) {
      var target = el.querySelector(":scope > a") || el;
      var r = target.getBoundingClientRect();
      var b = inner.getBoundingClientRect();

      if (pill.style.opacity !== "1") {
        /* first show: appear in place instead of sliding from the corner */
        pill.style.transition = "none";
        place(r, b);
        void pill.offsetWidth;
        pill.style.transition = "";
      } else {
        place(r, b);
      }
      pill.style.opacity = "1";
    };

    var activate = function (el) {
      items.forEach(function (item) { item.classList.toggle("is-active", item === el); });
      header.classList.add("fx-on");
      moveTo(el);
    };

    var clear = function () {
      items.forEach(function (item) { item.classList.remove("is-active"); });
      header.classList.remove("fx-on");
      pill.style.opacity = "0";
    };

    items.forEach(function (el) {
      el.addEventListener("mouseenter", function () { activate(el); });
      el.addEventListener("focusin", function () { activate(el); });
    });

    inner.addEventListener("mouseleave", clear);
    inner.addEventListener("focusout", function (e) {
      if (!inner.contains(e.relatedTarget)) clear();
    });

    /* search bar: no pill, it only dims and blurs the other items while hovered */
    if (search) {
      search.addEventListener("mouseenter", function () { clear(); header.classList.add("search-on"); });
      search.addEventListener("mouseleave", function () { header.classList.remove("search-on"); });
    }
  }
});


/* ---------- 5. FILTER BAR (projects pages) ---------- */
document.querySelectorAll(".filter-section").forEach(function (bar) {
  var btns = Array.prototype.slice.call(bar.querySelectorAll(".filter-btn"));
  if (!btns.length) return;
  bar.classList.add("js-ready");

  var pill = document.createElement("span");
  pill.className = "f-pill";
  bar.insertBefore(pill, bar.firstChild);

  /* the hidden bold copy reads its text from data-t */
  btns.forEach(function (b) { b.setAttribute("data-t", b.textContent.trim()); });

  var selected = bar.querySelector(".filter-btn.active");

  function movePill(el) {
    var firstShow = pill.style.opacity !== "1";
    if (firstShow) pill.classList.add("no-anim");
    pill.style.width = el.offsetWidth + "px";
    pill.style.height = el.offsetHeight + "px";
    pill.style.transform = "translate(" + el.offsetLeft + "px," + el.offsetTop + "px)";
    pill.style.opacity = "1";
    if (firstShow) {
      void pill.offsetWidth;
      pill.classList.remove("no-anim");
    }
  }

  function activate(el) {
    btns.forEach(function (b) { b.classList.toggle("is-active", b === el); });
    bar.classList.add("fx-on");
    movePill(el);
  }

  function rest() {
    bar.classList.remove("fx-on");
    btns.forEach(function (b) { b.classList.toggle("is-active", b === selected); });
    if (selected) movePill(selected);
    else pill.style.opacity = "0";
  }

  btns.forEach(function (b) {
    b.addEventListener("mouseenter", function () { activate(b); });
    b.addEventListener("focus", function () { activate(b); });
    b.addEventListener("click", function () {
      btns.forEach(function (x) { x.classList.remove("active"); });
      b.classList.add("active");
      selected = b;
    });
  });

  bar.addEventListener("mouseleave", rest);
  bar.addEventListener("focusout", function () {
    setTimeout(function () { if (!bar.contains(document.activeElement)) rest(); }, 0);
  });

  window.addEventListener("resize", rest);
  window.addEventListener("load", rest);   /* after fonts load, so the pill is sized correctly */
  rest();
});
