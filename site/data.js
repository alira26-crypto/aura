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
    instaHandle: "@officialaurastudio8055",
    hours: "Open daily · call to confirm timings",
    map: "https://www.google.com/maps/search/?api=1&query=Aura+Studio+Abubakar+Block+New+Garden+Town+Lahore"
  },
  services: [
    { id: "m-cut", sec: "Gents", cat: "Hair", name: "Haircut & styling", img: "https://images.pexels.com/photos/39559315/pexels-photo-39559315.jpeg?auto=compress&cs=tinysrgb&w=600", home: true },
    { id: "m-fade", sec: "Gents", cat: "Hair", name: "Skin fade / taper", img: "https://images.pexels.com/photos/39559268/pexels-photo-39559268.jpeg?auto=compress&cs=tinysrgb&w=600", home: true },
    { id: "m-beard", sec: "Gents", cat: "Beard", name: "Beard shave & shaping", img: "https://images.pexels.com/photos/12464838/pexels-photo-12464838.jpeg?auto=compress&cs=tinysrgb&w=600", home: true },
    { id: "m-polish", sec: "Gents", cat: "Hair", name: "Hair polish & treatment", img: "https://images.pexels.com/photos/39559262/pexels-photo-39559262.jpeg?auto=compress&cs=tinysrgb&w=600", home: false },
    { id: "m-facial", sec: "Gents", cat: "Skin", name: "Facial, skin polish & black mask", img: "https://images.pexels.com/photos/7446671/pexels-photo-7446671.jpeg?auto=compress&cs=tinysrgb&w=600", home: true },
    { id: "m-mani", sec: "Gents", cat: "Hands & feet", name: "Manicure & pedicure", img: "https://images.pexels.com/photos/14267564/pexels-photo-14267564.jpeg?auto=compress&cs=tinysrgb&w=600", home: true },
    { id: "w-thread", sec: "Ladies", cat: "Face", name: "Threading", img: "https://images.pexels.com/photos/3985323/pexels-photo-3985323.jpeg?auto=compress&cs=tinysrgb&w=600", home: true },
    { id: "w-facial", sec: "Ladies", cat: "Skin", name: "Facial, Hydra facial & whitening", img: "https://images.pexels.com/photos/3985329/pexels-photo-3985329.jpeg?auto=compress&cs=tinysrgb&w=600", home: true },
    { id: "w-polish", sec: "Ladies", cat: "Skin", name: "Skin polish & cleansing", img: "https://images.pexels.com/photos/3993290/pexels-photo-3993290.jpeg?auto=compress&cs=tinysrgb&w=600", home: true },
    { id: "w-wax", sec: "Ladies", cat: "Body", name: "Waxing (half / full body)", img: "https://images.pexels.com/photos/7750120/pexels-photo-7750120.jpeg?auto=compress&cs=tinysrgb&w=600", home: true },
    { id: "w-mani", sec: "Ladies", cat: "Hands & feet", name: "Manicure & pedicure", img: "https://images.pexels.com/photos/14267567/pexels-photo-14267567.jpeg?auto=compress&cs=tinysrgb&w=600", home: true },
    { id: "w-makeup", sec: "Ladies", cat: "Makeup", name: "Party & bridal makeup", img: "https://images.pexels.com/photos/11742218/pexels-photo-11742218.jpeg?auto=compress&cs=tinysrgb&w=600", home: true }
  ],
  deals: [
    { id: "m1", sec: "Gents", name: "Deal 1", price: 1500, items: ["Haircut", "Beard / shave", "Hair styling", "Face cleansing", "Face mask"], active: true },
    { id: "m2", sec: "Gents", name: "Deal 2", price: 2000, items: ["Haircut", "Beard / shave", "Hair polish", "Hair styling", "5-min massage"], active: true },
    { id: "m3", sec: "Gents", name: "Deal 3", price: 3000, items: ["Haircut", "Beard / shave", "10-min head massage", "Skin polish", "Cleansing / scrubbing", "Black mask"], active: true },
    { id: "m4", sec: "Gents", name: "Deal 4", price: 8000, items: ["Haircut", "Beard / shave", "Hair treatment / head steaming", "Skin polish", "Facial", "Black mask", "Manicure / pedicure"], active: true },
    { id: "w1", sec: "Ladies", name: "Deal 1", price: 4000, items: ["Threading", "Facial", "Manicure", "Pedicure"], active: true },
    { id: "w2", sec: "Ladies", name: "Deal 2", price: 3000, items: ["Skin polish", "Cleansing", "Threading", "Hand & foot polish", "Massage"], active: true },
    { id: "w3", sec: "Ladies", name: "Deal 3", price: 6000, items: ["Manicure", "Pedicure", "Hydra facial", "Threading"], active: true },
    { id: "w4", sec: "Ladies", name: "Student Deal", price: 4000, items: ["Threading", "Skin polish", "Manicure", "Pedicure", "Half arm & half leg wax", "Whitening facial"], active: true }
  ],
  packages: [
    { id: "groom", name: "Groom Package · 3 days", price: 22000, days: [
      ["Mehndi", ["Whitening facial", "Manicure & pedicure", "Haircut & beard shaping", "Mehndi hair styling"]],
      ["Barat", ["Glow facial & polish", "Groom makeup & touch-up", "Hair styling & setting", "Beard styling"]],
      ["Walima", ["Fresh cleansing facial", "Light groom makeup", "Hair & beard styling", "Final touch-up"]]] },
    { id: "bridal", name: "Bridal Package · 3 days", price: 0, priceText: "Call for bridal pricing", days: [
      ["Mehndi", ["Pre-bridal whitening facial", "Full body wax & polish", "Mehndi makeup & hairstyle", "Manicure & pedicure"]],
      ["Wedding day", ["HD bridal makeup", "Bridal hairstyle", "Dupatta & jewellery setting", "Lashes & nail colour"]],
      ["Walima", ["Soft glam makeup", "Elegant hairstyle", "Dupatta setting", "Touch-up kit"]]] }
  ],
  staff: [
    { id: "s1", name: "Barber 1", role: "Senior barber", sec: "Gents", start: "11:00", end: "22:00", off: [1], phone: "", home: true, show: true, leaves: [] },
    { id: "s2", name: "Barber 2", role: "Barber", sec: "Gents", start: "12:00", end: "23:00", off: [2], phone: "", home: true, show: true, leaves: [] },
    { id: "s3", name: "Beautician 1", role: "Senior beautician", sec: "Ladies", start: "11:00", end: "20:00", off: [1], phone: "", home: true, show: true, leaves: [] }
  ],
  lookbook: [
    { img: "https://images.pexels.com/photos/8784918/pexels-photo-8784918.jpeg?auto=compress&cs=tinysrgb&w=900", t: "Bridal elegance" },
    { img: "https://images.pexels.com/photos/39559268/pexels-photo-39559268.jpeg?auto=compress&cs=tinysrgb&w=900", t: "Precision fade" },
    { img: "https://images.pexels.com/photos/32894759/pexels-photo-32894759.jpeg?auto=compress&cs=tinysrgb&w=900", t: "Sleek updo" },
    { img: "https://images.pexels.com/photos/4663134/pexels-photo-4663134.jpeg?auto=compress&cs=tinysrgb&w=900", t: "Classic barbering" },
    { img: "https://images.pexels.com/photos/3993312/pexels-photo-3993312.jpeg?auto=compress&cs=tinysrgb&w=900", t: "Hair colour" },
    { img: "https://images.pexels.com/photos/29624010/pexels-photo-29624010.jpeg?auto=compress&cs=tinysrgb&w=900", t: "Bridal glam" },
    { img: "https://images.pexels.com/photos/9690289/pexels-photo-9690289.jpeg?auto=compress&cs=tinysrgb&w=900", t: "Clipper work" },
    { img: "https://images.pexels.com/photos/11742218/pexels-photo-11742218.jpeg?auto=compress&cs=tinysrgb&w=900", t: "Party makeup" },
    { img: "https://images.pexels.com/photos/7755223/pexels-photo-7755223.jpeg?auto=compress&cs=tinysrgb&w=900", t: "Fresh cut & style" },
    { img: "https://images.pexels.com/photos/12464838/pexels-photo-12464838.jpeg?auto=compress&cs=tinysrgb&w=900", t: "Razor finish" },
    { img: "https://images.pexels.com/photos/3993290/pexels-photo-3993290.jpeg?auto=compress&cs=tinysrgb&w=900", t: "Blow-dry & styling" },
    { img: "https://images.pexels.com/photos/14267567/pexels-photo-14267567.jpeg?auto=compress&cs=tinysrgb&w=900", t: "Nail care" }
  ],
  images: {
    hero: ["https://images.pexels.com/photos/39559315/pexels-photo-39559315.jpeg?auto=compress&cs=tinysrgb&w=1200", "https://images.pexels.com/photos/19664872/pexels-photo-19664872.jpeg?auto=compress&cs=tinysrgb&w=1200", "https://images.pexels.com/photos/32894759/pexels-photo-32894759.jpeg?auto=compress&cs=tinysrgb&w=1200", "https://images.pexels.com/photos/8784918/pexels-photo-8784918.jpeg?auto=compress&cs=tinysrgb&w=1200"],
    about: "https://images.pexels.com/photos/7750104/pexels-photo-7750104.jpeg?auto=compress&cs=tinysrgb&w=1200",
    home: "https://images.pexels.com/photos/3993290/pexels-photo-3993290.jpeg?auto=compress&cs=tinysrgb&w=1200",
    visit: "https://images.pexels.com/photos/4969838/pexels-photo-4969838.jpeg?auto=compress&cs=tinysrgb&w=1200",
    wedding: "https://images.pexels.com/photos/29624010/pexels-photo-29624010.jpeg?auto=compress&cs=tinysrgb&w=1600"
  },
  settings: { homeService: true, homeNote: "Home service in Lahore. Visit charge depends on area: ask reception." }
};
