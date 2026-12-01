// Where every poster QR goes. The printed QR codes never change; only this file does.
// When MenuDrive (or any ordering site) goes live: change DEFAULT, then give any
// poster its own item/section link below. A poster not listed uses DEFAULT.
window.AURA_DEFAULT_URL = "https://order.online/business/aura-thai-408440";
window.AURA_DEST = {
  // "w1-wings":    "",   // Firecracker Wings item page (when ordering site supports item links)
  // "w1i-wings":   "",
  // "w1o-wingwed": "",   // Wings item page
  // "w2o-mango":   "",   // Mango Sticky Rice item page
  // "w2i-mc":      "",   // The Main Character item page
  // "w3o-lunch":   "",   // whole lunch menu
  // "s1b-lunch":   "",   // whole lunch menu
  // "w3i-potluck": "",   // Potluck Packs / catering page
  // "s2a-catering":"",
  // "b1-review":   "",   // Google review link (needed before printing the bathroom poster)
};
window.AURA_ORDER_URL = window.AURA_DEFAULT_URL; // kept for older pages
window.auraDest = function (slug) { return (window.AURA_DEST[slug]) || window.AURA_DEFAULT_URL; };
