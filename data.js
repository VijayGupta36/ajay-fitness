/* ============================================================
   AJAY'S WEBSITE - THE ONE FILE TO EDIT
   Change prices, add client reviews and client photos here.
   After any change, also raise VERSION in sw.js (ajay-v3, ajay-v4 ...)
   so phones with the app get the new copy.
   ============================================================ */
window.SITE = {

  // Ajay's WhatsApp number with country code, digits only. Example: "919876543210"
  // Empty "" = WhatsApp button hidden, and the enquiry form sends through Instagram instead.
  whatsapp: "",

  // UPI for payments. The QR picture is img/upi-qr.png. If the UPI ID changes, make a new QR:
  //   python -I "C:\AI Videos\03_Working\ajay-website-tools\make_upi_qr.py" "new-id@bank" "Ajay Gupta"
  upi: "7738236814@upi",
  upiName: "Ajay Gupta",

  // Optional email for the enquiry form (free, through formsubmit.co).
  // The very first enquiry sends an "Activate" email to this address; click it once.
  enquiryEmail: "",

  // TRAINING PACKAGES. price "" shows "Ask for price".
  // Charges from Ajay, 20 Dec 2026: 1 month ₹16,500 / 2 months ₹29,700 / 3 months ₹42,075 / 6 months ₹79,200
  packages: [
    {
      name: "Monthly Coaching",
      length: "1 month",
      price: "₹16,500",
      featured: false,
      features: [
        "12 personal training sessions",
        "Training plan made for your goal",
        "Form and technique guidance",
        "Regular progress check-ins",
        "Online or at the gym"
      ]
    },
    {
      name: "2-Month Coaching",
      length: "2 months",
      price: "₹29,700",
      featured: false,
      features: [
        "24 personal training sessions",
        "Everything in Monthly",
        "Plan updated as you progress",
        "Online or at the gym"
      ]
    },
    {
      name: "90-Day Transformation",
      length: "3 months",
      price: "₹42,075",
      featured: true,
      tag: "Most chosen",
      features: [
        "36 personal training sessions",
        "Everything in Monthly",
        "One clear goal: fat loss, muscle or strength",
        "Plan updated as you progress",
        "Mindset and habit coaching"
      ]
    },
    {
      name: "Long-Term Coaching",
      length: "6 months",
      price: "₹79,200",
      featured: false,
      features: [
        "72 personal training sessions",
        "Everything in 90-Day Transformation",
        "Step-by-step plan for 6 months",
        "Build habits that stay for life",
        "Online or at the gym"
      ]
    }
  ],

  // CLIENT REVIEWS. Only real reviews from real clients, with their OK.
  // Example:
  // { name: "Rahul S.", text: "Lost 8 kg in 3 months and feel stronger than ever.", detail: "90-Day Transformation" },
  testimonials: [],

  // CLIENT BEFORE / AFTER. Only with the client's OK.
  // Put photos in img/clients/ and list them here. Example:
  // { name: "Rahul S.", before: "img/clients/rahul-before.jpg", after: "img/clients/rahul-after.jpg",
  //   result: "−8 kg in 3 months", story: "Busy job, trained 4 days a week, followed the plan." },
  clientStories: []
};
