var STUDIO_EMAIL = "mishrashashi250@gmail.com";
var STUDIO_PHONE = "";

var PACKAGES = [
  { count: "5 Slides", label: "5 Slides — ₹49 (Quick Mini Deck)", price: "49" },
  { count: "10 Slides", label: "10 Slides — ₹99 (Most Popular)", price: "99" },
  { count: "15 Slides", label: "15 Slides — ₹139 (Save ₹10)", price: "139" },
  { count: "20 Slides", label: "20 Slides — ₹179 (Best Value)", price: "179" },
  { count: "25 Slides", label: "25 Slides — ₹219 (Save ₹30)", price: "219" },
  { count: "30 Slides", label: "30 Slides — ₹259 (Pro Deck)", price: "259" },
  { count: "35 Slides", label: "35 Slides — ₹299 (Extended Deck)", price: "299" },
  { count: "40 Slides", label: "40 Slides — ₹339 (Mega Pack)", price: "339" },
  { count: "45 Slides", label: "45 Slides — ₹379 (Max Value)", price: "379" }
];

var grid = document.getElementById("packageGrid");
var select = document.getElementById("slides");

for (var i = 0; i < PACKAGES.length; i++) {
  var pkg = PACKAGES[i];

  var opt = document.createElement("option");
  opt.value = pkg.label;
  opt.setAttribute("data-price", pkg.price);
  opt.textContent = pkg.label;
  if (i === 1) opt.selected = true;
  select.appendChild(opt);

  var card = document.createElement("div");
  card.className = "price-card";
  card.innerHTML = "<h3>" + pkg.count + "</h3><div class='price-tag'>₹" + pkg.price + "</div><small>Click to Select</small>";
  card.onclick = (function(index) {
    return function() {
      select.selectedIndex = index;
      updateTotal();
      document.getElementById("order").scrollIntoView({ behavior: "smooth" });
    };
  })(i);
  grid.appendChild(card);
}

function updateTotal() {
  var opt = select.options[select.selectedIndex];
  document.getElementById("packageTag").textContent = opt.value;
  document.getElementById("totalFee").textContent = "₹" + opt.getAttribute("data-price");
}

function getMaterials() {
  var boxes = document.querySelectorAll('input[name="materials"]:checked');
  var items = [];
  for (var i = 0; i < boxes.length; i++) {
    items.push(boxes[i].value);
  }
  return items.length > 0 ? items.join(", ") : "Standard Custom Design";
}

select.onchange = updateTotal;
updateTotal();

document.getElementById("pptForm").onsubmit = function(e) {
  e.preventDefault();
  var name = document.getElementById("clientName").value.trim();
  var phone = document.getElementById("phone").value.trim();
  var pkg = select.value;
  var mats = getMaterials();
  var topic = document.getElementById("topic").value.trim();
  var time = document.getElementById("deadline").value.trim();

  var subject = encodeURIComponent("New PPT Studio Order (" + pkg + ") — " + name);
  var body = encodeURIComponent(
    "Hello PPT Studio,\n\n" +
    "Client Name: " + name + "\n" +
    "Phone Number: " + phone + "\n" +
    "Slide Package: " + pkg + "\n" +
    "Materials Needed: " + mats + "\n" +
    "Topic & Notes: " + topic + "\n" +
    "Deadline: " + time
  );

  window.location.href = "mailto:" + STUDIO_EMAIL + "?subject=" + subject + "&body=" + body;
};

document.getElementById("btnSmsOrder").onclick = function() {
  var name = document.getElementById("clientName").value.trim() || "Client";
  var phone = document.getElementById("phone").value.trim() || "Not provided";
  var pkg = select.value;
  var mats = getMaterials();
  var topic = document.getElementById("topic").value.trim() || "Not provided";
  var time = document.getElementById("deadline").value.trim() || "Not provided";

  var smsText = "PPT Studio Order:\nName: " + name + "\nPhone: " + phone + "\nPackage: " + pkg +
    "\nMaterials: " + mats + "\nTopic: " + topic + "\nDeadline: " + time;
  window.location.href = "sms:" + STUDIO_PHONE + "?body=" + encodeURIComponent(smsText);
};