// IMPORTANT: Replace this with the restaurant owner's WhatsApp number in international format.
 // Example for India: "919876543210" (no +, spaces or hyphens).
const OWNER_WHATSAPP = "919123261749";
// Add the merchant UPI ID (VPA) shown in the PhonePe app, e.g. merchant@bank.
// Do not use the mobile number unless PhonePe explicitly shows it as the UPI ID.
const MERCHANT_UPI_ID = "rnprabhu999@ptyes";
const MERCHANT_NAME = "Mithila Catering Services";

const menu = [
  {group:"Vegetarian favourites",type:"veg",items:[
    ["Chowmin",30,20],["Chat",30,20],["Veg Momos",40,20,"10 pieces / 5 pieces"],["Paneer Momos",70,35,"10 pieces / 5 pieces"],["Cheese Momos",70,35,"10 pieces / 5 pieces"],["Veg Roll",30,null],["Paneer Roll",50,null],["Paneer Chilli",140,70],["Manchurian",60,40],["Paneer Manchurian",80,40],["Samosa",10,null,"Per piece"],["Litti",10,null,"Per piece"],["Burger",25,null,"Per piece"],["Honey Chilli Cauliflower",60,40]
  ]},
  {group:"Non-vegetarian favourites",type:"nonveg",items:[
    ["Chicken Chowmin",50,35],["Single Egg Roll",35,null],["Double Egg Roll",50,null],["Chicken Roll",60,null],["Single Egg Chowmin",40,30],["Double Egg Chowmin",50,40],["Chicken Momos",70,35,"10 pieces / 5 pieces"],["Chicken Chilli",150,75],["Chicken Lollypop",200,100,"8 pieces / 4 pieces"]
  ]},
  {group:"Something special",type:"special",items:[["Kulhad Tea",10,null,"Special · Per cup"]]}
];
let cart = {};
let activeFilter = "all";
const money = n => "₹" + n;
const tableNo = new URLSearchParams(location.search).get("table") || "01";
document.getElementById("tableLabel").textContent = "TABLE " + tableNo.toUpperCase();

