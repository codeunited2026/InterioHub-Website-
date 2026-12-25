(() => {
document.body.insertAdjacentHTML("beforeend", `<button id="ih-open" type="button" aria-label="Chat with us" title="Chat with us"><i class="fa-solid fa-hammer" aria-hidden="true"></i></button>
<div id="ih-box" hidden>
  <div class="ih-head">Interio Hub assistant<button id="ih-reset" type="button">New chat</button></div>
  <div id="ih-log" aria-live="polite"></div>
  <div id="ih-chips"><button type="button">Services</button><button type="button">Contact</button><button type="button">Location</button><button type="button">Timings</button></div>
  <form id="ih-form"><input id="ih-input" placeholder="Type your question" aria-label="Your question" autocomplete="off"><button>Send</button></form>
</div>
`);
// keywords, then the reply. Edit these when your details change
const answers = [
  ["kitchen", "We offer modern kitchens. See the Kitchens card on our home page."],
  ["bedroom bed wardrobe", "We offer bedroom designs."],
  ["office", "We offer office furniture."],
  ["restaurant restraurant cafe", "We offer restaurant furniture."],
  ["contact phone number call email", "Tel: +92 300 1234567\nEmail: info@interiohub.com"],
  ["location address where located city", "We are in Karachi, Pakistan. The map is on our home page."],
  ["time timing hour open day", "Mon to Sat, 10am to 7pm."],
  ["visit book appointment", "Use the Book a visit button at the bottom of the home page, or call +92 300 1234567."],
  ["price cost quote rate", "Please contact us for a quote: +92 300 1234567."],
  ["installment delivery charge policy term", "See Help and Support at the bottom of the home page, or contact us for details."],
  ["service product offer furniture design", "We offer bespoke design and manufacturing: kitchens, bedroom designs, office furniture and restaurant furniture, with interior design for homes, offices and shops."],
  ["about company interio who", "Interio Hub provides modern furniture, bespoke design and manufacturing, and quality assurance."],
  ["hello hi hey salam", "Hello! Ask me about our services, location, timings or contact details."],
  ["thank thanks bye", "Thank you for visiting Interio Hub!"]
];
const $ = id => document.getElementById(id);
const add = (text, who) => {
  const d = document.createElement("div");
  d.className = "ih-msg " + who;
  d.textContent = text;
  $("ih-log").appendChild(d);
  $("ih-log").scrollTop = $("ih-log").scrollHeight;
};
const reply = q => {
  const words = (q.toLowerCase().match(/[a-z]+/g) || []);
  const hit = answers.find(([keys]) => words.some(w => keys.split(" ").some(k => w === k || w === k + "s")));
  return hit ? hit[1] : "Sorry, I don't have that information. Please call +92 300 1234567.";
};
const send = text => { if (text.trim()) { add(text, "user"); add(reply(text), "bot"); } };
$("ih-open").onclick = () => $("ih-box").hidden = !$("ih-box").hidden;
$("ih-form").onsubmit = e => { e.preventDefault(); send($("ih-input").value); $("ih-input").value = ""; };
$("ih-chips").onclick = e => { if (e.target.tagName === "BUTTON") send(e.target.textContent); };
const start = () => {
  $("ih-log").textContent = "";
  $("ih-input").value = "";
  add("Hi! How can I help with your space?", "bot");
};
$("ih-reset").onclick = start;
start();
})();
