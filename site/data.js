/* Aura Studio website + reception data.
   The website reads data.json (published from the reception dashboard). If it is missing, it uses these defaults. */
window.AURA_DEFAULT = {
  salon: {
    name: "Aura Studio",
    tag: "Ladies & Gents Salon",
    slogan: "Look Good. Feel Aura.",
    address: "108 Abubakar Block, Raja Market, New Garden Town, Lahore",
    phones: ["0334-9407650", "0300-4692279"],
    whatsapp: "923349407650",
    instagram: "https://www.instagram.com/officialaurastudio8055/",
    facebook: "https://www.facebook.com/1089194174269863",
    instaHandle: "@officialaurastudio8055",
    hours: "Open daily · call to confirm timings",
    map: "https://www.google.com/maps/search/?api=1&query=Aura+Studio+Abubakar+Block+New+Garden+Town+Lahore"
  },
  ticker: [
    { icon: "✦", text: "Aura Studio · Ladies & Gents Salon", link: "", bold: true, on: true },
    { icon: "📍", text: "108 Abubakar Block, Raja Market, New Garden Town, Lahore", link: "https://www.google.com/maps/search/?api=1&query=Aura+Studio+Abubakar+Block+New+Garden+Town+Lahore", on: true },
    { icon: "📞", text: "0334-9407650", link: "tel:03349407650", on: true },
    { icon: "📞", text: "0300-4692279", link: "tel:03004692279", on: true },
    { icon: "💬", text: "WhatsApp to book", link: "https://wa.me/923349407650", on: true },
    { icon: "📸", text: "@officialaurastudio8055", link: "https://www.instagram.com/officialaurastudio8055/", on: true },
    { icon: "🏠", text: "Home service available", link: "", on: true },
    { icon: "🚶", text: "Walk-ins welcome", link: "", on: true },
    { icon: "🕘", text: "Open daily · call to confirm timings", link: "", on: true },
    { icon: "", text: "Look Good. Feel Aura.", link: "", on: true }
  ],
  sections: [
    { id: "Gents", name: "Gents", on: true },
    { id: "Ladies", name: "Ladies", on: true }
  ],
  categories: [
    { name: "Hair", sec: "Gents" },
    { name: "Beard", sec: "Gents" },
    { name: "Skin", sec: "Gents" },
    { name: "Hands & feet", sec: "Gents" },
    { name: "Face", sec: "Ladies" },
    { name: "Skin", sec: "Ladies" },
    { name: "Body", sec: "Ladies" },
    { name: "Hands & feet", sec: "Ladies" },
    { name: "Makeup", sec: "Ladies" }
  ],
  services: [
    { id: "m-cut", dur: 30, price: 0, homePrice: 0, sec: "Gents", cat: "Hair", name: "Haircut & styling", img: "img/px/32329615.jpg", home: true },
    { id: "m-fade", dur: 45, price: 0, homePrice: 0, sec: "Gents", cat: "Hair", name: "Skin fade / taper", img: "img/px/39559268.jpg", home: true },
    { id: "m-beard", dur: 20, price: 0, homePrice: 0, sec: "Gents", cat: "Beard", name: "Beard shave & shaping", img: "img/px/3998419.jpg", home: true },
    { id: "m-polish", dur: 45, price: 0, homePrice: 0, sec: "Gents", cat: "Hair", name: "Hair polish & treatment", img: "img/px/7755473.jpg", home: false },
    { id: "m-facial", dur: 60, price: 0, homePrice: 0, sec: "Gents", cat: "Skin", name: "Facial, skin polish & black mask", img: "img/px/18704463.jpg", home: true },
    { id: "m-mani", dur: 60, price: 0, homePrice: 0, sec: "Gents", cat: "Hands & feet", name: "Manicure & pedicure", img: "img/px/34930123.jpg", home: true },
    { id: "w-thread", dur: 15, price: 0, homePrice: 0, sec: "Ladies", cat: "Face", name: "Threading", img: "img/px/6135628.jpg", home: true },
    { id: "w-facial", dur: 60, price: 0, homePrice: 0, sec: "Ladies", cat: "Skin", name: "Facial, Hydra facial & whitening", img: "img/px/12115040.jpg", home: true },
    { id: "w-polish", dur: 45, price: 0, homePrice: 0, sec: "Ladies", cat: "Skin", name: "Skin polish & cleansing", img: "img/px/37229309.jpg", home: true },
    { id: "w-wax", dur: 60, price: 0, homePrice: 0, sec: "Ladies", cat: "Body", name: "Waxing (half / full body)", img: "img/px/6763618.jpg", home: true },
    { id: "w-mani", dur: 60, price: 0, homePrice: 0, sec: "Ladies", cat: "Hands & feet", name: "Manicure & pedicure", img: "img/px/3997384.jpg", home: true },
    { id: "w-makeup", dur: 90, price: 0, homePrice: 0, sec: "Ladies", cat: "Makeup", name: "Party & bridal makeup", img: "img/px/20181205.jpg", home: true }
  ],
  deals: [
    { id: "m1", dur: 60, sec: "Gents", name: "Deal 1", price: 1500, homePrice: 0, items: ["Haircut", "Beard / shave", "Hair styling", "Face cleansing", "Face mask"], active: true },
    { id: "m2", dur: 60, sec: "Gents", name: "Deal 2", price: 2000, homePrice: 0, items: ["Haircut", "Beard / shave", "Hair polish", "Hair styling", "5-min massage"], active: true },
    { id: "m3", dur: 90, sec: "Gents", name: "Deal 3", price: 3000, homePrice: 0, items: ["Haircut", "Beard / shave", "10-min head massage", "Skin polish", "Cleansing / scrubbing", "Black mask"], active: true },
    { id: "m4", dur: 150, sec: "Gents", name: "Deal 4", price: 8000, homePrice: 0, items: ["Haircut", "Beard / shave", "Hair treatment / head steaming", "Skin polish", "Facial", "Black mask", "Manicure / pedicure"], active: true },
    { id: "w1", dur: 120, sec: "Ladies", name: "Deal 1", price: 4000, homePrice: 0, items: ["Threading", "Facial", "Manicure", "Pedicure"], active: true },
    { id: "w2", dur: 90, sec: "Ladies", name: "Deal 2", price: 3000, homePrice: 0, items: ["Skin polish", "Cleansing", "Threading", "Hand & foot polish", "Massage"], active: true },
    { id: "w3", dur: 120, sec: "Ladies", name: "Deal 3", price: 6000, homePrice: 0, items: ["Manicure", "Pedicure", "Hydra facial", "Threading"], active: true },
    { id: "w4", dur: 150, sec: "Ladies", name: "Student Deal", price: 4000, homePrice: 0, items: ["Threading", "Skin polish", "Manicure", "Pedicure", "Half arm & half leg wax", "Whitening facial"], active: true }
  ],
  packages: [
    { id: "groom", dur: 180, name: "Groom Package · 3 days", price: 22000, days: [
      ["Mehndi", ["Whitening facial", "Manicure & pedicure", "Haircut & beard shaping", "Mehndi hair styling"]],
      ["Barat", ["Glow facial & polish", "Groom makeup & touch-up", "Hair styling & setting", "Beard styling"]],
      ["Walima", ["Fresh cleansing facial", "Light groom makeup", "Hair & beard styling", "Final touch-up"]]] },
    { id: "bridal", dur: 180, name: "Bridal Package · 3 days", price: 0, priceText: "Call for bridal pricing", days: [
      ["Mehndi", ["Pre-bridal whitening facial", "Full body wax & polish", "Mehndi makeup & hairstyle", "Manicure & pedicure"]],
      ["Wedding day", ["HD bridal makeup", "Bridal hairstyle", "Dupatta & jewellery setting", "Lashes & nail colour"]],
      ["Walima", ["Soft glam makeup", "Elegant hairstyle", "Dupatta setting", "Touch-up kit"]]] }
  ],
  staff: [
    { id: "s1", name: "Barber 1", role: "Senior barber", sec: "Gents", start: "11:00", end: "22:00", off: [1], phone: "", home: true, show: true, leaves: [] },
    { id: "s2", name: "Barber 2", role: "Barber", sec: "Gents", start: "12:00", end: "23:00", off: [2], phone: "", home: true, show: true, leaves: [] },
    { id: "s3", name: "Beautician 1", role: "Senior beautician", sec: "Ladies", start: "11:00", end: "20:00", off: [1], phone: "", home: true, show: true, leaves: [] }
  ],
  hero: { eyebrow: "New Garden Town · Lahore", line1: "Look Good.", line2: "Feel Aura.", text: "A ladies & gents salon for sharp cuts, clean fades, glowing skin and wedding-day looks. Book by phone or WhatsApp, at the salon or at your home." },
  reels: ["https://www.instagram.com/reel/DY1nU-yNw81/", "https://www.instagram.com/reel/DfIG3CItWrZ/", "https://www.instagram.com/reel/DbavIJAud-2/", "https://www.instagram.com/reel/DaGMumtBzDC/", "https://www.instagram.com/reel/DgP3dIEue6V/", "https://www.instagram.com/reel/DcwY5A9vLzX/"],
  showcaseTitle: "Signature Looks",
  showcase: [
    { type: "video", src: "video/aura-process.mp4", poster: "video/aura-process.jpg", title: "The Process", tag: "Promo" },
    { type: "video", src: "video/aura-transformation.mp4", poster: "video/aura-transformation.jpg", title: "The Transformation", tag: "Promo" },
    { type: "image", src: "img/px/8784918.jpg", title: "Bridal elegance", tag: "Bridal" },
    { type: "image", src: "img/px/39559268.jpg", title: "Precision skin fade", tag: "Gents" },
    { type: "image", src: "img/px/32894759.jpg", title: "Sleek party updo", tag: "Ladies" }
  ],
  sliderLabel: "OUR SERVICES",
  slider: [
    { img: "img/px/32329615.jpg", top: "Gents \u00b7 Hair", title: "Haircut & styling", tag: "HOME SERVICE" },
    { img: "img/px/39559268.jpg", top: "Gents \u00b7 Hair", title: "Skin fade / taper", tag: "HOME SERVICE" },
    { img: "img/px/3998419.jpg", top: "Gents \u00b7 Beard", title: "Beard shave & shaping", tag: "HOME SERVICE" },
    { img: "img/px/7755473.jpg", top: "Gents \u00b7 Hair", title: "Hair polish & treatment", tag: "" },
    { img: "img/px/18704463.jpg", top: "Gents \u00b7 Skin", title: "Facial, skin polish & black mask", tag: "HOME SERVICE" },
    { img: "img/px/34930123.jpg", top: "Gents \u00b7 Hands & feet", title: "Manicure & pedicure", tag: "HOME SERVICE" },
    { img: "img/px/6135628.jpg", top: "Ladies \u00b7 Face", title: "Threading", tag: "HOME SERVICE" },
    { img: "img/px/12115040.jpg", top: "Ladies \u00b7 Skin", title: "Facial, Hydra facial & whitening", tag: "HOME SERVICE" },
    { img: "img/px/37229309.jpg", top: "Ladies \u00b7 Skin", title: "Skin polish & cleansing", tag: "HOME SERVICE" },
    { img: "img/px/6763618.jpg", top: "Ladies \u00b7 Body", title: "Waxing (half / full body)", tag: "HOME SERVICE" },
    { img: "img/px/3997384.jpg", top: "Ladies \u00b7 Hands & feet", title: "Manicure & pedicure", tag: "HOME SERVICE" },
    { img: "img/px/20181205.jpg", top: "Ladies \u00b7 Makeup", title: "Party & bridal makeup", tag: "HOME SERVICE" }
  ],
  lookbook: [
    { img: "img/px/8784918.jpg", t: "Bridal elegance" },
    { img: "img/px/39559268.jpg", t: "Precision fade" },
    { img: "img/px/32894759.jpg", t: "Sleek updo" },
    { img: "img/px/4663134.jpg", t: "Classic barbering" },
    { img: "img/px/3993312.jpg", t: "Hair colour" },
    { img: "img/px/29624010.jpg", t: "Bridal glam" },
    { img: "img/px/9690289.jpg", t: "Clipper work" },
    { img: "img/px/11742218.jpg", t: "Party makeup" },
    { img: "img/px/7755223.jpg", t: "Fresh cut & style" },
    { img: "img/px/12464838.jpg", t: "Razor finish" },
    { img: "img/px/3993290.jpg", t: "Blow-dry & styling" },
    { img: "img/px/14267567.jpg", t: "Nail care" }
  ],
  images: {
    hero: ["img/px/39559315.jpg", "img/px/19664872.jpg", "img/px/32894759.jpg", "img/px/8784918.jpg"],
    about: "img/px/7750104.jpg",
    home: "img/px/3993290.jpg",
    visit: "img/px/4969838.jpg",
    wedding: "img/px/29624010.jpg"
  },
  settings: { homeService: true, open: "11:00", close: "23:00", travel: 45, homeNote: "Home service in Lahore. Visit charge depends on area: ask reception." }
};