function renderMenu(){
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  const root = document.getElementById("menuGroups");
  let count = 0;
  root.innerHTML = "";
  menu.forEach(group=>{
    if(activeFilter!=="all" && activeFilter!==group.type) return;
    const items = group.items.filter(item=>item[0].toLowerCase().includes(query));
    if(!items.length) return;
    count += items.length;
    const section=document.createElement("section"); section.className="menu-group";
    section.innerHTML=`<div class="group-title"><h3>${group.group}</h3><small>${items.length} ITEMS</small><div class="group-line"></div></div><div class="dish-grid"></div>`;
    const grid=section.querySelector(".dish-grid");
    items.forEach(item=>{
      const [name,full,half,detail]=item;
      const card=document.createElement("article"); card.className="dish";
      const sizeButtons = half
        ? `<div class="price-options">
             <button class="price-option" data-size="Full Plate" data-price="${full}"><span>FULL PLATE</span><b>${money(full)}</b><i>＋ Add</i></button>
             <button class="price-option" data-size="Half Plate" data-price="${half}"><span>HALF PLATE</span><b>${money(half)}</b><i>＋ Add</i></button>
           </div>`
        : `<div class="price-options single-price"><button class="price-option" data-size="${detail||"Per serving"}" data-price="${full}"><span>${detail||"PER SERVING"}</span><b>${money(full)}</b><i>＋ Add</i></button></div>`;
      card.innerHTML=`<div class="dish-card-top"><span class="dish-type ${group.type}"></span><span class="dish-tag">${group.type==="veg"?"VEG":group.type==="nonveg"?"NON-VEG":"SPECIAL"}</span></div><div class="dish-info"><div class="dish-name">${name}</div><div class="dish-meta">${detail|| (half?"Choose your portion size":"Freshly prepared · Per serving")}</div></div>${sizeButtons}`;
      card.querySelectorAll(".price-option").forEach(button=>button.addEventListener("click",()=>{
        const size=button.dataset.size, price=Number(button.dataset.price);
        const key=`${name} - ${size}`;
        addItem(key,`${name} (${size})`,price,group.type);
        button.classList.add("added");
        button.querySelector("i").textContent="✓ Added";
        setTimeout(()=>{button.classList.remove("added");button.querySelector("i").textContent="＋ Add";},650);
      }));
      grid.appendChild(card);
    });
    root.appendChild(section);
  });
  document.getElementById("allCount").textContent=menu.reduce((n,g)=>n+g.items.length,0);
  if(!count) root.innerHTML='<p style="color:#888;padding:25px 0">No dishes found. Try another search.</p>';
}
function addItem(key,name,price,type){if(!cart[key])cart[key]={name,price,qty:0,type};cart[key].qty++;updateCart();}
function changeQty(key,delta){cart[key].qty+=delta;if(cart[key].qty<=0)delete cart[key];updateCart();}
function total(){return Object.values(cart).reduce((s,i)=>s+i.price*i.qty,0);}
function updateCart(){
  const entries=Object.entries(cart), qty=entries.reduce((s,[,i])=>s+i.qty,0), sum=total();
  document.getElementById("cartFabCount").textContent=`${qty} item${qty===1?"":"s"}`;
  document.getElementById("cartFabTotal").textContent=money(sum);
  document.getElementById("subtotal").textContent=money(sum);
  document.getElementById("grandTotal").textContent=money(sum);
  document.getElementById("paymentAmount").textContent=money(sum);
  document.getElementById("checkoutBtn").disabled=!qty;
  const root=document.getElementById("cartItems");
  if(!entries.length){root.innerHTML='<div class="empty-cart"><span>🥢</span><h3>Your tray is empty</h3><p>Pick something delicious from the menu.</p></div>';return;}
  root.innerHTML="";
  entries.forEach(([key,item])=>{
    const row=document.createElement("div");row.className="cart-row";
    row.innerHTML=`<div><b>${item.name}</b><small>${money(item.price)} each · ${money(item.price*item.qty)}</small></div><div class="qty"><button aria-label="Remove one">−</button><span>${item.qty}</span><button aria-label="Add one">+</button></div>`;
    row.querySelectorAll("button")[0].onclick=()=>changeQty(key,-1);
    row.querySelectorAll("button")[1].onclick=()=>changeQty(key,1);
    root.appendChild(row);
  });
}
function open(id){document.getElementById(id).classList.add("open");}
function close(id){document.getElementById(id).classList.remove("open");}
document.getElementById("cartFab").onclick=()=>open("cartOverlay");
document.querySelectorAll("[data-close]").forEach(b=>b.onclick=()=>close(b.dataset.close));
document.querySelectorAll(".overlay").forEach(o=>o.addEventListener("click",e=>{if(e.target===o)close(o.id)}));
function buildUpiLinks(){
  const amount = total().toFixed(2);
  const reference = `MITHILA${Date.now()}`;
  const params = new URLSearchParams({
    pa: MERCHANT_UPI_ID,
    pn: MERCHANT_NAME,
    tr: reference,
    tn: `Mithila Canteen table ${tableNo} order`,
    am: amount,
    cu: "INR"
  });
  const query = params.toString();
  const generic = `upi://pay?${query}`;
  const appLinks = [
    ["payAnyUpi", generic],
    ["payGooglePay", `tez://upi/pay?${query}`],
    ["payPhonePe", `phonepe://pay?${query}`],
    ["payPaytm", `paytmmp://pay?${query}`]
  ];
  appLinks.forEach(([id, href]) => {
    const link = document.getElementById(id);
    link.href = href;
    link.onclick = (event) => {
      if (!MERCHANT_UPI_ID || MERCHANT_UPI_ID === "YOUR_UPI_ID_HERE" || !MERCHANT_UPI_ID.includes("@")) {
        event.preventDefault();
        whatsappStatus.textContent = "Payment setup incomplete: add the restaurant's valid UPI ID in app.js first.";
        whatsappStatus.style.color = "#ff9b79";
      }
    };
  });
}

