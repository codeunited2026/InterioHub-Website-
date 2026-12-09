/* =====================================================
   INTERIO HUB - services.js  (Services page only)
   Tabs list on the left, text + video panel on the right.
   ===================================================== */

(function () {
  /* [title, description, video file] */
  var S = [
    ["Custom office furniture design and manufacturing", "Desks, workstations, storage and meeting tables built for your layout.", "commerical.mp4"],
    ["Restaurant furniture and interior work", "Seating, counters and fit-outs that hold up to daily service.", "commerical.mp4"],
    ["Home kitchen design and installation", "Cabinets, worktops and appliances planned and fitted by our team.", "kitchen.mp4"],
    ["Bedroom furniture and wardrobe manufacturing", "Beds, wardrobes and storage made to the size of your room.", "bedroom.mp4"],
    ["Interior design and space planning", "Layouts, materials and colour schemes for homes and businesses.", "hero.mp4"],
    ["Office interior solutions", "Partitions, ceilings, flooring and furniture for a complete workspace.", "commerical.mp4"],
    ["Furniture repair and modification", "Restore, resize or restyle furniture you already own.", "residental.mp4"],
    ["Display counters and commercial racks", "Shop counters, shelving and display units for retail.", "commerical.mp4"],
    ["Custom furniture manufacturing", "Any piece, in the material and finish you choose.", "hero.mp4"],
    ["Civil, electrical, plumbing and mechanical works", "Supporting works handled alongside your interior project.", "commerical.mp4"],
    ["Pre-engineered and infrastructure works", "Structures and infrastructure for larger commercial sites.", "residental.mp4"]
  ];

  var bs = document.querySelectorAll(".list button");
  var pv = document.getElementById("pv");
  var pe = document.getElementById("perr");
  if (!bs.length || !pv) return;

  /* folders to try, in order, if a video is not found */
  var FOLDERS = ["videos/", "videos/videos/", ""];
  var fi = 0, cur = "";

  function load(file) {
    cur = file;
    fi = 0;
    pe.hidden = true;
    pv.src = FOLDERS[0] + file;
    pv.play().catch(function () { });
  }

  pv.addEventListener("error", function () {
    fi++;
    if (fi < FOLDERS.length) {
      pv.src = FOLDERS[fi] + cur;
      pv.play().catch(function () { });
    } else {
      pe.hidden = false;
      pe.textContent = "Video not found: " + cur + " (check the videos folder)";
    }
  });

  function show(k) {
    bs.forEach(function (b, j) { b.setAttribute("aria-selected", j == k); });
    document.getElementById("pt").textContent = S[k][0];
    document.getElementById("pd").textContent = S[k][1];
    if (pv.dataset.k != k) {
      pv.dataset.k = k;
      load(S[k][2]);
    }
  }

  bs.forEach(function (b, k) { b.addEventListener("click", function () { show(k); }); });
  show(0);
})();
