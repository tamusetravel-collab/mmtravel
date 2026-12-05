export type Lang = "en" | "ka";

export const translations = {
  nav: {
    home: { en: "Home", ka: "მთავარი" },
    about: { en: "About", ka: "ჩვენ შესახებ" },
    tours: { en: "Tours", ka: "ტურები" },
    adventures: { en: "Adventures", ka: "თავგადასავლები" },
    destinations: { en: "Destinations", ka: "მიმართულებები" },
    checklist: { en: "Hiking Academy", ka: "ლაშქრობის აკადემია" },
    meridian: { en: "Meridian", ka: "მერიდიანი" },
    blog: { en: "Blog", ka: "ბლოგი" },
    contact: { en: "Contact", ka: "კონტაქტი" },
    book: { en: "Book a Tour", ka: "დაჯავშნე ტური" },
    register: { en: "Register", ka: "რეგისტრაცია" },
    account: { en: "Account", ka: "ანგარიში" },
    floatingRegister: { en: "Register for a Tour", ka: "რეგისტრაცია ტურზე" },
  },
  registration: {
    title: { en: "Tour Registration", ka: "ტურზე რეგისტრაცია" },
    subtitle: { en: "Reserve your spot - we'll contact you with the details.", ka: "დაჯავშნე ადგილი - დეტალებისთვის დაგიკავშირდებით." },
    name: { en: "Full Name", ka: "სახელი და გვარი" },
    namePlaceholder: { en: "e.g. John Smith", ka: "მაგ. გიორგი ბერიძე" },
    phone: { en: "Phone Number", ka: "ტელეფონის ნომერი" },
    phonePlaceholder: { en: "+995 5XX XX XX XX", ka: "+995 5XX XX XX XX" },
    tour: { en: "Preferred Tour", ka: "სასურველი ტური" },
    tourPlaceholder: { en: "Type which of our tours you'd like to register for…", ka: "ჩაწერე, რომელ ტურზე გსურთ რეგისტრაცია" },
    thankYouPrefix: { en: "Thank you, ", ka: "გმადლობთ, " },
    thankYouMiddle: { en: ", you have registered for the ", ka: ", თქვენ დარეგისტრირდით " },
    thankYouSuffix: { en: " tour. We will contact you with the details.", ka: " ტურზე. დეტალებისთვის დაგიკავშირდებით." },
    close: { en: "Close", ka: "დახურვა" },
    submit: { en: "🚀 Complete Registration", ka: "🚀 რეგისტრაციის დასრულება" },
    submitting: { en: "Sending…", ka: "იგზავნება…" },
    success: { en: "Thank you! Your registration has been received.", ka: "გმადლობთ! თქვენი რეგისტრაცია მიღებულია." },
    error: { en: "Something went wrong. Please try again.", ka: "დაფიქსირდა შეცდომა. სცადეთ თავიდან." },
    required: { en: "Please fill all required fields.", ka: "შეავსეთ ყველა სავალდებულო ველი." },
    shareTitle: { en: "Share this registration link", ka: "გააზიარე რეგისტრაციის ბმული" },
    copyLink: { en: "Copy link", ka: "ბმულის კოპირება" },
    linkCopied: { en: "Link copied!", ka: "ბმული დაკოპირდა!" },
    shareOnWhatsApp: { en: "WhatsApp", ka: "WhatsApp" },
    shareOnFacebook: { en: "Facebook", ka: "Facebook" },
  },
  hero: {
    eyebrow: { en: "Georgia · Mountains · Coast · Wine Country", ka: "საქართველო · მთები · სანაპირო · ღვინის კუთხე" },
    title1: { en: "Discover Georgia", ka: "იმოგზაურე საქართველოში" },
    title2: { en: "with local experts", ka: "ადგილობრივ გიდებთან ერთად," },
    title3: { en: "on your terms.", ka: "შენთვის სასურველი ტემპით." },
    subtitle: {
      en: "Private trekking, ski adventures, overland journeys and multi-day tours across Svaneti, Kazbegi, Kakheti, Adjara and beyond - fully guided by MM Travel Georgia.",
      ka: "ინდივიდუალური ტრეკინგი, სათხილამურო ტურები, ავტოტურები და მრავალდღიანი მოგზაურობები სვანეთში, ყაზბეგში, კახეთში, აჭარასა და სხვა კუთხეებში - MM Travel Georgia-ს გიდებთან ერთად.",
    },
    cta1: { en: "Book a Tour", ka: "დაჯავშნე ტური" },
    cta2: { en: "Explore Tours", ka: "ტურების ნახვა" },
    strip: {
      en: ["Svaneti Trekking", "Kazbegi & Gudauri", "Kakheti Wine Tours", "Batumi & Adjara", "Private Guides"],
      ka: ["ტრეკინგი სვანეთში", "ყაზბეგი და გუდაური", "ღვინის ტურები კახეთში", "ბათუმი და აჭარა", "ინდივიდუალური გიდები"],
    },
  },
  about: {
    eyebrow: { en: "About MM Travel", ka: "MM Travel-ის შესახებ" },
    title: { en: "Your gateway to real Georgia", ka: "ნამდვილი საქართველო - ახლოდან" },
    body: {
      en: "MM Travel Georgia is a Kutaisi-based tour company specializing in private adventures across the Caucasus. From snowshoeing in Kazbegi and freeride skiing in Svaneti to overland journeys through Imereti, Kakheti and the Black Sea coast - we craft fully guided experiences with GMGA-certified mountain guides, flexible itineraries and genuine local hospitality.",
      ka: "MM Travel Georgia  ტურისტული კომპანიაა, რომელიც საქართველოში ინდივიდუალურ სათავგადასავლო ტურებს აწყობს. ყაზბეგში თოვლფეხსაცმლით ლაშქრობა, სვანეთში ფრირაიდი, ავტოტურები იმერეთში, კახეთსა და შავი ზღვის სანაპიროზე - ყველა ტურს GMGA-ს სერტიფიცირებული მთის გიდები უძღვებიან. მარშრუტი თქვენს სურვილს ერგება, სტუმართმოყვარეობა კი ნამდვილი და  ადგილობრივია.",
    },
    cta: { en: "Learn more about us", ka: "მეტი ჩვენ შესახებ" },
  },
  toursSection: {
    eyebrow: { en: "Featured Tours", ka: "გამორჩეული ტურები" },
    title: { en: "Handpicked adventures across Georgia", ka: "ჩვენი რჩეული ტურები საქართველოში" },
    cta: { en: "View all tours", ka: "ყველა ტური" },
    learnMore: { en: "View tour", ka: "ტურის ნახვა" },
    duration: { en: "Duration", ka: "ხანგრძლივობა" },
    from: { en: "From", ka: "დან" },
    onRequest: { en: "Price on request", ka: "ფასი შეთანხმებით" },
  },
  why: {
    eyebrow: { en: "Why MM Travel", ka: "რატომ MM Travel" },
    title: { en: "Travel built around you", ka: "მოგზაურობა, რომელიც შენ გერგება" },
    items: {
      en: [
        "GMGA-Certified Mountain Guides",
        "Fully Private & Flexible Tours",
        "Svaneti, Kazbegi & Beyond",
        "Trekking, Ski & Overland",
        "English & Georgian Support",
        "Local Expertise Since Day One",
      ],
      ka: [
        "GMGA-სერტიფიცირებული მთის გიდები",
        "ინდივიდუალური და მოქნილი ტურები",
        "სვანეთი, ყაზბეგი და სხვა კუთხეები",
        "ტრეკინგი, თხილამურები და ავტოტურები",
        "კომუნიკაცია ქართულად და ინგლისურად",
        "ადგილობრივი გამოცდილება",
      ],
    },
  },
  destinations: {
    eyebrow: { en: "Destinations", ka: "მიმართულებები" },
    title: { en: "From alpine peaks to the Black Sea", ka: "ალპური მწვერვალებიდან შავ ზღვამდე" },
    body: {
      en: "Explore Georgia's most spectacular regions - highland Svaneti with its medieval towers, the dramatic Kazbegi corridor, wine valleys of Kakheti, cave cities of Imereti, and the subtropical coast of Adjara.",
      ka: "მაღალმთიანი სვანეთი შუა საუკუნეების კოშკებით, ყაზბეგის მკაცრი მთები, კახეთის ვენახები, იმერეთის მღვიმეები და აჭარის სუბტროპიკული სანაპირო - საქართველოს კუთხეები, სადაც ყველაზე ხშირად დავდივართ.",
    },
    cards: [
      { title: { en: "Svaneti", ka: "სვანეთი" }, desc: { en: "Trekking, skiing & UNESCO heritage villages.", ka: "ტრეკინგი, თხილამურები და იუნესკოს ძეგლთა სიაში შეტანილი სოფლები." } },
      { title: { en: "Kazbegi & Gudauri", ka: "ყაზბეგი და გუდაური" }, desc: { en: "Winter sports, Gergeti Church & Caucasus views.", ka: "ზამთრის სპორტი, გერგეთის ტაძარი და კავკასიის ხედები." } },
      { title: { en: "Kakheti", ka: "კახეთი" }, desc: { en: "Wine country, Sighnaghi & ancient monasteries.", ka: "ღვინო, სიღნაღი და ძველი მონასტრები." } },
      { title: { en: "Adjara & Coast", ka: "აჭარა და სანაპირო" }, desc: { en: "Batumi, subtropical nature & Black Sea charm.", ka: "ბათუმი, სუბტროპიკული ბუნება და შავი ზღვა." } },
    ],
  },
  experiences: {
    eyebrow: { en: "Experiences", ka: "აქტივობები" },
    title: { en: "Every season, every adventure", ka: "თავგადასავალი ყველა სეზონისთვის" },
    body: {
      en: "Whether you want a one-day glacier hike, a 10-day Svaneti trek, a ski expedition, or a cross-country overland tour - we design the journey around your pace, fitness and interests.",
      ka: "ერთდღიანი ლაშქრობა მყინვართან, 10-დღიანი ტრეკინგი სვანეთში, სათხილამურო ექსპედიცია თუ ავტოტური მთელ საქართველოში - მოგზაურობას შენს ტემპს, ფიზიკურ მომზადებასა და ინტერესებს ვუსადაგებთ.",
    },
  },
  testimonials: {
    eyebrow: { en: "Traveler Stories", ka: "მოგზაურების შთაბეჭდილებები" },
    title: { en: "Memories made in the mountains", ka: "რას ამბობენ ჩვენი სტუმრები" },
    items: [
      {
        quote: { en: "The Svaneti trek was absolutely incredible. Our guide knew every trail and the guesthouses were wonderful.", ka: "სვანეთში ტრეკინგი საოცარი იყო. ჩვენმა გიდმა ყველა ბილიკი იცოდა, საოჯახო სასტუმროებიც ძალიან მოგვეწონა." },
        name: { en: "James R.", ka: "ჯეიმზ რ." },
      },
      {
        quote: { en: "Snowshoeing in Kazbegi felt like stepping into another world. Professional, safe, and breathtaking.", ka: "ყაზბეგში თოვლფეხსაცმლით ლაშქრობისას თითქოს სხვა სამყაროში აღმოვჩნდით. ყველაფერი პროფესიონალურად და უსაფრთხოდ იყო მოწყობილი." },
        name: { en: "Elena M.", ka: "ელენა მ." },
      },
      {
        quote: { en: "From Kutaisi to Batumi and back through the mountains - the overland tour showed us the real Georgia.", ka: "ქუთაისიდან ბათუმამდე და უკან, მთების გავლით - ამ ავტოტურზე ნამდვილი საქართველო ვნახეთ." },
        name: { en: "Sophie K.", ka: "სოფი კ." },
      },
    ],
  },
  bookingCta: {
    title: { en: "Ready for your Georgia adventure?", ka: "გეგმავ მოგზაურობას საქართველოში?" },
    subtitle: { en: "Tell us your dates and interests - we'll craft a private itinerary.", ka: "მოგვწერე სასურველი თარიღები და ინტერესები - მარშრუტს შენთვის შევადგენთ." },
    cta: { en: "Request a tour", ka: "მოგვწერე" },
  },
  faq: {
    eyebrow: { en: "FAQ", ka: "ხშირად დასმული კითხვები" },
    title: { en: "Planning your trip", ka: "მოგზაურობის დაგეგმვა" },
    items: [
      {
        q: { en: "Are tours private or group?", ka: "ტურები ინდივიდუალურია თუ ჯგუფური?" },
        a: { en: "All our tours are private - just you, your group, a dedicated guide and driver. We set the pace to match your fitness and interests.", ka: "ჩვენი ყველა ტური ინდივიდუალურია: მხოლოდ თქვენ და თქვენი ჯგუფი, საკუთარი გიდითა და მძღოლით. ტემპს თქვენს ფიზიკურ მომზადებასა და ინტერესებს ვუსადაგებთ." },
      },
      {
        q: { en: "What fitness level do I need for trekking?", ka: "რამდენად კარგი ფიზიკური ფორმაა საჭირო ტრეკინგისთვის?" },
        a: { en: "It depends on the tour. Day hikes like Chalaadi Glacier are beginner-friendly, while multi-day treks like Mestia to Ushguli require moderate fitness. We label each tour's difficulty and can recommend the right fit.", ka: "ეს ტურზეა დამოკიდებული. ერთდღიანი ლაშქრობები, მაგალითად ჭალაადის მყინვართან, დამწყებთათვისაც მისაწვდომია, მრავალდღიან ტრეკინგს კი, როგორიცაა მესტია-უშგული, საშუალო ფიზიკური მომზადება სჭირდება. ყველა ტურს სირთულის დონე აქვს მითითებული, შესაფერისის არჩევაში კი ჩვენ დაგეხმარებით." },
      },
      {
        q: { en: "What's included in the tour price?", ka: "რა შედის ტურის ფასში?" },
        a: { en: "Each tour page lists exactly what's included - typically private transport, guiding, accommodation and some meals. Exclusions like travel insurance and personal gear are always clearly stated.", ka: "ყველა ტურის გვერდზე ზუსტად წერია, რა შედის ფასში. როგორც წესი, ეს არის ტრანსპორტი, გიდის მომსახურება, ღამისთევა და კვების ნაწილი. რა არ შედის (მაგალითად, სამოგზაურო დაზღვევა და პირადი აღჭურვილობა), ისიც ყოველთვის მითითებულია." },
      },
      {
        q: { en: "Can you customize an itinerary?", ka: "შეიძლება მარშრუტის შეცვლა?" },
        a: { en: "Absolutely. Every tour on our site can be adapted - add extra days, combine regions, or build a completely custom route. Contact us with your dates and we'll design something unique.", ka: "რა თქმა უნდა. საიტზე არსებული ნებისმიერი ტური შეიძლება შეიცვალოს: დაემატოს დღეები, გაერთიანდეს რამდენიმე რეგიონი ან შედგეს სულ ახალი მარშრუტი. მოგვწერეთ სასურველი თარიღები და ერთად დავგეგმავთ." },
      },
      {
        q: { en: "Do you provide equipment for ski and snow tours?", ka: "სათხილამურო და ზამთრის ტურებზე აღჭურვილობა გაქვთ?" },
        a: { en: "For snowshoeing tours, snowshoes are included. Ski tours include guiding and logistics - ski equipment can be rented locally in Gudauri or Mestia. We'll advise on what to bring for each season.", ka: "თოვლფეხსაცმლით ლაშქრობის ტურებში თოვლფეხსაცმელი ფასში შედის. სათხილამურო ტურებში შედის გიდის მომსახურება და ორგანიზება, თხილამურების ქირაობა კი გუდაურსა და მესტიაში შეიძლება. რა წაიღოთ თან, ამაზე სეზონის მიხედვით გირჩევთ." },
      },
      {
        q: { en: "Where do tours start?", ka: "საიდან იწყება ტურები?" },
        a: { en: "Most tours include hotel pickup in Tbilisi, Kutaisi or Batumi depending on the itinerary. We'll confirm the exact meeting point when you book.", ka: "ტურების უმეტესობაში მარშრუტის მიხედვით სასტუმროდან წაგიყვანთ თბილისში, ქუთაისში ან ბათუმში. შეხვედრის ზუსტ ადგილს ჯავშნისას დაგიდასტურებთ." },
      },
    ],
  },
  booking: {
    title: { en: "Book your tour", ka: "დაჯავშნე ტური" },
    subtitle: { en: "Share your travel plans and our team will get back to you within 24 hours.", ka: "მოგვწერე შენი გეგმები და 24 საათში დაგიკავშირდებით." },
    name: { en: "Full Name", ka: "სახელი და გვარი" },
    phone: { en: "Phone / WhatsApp", ka: "ტელეფონი / WhatsApp" },
    email: { en: "Email", ka: "ელფოსტა" },
    tour: { en: "Preferred Tour", ka: "სასურველი ტური" },
    date: { en: "Travel Dates", ka: "მოგზაურობის თარიღები" },
    guests: { en: "Number of Guests", ka: "სტუმრების რაოდენობა" },
    notes: { en: "Message / Special Requests", ka: "შეტყობინება / განსაკუთრებული მოთხოვნები" },
    consent: { en: "I agree to be contacted about my tour inquiry.", ka: "ვეთანხმები, რომ ტურთან დაკავშირებით დამიკავშირდნენ." },
    submit: { en: "Continue in WhatsApp", ka: "გაგრძელება WhatsApp-ში" },
    whatsapp: { en: "Message on WhatsApp", ka: "მოგვწერე WhatsApp-ზე" },
    call: { en: "Call Now", ka: "დარეკე ახლავე" },
    success: { en: "WhatsApp opened with your inquiry - please press Send in WhatsApp to deliver it.", ka: "WhatsApp გაიხსნა თქვენი მოთხოვნით - გაგზავნისთვის დააჭირეთ Send-ს WhatsApp-ში." },
    error: { en: "Something went wrong. Please try WhatsApp or call us directly.", ka: "დაფიქსირდა შეცდომა. მოგვწერეთ WhatsApp-ზე ან დაგვირეკეთ." },
  },
  contact: {
    title: { en: "Contact Us", ka: "დაგვიკავშირდი" },
    subtitle: { en: "Based in Kutaisi, touring all of Georgia. Reach out anytime.", ka: "ჩვენი ოფისი ქუთაისშია, ტურებს კი მთელ საქართველოში ვატარებთ. მოგვწერე ნებისმიერ დროს." },
    address: { en: "Kutaisi, Georgia", ka: "ქუთაისი, საქართველო" },
    hours: { en: "Mon-Sun · 9:00 - 21:00", ka: "ორშ-კვ · 9:00 - 21:00" },
    sendMessage: { en: "Send a message", ka: "გამოგზავნე შეტყობინება" },
    yourMessage: { en: "Your message", ka: "შენი შეტყობინება" },
    send: { en: "Send", ka: "გაგზავნე" },
  },
  footer: {
    tagline: { en: "Adventure activities in Georgia's mountains, rivers and peaks.", ka: "სათავგადასავლო ტურები საქართველოს მთებში, მდინარეებსა და მწვერვალებზე." },
    rights: { en: "All rights reserved.", ka: "ყველა უფლება დაცულია." },
  },
  chat: {
    title: { en: "Travel Assistant", ka: "მოგზაურობის ასისტენტი" },
    subtitle: { en: "Ask about tours · Plan your trip", ka: "კითხვები ტურებზე · მოგზაურობის დაგეგმვა" },
    placeholder: { en: "Type your message…", ka: "ჩაწერე შეტყობინება…" },
    welcome: {
      en: "Welcome to MM Travel Georgia! I can help you choose a tour, answer questions about trekking, skiing or travel logistics, or connect you with our team. How can I help?",
      ka: "გამარჯობა! MM Travel Georgia-ს ასისტენტი ვარ. დაგეხმარებით ტურის არჩევაში, გიპასუხებთ კითხვებზე ტრეკინგის, სათხილამურო ტურებისა და მგზავრობის ორგანიზების შესახებ. რით დაგეხმაროთ?",
    },
    open: { en: "Chat with us", ka: "მოგვწერე" },
  },
  tourDetail: {
    overview: { en: "Overview", ka: "მიმოხილვა" },
    itinerary: { en: "Itinerary", ka: "მარშრუტი" },
    includes: { en: "What's Included", ka: "რა შედის" },
    excludes: { en: "Not Included", ka: "არ შედის" },
    faq: { en: "FAQs", ka: "ხშირი კითხვები" },
    bookThis: { en: "Book This Tour", ka: "დაჯავშნე ეს ტური" },
    difficulty: { en: "Difficulty", ka: "სირთულე" },
    destinations: { en: "Destinations", ka: "მიმართულებები" },
    gallery: { en: "Gallery", ka: "გალერეა" },
    backToTours: { en: "← All tours", ka: "← ყველა ტური" },
  },
  toursPage: {
    title: { en: "All Tours", ka: "ყველა ტური" },
    subtitle: { en: "22 private adventures across Georgia", ka: "22 ინდივიდუალური ტური საქართველოში" },
    filterAll: { en: "All", ka: "ყველა" },
    noResults: { en: "No tours match this filter.", ka: "ამ ფილტრით ტური ვერ მოიძებნა." },
  },
  aboutPage: {
    title: { en: "About MM Travel Georgia", ka: "MM Travel Georgia-ს შესახებ" },
    whoWeAre: {
      heading: { en: "Who We Are", ka: "ჩვენ შესახებ" },
      body: {
        en: "MM Travel is a Georgian travel company founded in 2009, with a strong background in domestic tourism. For many years, we explored Georgia deeply - its mountains, trails, remote regions, and local communities. Since 2019, we have been actively working in inbound tourism, welcoming travelers from different countries and sharing the real Georgia with them - beyond the usual tourist routes. Today, MM Travel specializes in trekking, mountain, and adventure tours, designed and led by certified local professionals who know the Caucasus Mountains firsthand and truly love what they do.",
        ka: "MM Travel ქართული სამოგზაურო კომპანიაა, დაარსებული 2009 წელს, ძლიერი გამოცდილებით შიდა ტურიზმში. მრავალი წლის განმავლობაში ღრმად გავეცანით საქართველოს: მის მთებს, ბილიკებს, მოშორებულ რეგიონებსა და ადგილობრივ თემებს. 2019 წლიდან აქტიურად ვმუშაობთ შემოსულ ტურიზმში, ვხვდებით სხვადასხვა ქვეყნის მოგზაურებს და ვუზიარებთ მათ ნამდვილ საქართველოს ჩვეულებრივი ტურისტული მარშრუტების მიღმა. დღეს MM Travel სპეციალიზდება ტრეკინგის, მთისა და თავგადასავლებით აღსავსე ტურებზე, რომლებსაც სერტიფიცირებული ადგილობრივი პროფესიონალები ქმნიან, ხელმძღვანელობენ ადამიანები, რომლებიც კავკასიის მთებს თავად იცნობენ და ნამდვილად უყვართ ის, რასაც აკეთებენ.",
      },
    },
    whyTravel: {
      heading: { en: "Why Travel With Us", ka: "რატომ ჩვენთან ერთად?" },
      body: {
        en: "We believe that the best adventures are created by people who are passionate, experienced, and genuinely care about their guests. What makes us different:",
        ka: "ჩვენ გვჯერა, რომ საუკეთესო თავგადასავლები იქმნება ადამიანების მიერ, რომლებიც არიან გატაცებულნი, გამოცდილნი და ზრუნავენ თავიანთ სტუმრებზე გულით. რა გვხდის განსხვავებულს:",
      },
      bullets: {
        en: [
          "Certified local guides who meet international standards",
          "Small group experiences for better quality and flexibility",
          "Personal approach to every traveler",
        ],
        ka: [
          "სერტიფიცირებული ადგილობრივი გიდები საერთაშორისო სტანდარტების შესაბამისად",
          "მცირე ჯგუფები უკეთესი ხარისხისა და მოქნილობისათვის",
          "პერსონალური მიდგომა თითოეული მოგზაურის მიმართ",
        ],
      },
      quote: {
        en: "Travel is not just about seeing new places; it is about experiencing life-changing adventures.",
        ka: "\"მოგზაურობა მხოლოდ ახალი ადგილების დანახვა არაა, ეს განცდაა ცხოვრებისეული ცვლილების მომტანი.\"",
      },
      quoteAuthor: {
        en: "- Tamar Jaiani (Founder)",
        ka: "- თამარ ჯაიანი (დამაარსებელი)",
      },
    },
    safety: {
      heading: { en: "Safety & Experience", ka: "უსაფრთხოება და გამოცდილება" },
      intro: {
        en: "Every tour we operate is carefully planned with a strong focus on:",
        ka: "ყველა ტურის დაგეგმვისას უსაფრთხოება ჩვენთვის პირველ ადგილზეა:",
      },
      items: [
        {
          heading: { en: "Itinerary Planning", ka: "მარშრუტის დაგეგმვა" },
          body: {
            en: "Every itinerary is designed with safety in mind. We carefully plan routes based on weather, terrain, season, and the group's experience to ensure a smooth and secure adventure.",
            ka: "თითოეული მარშრუტი უსაფრთხოების გათვალისწინებით იგეგმება. ვითვალისწინებთ ამინდს, რელიეფს, სეზონსა და ჯგუფის გამოცდილებას, რომ ლაშქრობამ შეუფერხებლად და უსაფრთხოდ ჩაიაროს.",
          },
        },
        {
          heading: { en: "Expert Guidance", ka: "გამოცდილი გიდები" },
          body: {
            en: "All our tours are led by GMGA-certified guides with strong experience in trekking and mountain guiding. They are trained in risk management, first aid, and mountain safety, and follow international guiding standards.",
            ka: "ტურებს GMGA-ს სერტიფიცირებული გიდები უძღვებიან, რომლებსაც ტრეკინგსა და მთაში გიდობაში მრავალწლიანი გამოცდილება აქვთ. მათ გავლილი აქვთ მომზადება რისკების მართვაში, პირველად დახმარებასა და მთაში უსაფრთხოებაში და საერთაშორისო სტანდარტებით მუშაობენ.",
          },
        },
        {
          heading: { en: "Small Groups", ka: "მცირე ჯგუფები" },
          body: {
            en: "We intentionally keep our groups small. This allows us to give personal attention to each guest, react quickly to changing conditions, and maintain a high level of safety and comfort throughout the trip.",
            ka: "ჯგუფებს ყოველთვის მცირეს ვაკომპლექტებთ. ასე თითოეულ სტუმარს სათანადო ყურადღებას ვაქცევთ, ცვალებად პირობებზე სწრაფად ვრეაგირებთ და მთელი ტურის განმავლობაში უსაფრთხოებასა და კომფორტს ვინარჩუნებთ.",
          },
        },
        {
          heading: { en: "Travel Logistics", ka: "მოგზაურობის ლოგისტიკა" },
          body: {
            en: "We manage all logistics carefully, using reliable transport and well-planned schedules to ensure safe, smooth, and stress-free travel throughout the trip.",
            ka: "ორგანიზაციულ დეტალებს წინასწარ ვგეგმავთ: საიმედო ტრანსპორტი და გააზრებული განრიგი ტურს უფრო უსაფრთხოს ხდის.",
          },
        },
      ],
    },
    guides: {
      heading: { en: "Our Guides", ka: "ჩვენი გიდები" },
      body: {
        en: "All our guides are certified professionals and members of GMGA (Georgian Mountain Guides Association). The founders of MM Travel - Tamar Jaiani and Giorgi Alfaidze - are both trekking guides themselves and actively involved in guiding and tour planning.",
        ka: "ჩვენი თითოეული გიდი სერტიფიცირებული პროფესიონალი და GMGA-ს (საქართველოს მთის გიდების ასოციაციის) წევრია. MM Travel-ის დამაარსებლები - თამარ ჯაიანი და გიორგი ალფაიძე - თავადაც ტრეკინგის გიდები არიან და აქტიურად მონაწილეობენ გიდობასა და ტურის დაგეგმვაში.",
      },
      teamLabel: {
        en: "Our guiding team includes:",
        ka: "ჩვენი გიდების გუნდი მოიცავს:",
      },
      certifications: {
        en: [
          "GMGA-certified trekking and mountain guides",
          "IFMGA-certified mountain guides for alpine and high-mountain routes",
        ],
        ka: [
          "GMGA-სერტიფიცირებულ ტრეკინგისა და მთის გიდებს",
          "IFMGA-სერტიფიცირებულ მთის გიდებს ალპური და მაღალმთიანი მარშრუტებისთვის",
        ],
      },
      closing: {
        en: "Above all, they are people who truly enjoy being in the mountains and sharing Georgia's nature, stories, and trails with travelers.",
        ka: "და რაც მთავარია, მათ ნამდვილად უყვართ მთა და სიამოვნებით უზიარებენ მოგზაურებს საქართველოს ისტორიას, ბუნებას, ამბებსა და ბილიკებს.",
      },
    },
  },
  common: {
    comingSoon: { en: "Coming soon", ka: "მალე" },
    backToTours: { en: "← Back to tours", ka: "← უკან ტურებზე" },
  },
} as const;

export type TranslationKey = keyof typeof translations;