document.getElementById("checkoutBtn").onclick=()=>{
  close("cartOverlay");
  document.getElementById("paidCheck").checked=false;
  document.getElementById("sendOrderBtn").disabled=true;
  whatsappStatus.textContent="Choose a UPI app above. After payment, return here and tick the confirmation box.";
  buildUpiLinks();
  open("paymentOverlay");
};
const paidCheck = document.getElementById("paidCheck");
const sendOrderBtn = document.getElementById("sendOrderBtn");
const whatsappStatus = document.getElementById("whatsappStatus");

paidCheck.addEventListener("change", () => {
  sendOrderBtn.disabled = !paidCheck.checked;
  whatsappStatus.textContent = paidCheck.checked
    ? "Ready. Tap the WhatsApp button to send your order."
    : "Tick the payment confirmation box to enable WhatsApp ordering.";
});

sendOrderBtn.addEventListener("click", () => {
  // Keep the number in international format, digits only (India: 91 + 10-digit number).
  const ownerNumber = String(OWNER_WHATSAPP).replace(/\D/g, "");
  if (!ownerNumber || ownerNumber.includes("XXXXXXXXXX") || ownerNumber.length < 10) {
    whatsappStatus.textContent = "WhatsApp is not configured yet. The restaurant owner must add their number in app.js (OWNER_WHATSAPP).";
    whatsappStatus.style.color = "#ff9b79";
    return;
  }
  if (!paidCheck.checked || Object.keys(cart).length === 0) {
    whatsappStatus.textContent = "Please confirm payment and make sure your cart has at least one item.";
    whatsappStatus.style.color = "#ff9b79";
    return;
  }
  const lines = Object.values(cart).map(i => `• ${i.name} × ${i.qty} = ${money(i.price * i.qty)}`).join("\n");
  const message = `Hello Mithila Canteen! I have placed an order.\n\nTable: ${tableNo}\n\nORDER:\n${lines}\n\nTotal (customer confirmed payment): ${money(total())}\n\nPlease verify the payment and confirm my order.`;
  const whatsappUrl = `https://wa.me/${ownerNumber}?text=${encodeURIComponent(message)}`;
  whatsappStatus.textContent = "Opening WhatsApp…";
  // Same-tab navigation avoids popup blockers on mobile and desktop browsers.
  window.location.href = whatsappUrl;
});
document.getElementById("searchInput").oninput=renderMenu;
document.querySelectorAll(".filter").forEach(b=>b.onclick=()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");activeFilter=b.dataset.filter;renderMenu();});
document.getElementById("teaAdd").onclick=()=>addItem("Kulhad Tea","Kulhad Tea",10,"special");
renderMenu();updateCart();

// QR helper for the owner: open your deployed site with ?table=01, ?table=02, etc.
// Each table URL identifies the table in the order message.


// Owner utility: generate one unique QR destination per table, then print the cards.
document.getElementById("generateTables").onclick = () => {
  const base = document.getElementById("siteUrl").value.trim() || location.href.split("?")[0];
  const count = Math.max(1, Math.min(50, Number(document.getElementById("tableCount").value) || 1));
  if (!/^https?:\/\//i.test(base)) { alert("Enter your published website link, beginning with https://"); return; }
  const grid = document.getElementById("tableQrGrid");
  grid.innerHTML = "";
  for (let n=1; n<=count; n++) {
    const table = String(n).padStart(2,"0");
    const url = new URL(base);
    url.searchParams.set("table", table);
    const card = document.createElement("div");
    card.className = "table-qr-card";
    card.innerHTML = `<b>TABLE ${table}</b><div class="qr-image"></div><small>${url.toString()}</small>`;
    grid.appendChild(card);
    if (typeof QRCode === "undefined") {
      card.querySelector(".qr-image").textContent = "QR library unavailable. Check internet connection.";
    } else {
      new QRCode(card.querySelector(".qr-image"), {text:url.toString(),width:120,height:120,colorDark:"#111111",colorLight:"#ffffff",correctLevel:QRCode.CorrectLevel.H});
    }
  }
  const printBtn = document.createElement("button");
  printBtn.className = "primary-btn";
  printBtn.textContent = "Print table QR codes";
  printBtn.style.marginTop = "18px";
  printBtn.onclick = () => window.print();
  grid.after(printBtn);
};
