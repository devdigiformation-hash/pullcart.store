/* PULLCART Product Catalogue, Category Alt Copy, Hero Orbit Tiles & Collections */
const CATS = [
  {
    "slug": "electronics",
    "name": "Electronics",
    "tag": "The Future, In Your Hand",
    "desc": "Audio, phones, trackers and screens — chosen around the ecosystem you already own.",
    "guideTitle": "Buy the ecosystem, not just the device",
    "guide": [
      "Electronics reward boring questions. Which phone will this pair with, which charger does it use, is the handset PTA approved, and who honours the warranty where you live? A device that answers those four questions cleanly usually beats a longer spec sheet.",
      "Our electronics picks stay close to daily life: audio you will wear for hours, a tracker for the things you lose, a phone that works on local networks, and a screen sized to the room. Read the listing for region, plug, included cables and warranty before you pay."
    ],
    "checks": [
      "Compatibility with your phone, network and apps",
      "Region, plug type, voltage and included cables",
      "Warranty route where you actually live"
    ],
    "areas": [
      [
        "Audio",
        "Fit and call quality outlast novelty features. Check ear-tip sizes, case charging and water resistance."
      ],
      [
        "Smartphones",
        "In Pakistan, PTA approval and local warranty come before camera numbers."
      ],
      [
        "TVs & Home Cinema",
        "Measure viewing distance first; panel size follows the room, not the offer."
      ],
      [
        "Smart Home",
        "Trackers and hubs depend on phone and regional support. Confirm both."
      ]
    ],
    "products": [
      {
        "id": "apple-airpods-pro-3",
        "name": "Apple AirPods Pro 3",
        "sub": "Audio",
        "visual": "x-airpods",
        "visualLabel": "Wireless earbuds",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B0FQFB8FMG",
        "attrs": [
          "Bluetooth 5.3",
          "Active noise cancellation",
          "USB-C MagSafe charging case"
        ],
        "note": "Noise-cancelling earbuds for calls, travel and focused listening, with a USB-C case that fits the rest of a modern charging kit.",
        "overseas": false
      },
      {
        "id": "apple-airtag-2",
        "name": "Apple AirTag (2nd Generation)",
        "sub": "Smart Home",
        "visual": "x-airtag",
        "visualLabel": "Item tracker",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B0GJTFXNRX",
        "attrs": [
          "Single tracker",
          "Precision Finding support"
        ],
        "note": "A small tracker for keys, a bag or luggage — useful only if your phone and region support its finding features, so check that first.",
        "overseas": false
      },
      {
        "attrs": [
          "Up to 50 hours of battery",
          "Spatial Audio",
          "USB-C Fast Fuel charging"
        ],
        "id": "beats-solo-4-black",
        "merchant": "global",
        "name": "Beats Solo 4 On-Ear Headphones, Matte Black",
        "note": "Light on-ear headphones for winter travel and daily calls, with long battery life and a quick USB-C top-up. Check the fit style — these sit on the ear, not around it.",
        "overseas": false,
        "sub": "Audio",
        "url": "https://www.amazon.com/dp/B0CZPLV566",
        "visual": "x-beatssolo4",
        "visualLabel": "Black on-ear wireless headphones"
      },
      {
        "attrs": [
          "800 lumens, E26 base",
          "Matter, Alexa and Google support",
          "RGBWW colour with music sync"
        ],
        "id": "govee-smart-bulbs-a19-4",
        "merchant": "global",
        "name": "Govee Smart Light Bulbs A19, 4-Pack",
        "note": "Colour bulbs for long winter evenings and holiday scenes, controlled from the phone or by voice. Confirm the E26 base and voltage suit your fittings before ordering.",
        "overseas": false,
        "sub": "Smart Home",
        "url": "https://www.amazon.com/dp/B09B7NQT2K",
        "visual": "x-goveebulbs",
        "visualLabel": "Colour smart light bulbs glowing"
      },
      {
        "attrs": [
          "Over-ear design",
          "Bluetooth wireless",
          "Active noise cancellation"
        ],
        "id": "sony-wh1000xm5-black",
        "merchant": "global",
        "name": "Sony WH-1000XM5 Wireless Noise Cancelling Headphones, Black",
        "note": "Quiet, cushioned over-ear headphones for flights, trains and focused work through the cold months. Check the listing condition and included case and cables.",
        "overseas": false,
        "sub": "Audio",
        "url": "https://www.ebay.com/p/22054478105?iid=389332989434",
        "visual": "x-sonyxm5",
        "visualLabel": "Black noise-cancelling over-ear headphones"
      },
      {
        "id": "bose-quietcomfort-black",
        "name": "Bose QuietComfort Headphones, Black",
        "sub": "Audio",
        "visual": "x-bose-quietcomfort-black",
        "visualLabel": "Black noise-cancelling over-ear headphones",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B0CCZ26B5V",
        "attrs": [
          "Active noise cancellation",
          "Bluetooth over-ear",
          "Up to 24 hours, USB-C"
        ],
        "note": "Cushioned noise-cancelling headphones for winter flights, trains and quiet work at home. Check the colour and included cable on the listing.",
        "overseas": false
      },
      {
        "id": "fire-tv-stick-4k-plus",
        "name": "Fire TV Stick 4K Plus",
        "sub": "TVs & Home Cinema",
        "visual": "x-fire-tv-stick-4k-plus",
        "visualLabel": "4K TV streaming stick with remote",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B0F7Z4QZTT",
        "attrs": [
          "4K streaming",
          "Wi-Fi 6 support",
          "Voice remote"
        ],
        "note": "A small 4K streamer that turns any spare TV into the holiday movie screen. Confirm your streaming apps and region support before ordering.",
        "overseas": false
      },
      {
        "id": "sony-wh1000xm6-silver",
        "name": "Sony WH-1000XM6 Wireless Headphones, Silver",
        "sub": "Audio",
        "visual": "x-sony-wh1000xm6-silver",
        "visualLabel": "Silver noise-cancelling over-ear headphones",
        "merchant": "global",
        "url": "https://www.ebay.com/itm/226905212360",
        "attrs": [
          "Flagship noise cancellation",
          "Bluetooth over-ear",
          "New listing"
        ],
        "note": "Sony's flagship quiet headphones for long winter journeys and focused days indoors. Check the listing condition, case and cables included.",
        "overseas": false
      },
      {
        "id": "iphone-16-unlocked-refurb",
        "name": "Apple iPhone 16 Unlocked, Refurbished Very Good",
        "sub": "Smartphones",
        "visual": "x-iphone-16-unlocked-refurb",
        "visualLabel": "Modern unlocked smartphone",
        "merchant": "global",
        "url": "https://www.ebay.com/itm/257132385228",
        "attrs": [
          "A18 chip",
          "6.1-inch display",
          "Unlocked, refurbished"
        ],
        "note": "An unlocked recent iPhone without paying for a brand-new box. Read the refurbished grade, battery notes, storage and network bands carefully.",
        "overseas": false
      },
      {
        "id": "ring-video-doorbell-2",
        "name": "Ring Video Doorbell 2, Satin Nickel",
        "sub": "Smart Home",
        "visual": "x-ring-video-doorbell-2",
        "visualLabel": "Video doorbell in satin nickel",
        "merchant": "global",
        "url": "https://www.ebay.com/p/8090682430",
        "attrs": [
          "1080p video",
          "Motion detection",
          "Two-way talk"
        ],
        "note": "See holiday deliveries and visitors from the phone, even on dark winter evenings. Check subscription needs, power option and regional support.",
        "overseas": false
      },
      {
        "id": "samsung-galaxy-a07",
        "name": "Samsung Galaxy A07 4GB + 64GB, PTA Approved",
        "sub": "Smartphones",
        "visual": "electronics-7",
        "visualLabel": "Smartphone",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/samsung-galaxy-a07-4gb64gb-pta-approved-i924758885.html",
        "attrs": [
          "4GB memory, 64GB storage",
          "Android 15",
          "IP54 splash resistance"
        ],
        "note": "An everyday PTA-approved handset for messaging, payments and family use, where local approval matters more than headline specs.",
        "overseas": false
      },
      {
        "id": "tcl-55-v6d",
        "name": "TCL 55-inch V6D 4K Google TV",
        "sub": "TVs & Home Cinema",
        "visual": "electronics-5",
        "visualLabel": "4K television",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/55-v6d-tcl-4k-tv-i1950018335.html",
        "attrs": [
          "55-inch panel",
          "4K UHD",
          "Google TV"
        ],
        "note": "A living-room size 4K screen with built-in streaming. Measure the wall and viewing distance before you commit to 55 inches.",
        "overseas": false
      },
      {
        "id": "audionic-airbud-550",
        "name": "Audionic Airbud 550 Quad Mic ENC Earbuds",
        "sub": "Audio",
        "visual": "x-earbuds550",
        "visualLabel": "Wireless earbuds",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/550-ipx4-tws-26-i406426939-s1954053486.html",
        "attrs": [
          "Quad-mic ENC for calls",
          "IPX4 splash resistance",
          "Up to 26 hours with case, gaming mode"
        ],
        "note": "Everyday earbuds built around call clarity rather than extras. Check ear-tip fit and case charging on the listing before you order.",
        "overseas": false
      },
      {
        "id": "tecno-camon-50-pro",
        "name": "Tecno Camon 50 Pro 8GB + 256GB",
        "sub": "Smartphones",
        "visual": "electronics-1",
        "visualLabel": "Smartphone",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/tecno-camon-50-pro-8gb256gb-i1949447782-s14012862287.html",
        "attrs": [
          "8GB memory, 256GB storage",
          "1-year brand warranty"
        ],
        "note": "A storage-heavy handset for photos, apps and work files. Confirm PTA approval, warranty route and the exact colour on the listing first.",
        "overseas": false
      },
      {
        "id": "tcl-50-s51k",
        "name": "TCL 50-inch S51K QLED TV",
        "sub": "TVs & Home Cinema",
        "visual": "x-tv50",
        "visualLabel": "QLED television",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/tv-qledk-50-tcl-i933370258-s3990133092.html",
        "attrs": [
          "50-inch QLED panel",
          "Google TV, HDR10",
          "2 HDMI ports"
        ],
        "note": "A mid-size QLED screen for a bedroom or smaller lounge. Read the panel resolution and port count on the listing, not just the headline.",
        "overseas": false
      },
      {
        "id": "zero-luna-watch",
        "name": "Zero Luna Smart Watch 1.39-inch",
        "sub": "Smart Home",
        "visual": "electronics-3",
        "visualLabel": "Smart watch",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/zero-luna-smart-watch-139-tft-display-calling-100-watch-faces-ip67-waterproof-spo2-heart-rate-monitor-best-price-smartwatch-for-men-women-ios-android-i434227378-s2082850206.html",
        "attrs": [
          "1.39-inch TFT display, Bluetooth calling",
          "IP67, heart-rate and SpO2 tracking"
        ],
        "note": "Calls, notifications and basic health tracking on the wrist. Confirm phone compatibility and strap size before ordering.",
        "overseas": false
      },
      {
        "id": "audionic-max-230",
        "name": "Audionic Max-230 2.1 Bluetooth Speaker",
        "sub": "Audio",
        "visual": "x-speaker",
        "visualLabel": "Bluetooth speaker system",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/230-21-16w-3-usb-aux-led-i2472421.html",
        "attrs": [
          "16W, 3-inch subwoofer",
          "Dual satellite speakers",
          "Bluetooth, USB, micro SD and AUX"
        ],
        "note": "A small room speaker system with a separate subwoofer, useful when a single portable speaker sounds thin. Check cable lengths and inputs.",
        "overseas": false
      },
      {
        "id": "tuya-e27-bulb",
        "name": "Tuya E27 RGB Smart Bulb (Bluetooth)",
        "sub": "Smart Home",
        "visual": "electronics-16",
        "visualLabel": "Smart LED bulbs",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/led-e27-rgb-10-i442577508.html",
        "attrs": [
          "E27 fitting, 9W",
          "RGB plus adjustable white",
          "App and voice-assistant support"
        ],
        "note": "Colour and dimming from an app, if your fitting is E27. Confirm the fitting and whether you need the Bluetooth or Wi-Fi variant.",
        "overseas": false
      }
    ]
  },
  {
    "slug": "gaming",
    "name": "Computers & Gaming",
    "tag": "Build Your Battlestation",
    "desc": "Consoles, controllers and headsets — the parts your hands touch, first.",
    "guideTitle": "Spend on the parts your hands touch",
    "guide": [
      "A setup feels fast because of the controller, the headset and the screen — not because of the lighting. Start with the input devices you touch every session, then add the console or PC power your games genuinely need.",
      "Check platform compatibility in writing: a pad, headset or earbud set that works over Bluetooth may still lose features on a particular console. The listing, not the box art, is the authority."
    ],
    "checks": [
      "Platform and connection compatibility",
      "Wired fallback when batteries run down",
      "What is actually included in the box"
    ],
    "areas": [
      [
        "Consoles & VR",
        "Bundles only save money when you wanted the included game anyway."
      ],
      [
        "Peripherals",
        "Latency, microphones and comfort decide long sessions."
      ],
      [
        "Streaming",
        "A clear microphone matters more than a dramatic headset shape."
      ],
      [
        "Desk Setup",
        "Cable routes and desk depth prevent most setup regret."
      ]
    ],
    "products": [
      {
        "id": "nintendo-switch-2-bundle",
        "name": "Nintendo Switch 2 + Mario Kart World Bundle",
        "sub": "Consoles & VR",
        "visual": "gaming-7",
        "visualLabel": "Handheld console",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B0GQWCGVFV",
        "attrs": [
          "Console and game bundle"
        ],
        "note": "The console-and-game route into the new Switch generation. Confirm the bundle contents and regional plug on the listing.",
        "overseas": false
      },
      {
        "id": "playstation-dualsense",
        "name": "PlayStation DualSense Wireless Controller, White",
        "sub": "Peripherals",
        "visual": "x-dualsense",
        "visualLabel": "Wireless controller",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B0CQKLS4RP",
        "attrs": [
          "For PS5, PC and Mac",
          "Adaptive triggers",
          "Haptic feedback"
        ],
        "note": "A second pad for couch multiplayer, or a PC controller with proper haptics. Check which features your games actually support.",
        "overseas": false
      },
      {
        "attrs": [
          "512GB storage, 8GB RAM",
          "Snapdragon XR2 Gen 2",
          "2064 x 2208 resolution per eye"
        ],
        "id": "meta-quest-3-512",
        "merchant": "global",
        "name": "Meta Quest 3 512GB VR Headset",
        "note": "A standalone VR headset for indoor winter gaming, with room for a large library. Measure your play space and check account and regional support first.",
        "overseas": false,
        "sub": "Consoles & VR",
        "url": "https://www.amazon.com/dp/B0CD1JTBSC",
        "visual": "x-quest3",
        "visualLabel": "White virtual reality headset with controllers"
      },
      {
        "attrs": [
          "Textured triggers and grips",
          "Hybrid D-pad",
          "Bluetooth and USB-C"
        ],
        "id": "xbox-controller-shock-blue",
        "merchant": "global",
        "name": "Xbox Wireless Gaming Controller, Shock Blue",
        "note": "A second controller for holiday multiplayer on console, PC or phone. Confirm whether batteries or a rechargeable pack are included.",
        "overseas": false,
        "sub": "Peripherals",
        "url": "https://www.amazon.com/dp/B0F1J12R6N",
        "visual": "x-xboxblue",
        "visualLabel": "Blue wireless game controller"
      },
      {
        "attrs": [
          "53mm drivers",
          "3.5mm and USB-C connections",
          "Detachable boom microphone"
        ],
        "id": "hyperx-cloud-iii",
        "merchant": "global",
        "name": "HyperX Cloud III Wired Gaming Headset, Black/Red",
        "note": "A comfortable wired headset for long indoor sessions and clear team chat. Check the connector your console or PC needs before ordering.",
        "overseas": false,
        "sub": "Peripherals",
        "url": "https://www.ebay.com/p/19061464354?iid=326346365931",
        "visual": "x-hyperxcloud3",
        "visualLabel": "Black and red gaming headset with microphone"
      },
      {
        "id": "nex-playground",
        "name": "Nex Playground Active Play System",
        "sub": "Consoles & VR",
        "visual": "x-nex-playground",
        "visualLabel": "Active play motion gaming system",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B0D2JGYX3F",
        "attrs": [
          "Motion-tracking camera",
          "Indoor active games",
          "Family play"
        ],
        "note": "Camera-tracked active games that get the family moving indoors when it is too cold outside. Check the included games and any subscription.",
        "overseas": false
      },
      {
        "id": "elgato-stream-deck-mk2",
        "name": "Elgato Stream Deck MK.2",
        "sub": "Streaming",
        "visual": "x-elgato-stream-deck-mk2",
        "visualLabel": "Stream control deck with LCD keys",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B09738CV2G",
        "attrs": [
          "15 LCD macro keys",
          "OBS, Twitch and YouTube",
          "Mac and PC"
        ],
        "note": "One-tap scene, mute and clip controls for winter streams and video calls. Confirm software support for your setup first.",
        "overseas": false
      },
      {
        "id": "steam-deck-oled-512",
        "name": "Valve Steam Deck OLED 512GB, Open Box",
        "sub": "Consoles & VR",
        "visual": "x-steam-deck-oled-512",
        "visualLabel": "Handheld gaming console with OLED screen",
        "merchant": "global",
        "url": "https://www.ebay.com/itm/336851008611",
        "attrs": [
          "512GB storage",
          "OLED display",
          "Open box listing"
        ],
        "note": "A big PC library in handheld form for sofa and travel gaming. Check the open-box condition, charger and case in the listing.",
        "overseas": false
      },
      {
        "id": "ps5-slim-disc",
        "name": "Sony PlayStation 5 Slim Disc Console",
        "sub": "Consoles & VR",
        "visual": "x-ps5-slim-disc",
        "visualLabel": "White slim games console with controller",
        "merchant": "global",
        "url": "https://www.ebay.com/itm/298293120535",
        "attrs": [
          "Disc edition",
          "Slim design",
          "Controller included"
        ],
        "note": "The disc-edition console for holiday releases and a physical game shelf. Confirm region, voltage, storage and what is in the box.",
        "overseas": false
      },
      {
        "id": "logitech-g-pro-x2-superstrike",
        "name": "Logitech G PRO X2 SUPERSTRIKE Wireless Gaming Mouse, Certified Refurbished",
        "sub": "Peripherals",
        "visual": "x-logitech-g-pro-x2-superstrike",
        "visualLabel": "Lightweight wireless gaming mouse",
        "merchant": "global",
        "url": "https://www.ebay.com/itm/800545632527",
        "attrs": [
          "Wireless",
          "Lightweight esports shape",
          "Certified refurbished"
        ],
        "note": "A light wireless mouse for long indoor sessions without cable drag. Check the refurbished warranty and receiver included.",
        "overseas": false
      },
      {
        "id": "audionic-airbud-425",
        "name": "Audionic Airbud 425 Quad Mic ENC",
        "sub": "Peripherals",
        "visual": "x-earbuds425",
        "visualLabel": "Wireless earbuds",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/425-tws-40-aipx4-i399850138-s1932440053.html",
        "attrs": [
          "Bluetooth 5.3",
          "Quad-microphone ENC",
          "IPX4",
          "Gaming mode"
        ],
        "note": "Low-latency style earbuds with four microphones for voice chat, sized for a pocket rather than a desk.",
        "overseas": false
      },
      {
        "id": "audionic-trance-100",
        "name": "Audionic Trance 100 Wireless Headphones",
        "sub": "Peripherals",
        "visual": "gaming-6",
        "visualLabel": "Headset",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/100-54-50-60-i912400557.html",
        "attrs": [
          "Bluetooth 5.4",
          "Active noise cancellation",
          "Gaming mode",
          "AUX input"
        ],
        "note": "Over-ear wireless headphones with a wired AUX fallback — handy when a battery runs down mid-session.",
        "overseas": false
      },
      {
        "id": "egm-ps4-controller",
        "name": "EGM PS4-Compatible Wireless Controller",
        "sub": "Consoles & VR",
        "visual": "x-ps4controller",
        "visualLabel": "Wireless game controller",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/4-4-i349463756-s14065287881.html",
        "attrs": [
          "PS4, PC and Android compatibility",
          "Dual vibration, rechargeable"
        ],
        "note": "A spare or replacement pad for PS4-era setups — third-party, not a Sony controller. Check platform support in writing on the listing.",
        "overseas": false
      },
      {
        "id": "funbug-rgb-mouse",
        "name": "FunBug 7-Button RGB Gaming Mouse",
        "sub": "Peripherals",
        "visual": "gaming-5",
        "visualLabel": "Wired gaming mouse",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/7-rgb-4-dpi-7-usb-pubg-i130573814-s3802828971.html",
        "attrs": [
          "7 buttons with side keys",
          "800-2400 DPI",
          "Mouse pad included"
        ],
        "note": "A wired mouse with side buttons for shortcuts and no battery to charge. Grip shape matters more than lighting, so check the dimensions.",
        "overseas": false
      },
      {
        "id": "ring-light-26cm",
        "name": "26cm Ring Light with 7ft Tripod",
        "sub": "Streaming",
        "visual": "x-ringlight",
        "visualLabel": "Ring light kit",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/26-7-i254894850-s2349109022.html",
        "attrs": [
          "26cm ring, 3 light modes",
          "7ft tripod with phone holder"
        ],
        "note": "Even light for calls, reels and product photos. Check tripod height, power source and phone-holder width before you buy.",
        "overseas": false
      },
      {
        "id": "funbug-laptop-stand",
        "name": "FunBug Aluminium Foldable Laptop Stand",
        "sub": "Desk Setup",
        "visual": "x-laptopstand",
        "visualLabel": "Aluminium laptop stand",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/-i336438340-s2032814609.html",
        "attrs": [
          "Foldable aluminium frame",
          "Adjustable angle, anti-slip grips"
        ],
        "note": "Raises the screen and helps cooling, then folds into a bag. Confirm your laptop size and the exact variant selected.",
        "overseas": false
      },
      {
        "id": "k61-keyboard",
        "name": "K61 60% RGB Mechanical Keyboard",
        "sub": "Peripherals",
        "visual": "gaming-1",
        "visualLabel": "Mechanical keyboard",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/rgb-k61-mechanical-gaming-keyboard-61-keys-60-percent-blue-switch-detachable-cable-wired-keyboard-for-pc-laptop-i936961997.html",
        "attrs": [
          "61 keys, blue mechanical switches",
          "RGB backlight, detachable cable"
        ],
        "note": "A compact board that leaves desk room for the mouse. Blue switches are clicky — fine for gaming, loud for a shared room.",
        "overseas": false
      },
      {
        "id": "funbug-bm800-mic",
        "name": "FunBug BM800 Condenser Mic Kit",
        "sub": "Streaming",
        "visual": "gaming-20",
        "visualLabel": "Condenser microphone",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/v8-bm800-asmr-xlr-i469673829-s2914975050.html",
        "attrs": [
          "Condenser mic, shock mount and pop filter",
          "Scissor arm and XLR cable"
        ],
        "note": "A starter streaming and recording kit. Read exactly what the selected variant includes — sound card bundles differ.",
        "overseas": false
      }
    ]
  },
  {
    "slug": "home",
    "name": "Home & Living",
    "tag": "Rooms That Breathe",
    "desc": "Bedding, cooling and cleaning — measured to the room, not the photograph.",
    "guideTitle": "Measure twice, live with it for years",
    "guide": [
      "Home purchases fail on dimensions more often than on taste. Bed size, doorway width, room volume and counter depth settle most decisions before colour or finish gets a vote.",
      "We favour pieces with a clear job: bedding that changes how a room sleeps, a cleaner for the marks you can see, cooling sized to the room. Keep the tape measure closer than the wishlist."
    ],
    "checks": [
      "Exact dimensions against your room and furniture",
      "Delivery size, assembly and installation",
      "Voltage and plug type for powered items"
    ],
    "areas": [
      [
        "Bedding & Textiles",
        "Compare finished dimensions, not just the size name."
      ],
      [
        "Furniture",
        "Doorways and stairs are part of the product specification."
      ],
      [
        "Home Comfort",
        "Cooling capacity follows room size and sun, not hope."
      ],
      [
        "Cleaning",
        "Tank size, cord length and tools decide whether it gets used."
      ]
    ],
    "products": [
      {
        "id": "mellow-marshmellow",
        "name": "Mellow MarshMellow Comforter, Full/Queen",
        "sub": "Bedding & Textiles",
        "visual": "home-13",
        "visualLabel": "Bedding",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B0GQWK2D7L",
        "attrs": [
          "Full/Queen size",
          "Down-alternative fill",
          "Microfiber shell"
        ],
        "note": "A lofty down-alternative comforter for people who want hotel-bed volume without feathers. Check the exact dimensions against your bed.",
        "overseas": false
      },
      {
        "id": "bissell-little-green-3353",
        "name": "BISSELL Little Green Pet Deluxe Portable Carpet Cleaner 3353",
        "sub": "Cleaning",
        "visual": "x-carpetcleaner",
        "visualLabel": "Portable carpet cleaner",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B09XFGWM2B",
        "attrs": [
          "48 oz tank",
          "Corded",
          "Stain and hose-cleaning tools"
        ],
        "note": "A portable spot cleaner for carpet, stairs and upholstery marks. Confirm voltage and plug type before ordering across regions.",
        "overseas": false
      },
      {
        "attrs": [
          "50 x 60 inch flannel and sherpa",
          "6 heat levels",
          "Timer with auto shut-off, ETL certified"
        ],
        "id": "bedsure-heated-throw",
        "merchant": "global",
        "name": "Bedsure Heated Blanket Electric Throw, 50 x 60 Inch",
        "note": "A sherpa-lined heated throw for the sofa or a cold bedroom. Check the plug type and voltage for your country, and follow the washing guidance.",
        "overseas": false,
        "sub": "Bedding & Textiles",
        "url": "https://www.amazon.com/dp/B0BZR6YBHK",
        "visual": "x-heatedthrow",
        "visualLabel": "Electric heated throw blanket on a sofa"
      },
      {
        "attrs": [
          "1500W PTC ceramic element",
          "Thermostat and remote control",
          "12-hour timer, 5 modes"
        ],
        "id": "dreo-space-heater-316",
        "merchant": "global",
        "name": "DREO Space Heater 316, 1500W PTC Ceramic",
        "note": "A compact ceramic heater for one room at a time, with a thermostat so it is not running flat out all night. Confirm voltage and keep clear space around it.",
        "overseas": false,
        "sub": "Home Comfort",
        "url": "https://www.amazon.com/dp/B0C6FCKQML",
        "visual": "x-dreoheater",
        "visualLabel": "Compact ceramic space heater"
      },
      {
        "attrs": [
          "King size, 90 x 100 inch",
          "Polyester fleece",
          "Machine washable"
        ],
        "id": "sunbeam-heated-blanket-king",
        "merchant": "global",
        "name": "Sunbeam Royal Ultra Fleece Heated Electric Blanket, King",
        "note": "Whole-bed warmth for the coldest weeks, sized for a king bed. Check the voltage, controller type and care instructions on the listing.",
        "overseas": false,
        "sub": "Bedding & Textiles",
        "url": "https://www.ebay.com/p/20089923780",
        "visual": "x-sunbeamking",
        "visualLabel": "Fleece heated blanket spread on a bed"
      },
      {
        "id": "hatch-restore-3",
        "name": "Hatch Restore 3 Sunrise Alarm Clock, Putty",
        "sub": "Home Comfort",
        "visual": "x-hatch-restore-3",
        "visualLabel": "Sunrise alarm clock bedside light",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B0DLLSCVZW",
        "attrs": [
          "Sunrise wake light",
          "Sound machine",
          "Screen-free bedtime"
        ],
        "note": "A gradual sunrise light for dark winter mornings, without a phone on the pillow. Check which sounds need a subscription.",
        "overseas": false
      },
      {
        "id": "levoit-classic-160",
        "name": "LEVOIT Classic 160 Top Fill Humidifier 2.5L",
        "sub": "Home Comfort",
        "visual": "x-levoit-classic-160",
        "visualLabel": "White top-fill cool mist humidifier",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B0C2C9NHZW",
        "attrs": [
          "2.5L top-fill tank",
          "Quiet cool mist",
          "Auto shut-off"
        ],
        "note": "Top-fill moisture for heated, dry winter rooms and scratchy throats. Check room size, filter needs and voltage.",
        "overseas": false
      },
      {
        "id": "dyson-v11-complete-refurb",
        "name": "Dyson V11 Complete Cordless Vacuum, Refurbished",
        "sub": "Cleaning",
        "visual": "x-dyson-v11-complete-refurb",
        "visualLabel": "Cordless stick vacuum cleaner",
        "merchant": "global",
        "url": "https://www.ebay.com/itm/277970132863",
        "attrs": [
          "Cordless stick vacuum",
          "Certified refurbished",
          "Complete tool set"
        ],
        "note": "Cordless cleaning before guests arrive, from the brand's own refurbished store. Check battery, tools and warranty on the listing.",
        "overseas": false
      },
      {
        "id": "shark-stainstriker",
        "name": "Shark StainStriker HairPro Portable Carpet and Upholstery Cleaner",
        "sub": "Cleaning",
        "visual": "x-shark-stainstriker",
        "visualLabel": "Portable carpet spot cleaner",
        "merchant": "global",
        "url": "https://www.ebay.com/itm/318203836592",
        "attrs": [
          "Portable spot cleaner",
          "Carpet and upholstery",
          "HairPro tool"
        ],
        "note": "A portable spot cleaner for holiday spills on carpets and sofas. Confirm solution included, voltage and hose length.",
        "overseas": false
      },
      {
        "id": "pavilia-hooded-blanket",
        "name": "PAVILIA Poncho Hooded Wearable Blanket",
        "sub": "Bedding & Textiles",
        "visual": "x-pavilia-hooded-blanket",
        "visualLabel": "Hooded fleece wearable blanket",
        "merchant": "global",
        "url": "https://www.ebay.com/itm/287080016801",
        "attrs": [
          "Fleece poncho blanket",
          "Hooded",
          "New with tags"
        ],
        "note": "A hooded fleece layer for cold rooms, reading and movie nights. Check the size and colour before ordering.",
        "overseas": false
      },
      {
        "id": "tri-fold-mattress-72x36",
        "name": "Tri-Fold Folding Mattress, 72 x 36 Inch Options",
        "sub": "Furniture",
        "visual": "x-mattress",
        "visualLabel": "Folding mattress",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/5-i531513302.html",
        "attrs": [
          "72 x 36 inch",
          "2, 3 or 4 inch thickness options",
          "Tri-fold guest bed"
        ],
        "note": "A folding guest mattress that stores away between visits. Thickness is the real choice here — pick it for the floor or frame it will actually sit on, and confirm the folded size fits your storage.",
        "overseas": false
      },
      {
        "id": "dawlance-mega-t-ac",
        "name": "Dawlance Mega T+ DC Inverter 0.75 Ton Split AC",
        "sub": "Home Comfort",
        "visual": "x-ac",
        "visualLabel": "Split air conditioner",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/t-dc-075-ac-8000-btuh-i208788642.html",
        "attrs": [
          "0.75 ton",
          "Cool only",
          "8000 BTU/h",
          "R32 refrigerant"
        ],
        "note": "A small-room inverter split for a bedroom or study. Room size, sun exposure and installation cost decide whether 0.75 ton is enough.",
        "overseas": false
      },
      {
        "id": "salonika-king-bedsheet",
        "name": "Salonika Cotton King Bedsheet Set, 3-Piece",
        "sub": "Bedding & Textiles",
        "visual": "x-bedsheet",
        "visualLabel": "King bedsheet set",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/100-i437285681.html",
        "attrs": [
          "Flat sheet 90 x 95 inches",
          "2 pillowcases included"
        ],
        "note": "A printed cotton king set with pillowcases. Measure mattress depth first; a flat sheet needs enough drop on every side.",
        "overseas": false
      },
      {
        "id": "panda-storage-bins",
        "name": "Folding Storage Bins, Pack of 3",
        "sub": "Furniture",
        "visual": "home-17",
        "visualLabel": "Storage boxes",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/pack-of-3-panda-design-folding-storage-bins-quilt-basket-kid-toys-organizer-storage-boxes-cabinet-wardrobe-storage-bags-i477212214-s2341390524.html",
        "attrs": [
          "Pack of 3, foldable",
          "Non-woven with side handles"
        ],
        "note": "Soft bins for quilts, toys and wardrobe overflow. Check each bin's dimensions against your shelf before ordering.",
        "overseas": false
      },
      {
        "id": "ultrasonic-humidifier",
        "name": "Ultrasonic Cool-Mist Humidifier Diffuser",
        "sub": "Home Comfort",
        "visual": "x-humidifier",
        "visualLabel": "Ultrasonic humidifier",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/2-1-i1948328063-s14012801904.html",
        "attrs": [
          "USB cool mist",
          "Aroma diffuser with LED light"
        ],
        "note": "A small bedside humidifier for dry winter air. Check tank size, cleaning instructions and which oils it accepts.",
        "overseas": false
      },
      {
        "id": "spin-mop-steel",
        "name": "Spin Mop Set with Steel Strainer",
        "sub": "Cleaning",
        "visual": "x-spinmop",
        "visualLabel": "Spin mop set",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/360-i635420089-s2960792179.html",
        "attrs": [
          "360-degree spin mop",
          "Steel wringer, microfiber heads"
        ],
        "note": "Wringing without wet hands, for tile and marble floors. Confirm spare-head availability and bucket size.",
        "overseas": false
      },
      {
        "id": "ashrafsons-curtain",
        "name": "Ashrafsons 3D Floral Curtain Panel",
        "sub": "Bedding & Textiles",
        "visual": "home-20",
        "visualLabel": "Curtains",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/parde-for-room-single-panel-1-curtain-parday-parda-room-luxury-premium-curtains-for-bedroom-long-curtain-fancy-cortains-for-decoration-door-curtans-beads-curtens-for-drawing-room-window-parda-cartan-i566626404.html",
        "attrs": [
          "Single panel, 5 x 8 feet",
          "Pre-fitted eyelet rings"
        ],
        "note": "One printed eyelet panel — not a pair. Measure width with fullness in mind and order the number of panels the window needs.",
        "overseas": false
      },
      {
        "id": "toheed-shoe-rack",
        "name": "Toheed Wood Shoe Rack Organizer",
        "sub": "Furniture",
        "visual": "x-shoerack",
        "visualLabel": "Wooden shoe rack",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/shoes-rack-organizer-toheed-wood-shoe-rack-i111914481-s2251899102.html",
        "attrs": [
          "39 x 13 x 21 inches",
          "Laminated sheet with edging"
        ],
        "note": "Entryway storage that keeps pairs off the floor. Check the footprint and whether assembly is included.",
        "overseas": false
      }
    ]
  },
  {
    "slug": "kitchen",
    "name": "Kitchen & Appliances",
    "tag": "The Modern Pakistani Kitchen",
    "desc": "Air fryers, cookware and family appliances that earn their counter space.",
    "guideTitle": "Capacity is a promise — check the counter",
    "guide": [
      "Kitchen marketing loves litres. What matters is the usable basket, the drum that fits your family's laundry, the pan that suits your hob, and whether the machine still has a home on the counter in month three.",
      "Choose appliances around meals you already cook. An air fryer for weekly samosas and roasts earns its place; a novelty machine needs a habit to justify the space."
    ],
    "checks": [
      "Usable capacity, not only the headline number",
      "Counter depth, storage and cleaning",
      "Hob, voltage and warranty compatibility"
    ],
    "areas": [
      [
        "Small Appliances",
        "Weekly habits justify counter space; occasions rarely do."
      ],
      [
        "Cookware",
        "One pan you reach for daily beats a set that stays boxed."
      ],
      [
        "Appliances",
        "Space, water and power connections come before features."
      ],
      [
        "Coffee & Tea",
        "Grind, water and cleaning shape the cup more than styling."
      ]
    ],
    "products": [
      {
        "id": "ninja-slushi-fs300",
        "name": "Ninja SLUSHi Professional FS300, 72 oz",
        "sub": "Small Appliances",
        "visual": "x-slushi",
        "visualLabel": "Frozen drink machine",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B0DHFXDNJ4",
        "attrs": [
          "72 oz capacity",
          "Three presets",
          "RapidChill system"
        ],
        "note": "A countertop frozen-drink maker for family gatherings. It earns its space only if frozen drinks are a regular habit, not a novelty.",
        "overseas": false
      },
      {
        "id": "hexclad-10-pan",
        "name": "HexClad Hybrid 10-Inch Frying Pan with Lid",
        "sub": "Cookware",
        "visual": "kitchen-3",
        "visualLabel": "Cookware",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B09Y25BY8G",
        "attrs": [
          "10-inch pan",
          "Glass lid",
          "Induction-ready"
        ],
        "note": "One good lidded pan for eggs, sabzi and searing. Check hob compatibility and the care instructions before buying hybrid cookware.",
        "overseas": false
      },
      {
        "attrs": [
          "7-quart oval stoneware",
          "High, Low and Warm settings",
          "Removable stoneware crock"
        ],
        "id": "crockpot-slow-cooker-7qt",
        "merchant": "global",
        "name": "Crock-Pot Oval Manual Slow Cooker, Stainless, 7-Quart",
        "note": "Soups, stews and slow curries for a full table, with simple manual controls. Check the voltage and the counter space the oval crock needs.",
        "overseas": false,
        "sub": "Small Appliances",
        "url": "https://www.amazon.com/dp/B003OAJGJO",
        "visual": "x-crockpot",
        "visualLabel": "Stainless oval slow cooker"
      },
      {
        "attrs": [
          "3 brew sizes",
          "42 oz removable reservoir",
          "Strong Brew option"
        ],
        "id": "keurig-k-express",
        "merchant": "global",
        "name": "Keurig K-Express Compact Single Serve Coffee Maker, Black",
        "note": "One hot cup at a time without a full pot going cold. Confirm pod availability where you live, plus plug type and voltage.",
        "overseas": false,
        "sub": "Coffee & Tea",
        "url": "https://www.amazon.com/dp/B09715G57M",
        "visual": "x-keurig",
        "visualLabel": "Compact single-serve coffee maker"
      },
      {
        "attrs": [
          "6-quart capacity",
          "7 cooking programmes",
          "1000W"
        ],
        "id": "instant-pot-duo60",
        "merchant": "global",
        "name": "Instant Pot DUO60 7-in-1 Multi-Cooker, 6-Quart, Silver",
        "note": "Pressure cooking for fast winter soups, lentils and one-pot meals. Check the voltage, sealing ring and included accessories on the listing.",
        "overseas": false,
        "sub": "Small Appliances",
        "url": "https://www.ebay.com/p/27026592892",
        "visual": "x-instantpot",
        "visualLabel": "Electric multi-cooker pressure cooker"
      },
      {
        "id": "breville-barista-express",
        "name": "Breville Barista Express BES870XL, Brushed Stainless Steel",
        "sub": "Coffee & Tea",
        "visual": "x-breville-barista-express",
        "visualLabel": "Stainless espresso machine with grinder",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B00CH9QWOU",
        "attrs": [
          "Integrated burr grinder",
          "Steam wand",
          "15-bar pump"
        ],
        "note": "Fresh-ground espresso and steamed milk for winter mornings at home. Check voltage, plug and counter space first.",
        "overseas": false
      },
      {
        "id": "foodsaver-vs5960",
        "name": "FoodSaver Elite All-in-One Liquid+ VS5960 Vacuum Sealer",
        "sub": "Small Appliances",
        "visual": "x-foodsaver-vs5960",
        "visualLabel": "Countertop vacuum sealer machine",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B0CCK1ZTVL",
        "attrs": [
          "Vacuum sealer with bags",
          "Liquid mode",
          "All-in-one design"
        ],
        "note": "Seal holiday leftovers, marinades and bulk buys so they keep properly. Confirm bag sizes and refills available where you live.",
        "overseas": false
      },
      {
        "id": "kitchenaid-artisan-ksm150",
        "name": "KitchenAid Artisan KSM150PSBM 5-Quart Stand Mixer, Black Matte",
        "sub": "Appliances",
        "visual": "x-kitchenaid-artisan-ksm150",
        "visualLabel": "Black matte stand mixer",
        "merchant": "global",
        "url": "http://ebay.com/p/1383035761",
        "attrs": [
          "5-quart tilt-head",
          "10 speeds",
          "Catalogue listing"
        ],
        "note": "The stand mixer behind winter baking, doughs and holiday cakes. Check voltage, attachments and bowl included.",
        "overseas": false
      },
      {
        "id": "ninja-crispi-fn103co",
        "name": "Ninja CRISPi 5-in-1 Portable Glass Air Fryer FN103CO, Certified Refurbished",
        "sub": "Small Appliances",
        "visual": "x-ninja-crispi-fn103co",
        "visualLabel": "Portable glass air fryer",
        "merchant": "global",
        "url": "https://www.ebay.com/itm/327271846548",
        "attrs": [
          "Glass cooking containers",
          "5-in-1 air fry system",
          "Certified refurbished"
        ],
        "note": "Crisp small batches in glass, then store the leftovers in the same container. Check the refurbished warranty and containers included.",
        "overseas": false
      },
      {
        "id": "lodge-dutch-oven-7qt",
        "name": "Lodge Enamel Cast Iron 7-Quart Oval Dutch Oven, Oyster White",
        "sub": "Cookware",
        "visual": "x-lodge-dutch-oven-7qt",
        "visualLabel": "White enamel cast iron Dutch oven",
        "merchant": "global",
        "url": "https://www.ebay.com/itm/117465383047",
        "attrs": [
          "Enamel cast iron",
          "7-quart oval",
          "Open box listing"
        ],
        "note": "A heavy enamel pot for slow winter stews, soups and bread. Check the open-box condition and lid fit notes.",
        "overseas": false
      },
      {
        "id": "haier-hwm-120",
        "name": "Haier HWM 120-826S6 12kg Washing Machine",
        "sub": "Appliances",
        "visual": "x-washer",
        "visualLabel": "Washing machine",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/hwm-120-826s6-12kg-10-i138274686-s1298382746.html",
        "attrs": [
          "12kg capacity",
          "Top-loading",
          "Fully automatic"
        ],
        "note": "A family-size top loader. Measure the laundry space, water pressure and door swing before the capacity number wins you over.",
        "overseas": false
      },
      {
        "id": "dawlance-dwaf-3374-b",
        "name": "Dawlance DWAF 3374 B (XXL) 7.6L Air Fryer",
        "sub": "Small Appliances",
        "visual": "x-airfryer",
        "visualLabel": "Air fryer",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/dawlance-air-fryer-model-no-dwaf-3374-b-xxl-76l-i535493411.html",
        "attrs": [
          "7.6 litre capacity",
          "1750W",
          "35-200°C adjustable temperature",
          "9 automatic cooking programs"
        ],
        "note": "A family-size air fryer with room for a proper batch, not a single portion. Measure counter depth and the space under your cabinets before the litre number wins you over.",
        "overseas": false
      },
      {
        "id": "manual-chopper-500",
        "name": "Manual Food Chopper 500ml, 3 Blades",
        "sub": "Small Appliances",
        "visual": "x-chopper",
        "visualLabel": "Manual food chopper",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/5-900-i500662150-s2536129326.html",
        "attrs": [
          "Hand-operated, 500ml",
          "3-blade variant"
        ],
        "note": "Onions and herbs chopped without electricity. Select the 500ml or 900ml variant deliberately; capacities are priced separately.",
        "overseas": false
      },
      {
        "id": "krucible-skillet-10",
        "name": "Krucible Kitchen 10-inch Cast-Iron Skillet",
        "sub": "Cookware",
        "visual": "x-skillet",
        "visualLabel": "Cast iron skillet",
        "merchant": "pk",
        "url": "https://www.daraz.pk/i377924476-s1865830665.html",
        "attrs": [
          "25cm, pre-seasoned",
          "No synthetic non-stick coating"
        ],
        "note": "Heavy, even heat for searing and parathas alike. Cast iron needs drying and light oiling after washing.",
        "overseas": false
      },
      {
        "id": "dawlance-dw220",
        "name": "Dawlance DW 220 Solo Microwave 20L",
        "sub": "Appliances",
        "visual": "kitchen-9",
        "visualLabel": "Microwave oven",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/dawlance-microwave-oven-dw-220-solo-20-litres-i207208249.html",
        "attrs": [
          "20 litres, 700W",
          "5 power levels, mechanical controls"
        ],
        "note": "A simple reheating and defrosting microwave with dials instead of menus. Check cavity size against your largest dish.",
        "overseas": false
      },
      {
        "id": "dawlance-dwek-7200",
        "name": "Dawlance DWEK 7200 Electric Kettle 1.7L",
        "sub": "Coffee & Tea",
        "visual": "kitchen-6",
        "visualLabel": "Electric kettle",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/dwek-7200-i562119397.html",
        "attrs": [
          "1.7 litre capacity",
          "Auto shutoff, concealed element"
        ],
        "note": "A branded family-size kettle with auto shutoff. Confirm warranty and plug type on the listing.",
        "overseas": false
      },
      {
        "id": "usb-juicer-blender",
        "name": "USB Portable Juicer Blender 380ml",
        "sub": "Small Appliances",
        "visual": "x-portableblender",
        "visualLabel": "Portable juicer blender",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/6-380-6-380-i933442566-s4006092713.html?pvid=44283bda-72ae-4873-bb15-3b6597928ff4&search=jfy&scm=1007.51705.413671.0",
        "attrs": [
          "380ml, 6 blades",
          "USB rechargeable"
        ],
        "note": "Single-serve shakes at a desk or gym. It is a personal blender, not a substitute for a full-size kitchen machine.",
        "overseas": false
      },
      {
        "id": "knife-set-3",
        "name": "3-Piece Kitchen Knife Set",
        "sub": "Cookware",
        "visual": "x-knives",
        "visualLabel": "Kitchen knives",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/3-i275587909.html",
        "attrs": [
          "3 knives",
          "Stainless steel, grip handles"
        ],
        "note": "A small everyday set for vegetables and prep. Check blade lengths and keep them dry and honed.",
        "overseas": false
      }
    ]
  },
  {
    "slug": "women",
    "name": "Women's Fashion",
    "tag": "The Editorial Wardrobe",
    "desc": "Everyday layers, winter khaddar and comfortable footwear, sized by measurements.",
    "guideTitle": "Measurements beat size letters",
    "guide": [
      "Clothing bought online succeeds when you compare numbers with a garment you already love. Shoulder, chest, length and fabric behaviour tell you more than a size letter ever will.",
      "This world mixes everyday layers with Pakistani winter khaddar, stitched and unstitched. For unstitched fabric, confirm lengths suit your cut; for stitched pieces, read the chart line by line."
    ],
    "checks": [
      "Garment measurements against your own clothes",
      "Fabric, stretch and care instructions",
      "Size and colour selected on the listing"
    ],
    "areas": [
      [
        "Clothing",
        "Plain layers earn their keep through fit and fabric."
      ],
      [
        "Ethnic & Occasion",
        "Khaddar weight and fabric length decide the finished suit."
      ],
      [
        "Shoes",
        "Use the brand size chart; everyday comfort is the point."
      ],
      [
        "Bags",
        "Strap length and what fits inside matter more than hardware."
      ]
    ],
    "products": [
      {
        "id": "crocs-classic-clogs",
        "name": "Crocs Classic Clogs",
        "sub": "Shoes",
        "visual": "x-crocs",
        "visualLabel": "Classic clogs",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B09NMCDLWC",
        "attrs": [
          "EVA construction",
          "Pull-on style",
          "Slingback strap"
        ],
        "note": "Easy everyday clogs for errands and travel. Use the size chart on the listing rather than your usual shoe size alone.",
        "overseas": false
      },
      {
        "id": "crz-yoga-butterluxe-25",
        "name": "CRZ YOGA Butterluxe Origin Leggings 25-inch, Black",
        "sub": "Clothing",
        "visual": "women-24",
        "visualLabel": "Black leggings",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B09P1GB319",
        "attrs": [
          "High waist, 25-inch inseam",
          "Seamless waistband",
          "Soft stretch fabric with gentle compression"
        ],
        "note": "Soft high-waist leggings for yoga, walking and lounge days. Check the inseam against your height and the garment measurements, not just the size letter.",
        "overseas": false
      },
      {
        "attrs": [
          "Fleece-lined hood and collar",
          "Water-resistant shell",
          "Two-way zip"
        ],
        "id": "columbia-heavenly-puffer",
        "merchant": "global",
        "name": "Columbia Women's Heavenly Long Hooded Puffer Jacket, Black, X-Small",
        "note": "A long hooded puffer that covers the hips on cold, damp days. Check the size chart against your measurements and the layer you will wear under it.",
        "overseas": false,
        "sub": "Clothing",
        "url": "https://www.amazon.com/dp/B0CLQW6QNY",
        "visual": "x-womenpuffer",
        "visualLabel": "Long black hooded puffer jacket"
      },
      {
        "attrs": [
          "Soft fleece fabric",
          "Classic fit",
          "Full-zip front"
        ],
        "id": "columbia-benton-fleece-women",
        "merchant": "global",
        "name": "Columbia Women's Benton Springs Full Zip Fleece Jacket, Black, Small",
        "note": "A simple fleece layer for indoors, walks and under a winter coat. Fleece is warm but not windproof, so plan the outer layer too.",
        "overseas": false,
        "sub": "Clothing",
        "url": "https://www.amazon.com/dp/B003NX8CME",
        "visual": "x-womenfleece",
        "visualLabel": "Black full-zip fleece jacket"
      },
      {
        "attrs": [
          "Sheepskin lining",
          "Slip-on mini boot",
          "Treadlite outsole"
        ],
        "id": "ugg-classic-mini-ii",
        "merchant": "global",
        "name": "UGG Classic Mini II Women's Boot, Black, US 10",
        "note": "Warm sheepskin-lined boots for dry cold days. Confirm the US sizing, and keep suede away from slush and heavy rain.",
        "overseas": false,
        "sub": "Shoes",
        "url": "https://www.ebay.com/p/26044464108",
        "visual": "x-uggmini",
        "visualLabel": "Black sheepskin mini winter boots"
      },
      {
        "id": "ugg-tasman-ii-chestnut",
        "name": "UGG Women's Tasman II Slipper, Chestnut, US 8",
        "sub": "Shoes",
        "visual": "x-ugg-tasman-ii-chestnut",
        "visualLabel": "Chestnut shearling slippers",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B0DPJH8ZRQ",
        "attrs": [
          "Shearling lining",
          "Chestnut suede",
          "US size 8"
        ],
        "note": "Warm shearling slippers with a sole you can step outside in. Confirm the size on the listing before ordering.",
        "overseas": false
      },
      {
        "id": "ororo-women-heated-vest",
        "name": "ORORO Women's Heated Fleece Vest, Black, Medium",
        "sub": "Clothing",
        "visual": "x-ororo-women-heated-vest",
        "visualLabel": "Black heated fleece vest for women",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B08QJ77MRR",
        "attrs": [
          "Heated collar",
          "Battery included",
          "Multi-zone heat"
        ],
        "note": "Battery heat at the collar and core for genuinely cold days. Check size, battery runtime and washing instructions.",
        "overseas": false
      },
      {
        "id": "coach-tabby-26",
        "name": "Coach Tabby Shoulder Bag 26 CCX04, Dark Stone",
        "sub": "Bags",
        "visual": "x-coach-tabby-26",
        "visualLabel": "Dark leather shoulder bag",
        "merchant": "global",
        "url": "https://www.ebay.com/itm/358149163198",
        "attrs": [
          "Leather shoulder bag",
          "Signature hardware",
          "Dark Stone"
        ],
        "note": "A structured leather shoulder bag that works from winter coats to occasion wear. Check authenticity notes, dust bag and condition.",
        "overseas": false
      },
      {
        "id": "nike-af1-white-women",
        "name": "Nike Air Force 1 Low All White, Women's",
        "sub": "Shoes",
        "visual": "x-nike-af1-white-women",
        "visualLabel": "White leather low-top sneakers",
        "merchant": "global",
        "url": "https://www.ebay.com/itm/398292356461",
        "attrs": [
          "New with box",
          "Leather low-top",
          "All white"
        ],
        "note": "The clean white leather sneaker that goes with everything in a winter wardrobe. Confirm your exact size on the listing.",
        "overseas": false
      },
      {
        "id": "hv-trends-lehenga",
        "name": "HV Trends Bridal Silk Dori and Sequin Lehenga Choli",
        "sub": "Ethnic & Occasion",
        "visual": "x-hv-trends-lehenga",
        "visualLabel": "Embroidered silk lehenga choli",
        "merchant": "global",
        "url": "https://www.ebay.com/itm/126593245219",
        "attrs": [
          "Silk lehenga choli",
          "Dori and sequin work",
          "New with tags"
        ],
        "note": "Sequin-work occasion wear for winter wedding season. Read measurements, stitching status and shipping origin carefully.",
        "overseas": false
      },
      {
        "id": "winter-khadi-marina-3pc",
        "name": "3-Piece Winter Khadi Marina Suit with Jacquard Shawl",
        "sub": "Ethnic & Occasion",
        "visual": "women-21",
        "visualLabel": "Embroidered kurta",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/3-2026-i513710851-s14012852128.html?pvid=00db46fd-4b0b-4853-adf5-725c457a76ac&search=jfy&scm=1007.51705.413671.0",
        "attrs": [
          "Khadi Marina fabric",
          "Jacquard work shirt and trouser",
          "Full-size shawl"
        ],
        "note": "A three-piece winter suit with a full shawl, made for the cold months rather than adapted to them. Check the fabric lengths and colour options on the listing before ordering.",
        "overseas": false
      },
      {
        "id": "winter-susi-multani-khaadi-3pc",
        "name": "Winter Susi 3-Piece Unstitched Multani Khaadi Suit",
        "sub": "Ethnic & Occasion",
        "visual": "women-3",
        "visualLabel": "Occasion clothing",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/2026-i557242210.html",
        "attrs": [
          "Multani Khaadi Susi",
          "Self-lining shirt",
          "Shawl and trouser included"
        ],
        "note": "Unstitched Multani Khaadi for a tailor-made winter suit. Confirm the cutting lengths suit your cut before you buy, and take the measurements you trust to the tailor.",
        "overseas": false
      },
      {
        "id": "fleece-thermal-suit",
        "name": "Women's Fleece Thermal Inner Suit",
        "sub": "Clothing",
        "visual": "x-thermal",
        "visualLabel": "Women's thermal suit",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/womens-fleece-thermal-woolen-winter-inner-suit-ultra-warm-i382870693-s3963162773.html",
        "attrs": [
          "Fleece thermal base layer",
          "Sizes XS to XXL"
        ],
        "note": "A warm base layer under winter clothing. Use the size chart on the listing, not your usual ready-to-wear size alone.",
        "overseas": false
      },
      {
        "id": "black-georgette-abaya",
        "name": "Black Georgette Zipper Abaya",
        "sub": "Ethnic & Occasion",
        "visual": "x-abaya",
        "visualLabel": "Black abaya",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/-i568122712-s2633055905.html",
        "attrs": [
          "Georgette, front zip",
          "Abaya only, hijab not included"
        ],
        "note": "A front-zip black abaya for everyday wear. Note it is the abaya only, and check length against your height.",
        "overseas": false
      },
      {
        "id": "tru-style-slippers",
        "name": "Tru Style Winter Home Slippers",
        "sub": "Shoes",
        "visual": "x-slippers",
        "visualLabel": "Winter home slippers",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/tru-i532841796-s2898434674.html",
        "attrs": [
          "Thick non-slip sole",
          "EU sizes 35 to 45"
        ],
        "note": "Warm indoor slippers for cold floors. Check the size chart and sole grip before ordering.",
        "overseas": false
      },
      {
        "id": "black-shoulder-bag",
        "name": "Black Synthetic-Leather Shoulder Bag",
        "sub": "Bags",
        "visual": "women-11",
        "visualLabel": "Women's shoulder bag",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/fashion-black-synthetic-leather-summer-shoulder-bag-for-women-tote-crossbody-handbag-i939355477-s3997554854.html",
        "attrs": [
          "Synthetic leather",
          "Shoulder and crossbody carry"
        ],
        "note": "An everyday black bag that goes with everything. Check dimensions against your phone, wallet and bottle.",
        "overseas": false
      },
      {
        "id": "liza-trainers",
        "name": "Liza Women's Slip-On Trainers",
        "sub": "Shoes",
        "visual": "women-14",
        "visualLabel": "Women's sneakers",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/-i562980257-s2605191059.html?search=campaign&clickTrackInfo=%7B%22mc_app_bztag%22%3A%22%22%2C%22rs%22%3A%22-4.0105%22%2C%22app_bztag%22%3A%22%22%2C%22spma%22%3A%22a2o4l%22%2C%22moduleUUID%22%3A%222848514750%22%2C%22ifHitHot%22%3A%221%22%2C%22spmb%22%3A%22tm80425393%22%2C%22type%22%3A%22itemFall%22%2C%22pageTypeTop%22%3A%22MCP%22%2C%22userid%22%3A%220%22%2C%22platform%22%3A%22pc%22%2C%22itemid%22%3A%22562980257%22%2C%22gmv%22%3A%220.0%22%2C%22bs%22%3A%220.685945133078643%22%2C%22ctr_score%22%3A%221.0E-6%22%2C%22ts2%22%3A%220.0%22%2C%22ind_id%22%3A%220%22%2C%22ccr_score%22%3A%221.0E-6%22%2C%22pvid%22%3A%22b6b85788-af74-4933-8eb5-092b8f0744fd%22%2C%22pos%22%3A14%2C%22cvr_score%22%3A%221.0E-6%22%2C%22juno_layer_bucket%22%3A%22%22%2C%22scm%22%3A%221007.24053.381917%22%2C%22bztag%22%3A%22%22%2C%22pageTypeOne%22%3A%22Organic%22%2C%22mc_is_bs%22%3A%220%22%2C%22linkInfo%22%3A%22null%22%2C%22enable_smui_template%22%3A%22%22%2C%22utdid%22%3A%22-1%22%2C%22ms%22%3A%220.9895%22%2C%22mt%22%3A%22EXPO%22%2C%22i14d%22%3A%220.0%22%2C%22is%22%3A%22null%22%2C%22tr_id%22%3A%220%22%2C%22traffic_source%22%3A%22paid%22%2C%22venture%22%3A%22PK%22%2C%22i30d%22%3A%220.0%22%2C%22smui_template%22%3A%22-1%22%2C%22domain%22%3A%22bumblebee%22%2C%22i7d%22%3A%220.0%22%2C%22pg%22%3A%2280425393%22%2C%22ids%22%3A%22null%22%2C%22mc_bzlayer%22%3A%22globalLayerDecline.7_LzdRecMcpMega.2_globalLayerCommonExtend.10_LazRecColdStart.9_globalLayerDaily.8_globalLayerNewProduct.8_globalLayerDailyMegaExtend.5_LazRecHotSale.4_LzdRecMega.2_LzdRecDaily.8_LazRecMcpMega.8_LazRecHotSale.4_LzdRecDailyNewAssortment.9_pvUplift.8_globalLayerMega.6_globalLayerColdStart.5_lzdRecMcShare.2%22%2C%22smui_template%22%3A%22-1%22%2C%22pg%22%3A%2280435117%22%2C%22mc_bztag%22%3A%22%22%2C%22config%22%3A%2228100702%22%2C%22i1d%22%3A%220.0%22%2C%22enable_smui%22%3A%22false%22%7D",
        "attrs": [
          "Slip-on trainers, cushioned footbed",
          "EVA outsole"
        ],
        "note": "Easy slip-on trainers for walking and errands. Sizes on the listing are limited, so confirm yours before ordering.",
        "overseas": false
      },
      {
        "id": "high-neck-winter-top",
        "name": "Women's Slim-Fit High-Neck Winter Top",
        "sub": "Clothing",
        "visual": "x-wintertop",
        "visualLabel": "Women's winter top",
        "merchant": "pk",
        "url": "https://www.daraz.pk/i436015046-s3984635800.html",
        "attrs": [
          "High neck, full sleeves",
          "Cotton-blend, sizes S to XL"
        ],
        "note": "A layering basic for winter. Slim fit means checking the chart matters more than the label.",
        "overseas": false
      }
    ]
  },
  {
    "slug": "men",
    "name": "Men's Fashion",
    "tag": "Quiet Confidence",
    "desc": "A small rotation that fits properly — fleece, tees, jeans and kurtas.",
    "guideTitle": "A small wardrobe that fits properly",
    "guide": [
      "Most men wear a rotation, not a wardrobe. A sweatshirt that layers cleanly, tees that keep their shape, jeans in a known cut and a kurta that fits the shoulders will outwork a rail of near-misses.",
      "Multi-packs and familiar cuts are only good value when the measurements are right. Read chest, waist, inseam and length before choosing a size."
    ],
    "checks": [
      "Measurements, not only S, M or L",
      "Fabric blend and shrinkage care",
      "Exact colour and size on the listing"
    ],
    "areas": [
      [
        "Clothing",
        "Known cuts and honest measurements prevent returns."
      ],
      [
        "Ethnic Wear",
        "Shoulder and length make a kurta look tailored."
      ],
      [
        "Footwear",
        "Fit at the end of the day is the fit that counts."
      ],
      [
        "Watches",
        "Case size on your wrist matters more than the photograph."
      ]
    ],
    "products": [
      {
        "id": "hanes-ecosmart-crew",
        "name": "Hanes EcoSmart Fleece Crewneck Sweatshirt",
        "sub": "Clothing",
        "visual": "x-crewneck",
        "visualLabel": "Crewneck sweatshirt",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B0CX3C849X",
        "attrs": [
          "Crew neck",
          "Fleece",
          "Cotton and polyester"
        ],
        "note": "A plain fleece crewneck for winter layering. Colour and size availability change, so pick both on the listing.",
        "overseas": false
      },
      {
        "id": "true-classic-tees",
        "name": "True Classic Crew T-Shirts, 6-Pack",
        "sub": "Clothing",
        "visual": "men-23",
        "visualLabel": "T-shirts",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B0BJZB2RRV",
        "attrs": [
          "Crew neck",
          "Six-pack",
          "Cotton and polyester"
        ],
        "note": "A multi-pack of everyday tees. Check the fit description and chest measurements — multi-packs punish a guessed size.",
        "overseas": false
      },
      {
        "attrs": [
          "100% polyester fleece",
          "Full-zip front",
          "Classic fit"
        ],
        "id": "columbia-steens-fleece-men",
        "merchant": "global",
        "name": "Columbia Men's Steens Mountain 2.0 Full Zip Fleece Jacket, Black, Large",
        "note": "A dependable fleece mid-layer for commutes and cold rooms. Check sleeve and body length on the size chart before choosing.",
        "overseas": false,
        "sub": "Clothing",
        "url": "https://www.amazon.com/dp/B0076R6LGM",
        "visual": "x-menfleece",
        "visualLabel": "Men's black full-zip fleece jacket"
      },
      {
        "attrs": [
          "Thermal top and long johns",
          "Brushed fleece lining",
          "2-piece set"
        ],
        "id": "spyder-thermal-set-men",
        "merchant": "global",
        "name": "Spyder Men's Thermal Top and Bottom Set, 2-Piece Fleece Lined",
        "note": "A fleece-lined base layer that makes every coat you own warmer. Choose a close fit — thermals work best against the skin.",
        "overseas": false,
        "sub": "Clothing",
        "url": "https://www.amazon.com/dp/B0DJCCLXQS",
        "visual": "x-menthermal",
        "visualLabel": "Men's thermal base layer top and leggings set"
      },
      {
        "attrs": [
          "Acrylic knit",
          "Cuffed watch hat",
          "Stretch one-size fit"
        ],
        "id": "carhartt-a18-beanie",
        "merchant": "global",
        "name": "Carhartt A18 Acrylic Watch Hat, Black, One Size",
        "note": "A tough cuffed beanie for early mornings and cold worksites. One size with stretch; check the colour on the listing.",
        "overseas": false,
        "sub": "Clothing",
        "url": "https://www.ebay.com/p/1839147185?iid=336354704653",
        "visual": "x-carharttbeanie",
        "visualLabel": "Black cuffed knit beanie hat"
      },
      {
        "id": "timberland-6inch-wheat",
        "name": "Timberland Men's Premium 6-Inch Waterproof Boot, Wheat Nubuck, US 9",
        "sub": "Footwear",
        "visual": "x-timberland-6inch-wheat",
        "visualLabel": "Wheat nubuck waterproof boots",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B000VX38BO",
        "attrs": [
          "Waterproof nubuck",
          "Insulated",
          "Lug sole"
        ],
        "note": "Waterproof insulated boots for wet, cold streets. Confirm size and width before ordering.",
        "overseas": false
      },
      {
        "id": "casio-gshock-ga2100",
        "name": "Casio G-Shock GA2100-1A1, Black",
        "sub": "Watches",
        "visual": "x-casio-gshock-ga2100",
        "visualLabel": "Black octagonal resin watch",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B07WJFS6LH",
        "attrs": [
          "Analog-digital",
          "Resin case",
          "Octagonal bezel"
        ],
        "note": "A slim, tough everyday watch that suits winter layers and travel. Check water resistance and strap size.",
        "overseas": false
      },
      {
        "id": "polo-cable-sweater",
        "name": "Polo Ralph Lauren Men's Cotton Cable-Knit Crew Sweater, Off White, M",
        "sub": "Clothing",
        "visual": "x-polo-cable-sweater",
        "visualLabel": "Off-white cable-knit crew sweater",
        "merchant": "global",
        "url": "https://www.ebay.com/itm/398313298416",
        "attrs": [
          "Cotton cable knit",
          "Crew neck",
          "New with tags"
        ],
        "note": "A classic cable-knit layer for cold days and holiday dinners. Confirm the size and measurements on the listing.",
        "overseas": false
      },
      {
        "id": "adidas-samba-og",
        "name": "adidas Samba OG Low, White Black Gum, US 7",
        "sub": "Footwear",
        "visual": "x-adidas-samba-og",
        "visualLabel": "White leather sneakers with gum sole",
        "merchant": "global",
        "url": "https://www.ebay.com/p/10039802876",
        "attrs": [
          "Leather upper",
          "Gum sole",
          "Catalogue listing"
        ],
        "note": "The low leather classic that keeps selling through every season. Check size availability across the catalogue listings.",
        "overseas": false
      },
      {
        "id": "yellow-silk-kurta-pajama",
        "name": "Handmade Indian Men's Yellow Silk Kurta Pajama, XL",
        "sub": "Ethnic Wear",
        "visual": "x-yellow-silk-kurta-pajama",
        "visualLabel": "Yellow silk kurta pajama set",
        "merchant": "global",
        "url": "https://www.ebay.com/itm/287641365709",
        "attrs": [
          "Silk blend",
          "Embroidery",
          "Size XL"
        ],
        "note": "A festive silk kurta pajama for winter weddings and occasions. Read the measurements and fabric notes before ordering.",
        "overseas": false
      },
      {
        "id": "edenrobe-kurta-pajama",
        "name": "Edenrobe Men's Kurta Pajama EMTKPT24-024",
        "sub": "Ethnic Wear",
        "visual": "men-21",
        "visualLabel": "Kurta shalwar",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/emtkpt24-024-i468755675.html",
        "attrs": [
          "Tailored fit",
          "Blended fabric",
          "Chocolate brown"
        ],
        "note": "A tailored kurta pajama for Friday and family occasions. Match shoulder and length measurements to your best-fitting kurta.",
        "overseas": false
      },
      {
        "id": "levis-511",
        "name": "Levi's Men's 511 Slim Jeans",
        "sub": "Clothing",
        "visual": "men-8",
        "visualLabel": "Jeans",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/511-i467031274.html",
        "attrs": [
          "Slim fit",
          "Multiple waist sizes"
        ],
        "note": "Slim jeans from a familiar cut. Waist, inseam and stretch content are the three details worth reading twice.",
        "overseas": false
      },
      {
        "id": "manfinity-tracksuit",
        "name": "Manfinity Zip Sweatshirt and Trouser Set",
        "sub": "Clothing",
        "visual": "x-tracksuit",
        "visualLabel": "Men's tracksuit set",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/manfinity-mens-zippered-warm-lined-sweatshirt-and-trouser-two-pieces-set-i567883720-s3956327807.html",
        "attrs": [
          "2-piece zip set",
          "Sizes S to XXL"
        ],
        "note": "A matched winter set for walks and weekends. Check fabric weight and the size chart for both pieces.",
        "overseas": false
      },
      {
        "id": "mmart-cotton-shalwar",
        "name": "Mmart-Pro Cotton Shalwar, Off-White",
        "sub": "Ethnic Wear",
        "visual": "x-shalwar",
        "visualLabel": "Cotton shalwar",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/mmart-pro-shalwar-100-cotton-for-men-off-white-i240183274.html",
        "attrs": [
          "100% cotton",
          "Shalwar bottom only"
        ],
        "note": "A replacement cotton shalwar — bottom only, no kameez. Check waist, length and fabric before ordering.",
        "overseas": false
      },
      {
        "id": "black-sports-sneakers",
        "name": "Men's Black Sports Sneakers",
        "sub": "Footwear",
        "visual": "men-11",
        "visualLabel": "Men's sports sneakers",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/-i540400136-s14072610455.html",
        "attrs": [
          "EU 39 to 44",
          "Lightweight, cushioned insole"
        ],
        "note": "Plain black trainers for walking and daily wear. Confirm size in centimetres if the chart offers it.",
        "overseas": false
      },
      {
        "id": "stainless-analog-watch",
        "name": "Men's Stainless-Steel Analog Quartz Watch",
        "sub": "Watches",
        "visual": "men-13",
        "visualLabel": "Men's analog watch",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/classic-luxury-watch-for-men-boys-stylish-stainless-steel-analog-quartz-mens-watches-i383633945-s1885435640.html",
        "attrs": [
          "Stainless-steel strap",
          "Quartz movement"
        ],
        "note": "A classic metal-strap watch for office wear. It is not a diving watch; keep it out of the shower.",
        "overseas": false
      },
      {
        "id": "revibe-pu-jacket",
        "name": "REVIBE Black PU Leather Jacket",
        "sub": "Clothing",
        "visual": "x-jacket",
        "visualLabel": "Men's leather jacket",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/revibe-black-trendy-jacket-for-men-comfortable-pu-leather-regular-fit-jacket-i595238413-s2742311056.html?search=campaign&clickTrackInfo=%7B%22mc_app_bztag%22%3A%22%22%2C%22rs%22%3A%221.7757%22%2C%22app_bztag%22%3A%22%22%2C%22spma%22%3A%22a2o4l%22%2C%22moduleUUID%22%3A%223086477220%22%2C%22ifHitHot%22%3A%221%22%2C%22spmb%22%3A%22tm80425393%22%2C%22type%22%3A%22itemFall%22%2C%22pageTypeTop%22%3A%22MCP%22%2C%22userid%22%3A%220%22%2C%22platform%22%3A%22pc%22%2C%22itemid%22%3A%22595238413%22%2C%22gmv%22%3A%220.0%22%2C%22bs%22%3A%221.7756836138543608%22%2C%22ctr_score%22%3A%221.0E-6%22%2C%22ts2%22%3A%220.0%22%2C%22ind_id%22%3A%220%22%2C%22ccr_score%22%3A%221.0E-6%22%2C%22pvid%22%3A%227ac8a6ea-8632-47cf-9ed2-5737af32225f%22%2C%22pos%22%3A1%2C%22cvr_score%22%3A%221.0E-6%22%2C%22juno_layer_bucket%22%3A%22%22%2C%22scm%22%3A%221007.24053.381917%22%2C%22bztag%22%3A%22%22%2C%22pageTypeOne%22%3A%22Organic%22%2C%22mc_is_bs%22%3A%220%22%2C%22linkInfo%22%3A%22null%22%2C%22enable_smui_template%22%3A%22%22%2C%22utdid%22%3A%22-1%22%2C%22ms%22%3A%221.7757%22%2C%22mt%22%3A%22HOT%22%2C%22i14d%22%3A%220.0%22%2C%22is%22%3A%22null%22%2C%22tr_id%22%3A%220%22%2C%22traffic_source%22%3A%22paid%22%2C%22venture%22%3A%22PK%22%2C%22i30d%22%3A%220.0%22%2C%22smui_template%22%3A%22-1%22%2C%22domain%22%3A%22bumblebee%22%2C%22i7d%22%3A%220.0%22%2C%22pg%22%3A%2280425393%22%2C%22ids%22%3A%22null%22%2C%22mc_bztag%22%3A%22%22%2C%22i3d%22%3A%220.0%22%2C%22config%22%3A%2227979383%22%2C%22i1d%22%3A%220.0%22%2C%22enable_smui%22%3A%22false%22%7D",
        "attrs": [
          "PU leather, regular fit",
          "Sizes S to XL"
        ],
        "note": "A light black jacket for mild winter days, not a heavy coat. Check the size chart and fabric details on the listing.",
        "overseas": false
      },
      {
        "id": "bata-formal-shoes",
        "name": "Bata Men's Formal Shoes",
        "sub": "Footwear",
        "visual": "men-12",
        "visualLabel": "Men's formal shoes",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/bata-men-formal-shoes-for-men-i610568912.html",
        "attrs": [
          "Classic dress style",
          "Sizes 40 to 44"
        ],
        "note": "Office and occasion shoes from a familiar name. Confirm colour and size on the listing before ordering.",
        "overseas": false
      }
    ]
  },
  {
    "slug": "beauty",
    "name": "Beauty & Personal Care",
    "tag": "The Ritual, Refined",
    "desc": "Recognisable skincare and body care, ingredients before promises.",
    "guideTitle": "Ingredients first, promises last",
    "guide": [
      "Skin does not read marketing. It responds to ingredients, frequency and patience. Start one new product at a time, patch-test anything active, and give a routine weeks before judging it.",
      "Our beauty picks are simple, recognisable products with a clear job. Read the full ingredient list and directions on the listing, especially if your skin is sensitive or you are already using actives."
    ],
    "checks": [
      "Ingredient list and directions on the listing",
      "Patch-test new actives",
      "Size, expiry handling and seller details"
    ],
    "areas": [
      [
        "Skincare",
        "One change at a time tells you what actually worked."
      ],
      [
        "Bath & Body",
        "Large bottles suit daily habits; scent is personal."
      ],
      [
        "Makeup",
        "Shade and finish in daylight beat packaging."
      ],
      [
        "Grooming",
        "Blades, guards and cleaning decide long-term use."
      ]
    ],
    "products": [
      {
        "id": "eos-shea-better",
        "name": "eos Shea Better Body Lotion, Vanilla Cashmere, 16 fl oz",
        "sub": "Bath & Body",
        "visual": "beauty-22",
        "visualLabel": "Body lotion",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B08KT2Z93D",
        "attrs": [
          "16 fl oz",
          "Shea butter"
        ],
        "note": "A large pump bottle of body lotion for dry winter skin. Scent is personal — start with one bottle, not a stockpile.",
        "overseas": false
      },
      {
        "id": "medicube-zero-pore",
        "name": "medicube Zero Pore Pad 2.0, 70 Pads",
        "sub": "Skincare",
        "visual": "beauty-7",
        "visualLabel": "Skincare",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B09V7Z4TJG",
        "attrs": [
          "70 pads",
          "Dual-textured pads"
        ],
        "note": "Pre-soaked toner pads that replace cotton rounds. Patch-test first and read the ingredient list if your skin is sensitive.",
        "overseas": false
      },
      {
        "attrs": [
          "Ceramides and hyaluronic acid",
          "Fragrance-free and oil-free",
          "For face and body"
        ],
        "id": "cerave-moisturizing-cream-19",
        "merchant": "global",
        "name": "CeraVe Moisturizing Cream, 19 oz",
        "note": "A rich barrier cream for winter-dry skin, in a tub big enough for face and body. Patch test first if your skin is reactive.",
        "overseas": false,
        "sub": "Skincare",
        "url": "https://www.amazon.com/dp/B00TTD9BRC",
        "visual": "x-ceravecream",
        "visualLabel": "Large tub of moisturizing cream"
      },
      {
        "attrs": [
          "Overnight lip mask",
          "Vitamin C",
          "Shea and murumuru butter"
        ],
        "id": "laneige-lip-sleeping-mask",
        "merchant": "global",
        "name": "LANEIGE Lip Sleeping Mask, Berry, 0.7 oz",
        "note": "An overnight mask for chapped winter lips, worn while you sleep rather than reapplied all day. A little goes a long way.",
        "overseas": false,
        "sub": "Skincare",
        "url": "https://www.amazon.com/dp/B07XXPHQZK",
        "visual": "x-laneigelip",
        "visualLabel": "Pink lip sleeping mask pot"
      },
      {
        "attrs": [
          "Lightweight hydrating cream",
          "For all skin types",
          "50ml jar"
        ],
        "id": "kiehls-ultra-facial-cream",
        "merchant": "global",
        "name": "Kiehl's Ultra Facial Cream, 1.7 oz / 50ml",
        "note": "Everyday face hydration that sits well under sunscreen in cold, dry air. Check the seal and expiry details on the listing.",
        "overseas": false,
        "sub": "Skincare",
        "url": "https://www.ebay.com/itm/397481981695",
        "visual": "x-kiehlscream",
        "visualLabel": "White facial cream jar"
      },
      {
        "id": "biodance-collagen-mask",
        "name": "BIODANCE Bio-Collagen Real Deep Mask, 4-Pack",
        "sub": "Skincare",
        "visual": "x-biodance-collagen-mask",
        "visualLabel": "Hydrogel collagen sheet masks",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B0B2RM68G2",
        "attrs": [
          "Hydrogel overnight mask",
          "Collagen",
          "Hyaluronic acid"
        ],
        "note": "The viral overnight hydrogel mask for dry winter skin before an occasion. Patch-test first and check the pack count.",
        "overseas": false
      },
      {
        "id": "cosrx-snail-96",
        "name": "COSRX Advanced Snail 96 Mucin Power Essence 100ml",
        "sub": "Skincare",
        "visual": "x-cosrx-snail-96",
        "visualLabel": "Snail mucin essence bottle",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B00PBX3L7K",
        "attrs": [
          "96.3% snail filtrate",
          "Hydrating essence",
          "100ml"
        ],
        "note": "A light hydrating essence to layer under winter moisturizer. Patch-test and check authenticity and expiry notes.",
        "overseas": false
      },
      {
        "id": "dyson-airwrap-refurb",
        "name": "Dyson Airwrap Complete Multi-Styler and Dryer, Refurbished",
        "sub": "Grooming",
        "visual": "x-dyson-airwrap-refurb",
        "visualLabel": "Multi-styler hair dryer with attachments",
        "merchant": "global",
        "url": "https://www.ebay.com/itm/187957159616",
        "attrs": [
          "Multi-styler and dryer",
          "Coanda airflow",
          "Refurbished"
        ],
        "note": "Salon-style winter hair at home without extreme heat. Check attachments, voltage and refurbished warranty.",
        "overseas": false
      },
      {
        "id": "rare-beauty-lip-oil",
        "name": "Rare Beauty Soft Pinch Tinted Lip Oil, Serenity, 3.0ml",
        "sub": "Makeup",
        "visual": "x-rare-beauty-lip-oil",
        "visualLabel": "Tinted lip oil tube",
        "merchant": "global",
        "url": "https://www.ebay.com/itm/336616926947",
        "attrs": [
          "Tinted lip oil",
          "Shade Serenity",
          "New with box"
        ],
        "note": "Colour with oil comfort for dry winter lips. Check the shade, seal and expiry on the listing.",
        "overseas": false
      },
      {
        "id": "sol-de-janeiro-set",
        "name": "Sol de Janeiro Glow Ready With Me Bum Bum Body Routine 4-Piece Gift Set",
        "sub": "Bath & Body",
        "visual": "x-sol-de-janeiro-set",
        "visualLabel": "Body care gift set with cream and mist",
        "merchant": "global",
        "url": "https://www.ebay.com/itm/376931602783",
        "attrs": [
          "4-piece body set",
          "Wash, scrub, cream and mist",
          "Gift set"
        ],
        "note": "A ready-made body-care gift set for winter skin. Check sizes, seal and scent before ordering.",
        "overseas": false
      },
      {
        "id": "jenpharm-dermive",
        "name": "Jenpharm Dermive Urea Moisturizer 100ml",
        "sub": "Skincare",
        "visual": "beauty-2",
        "visualLabel": "Moisturiser",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/jenpharm-dermive-urea-moisturizer-100ml-i101130943-s1246596867.html",
        "attrs": [
          "100ml",
          "Urea emollient"
        ],
        "note": "A urea moisturiser for rough, dry patches. Follow the label directions and keep it away from broken skin unless advised.",
        "overseas": false
      },
      {
        "id": "rivaj-lip-oil",
        "name": "Rivaj Lip Oil",
        "sub": "Makeup",
        "visual": "x-lipoil",
        "visualLabel": "Lip oil",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/-i347032437.html",
        "attrs": [
          "Flavour options including mint, cherry and strawberry"
        ],
        "note": "A simple lip oil for a bag or desk drawer. Choose the flavour on the listing and check the size before ordering.",
        "overseas": false
      },
      {
        "id": "saeed-ghani-sunblock",
        "name": "Saeed Ghani Sunblock SPF 60 with Vitamin C",
        "sub": "Skincare",
        "visual": "beauty-6",
        "visualLabel": "Sunblock tube",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/saeed-ghani-sunblock-spf-60-with-vitamin-c-i377697218-s1914804016.html",
        "attrs": [
          "SPF 60 broad spectrum",
          "Vitamins C and E, oil-free"
        ],
        "note": "Daily sun protection for Pakistani sun. Reapplication and quantity matter as much as the number on the tube.",
        "overseas": false
      },
      {
        "id": "lifebuoy-herbal-shampoo",
        "name": "Lifebuoy Herbal Shampoo 650ml",
        "sub": "Bath & Body",
        "visual": "beauty-10",
        "visualLabel": "Shampoo bottle",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/lifebuoy-herbal-shampoo-650ml-i131140644-s1291056136.html",
        "attrs": [
          "650ml family size",
          "Herbal formula"
        ],
        "note": "A large household shampoo bottle. Check the variant and expiry information on the listing.",
        "overseas": false
      },
      {
        "id": "rivaj-classy-lipstick",
        "name": "Rivaj UK Classy Lipstick",
        "sub": "Makeup",
        "visual": "beauty-16",
        "visualLabel": "Lipsticks",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/uk-i339214990-s1754243545.html",
        "attrs": [
          "Creamy, buildable colour",
          "Multiple shades"
        ],
        "note": "A creamy lipstick in everyday shades. Screens shift colour, so read the shade name rather than trusting the swatch alone.",
        "overseas": false
      },
      {
        "id": "rechargeable-trimmer-kit",
        "name": "Rechargeable Cordless Hair and Beard Trimmer Kit",
        "sub": "Grooming",
        "visual": "beauty-20",
        "visualLabel": "Hair trimmer",
        "merchant": "pk",
        "url": "https://www.daraz.pk/i833101520-s14012076148.html",
        "attrs": [
          "Zero-gap T-blade",
          "USB charging, guide combs"
        ],
        "note": "Beard lines and clean-ups at home. Check included combs, charging cable and cleaning instructions.",
        "overseas": false
      },
      {
        "id": "skinkit-vitamin-c",
        "name": "Skinkit Vitamin C Serum",
        "sub": "Skincare",
        "visual": "beauty-1",
        "visualLabel": "Serum bottle",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/-i948521854.html",
        "attrs": [
          "Vitamin C with niacinamide",
          "Hyaluronic acid"
        ],
        "note": "A brightening serum for a simple routine. Patch-test first and pair it with sunscreen in the day.",
        "overseas": false
      },
      {
        "id": "philips-bhc010",
        "name": "Philips BHC010/13 Travel Hair Dryer",
        "sub": "Grooming",
        "visual": "beauty-12",
        "visualLabel": "Hair dryer",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/bhc01013-i249735369.html",
        "attrs": [
          "1200W, foldable handle",
          "Compact travel size"
        ],
        "note": "A compact dryer for travel and small bathrooms. Confirm voltage and warranty on the listing.",
        "overseas": false
      }
    ]
  },
  {
    "slug": "fitness",
    "name": "Health & Fitness",
    "tag": "Stronger Every Week",
    "desc": "Walking, tracking and recovery kit sized to your home and routine.",
    "guideTitle": "The best equipment is the used equipment",
    "guide": [
      "Home fitness succeeds on friction: how fast you can start, where the machine lives, and whether it folds away without a negotiation. Walking pads and treadmills should be judged on belt size, limits and clearance.",
      "Trackers add a different question — the subscription. Price the membership and the sizing before the hardware, and treat recovery furniture as furniture, with doorway measurements to match."
    ],
    "checks": [
      "User limits, belt or surface size and clearance",
      "Subscriptions and sizing for trackers",
      "Assembly, delivery and warranty"
    ],
    "areas": [
      [
        "Cardio",
        "Belt size and motor rating outrank the display."
      ],
      [
        "Tracking",
        "Data is useful only if you will wear and charge it."
      ],
      [
        "Recovery",
        "Space and recline clearance come before programs."
      ],
      [
        "Strength",
        "Confirm single versus pair, and floor protection."
      ]
    ],
    "products": [
      {
        "id": "oura-ring-5",
        "name": "Oura Ring 5",
        "sub": "Tracking",
        "visual": "x-oura",
        "visualLabel": "Smart ring",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B0GRK1N94H",
        "attrs": [
          "Titanium",
          "Bluetooth",
          "Sizes 6-13",
          "Membership for full features"
        ],
        "note": "A screen-free health tracker. Sizing and the ongoing membership are the real decisions — settle both before the hardware.",
        "overseas": false
      },
      {
        "id": "merach-walking-pad",
        "name": "MERACH NovaWalk W50 TrekPad Walking Pad with 12% Auto Incline",
        "sub": "Cardio",
        "visual": "x-walkingpad",
        "visualLabel": "Walking pad",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B0F6NHNQK9",
        "attrs": [
          "12% auto incline",
          "Under-desk format",
          "Remote control"
        ],
        "note": "An incline walking pad for work-from-home steps. Measure desk clearance and check the user weight limit first.",
        "overseas": false
      },
      {
        "attrs": [
          "24/7 heart-rate tracking",
          "Sleep and stress tracking",
          "Small and large bands included"
        ],
        "id": "fitbit-inspire-3",
        "merchant": "global",
        "name": "Fitbit Inspire 3 Tracker, Midnight Zen / Black",
        "note": "A slim tracker for steps, sleep and heart rate through the New Year reset. Check phone compatibility and which features need a subscription.",
        "overseas": false,
        "sub": "Tracking",
        "url": "https://www.amazon.com/dp/B0B5F9SZW7",
        "visual": "x-fitbitinspire",
        "visualLabel": "Slim black fitness tracker band"
      },
      {
        "attrs": [
          "5 to 50 lb per dumbbell",
          "Steel construction",
          "Expandable with add-on kits"
        ],
        "id": "powerblock-elite-exp",
        "merchant": "global",
        "name": "PowerBlock Elite EXP Adjustable Dumbbells, 5-50 lb Pair",
        "note": "A full dumbbell rack in one pair for indoor winter training. Check the grip shape suits you and confirm shipping weight before ordering.",
        "overseas": false,
        "sub": "Strength",
        "url": "https://www.amazon.com/dp/B00A21NRNO",
        "visual": "x-powerblock",
        "visualLabel": "Block-style adjustable dumbbells pair"
      },
      {
        "attrs": [
          "GPS and heart-rate tracking",
          "Up to 14 days of battery",
          "208 x 208 display"
        ],
        "id": "garmin-forerunner-55",
        "merchant": "global",
        "name": "Garmin Forerunner 55 GPS Running Watch, Black",
        "note": "A focused GPS running watch for cold-morning training plans. Check the case size on your wrist and the charging cable included.",
        "overseas": false,
        "sub": "Tracking",
        "url": "https://www.ebay.com/p/28047404626",
        "visual": "x-garmin55",
        "visualLabel": "Black GPS running watch"
      },
      {
        "id": "theragun-mini-3",
        "name": "Therabody TheraGun Mini 3rd Generation, Desert Rose",
        "sub": "Recovery",
        "visual": "x-theragun-mini-3",
        "visualLabel": "Compact portable massage gun",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B0DV81PTX3",
        "attrs": [
          "Portable massage gun",
          "Rechargeable",
          "Compact design"
        ],
        "note": "A pocket-size massage gun for stiff winter shoulders and post-workout recovery. Check attachments and charging cable included.",
        "overseas": false
      },
      {
        "id": "apple-watch-se-3",
        "name": "Apple Watch SE 3 GPS 40mm, Starlight, S/M",
        "sub": "Tracking",
        "visual": "x-apple-watch-se-3",
        "visualLabel": "Starlight smartwatch with sport band",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B0FQFNRH72",
        "attrs": [
          "Fitness and sleep tracking",
          "Heart rate",
          "40mm GPS"
        ],
        "note": "Training, sleep and heart-rate tracking through the indoor season. Confirm phone compatibility, size and band.",
        "overseas": false
      },
      {
        "id": "body-sport-hex-35",
        "name": "Body Sport Rubber Encased Hex Dumbbell, 35 lb",
        "sub": "Strength",
        "visual": "x-body-sport-hex-35-studio",
        "visualLabel": "Rubber hex dumbbell",
        "merchant": "global",
        "url": "https://www.ebay.com/itm/820087131955",
        "attrs": [
          "Rubber encased hex",
          "35 lb single",
          "New listing"
        ],
        "note": "A serious single dumbbell for home strength work when the gym trip is not happening. Check whether you need a pair and the shipping terms.",
        "overseas": false
      },
      {
        "id": "garmin-venu-3s",
        "name": "Garmin Venu 3S, White, 010-02785-04",
        "sub": "Tracking",
        "visual": "x-garmin-venu-3s",
        "visualLabel": "White GPS smartwatch",
        "merchant": "global",
        "url": "https://www.ebay.com/p/26062670348",
        "attrs": [
          "GPS smartwatch",
          "AMOLED display",
          "Catalogue listing"
        ],
        "note": "Bright-screen training and sleep tracking in a smaller case. Check band, charger and regional maps.",
        "overseas": false
      },
      {
        "id": "renpho-eye-massager",
        "name": "RENPHO Head and Eye Massager with Heat R-WME01-BK",
        "sub": "Recovery",
        "visual": "x-renpho-eye-massager",
        "visualLabel": "Heated eye massager mask",
        "merchant": "global",
        "url": "https://www.ebay.com/itm/396209639093",
        "attrs": [
          "Heat therapy",
          "Eye and head massage",
          "Certified refurbished"
        ],
        "note": "Warm, gentle pressure for tired eyes after long indoor screen days. Check the refurbished warranty and battery notes.",
        "overseas": false
      },
      {
        "id": "zero-ztr15",
        "name": "ZERO ZTR-15 Treadmill",
        "sub": "Cardio",
        "visual": "fitness-10",
        "visualLabel": "Treadmill",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/ztr-15-treadmill-i222912358.html",
        "attrs": [
          "1.5HP motor",
          "1-14 km/h",
          "Hydraulic folding"
        ],
        "note": "A folding home treadmill for walking and light running. Belt size and motor rating matter more than the display.",
        "overseas": false
      },
      {
        "id": "sereno-life-presage",
        "name": "Sereno Life Presage Pro Massage Chair",
        "sub": "Recovery",
        "visual": "x-massagechair",
        "visualLabel": "Massage chair",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/sereno-life-presage-pro-massage-chair-full-body-massage-zero-gravity-thigh-massage-12-auto-programs-for-ultimate-relaxation-i882864155.html",
        "attrs": [
          "Zero-gravity recline",
          "12 auto programs"
        ],
        "note": "A full massage chair is furniture first and gadget second — measure the room, the doorway and the recline clearance.",
        "overseas": false
      },
      {
        "id": "snk-exercise-bike",
        "name": "SNK Fitness Home Exercise Bike",
        "sub": "Cardio",
        "visual": "fitness-11",
        "visualLabel": "Exercise bike",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/snk-fitness-exercise-bike-training-bicycle-cardio-fitness-sports-cycling-workout-gym-home-i136530077-s1296784206.html",
        "attrs": [
          "Home cardio bike",
          "120kg capacity stated"
        ],
        "note": "Low-impact cardio without leaving home. Check user-weight limit, resistance type and assembly.",
        "overseas": false
      },
      {
        "id": "denovo-scale-180",
        "name": "Denovo 180kg Digital Body Weight Scale",
        "sub": "Tracking",
        "visual": "fitness-5",
        "visualLabel": "Digital weighing scale",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/180kg-i314471743-s14077601114.html",
        "attrs": [
          "180kg capacity",
          "LCD display"
        ],
        "note": "A simple bathroom scale for tracking trends. Hard, flat flooring gives the most consistent readings.",
        "overseas": false
      },
      {
        "id": "massage-gun-small",
        "name": "Deep-Tissue Massage Gun, Small",
        "sub": "Recovery",
        "visual": "fitness-3",
        "visualLabel": "Massage gun",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/-i1963290324-s14050326602.html",
        "attrs": [
          "4 heads, adjustable speeds",
          "Rechargeable"
        ],
        "note": "Post-workout muscle recovery in a compact size. Avoid joints and injured areas, and check battery details.",
        "overseas": false
      },
      {
        "id": "resistance-bands-11",
        "name": "SP Dealz 11-Piece Resistance Bands Set",
        "sub": "Strength",
        "visual": "fitness-4",
        "visualLabel": "Resistance bands",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/sp-11-i460166111-s2182414831.html",
        "attrs": [
          "11-piece set with bag",
          "Home and gym training"
        ],
        "note": "A full home workout in a bag. Inspect bands for wear and anchor them only to solid points.",
        "overseas": false
      },
      {
        "id": "kettlebell-10kg",
        "name": "Cast Iron Kettlebell 10kg",
        "sub": "Strength",
        "visual": "fitness-7",
        "visualLabel": "Kettlebells",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/kettlebell-2kg4kg-6kg-8kg10kg-12kg-14kg-16kg18kg-for-home-workout-kettlebell-exericse-kettle-bell-i175388102-s1470991258.html",
        "attrs": [
          "10kg variant, cast iron",
          "Wide smooth handle"
        ],
        "note": "Swings, carries and goblet squats in one tool. This listing has many weights — select 10kg deliberately.",
        "overseas": false
      },
      {
        "id": "skipping-rope-9ft",
        "name": "9ft Anti-Slip Skipping Rope",
        "sub": "Cardio",
        "visual": "fitness-13",
        "visualLabel": "Skipping rope",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/jumping-skipping-rope-for-adults-weight-loss-and-burn-calories-fitness-game-boys-and-girls-gym-training-9ft-anti-slip-i237684207.html",
        "attrs": [
          "9ft PVC cord",
          "Foam handles with bearings"
        ],
        "note": "The cheapest cardio there is, if your ceilings and knees allow. Check rope length against your height.",
        "overseas": false
      }
    ]
  },
  {
    "slug": "auto",
    "name": "Automotive & Motorbikes",
    "tag": "The Cinematic Garage",
    "desc": "Jump starters, inflators, dash cams and mounts — small kit that prevents bad days.",
    "guideTitle": "Small kit that prevents bad days",
    "guide": [
      "The most useful car accessories are unglamorous: a charged jump starter, correct tyre pressure, a dash cam that was recording, and a mount that keeps navigation in sight without blocking the road.",
      "Check vehicle compatibility, power source and what is in the box. Emergency kit should be tested and recharged on a schedule, not discovered flat when you need it."
    ],
    "checks": [
      "Vehicle, engine and phone compatibility",
      "Included cables, cards and mounts",
      "Charging routine for emergency kit"
    ],
    "areas": [
      [
        "Tools & Emergency",
        "Capacity and charge state decide whether it saves the day."
      ],
      [
        "Car Electronics",
        "Plan cable routes before installation."
      ],
      [
        "Interior Accessories",
        "Visibility and airbag paths are not negotiable."
      ],
      [
        "Detailing",
        "Paint-safe materials beat aggressive shortcuts."
      ]
    ],
    "products": [
      {
        "id": "noco-boost-gb40",
        "name": "NOCO Boost GB40 1000A 12V Jump Starter",
        "sub": "Tools & Emergency",
        "visual": "auto-12",
        "visualLabel": "Jump starter",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B015TKUPIC",
        "attrs": [
          "12V",
          "1000A",
          "Lithium",
          "USB-C cable"
        ],
        "note": "A compact lithium jump starter for a flat battery. Confirm it suits your engine size and keep it charged.",
        "overseas": false
      },
      {
        "id": "esr-cryoboost-car-charger",
        "name": "ESR 15W Wireless Car Charger with CryoBoost (HaloLock), Black",
        "sub": "Interior Accessories",
        "visual": "auto-9",
        "visualLabel": "Magnetic phone mount",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B0DHYXZ31J",
        "attrs": [
          "15W magnetic wireless charging",
          "Cooling fan",
          "Vent or dashboard mounting"
        ],
        "note": "A magnetic mount that charges while it holds the phone for navigation, with a fan to keep it cool. Check phone and case compatibility, and what adapter the listing includes.",
        "overseas": false
      },
      {
        "attrs": [
          "150 PSI cordless inflator",
          "Auto shut-off",
          "Digital gauge and LED light"
        ],
        "id": "astroai-l7-inflator",
        "merchant": "global",
        "name": "AstroAI L7 Tire Inflator 150 PSI, Cordless",
        "note": "Cold weather drops tyre pressure; a cordless inflator with auto shut-off fixes it in the driveway. Keep it charged before a trip.",
        "overseas": false,
        "sub": "Tools & Emergency",
        "url": "https://www.amazon.com/dp/B0CS3B7MD8",
        "visual": "x-astroaiinflator",
        "visualLabel": "Cordless tyre inflator with digital gauge"
      },
      {
        "attrs": [
          "27-inch reach",
          "Detachable brush and scraper",
          "No-scratch bristles"
        ],
        "id": "astroai-snow-brush-27",
        "merchant": "global",
        "name": "AstroAI 27-Inch 2-in-1 Detachable Snow Brush and Ice Scraper, Orange",
        "note": "Reach across the windscreen to clear snow and ice without leaning over a wet bonnet. Detaches to store in the boot.",
        "overseas": false,
        "sub": "Tools & Emergency",
        "url": "https://www.amazon.com/dp/B07V37GVY9",
        "visual": "x-snowbrush",
        "visualLabel": "Orange snow brush and ice scraper for a car"
      },
      {
        "attrs": [
          "6V and 12V, 5A charging",
          "AGM and gel battery modes",
          "Charger and maintainer"
        ],
        "id": "noco-genius5",
        "merchant": "global",
        "name": "NOCO GENIUS5 6V/12V 5A Battery Charger",
        "note": "A maintainer for batteries that sit through cold snaps, rather than a jump start after the fact. Confirm your battery type and plug.",
        "overseas": false,
        "sub": "Tools & Emergency",
        "url": "https://www.ebay.com/p/2308427242",
        "visual": "x-nocogenius",
        "visualLabel": "Car battery charger with clamps"
      },
      {
        "id": "chemical-guys-kit",
        "name": "Chemical Guys 16-Piece Arsenal Builder Car Wash Kit HOL169",
        "sub": "Detailing",
        "visual": "x-chemical-guys-kit",
        "visualLabel": "Car wash detailing kit with bucket",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B07PGQTNR6",
        "attrs": [
          "Foam cannon and bucket",
          "Six 16oz chemicals",
          "16-piece kit"
        ],
        "note": "A complete wash kit to get winter road grime and salt off properly. Check hose fittings and chemical sizes.",
        "overseas": false
      },
      {
        "id": "viofo-a229-pro",
        "name": "VIOFO A229 Pro 2CH 4K HDR Dash Cam",
        "sub": "Car Electronics",
        "visual": "x-viofo-a229-pro",
        "visualLabel": "Front and rear dash camera set",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B0CKYFSKNN",
        "attrs": [
          "4K front, 2K rear",
          "STARVIS 2 sensors",
          "GPS and Wi-Fi"
        ],
        "note": "Clear front and rear footage for dark, wet winter driving. Budget for a memory card and check hardwire needs.",
        "overseas": false
      },
      {
        "id": "hulkman-alpha-1000a",
        "name": "HULKMAN Alpha 1000A 37Wh Jump Starter, Ultra Red",
        "sub": "Tools & Emergency",
        "visual": "x-hulkman-alpha-1000a",
        "visualLabel": "Red portable jump starter",
        "merchant": "global",
        "url": "https://www.ebay.com/itm/197588943785",
        "attrs": [
          "1000A peak",
          "37Wh battery",
          "Portable"
        ],
        "note": "Cold mornings kill weak batteries; a compact jump starter belongs in the boot. Check engine size limits and cables included.",
        "overseas": false
      },
      {
        "id": "garmin-dashcam-mini3",
        "name": "Garmin Dash Cam Mini 3 1080p, Renewed",
        "sub": "Car Electronics",
        "visual": "x-garmin-dashcam-mini3",
        "visualLabel": "Ultracompact dash camera",
        "merchant": "global",
        "url": "https://www.ebay.com/itm/306764891142",
        "attrs": [
          "Ultracompact",
          "1080p video",
          "Certified refurbished"
        ],
        "note": "A discreet dash cam that hides behind the mirror. Check memory card, mount and refurbished warranty.",
        "overseas": false
      },
      {
        "id": "bdk-steering-cover",
        "name": "BDK Black Ergo Massage Grip Leather Steering Wheel Cover, Standard Size",
        "sub": "Interior Accessories",
        "visual": "x-bdk-steering-cover",
        "visualLabel": "Black leather steering wheel cover",
        "merchant": "global",
        "url": "https://www.ebay.com/itm/114309899274",
        "attrs": [
          "Leather grip",
          "Cushioned",
          "Standard size"
        ],
        "note": "A cushioned leather layer between your hands and a freezing steering wheel. Measure your wheel diameter first.",
        "overseas": false
      },
      {
        "id": "rearview-mirror-dual-dvr",
        "name": "Rearview Mirror Dual-Channel Car DVR, 1080p",
        "sub": "Car Electronics",
        "visual": "auto-4",
        "visualLabel": "Dash camera",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/hd-1080p-g-tft-32gb-i470813079.html",
        "attrs": [
          "Full HD 1080p listed",
          "4.5-inch TFT display",
          "170-degree lens",
          "Built-in G-sensor"
        ],
        "note": "A mirror-style dash camera that keeps the windscreen clear. Plan the cable route, and check exactly what cameras, card and mounts are in the box before installation day.",
        "overseas": false
      },
      {
        "id": "sogo-single-cylinder-compressor",
        "name": "Sogo Single-Cylinder Car Air Compressor",
        "sub": "Tools & Emergency",
        "visual": "auto-2",
        "visualLabel": "Tyre inflator",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/sogo-single-car-tyre-inflator-air-pump-12v-cars-suv-trucks-i266555759-s1847694745.html",
        "attrs": [
          "Single-cylinder compressor",
          "12V socket powered",
          "Portable trunk size"
        ],
        "note": "A simple 12V compressor for the boot, powered from the car socket when a tyre is low. Test it once at home so an emergency is not the first rehearsal.",
        "overseas": false
      },
      {
        "id": "jump-starter-compressor",
        "name": "Car Jump Starter, Air Compressor and 6000mAh Power Bank",
        "sub": "Tools & Emergency",
        "visual": "x-jumpstarter",
        "visualLabel": "Jump starter compressor",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/car-battery-jump-starter-air-compressor-6000mah-power-bank-x6-i221686815.html",
        "attrs": [
          "Jump starter and compressor",
          "6000mAh power bank, flashlight"
        ],
        "note": "One emergency unit for a flat battery and a low tyre. Confirm engine-size limits and keep it charged.",
        "overseas": false
      },
      {
        "id": "magnetic-phone-holder",
        "name": "Magnetic 360-Degree Car Phone Holder",
        "sub": "Interior Accessories",
        "visual": "auto-20",
        "visualLabel": "Car phone holder",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/360-i745503535-s3494327986.html",
        "attrs": [
          "Magnetic mount",
          "360-degree rotation"
        ],
        "note": "Navigation where you can see it without holding the phone. Check case and dashboard compatibility.",
        "overseas": false
      },
      {
        "id": "tymo-car-vacuum",
        "name": "TYMO Cordless Car Vacuum with Blower",
        "sub": "Interior Accessories",
        "visual": "auto-7",
        "visualLabel": "Car vacuum cleaner",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/tymo-3-in-1-car-mini-vacuum-cleaner-with-blower-wireless-portable-rechargeable-handheld-high-power-suction-vacuum-cleaning-machine-for-home-car-computer-keyboard-cordless-air-blowing-dusting-i488122034-s2295896421.html",
        "attrs": [
          "Cordless, rechargeable",
          "Vacuum and blower attachments"
        ],
        "note": "Crumbs and dust between seats, without a cable. Small vacuums mean small bins — empty it often.",
        "overseas": false
      },
      {
        "id": "maxima-microfiber",
        "name": "Maxima Microfiber Towel 40 x 40cm",
        "sub": "Detailing",
        "visual": "auto-5",
        "visualLabel": "Microfiber towels",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/800-40x40cm-i339732748-s1754845070.html",
        "attrs": [
          "40 x 40cm",
          "Plush microfiber"
        ],
        "note": "Drying and buffing without scratching paint. Wash microfiber separately and skip fabric softener.",
        "overseas": false
      },
      {
        "id": "c6-h4-led",
        "name": "C6 H4 LED Headlight Bulbs, Pair",
        "sub": "Car Electronics",
        "visual": "auto-17",
        "visualLabel": "LED headlight bulbs",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/2-c6-h4-led-i216490278.html",
        "attrs": [
          "H4 fitting, pair",
          "High and low beam, DC 12V"
        ],
        "note": "Brighter headlights if your car takes H4. Confirm fitting, beam pattern and local rules before ordering.",
        "overseas": false
      },
      {
        "id": "socket-toolkit-40",
        "name": "40-Piece Socket Ratchet Toolkit",
        "sub": "Tools & Emergency",
        "visual": "auto-13",
        "visualLabel": "Tool kit",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/40-i423096065.html",
        "attrs": [
          "40-piece socket and ratchet set",
          "Compact storage case"
        ],
        "note": "The boot toolkit for loose bolts and small jobs. Check socket sizes against your car or bike.",
        "overseas": false
      }
    ]
  },
  {
    "slug": "toys",
    "name": "Toys & Hobbies",
    "tag": "A Miniature World",
    "desc": "Building sets, die-cast cars and tactile toys, with age and scale read carefully.",
    "guideTitle": "Age, scale and what is in the box",
    "guide": [
      "Good toy buying is mostly reading: age guidance, piece count, scale, batteries and whether the interesting feature needs an app or another set. Collectors add one more line — packaging condition.",
      "We keep this world tactile: a squeeze cube, a proper building set, hobby-grade RC vehicles with proportional control and real batteries, and die-cast cars in 1:32 scale or larger — famous models with a shelf in mind, not pocket toys. Confirm the exact release, colour and what is in the box before gifting a collector."
    ],
    "checks": [
      "Age guidance and safety notes",
      "Piece count, scale and included parts",
      "Exact release and packaging for collectors"
    ],
    "areas": [
      [
        "Building Sets",
        "Piece count and age tell you the real build time."
      ],
      [
        "Diecast & Models",
        "Scale consistency makes a collection look deliberate. We list 1:32 or larger, famous models only."
      ],
      [
        "Collectibles",
        "Condition notes matter as much as the model."
      ],
      [
        "RC Vehicles",
        "Proportional control, batteries, spares and terrain decide the fun. Hobby grade beats toy grade."
      ]
    ],
    "products": [
      {
        "id": "needoh-nice-cube",
        "name": "Schylling NeeDoh Nice Cube, 2.25 inch",
        "sub": "Collectibles",
        "visual": "x-needoh",
        "visualLabel": "Squishy cube toy",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B0DQNQ1ZVZ",
        "attrs": [
          "2.25-inch cube",
          "Squeeze toy"
        ],
        "note": "A firm sensory squeeze cube for a desk or school bag. Read the age guidance and care notes on the listing.",
        "overseas": false
      },
      {
        "id": "lego-75421",
        "name": "LEGO Star Wars SMART Play: Darth Vader's TIE Fighter 75421",
        "sub": "Building Sets",
        "visual": "toys-3",
        "visualLabel": "Building blocks",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B0FMYWXY7S",
        "attrs": [
          "473 pieces",
          "SMART Brick",
          "Ages 8+"
        ],
        "note": "A 473-piece starfighter build with an interactive brick. Check what the smart features need before gifting it.",
        "overseas": false
      },
      {
        "attrs": [
          "253 pieces",
          "Ages 9 and up",
          "Botanicals collection"
        ],
        "id": "lego-botanicals-11506",
        "merchant": "global",
        "name": "LEGO Botanicals Rocking Plants 11506",
        "note": "A cheerful indoor build for the holidays that ends up on a shelf, not in a drawer. Check the age guidance and piece count.",
        "overseas": false,
        "sub": "Building Sets",
        "url": "https://www.amazon.com/dp/B0G2SZQS1C",
        "visual": "x-legoplants",
        "visualLabel": "Building-brick potted plants"
      },
      {
        "attrs": [
          "32 magnetic tiles",
          "Ages 3 and up",
          "Classic colours"
        ],
        "id": "magnatiles-classic-32",
        "merchant": "global",
        "name": "MAGNA-TILES Classic 32-Piece Magnetic Set",
        "note": "Magnetic tiles that keep younger builders busy indoors all winter. Start here and add sets later — they all connect.",
        "overseas": false,
        "sub": "Building Sets",
        "url": "https://www.amazon.com/dp/B000CBSNKQ",
        "visual": "x-magnatiles",
        "visualLabel": "Colourful magnetic building tiles house"
      },
      {
        "attrs": [
          "1,517 pieces",
          "Snow-topped winter lodge",
          "Icons Winter Village collection"
        ],
        "id": "lego-alpine-lodge-10325",
        "merchant": "global",
        "name": "LEGO Icons Alpine Lodge 10325, Winter Village",
        "note": "A centrepiece winter build for older builders and collectors. Check the listing condition and whether the box is sealed.",
        "overseas": false,
        "sub": "Building Sets",
        "url": "https://www.ebay.com/p/24064772847?iid=176705626312",
        "visual": "x-legoalpine",
        "visualLabel": "Building-brick alpine lodge in snow"
      },
      {
        "id": "lego-poinsettia-10370",
        "name": "LEGO Icons Poinsettia 10370",
        "sub": "Building Sets",
        "visual": "x-lego-poinsettia-10370",
        "visualLabel": "Brick-built red poinsettia plant",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B0CYM2Y154",
        "attrs": [
          "608 pieces",
          "Festive poinsettia",
          "Adult building set"
        ],
        "note": "A festive poinsettia build that becomes winter decor, no watering needed. Check piece count and age guidance.",
        "overseas": false
      },
      {
        "id": "flip-7-card-game",
        "name": "USAOPOLY Flip 7 Card Game",
        "sub": "Collectibles",
        "visual": "x-flip-7-card-game",
        "visualLabel": "Colourful family card game",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B0DWGVM7RY",
        "attrs": [
          "Press-your-luck cards",
          "3 or more players",
          "Ages 8+"
        ],
        "note": "The fast family card game everyone is playing indoors this winter. Check player count for your group.",
        "overseas": false
      },
      {
        "id": "pokemon-30th-etb",
        "name": "Pokemon TCG 30th Celebration Elite Trainer Box, New and Sealed",
        "sub": "Collectibles",
        "visual": "x-pokemon-30th-etb",
        "visualLabel": "Sealed trading card elite trainer box",
        "merchant": "global",
        "url": "https://www.ebay.com/itm/398432775077",
        "attrs": [
          "Sealed box",
          "9 packs",
          "Sleeves, dice and promo"
        ],
        "note": "A sealed celebration box for collectors and holiday gifting. Check seal photos and exact contents on the listing.",
        "overseas": false
      },
      {
        "id": "maisto-mustang-mach1-118",
        "name": "Maisto 1970 Ford Mustang Mach 1, Blue, 1:18 Diecast Special Edition",
        "sub": "Diecast & Models",
        "visual": "x-maisto-mustang-mach1-118",
        "visualLabel": "Blue 1:18 diecast muscle car",
        "merchant": "global",
        "url": "https://www.ebay.com/itm/920051851107",
        "attrs": [
          "1:18 scale diecast",
          "Special Edition",
          "New listing"
        ],
        "note": "A big 1:18 Mach 1 with real shelf presence, well above small-scale models. Check box condition in the photos.",
        "overseas": false
      },
      {
        "id": "traxxas-slash-4x4-vxl",
        "name": "Traxxas Slash 4x4 VXL Fox Edition 1/10 RTR TRX68086-4F",
        "sub": "RC Vehicles",
        "visual": "x-traxxas-slash-4x4-vxl",
        "visualLabel": "1/10 4WD RC short course truck",
        "merchant": "global",
        "url": "https://www.ebay.com/p/4031083275",
        "attrs": [
          "1/10 4WD",
          "Brushless VXL",
          "Ready to run"
        ],
        "note": "A brushless 4x4 short-course truck for serious RC weekends. Check battery and charger, which are often separate.",
        "overseas": false
      },
      {
        "id": "hb-toys-apex4-rc-crawler",
        "name": "HB Toys Apex4 1:16 4x4 Hobby-Grade RC Rock Crawler",
        "sub": "RC Vehicles",
        "visual": "toys-rc-apex4",
        "visualLabel": "RC rock crawler",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/hb-toys-apex4-116-4x4-hobby-grade-rc-rock-crawler-rtr-4x4-74v-i1981439381.html",
        "attrs": [
          "1:16 scale, 4WD",
          "Full proportional control",
          "7.4V Li-ion battery",
          "LED lights, ready to run"
        ],
        "note": "A proper hobby-grade crawler rather than a toy car: proportional steering and throttle, a hard scale body and the low-speed control climbing actually needs. Confirm battery, charger and spares on the listing.",
        "overseas": false
      },
      {
        "id": "rc-drift-118-36kmh",
        "name": "1:18 4WD RC Racing and Drift Car, 36 km/h",
        "sub": "RC Vehicles",
        "visual": "toys-rc-drift118",
        "visualLabel": "RC drift car",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/118-24ghz-4wd-36kmh-74v-1200mah-i1966893178.html",
        "attrs": [
          "1:18 scale, 4WD",
          "2.4GHz remote",
          "36 km/h listed speed",
          "7.4V 1200mAh Li-ion battery"
        ],
        "note": "A fast 4WD drift car with a steering servo and differentials, built for smooth floors and open tarmac. Speed claims belong to the listing — check tyres, battery and included charger before ordering.",
        "overseas": false
      },
      {
        "id": "rc-racing-118-30kmh",
        "name": "1:18 4WD High-Speed RC Racing Car, 30 km/h",
        "sub": "RC Vehicles",
        "visual": "toys-rc-truck118",
        "visualLabel": "RC off-road racer",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/24-4wd-118-30-h-rc-i355309332.html",
        "attrs": [
          "1:18 scale, 4WD",
          "2.4GHz remote",
          "30 km/h listed speed",
          "Independent suspension"
        ],
        "note": "An off-road 4WD racer with independent suspension for rough ground. The listing sends a random colour, so buy it for the chassis, not the paint.",
        "overseas": false
      },
      {
        "id": "planet-t-drift-s923",
        "name": "Planet T Drift Car 4WD (S923)",
        "sub": "RC Vehicles",
        "visual": "toys-rc-planet-drift",
        "visualLabel": "RC drift car",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/planet-t-drift-car-4wd-i1980009840.html",
        "attrs": [
          "4WD, 2.4GHz",
          "Drift and racing wheel sets",
          "7.4V battery pack",
          "Four light bars"
        ],
        "note": "A drift car that arrives with both drift and racing wheels, so one chassis covers the hall floor and the street. Check what battery and charger are included.",
        "overseas": false
      },
      {
        "id": "rc-climbing-112-track",
        "name": "1:12 Off-Road Climbing RC Car with Track Wheels",
        "sub": "RC Vehicles",
        "visual": "toys-rc-track112",
        "visualLabel": "RC climbing truck",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/off-road-climbing-rc-car-112-24g-4wd-track-wheels-2-in-1-radio-transmitter-remote-control-vehicle-toy-for-kids-gift-1111-mega-sale-deal-i431988956.html",
        "attrs": [
          "1:12 scale, 4WD",
          "Track wheels",
          "2.4GHz transmitter",
          "Metal suspension listed"
        ],
        "note": "A larger 1:12 climber on track-style wheels, made for obstacles rather than speed runs. Confirm the battery, charging time and exact wheel set on the listing.",
        "overseas": false
      },
      {
        "id": "rc-6wd-truck-24",
        "name": "6WD Large Off-Road RC Truck, 24-Inch",
        "sub": "RC Vehicles",
        "visual": "toys-rc-6wd",
        "visualLabel": "Six-wheel RC truck",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/6wd-24-rc-i1953463162.html",
        "attrs": [
          "Six-wheel drive",
          "24-inch body listed",
          "Shock suspension",
          "Remote, battery and USB cable listed"
        ],
        "note": "Six driven wheels and a big 24-inch body for gardens, gravel and slow heavy climbing. Measure where it will live — this one does not hide in a drawer.",
        "overseas": false
      },
      {
        "id": "rc-military-jeep-110",
        "name": "1:10 Alloy Military 4x4 Jeep RC",
        "sub": "RC Vehicles",
        "visual": "toys-rc-military110",
        "visualLabel": "Military jeep RC",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/110-4x4-rc-24ghz-i1983974392.html",
        "attrs": [
          "1:10 scale alloy body",
          "4x4, 2.4GHz",
          "Light and sound",
          "Openable hood listed"
        ],
        "note": "A large 1:10 alloy military jeep for people who want the model as much as the driving. Check battery, remote and included accessories on the listing.",
        "overseas": false
      },
      {
        "id": "diecast-prado-lc250-124",
        "name": "Toyota Land Cruiser Prado LC250 1:24 Diecast",
        "sub": "Diecast & Models",
        "visual": "toys-dc-prado",
        "visualLabel": "Land Cruiser Prado diecast",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/124-toyota-land-cruiser-prado-lc250-premium-diecast-model-car-alloy-suv-with-acrylic-display-box-openable-doors-rubber-tires-collectors-edition-i938637050.html",
        "attrs": [
          "1:24 scale alloy",
          "Openable front doors",
          "Rubber tyres",
          "Acrylic display box"
        ],
        "note": "The new-shape Prado in shelf size, with a display box included. A 1:24 SUV has real presence — measure the shelf before it joins the collection.",
        "overseas": false
      },
      {
        "id": "diecast-land-cruiser-v8-124",
        "name": "Toyota Land Cruiser V8 1:24 Diecast",
        "sub": "Diecast & Models",
        "visual": "toys-dc-lcv8",
        "visualLabel": "Land Cruiser diecast",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/v8-124-9-i438716194.html",
        "attrs": [
          "1:24 scale, about 9 inches",
          "Doors, hood and tail open",
          "Pull-back action",
          "Lights and sound"
        ],
        "note": "The V8 Land Cruiser everyone recognises, with opening panels all round. Confirm colour and battery details on the listing.",
        "overseas": false
      },
      {
        "id": "diecast-g63-amg-124",
        "name": "Mercedes-Benz G63 AMG 1:24 Diecast",
        "sub": "Diecast & Models",
        "visual": "toys-dc-g63",
        "visualLabel": "G63 AMG diecast",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/124-mercedes-benz-g63-amg-diecast-model-car-alloy-metal-suv-pull-back-toy-car-with-lights-sound-opening-doors-hood-trunk-diecast-car-toy-car-model-car-collectible-car-simulation-car-racing-car-kids-toy-gift-boys-gift-toyzruspk-i914963383.html",
        "attrs": [
          "1:24 scale zinc alloy",
          "Opening doors, hood and trunk",
          "Pull-back action",
          "Lights and engine sound"
        ],
        "note": "A G-Wagon with the boxy silhouette intact and every panel opening. Keep the scale consistent and it sits properly beside the Land Cruisers.",
        "overseas": false
      },
      {
        "id": "diecast-shelby-gt500-124",
        "name": "Ford Mustang Shelby GT500 1:24 Diecast by Maisto",
        "sub": "Diecast & Models",
        "visual": "toys-dc-shelby",
        "visualLabel": "Mustang Shelby diecast",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/gt500-124-i613007979.html",
        "attrs": [
          "1:24 scale",
          "Maisto",
          "Orange with black stripes"
        ],
        "note": "A branded Maisto Shelby GT500 in the colour that does the talking. Collectors should confirm box condition on the listing.",
        "overseas": false
      },
      {
        "id": "diecast-porsche-918-124",
        "name": "Porsche 918 Spyder Weissach 1:24 Diecast by Bburago",
        "sub": "Diecast & Models",
        "visual": "toys-dc-918",
        "visualLabel": "Porsche 918 diecast",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/porsche-918-spyder-weissach-3-white-124-diecast-model-car-by-bburago-i261055833.html",
        "attrs": [
          "1:24 scale",
          "Bburago",
          "Opening doors",
          "Rubber tyres"
        ],
        "note": "The Weissach 918 in white and red — a hypercar shelf piece from a known model maker. Check packaging condition if it is a gift.",
        "overseas": false
      },
      {
        "id": "diecast-porsche-gt2rs-124",
        "name": "Porsche 911 GT2 RS 1:24 Diecast by Maisto",
        "sub": "Diecast & Models",
        "visual": "toys-dc-gt2rs",
        "visualLabel": "Porsche 911 GT2 RS diecast",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/porsche-911-gt2-rs-yellow-with-carbon-hood-and-gold-wheels-special-edition-124-diecast-model-car-by-maisto-i221502895.html",
        "attrs": [
          "1:24 scale die-cast metal",
          "Maisto Special Edition",
          "Yellow, carbon hood, gold wheels"
        ],
        "note": "The GT2 RS in yellow with the carbon hood — the 911 most collections are built around. Confirm the exact edition on the listing.",
        "overseas": false
      },
      {
        "id": "diecast-porsche-taycan-124",
        "name": "Porsche Taycan Turbo S 1:24 Diecast by Bburago",
        "sub": "Diecast & Models",
        "visual": "toys-dc-taycan",
        "visualLabel": "Porsche Taycan diecast",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/porsche-taycan-turbo-s-124-diecast-model-car-by-bburago-i488001911.html",
        "attrs": [
          "1:24 scale",
          "Bburago",
          "Colour options on the listing"
        ],
        "note": "Porsche’s electric flagship in the same 1:24 line as the 911 and 918, so the trio displays as one set. Choose the colour variant carefully.",
        "overseas": false
      },
      {
        "id": "diecast-lamborghini-revuelto-124",
        "name": "Lamborghini Revuelto 1:24 Diecast",
        "sub": "Diecast & Models",
        "visual": "toys-dc-revuelto",
        "visualLabel": "Lamborghini Revuelto diecast",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/lamborghini-revuelto-124-i895296554.html",
        "attrs": [
          "1:24 scale zinc alloy",
          "Opening scissor doors",
          "Pull-back, lights and sound",
          "Display box listed"
        ],
        "note": "The Revuelto with working scissor doors — the detail everyone opens first. Confirm colour and box on the listing.",
        "overseas": false
      },
      {
        "id": "diecast-supra-mk5-124",
        "name": "Toyota Supra MK5 GR 1:24 Diecast by Maisto",
        "sub": "Diecast & Models",
        "visual": "toys-dc-supra",
        "visualLabel": "Toyota Supra diecast",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/maisto-toyota-supra-mk5-gr-red-124-diecast-model-car-collectible-sports-car-i889629659.html",
        "attrs": [
          "1:24 scale",
          "Maisto",
          "Red, opening doors",
          "Detailed interior listed"
        ],
        "note": "A red MK5 GR Supra from Maisto, in proper 1:24 rather than pocket scale. Check box condition for a collector gift.",
        "overseas": false
      },
      {
        "id": "diecast-bugatti-tourbillon-124",
        "name": "Bugatti Tourbillon 1:24 Diecast",
        "sub": "Diecast & Models",
        "visual": "toys-dc-tourbillon",
        "visualLabel": "Bugatti Tourbillon diecast",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/124-i1986340887.html",
        "attrs": [
          "1:24 scale die-cast metal",
          "Pull-back action",
          "Lights and sound"
        ],
        "note": "Bugatti’s Tourbillon hypercar in shelf scale. Colour is a variant choice on the listing — pick it deliberately.",
        "overseas": false
      },
      {
        "id": "diecast-corolla-altis-132",
        "name": "Toyota Corolla Altis Grande 1:32 Diecast",
        "sub": "Diecast & Models",
        "visual": "toys-dc-corolla",
        "visualLabel": "Toyota Corolla diecast",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/6-i1983127597.html",
        "attrs": [
          "1:32 scale",
          "Zinc alloy and ABS",
          "About 15.5cm long",
          "White"
        ],
        "note": "The Corolla Grande from Pakistan’s own roads, in 1:32. A familiar car makes a better gift than another supercar for many collectors.",
        "overseas": false
      },
      {
        "id": "diecast-bmw-m3-e30-124",
        "name": "BMW M3 E30 1:24 Diecast",
        "sub": "Diecast & Models",
        "visual": "toys-dc-m3e30",
        "visualLabel": "BMW M3 E30 diecast",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/124-bmw-m3-e30-supercar-alloy-diecast-car-racing-model-sound-and-light-pull-back-i894523072.html",
        "attrs": [
          "1:24 scale, about 19cm",
          "Openable doors, hood and trunk",
          "Pull-back, sound and LED",
          "Rubber tyres"
        ],
        "note": "The original M3, boxy arches and all, with opening panels. A classic that earns its shelf space beside the modern cars.",
        "overseas": false
      }
    ]
  },
  {
    "slug": "sports",
    "name": "Sports & Outdoors",
    "tag": "Out There, Properly Equipped",
    "desc": "Bottles, mats and dumbbells sized to the week you actually live.",
    "guideTitle": "Kit sized to the routine",
    "guide": [
      "Outdoor and training kit should match the week you actually live: the bottle you will carry, the mat that fits the floor, the dumbbells in weights you will progress through.",
      "Weight, dimensions and single-versus-pair details are where online sports orders go wrong. Read them slowly; they are short."
    ],
    "checks": [
      "Weight, dimensions and capacity",
      "Single item versus pair or set",
      "Materials and care for daily use"
    ],
    "areas": [
      [
        "Adventure Gear",
        "Capacity you will carry beats capacity you admire."
      ],
      [
        "Strength",
        "Progress in small steps; confirm pairs."
      ],
      [
        "Yoga & Mobility",
        "Thickness trades comfort against balance."
      ],
      [
        "Camping",
        "Packed size and weather rating come first."
      ]
    ],
    "products": [
      {
        "id": "owala-freesip-24",
        "name": "Owala FreeSip 24 oz Water Bottle",
        "sub": "Adventure Gear",
        "visual": "fitness-6",
        "visualLabel": "Insulated bottle",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B0C59BYVTQ",
        "attrs": [
          "24 oz",
          "Stainless steel",
          "Straw and spout lid"
        ],
        "note": "An insulated bottle you can sip through a straw or spout. Check cup-holder fit if it will live in a car.",
        "overseas": false
      },
      {
        "id": "stanley-quencher-40",
        "name": "Stanley Quencher H2.0 40 oz Tumbler",
        "sub": "Adventure Gear",
        "visual": "x-tumbler",
        "visualLabel": "Insulated tumbler",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B0DCDQ1RFV",
        "attrs": [
          "40 oz",
          "Insulated steel",
          "Handle and straw"
        ],
        "note": "A large handled tumbler for long drives and desk days. Forty ounces is heavy when full — size it to your routine.",
        "overseas": false
      },
      {
        "attrs": [
          "Magnetic split design",
          "10,000mAh, USB-C charging",
          "4 heat levels"
        ],
        "id": "ocoopa-ut2s-hand-warmers",
        "merchant": "global",
        "name": "OCOOPA UT2s MagTwins Rechargeable Hand Warmers, 2-Pack",
        "note": "Two rechargeable warmers, one for each pocket, for sidelines and cold walks. Check run time at the heat level you will actually use.",
        "overseas": false,
        "sub": "Adventure Gear",
        "url": "https://www.amazon.com/dp/B0B7XJ2H9X",
        "visual": "x-ocoopa",
        "visualLabel": "Two rechargeable pocket hand warmers"
      },
      {
        "attrs": [
          "Air-activated heat",
          "Up to 10 hours per pair",
          "Odorless"
        ],
        "id": "hothands-40-pair",
        "merchant": "global",
        "name": "HotHands Hand Warmers, 40 Pair",
        "note": "Disposable warmers to keep in the car, kit bag and coat pockets all season. Check the expiry date on the box.",
        "overseas": false,
        "sub": "Adventure Gear",
        "url": "https://www.amazon.com/dp/B0007ZF4OA",
        "visual": "x-hothands",
        "visualLabel": "Air-activated hand warmer packets"
      },
      {
        "attrs": [
          "Merino wool blend",
          "Mid-calf crew height",
          "Cushioned sole"
        ],
        "id": "smartwool-hike-socks",
        "merchant": "global",
        "name": "Smartwool Women's Hike Merino Wool Crew Socks, 2-Pack, Size M",
        "note": "Merino hiking socks that stay warm even when damp — the cheapest winter upgrade for boots you already own. Check the size chart.",
        "overseas": false,
        "sub": "Adventure Gear",
        "url": "https://www.ebay.com/itm/396415359269",
        "visual": "x-smartwool",
        "visualLabel": "Merino wool hiking crew socks"
      },
      {
        "id": "yeti-rambler-20",
        "name": "YETI Rambler 20 oz Tumbler, Stainless Steel with Lid",
        "sub": "Adventure Gear",
        "visual": "x-yeti-rambler-20",
        "visualLabel": "Stainless insulated tumbler with lid",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B00JP9AJC6",
        "attrs": [
          "Vacuum insulated",
          "20 oz",
          "Stainless steel"
        ],
        "note": "Tea and coffee that stay hot on cold commutes and sidelines. Check lid type and cup-holder fit.",
        "overseas": false
      },
      {
        "id": "manduka-x-mat",
        "name": "Manduka X Yoga Mat, 71-Inch, 5mm",
        "sub": "Yoga & Mobility",
        "visual": "x-manduka-x-mat",
        "visualLabel": "Rolled yoga mat",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B01N6YGKBF",
        "attrs": [
          "71 x 24 inches",
          "5mm cushion",
          "Durable surface"
        ],
        "note": "A longer, cushioned mat for indoor winter practice and mobility work. Check weight if you carry it to class.",
        "overseas": false
      },
      {
        "id": "north-face-nuptse-1996",
        "name": "The North Face 1996 Retro Nuptse Puffer Jacket, Black, 700 Fill",
        "sub": "Adventure Gear",
        "visual": "x-north-face-nuptse-1996",
        "visualLabel": "Black retro down puffer jacket",
        "merchant": "global",
        "url": "https://www.ebay.com/itm/820165083964",
        "attrs": [
          "700-fill down",
          "Retro puffer",
          "Black"
        ],
        "note": "The famous 700-fill retro puffer for proper cold. Confirm size, authenticity notes and condition on the listing.",
        "overseas": false
      },
      {
        "id": "coleman-533-stove",
        "name": "Coleman Dual Fuel 533 Sportster 1-Burner Stove",
        "sub": "Camping",
        "visual": "x-coleman-533-stove",
        "visualLabel": "Portable single burner camping stove",
        "merchant": "global",
        "url": "https://www.ebay.com/itm/397801842550",
        "attrs": [
          "Dual fuel",
          "Portable",
          "Single burner"
        ],
        "note": "A liquid-fuel stove that keeps working when gas canisters sulk in the cold. Check fuel availability and condition.",
        "overseas": false
      },
      {
        "id": "electric-heated-gloves",
        "name": "Winter Electric Heated Gloves, Touchscreen",
        "sub": "Adventure Gear",
        "visual": "x-electric-heated-gloves",
        "visualLabel": "Black electric heated winter gloves",
        "merchant": "global",
        "url": "https://www.ebay.com/itm/920050848752",
        "attrs": [
          "Electric heating",
          "Touchscreen fingers",
          "Battery options"
        ],
        "note": "Heated gloves for rides, walks and cold sidelines, with phone-friendly fingertips. Check battery type, size and runtime on the listing.",
        "overseas": false
      },
      {
        "id": "snk-dumbbells",
        "name": "SNK Fitness Premium Dumbbells, Single and Pair Options",
        "sub": "Strength",
        "visual": "fitness-1",
        "visualLabel": "Dumbbells",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/snk-fitness-premium-dumbbells-set-1kg-to-20kg-rubber-coated-anti-slip-metal-handle-home-gym-workout-fitness-equipment-1kg-2kg-3kg-4kg-5kg-6kg-7kg-8kg-10kg-dumbbells-for-exercise-professional-dumbbells-for-the-perfect-workout-for-men-women-i941928392.html",
        "attrs": [
          "Rubber-coated",
          "Anti-slip metal handle",
          "Single or pair options by weight"
        ],
        "note": "Rubber-coated dumbbells in a wide weight range. Confirm whether the option you pick is a single dumbbell or a pair.",
        "overseas": false
      },
      {
        "id": "liveup-nbr-mat",
        "name": "LiveUp NBR Exercise Mat LS3257",
        "sub": "Yoga & Mobility",
        "visual": "fitness-2",
        "visualLabel": "Exercise mat",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/nbr-ls3257-nbr-189x60x12-i100645439.html",
        "attrs": [
          "Nitrile rubber (NBR)",
          "1.2cm thickness listed",
          "Confirm finished length on the listing"
        ],
        "note": "A thick exercise mat for floor work. Thickness helps knees and elbows; balance work may prefer something firmer. Confirm the finished dimensions on the listing before ordering.",
        "overseas": false
      },
      {
        "id": "nylon-travel-backpack",
        "name": "Water-Resistant Nylon Travel Backpack",
        "sub": "Adventure Gear",
        "visual": "sports-5",
        "visualLabel": "Travel backpack",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/-i422006207-s14020866918.html",
        "attrs": [
          "Water-resistant nylon",
          "Padded laptop compartment"
        ],
        "note": "A daily and travel backpack with organised pockets. Water-resistant is not waterproof in heavy rain.",
        "overseas": false
      },
      {
        "id": "jd-cricket-bat",
        "name": "JD Sports Tape-Ball Cricket Bat",
        "sub": "Adventure Gear",
        "visual": "sports-4",
        "visualLabel": "Cricket bat",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/jd-i260291670-s2303298664.html",
        "attrs": [
          "Tape-ball bat",
          "35 x 4.5 inches"
        ],
        "note": "A street and ground tape-ball bat. Check weight and handle grip; tape-ball bats are not hard-ball bats.",
        "overseas": false
      },
      {
        "id": "wall-pull-up-bar",
        "name": "Wall-Mount Pull-Up Bar, 6 Grips",
        "sub": "Strength",
        "visual": "fitness-9",
        "visualLabel": "Pull-up bar",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/-i160950026-s2407838457.html",
        "attrs": [
          "Wall-mount steel",
          "6 grip positions"
        ],
        "note": "Pull-ups and hanging core work at home. It must anchor into solid masonry, never a hollow partition.",
        "overseas": false
      },
      {
        "id": "factor-foam-roller",
        "name": "Factor Sports Foam Massage Roller 15 x 34cm",
        "sub": "Yoga & Mobility",
        "visual": "fitness-14",
        "visualLabel": "Foam roller",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/factor-sports-massage-roller-and-foam-exercise-for-muscle-relaxation-and-back-pain-treatment-roller-in-15x34cm-size-i214319716-s1860799379.html",
        "attrs": [
          "15 x 34cm",
          "High-density foam"
        ],
        "note": "Mobility and recovery work for legs and back. Roll muscles, not joints or the lower spine.",
        "overseas": false
      },
      {
        "id": "badminton-racket-pair",
        "name": "Adult Badminton Racket Pair",
        "sub": "Adventure Gear",
        "visual": "sports-20",
        "visualLabel": "Badminton rackets",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/-i449978919-s2142476845.html#auto_collect#1$auto_collect$;singlePromotionId:50000086418099;singleToolCode:promPrice;voucherPricePlugin:1;buyerId:0;utdId:wp5TJwIabHP0wCAWd9sTZMAC18;newBuyer:true;timestamp:1795203792272;isPreHeat:false;itemType:0;searchDisctDet:[{\"businessId\":100101,\"discountValue\":13600,\"endTime\":1795287599000,\"featureMap\":{\"lzd_BIZ_SOURCE\":\"vulcan\",\"lzd_isBudgetEnoughCalc\":\"1\"},\"newUserVoucher\":false,\"param\":{\"algo\":false,\"dT\":2,\"dV\":8},\"toolCode\":\"categoryCoupon\",\"voucherChannelId\":524288,\"voucherId\":50000090985013}]&ratingscore=4.497549019607843&request_id=8ff07113ab87ce947146987b7e67b925&review=408&sale=2086&search=1&source=search&spm=_removed_&stock=1",
        "attrs": [
          "Pair of adult rackets",
          "Shuttlecocks not stated"
        ],
        "note": "Two rackets for park and court games. The box states rackets only, so add shuttlecocks separately.",
        "overseas": false
      },
      {
        "id": "usb-headlamp",
        "name": "Five-Core USB Rechargeable Headlamp",
        "sub": "Camping",
        "visual": "sports-25",
        "visualLabel": "LED headlamp",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/usb-i492406767.html",
        "attrs": [
          "Five-core LED",
          "USB rechargeable"
        ],
        "note": "Hands-free light for camping, walks and power cuts. Check battery life and charging cable on the listing.",
        "overseas": false
      }
    ]
  },
  {
    "slug": "groceries",
    "name": "Groceries & Essentials",
    "tag": "Everyday, Elevated",
    "desc": "Pantry staples, snacks and essentials, bought by weight and habit.",
    "guideTitle": "Buy essentials by weight and habit",
    "guide": [
      "Groceries reward arithmetic: grams, pack count and how fast your household actually uses something. A familiar masala, a larger soap bar and snacks in sensible packs beat a cupboard of experiments.",
      "For food, read ingredients, allergens and pack size on the listing. For essentials, compare weight before brand loyalty takes over."
    ],
    "checks": [
      "Pack size, weight and count",
      "Ingredients and allergens for food",
      "Storage and household usage rate"
    ],
    "areas": [
      [
        "Pantry",
        "Familiar staples in the right size prevent waste."
      ],
      [
        "Snacks",
        "Small variety packs first, big boxes later."
      ],
      [
        "Personal Essentials",
        "Compare by weight, not by wrapper."
      ],
      [
        "Household",
        "Usage rate decides whether a bundle is value."
      ]
    ],
    "products": [
      {
        "id": "liquid-iv-firecracker-16",
        "name": "Liquid I.V. Hydration Multiplier, Popsicle Firecracker, 16 Sticks",
        "sub": "Pantry",
        "visual": "x-electrolyte",
        "visualLabel": "Electrolyte drink mix",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B0CHN5D13P",
        "attrs": [
          "16 single-serving sticks",
          "Electrolyte drink mix",
          "Popsicle Firecracker flavour"
        ],
        "note": "Single-serving electrolyte sticks for a gym bag, a long drive or a hot afternoon. Read the sugar, sodium and ingredient information on the listing before making it a daily habit.",
        "overseas": false
      },
      {
        "id": "chomps-original-beef-10",
        "name": "Chomps Original Beef Sticks, 10-Pack",
        "sub": "Snacks",
        "visual": "x-beefsticks",
        "visualLabel": "Beef sticks",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B07D3NS8NW",
        "attrs": [
          "Ten individually wrapped sticks",
          "Grass-fed beef",
          "Shelf-stable"
        ],
        "note": "Individually wrapped beef sticks for a desk drawer, gym bag or long drive. Read the ingredients and dietary information on the listing before stocking up.",
        "overseas": false
      },
      {
        "attrs": [
          "50 single-serve packets",
          "Milk chocolate flavour",
          "Made with real cocoa and milk"
        ],
        "id": "swiss-miss-cocoa-50",
        "merchant": "global",
        "name": "Swiss Miss Milk Chocolate Hot Cocoa Mix, 1.38 oz, 50-Count",
        "note": "A pantry box of hot cocoa for the whole cold season, one packet at a time. Check the best-by date and allergen notes.",
        "overseas": false,
        "sub": "Pantry",
        "url": "https://www.amazon.com/dp/B07HFKB7D6",
        "visual": "x-hotcocoa",
        "visualLabel": "Mug of hot cocoa with marshmallows"
      },
      {
        "attrs": [
          "Assorted melting-centre truffles",
          "15.2 oz bag",
          "Individually wrapped"
        ],
        "id": "lindt-lindor-assorted",
        "merchant": "global",
        "name": "Lindt LINDOR Assorted Chocolate Truffles, 15.2 oz Bag",
        "note": "Holiday chocolates for guests, stockings and the office desk. Order with cool weather in your favour and check allergens.",
        "overseas": false,
        "sub": "Snacks",
        "url": "https://www.amazon.com/dp/B00UXI3PEM",
        "visual": "x-lindor",
        "visualLabel": "Wrapped chocolate truffles"
      },
      {
        "attrs": [
          "24 chocolates",
          "Hazelnut, almond and coconut varieties",
          "Gift box packaging"
        ],
        "id": "ferrero-rocher-24",
        "merchant": "global",
        "name": "Ferrero Rocher Chocolate Collection Gift Box, 24 Count",
        "note": "The classic gold-wrapped gift box for winter visits and thank-yous. Check the best-by date on the listing before ordering.",
        "overseas": false,
        "sub": "Snacks",
        "url": "https://www.ebay.com/p/2119145568?iid=167858399970",
        "visual": "x-ferrero",
        "visualLabel": "Gold-wrapped chocolates in a gift box"
      },
      {
        "id": "ghirardelli-peppermint-bark",
        "name": "GHIRARDELLI Peppermint Bark SQUARES Assortment Holiday Gift Box 24.7 oz",
        "sub": "Snacks",
        "visual": "x-ghirardelli-peppermint-bark",
        "visualLabel": "Peppermint bark chocolate gift box",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B0D79SV8P4",
        "attrs": [
          "Peppermint bark squares",
          "Holiday gift box",
          "24.7 oz"
        ],
        "note": "Peppermint bark in a gift-ready holiday box. Check expiry and warm-weather shipping notes.",
        "overseas": false
      },
      {
        "id": "tide-odor-defense-63",
        "name": "Tide Odor Defense + Oxi Laundry Detergent Pacs, Original, 63 Count",
        "sub": "Household",
        "visual": "x-tide-odor-defense-63",
        "visualLabel": "Laundry detergent pacs tub",
        "merchant": "global",
        "url": "https://www.amazon.com/dp/B0B1VVM7WF",
        "attrs": [
          "63 pacs",
          "Odor defense + Oxi",
          "HE compatible"
        ],
        "note": "Pre-measured pacs for heavy winter laundry loads. Keep away from children and check machine compatibility.",
        "overseas": false
      },
      {
        "id": "kinder-bueno-10",
        "name": "Kinder Bueno Milk Chocolate Wafer Bar, 10 Count",
        "sub": "Snacks",
        "visual": "x-kinder-bueno-10",
        "visualLabel": "Milk chocolate hazelnut wafer bars",
        "merchant": "global",
        "url": "https://www.ebay.com/itm/407263008661",
        "attrs": [
          "Hazelnut wafer",
          "10 count",
          "New listing"
        ],
        "note": "Crisp hazelnut wafers for winter tea and gifting. Check expiry date on the listing before ordering.",
        "overseas": false
      },
      {
        "id": "starbucks-peppermint-mocha-kcup",
        "name": "Starbucks Peppermint Mocha K-Cup Pods, 60-Pack",
        "sub": "Pantry",
        "visual": "x-starbucks-peppermint-mocha-kcup",
        "visualLabel": "Peppermint mocha coffee pods box",
        "merchant": "global",
        "url": "https://www.ebay.com/itm/197430721873",
        "attrs": [
          "Peppermint mocha",
          "60 pods",
          "K-Cup compatible"
        ],
        "note": "Holiday peppermint mocha at home, one pod at a time. Check expiry and machine compatibility.",
        "overseas": false
      },
      {
        "id": "crest-3d-white-stain-eraser",
        "name": "Crest 3D White Stain Eraser Toothpaste, Polishing Mint, 2.7 oz",
        "sub": "Personal Essentials",
        "visual": "x-crest-3d-white-stain-eraser",
        "visualLabel": "Whitening toothpaste tube",
        "merchant": "global",
        "url": "https://www.ebay.com/itm/406745310522",
        "attrs": [
          "Fluoride whitening",
          "Polishing mint",
          "2.7 oz"
        ],
        "note": "An everyday whitening toothpaste for tea and coffee season. Check expiry and seller feedback.",
        "overseas": false
      },
      {
        "id": "shan-bombay-biryani",
        "name": "Shan Bombay Biryani Mix 120g",
        "sub": "Pantry",
        "visual": "groceries-9",
        "visualLabel": "Spices",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/120-i927699878.html",
        "attrs": [
          "120g spice mix"
        ],
        "note": "A familiar biryani masala for a weekend deg. One box, clear instructions, no spice-drawer archaeology.",
        "overseas": false
      },
      {
        "id": "dettol-soap-160",
        "name": "Dettol Soap Original 160g",
        "sub": "Personal Essentials",
        "visual": "x-soap",
        "visualLabel": "Soap bar",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/dettol-soap-original-160gm-i892525419.html",
        "attrs": [
          "160g bar"
        ],
        "note": "The household soap bar in a larger size. Essentials are worth buying by weight, not by habit.",
        "overseas": false
      },
      {
        "id": "tapal-danedar-900",
        "name": "Tapal Danedar Black Tea 900g",
        "sub": "Pantry",
        "visual": "groceries-11",
        "visualLabel": "Tea",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/danedar-900gm-i3849186-s14616740.html",
        "attrs": [
          "900g Danedar black tea"
        ],
        "note": "The household chai staple in a large pack. Check pack size and expiry information on the listing.",
        "overseas": false
      },
      {
        "id": "lu-candi-family",
        "name": "LU Candi Original Caramelized Biscuits Family Pack",
        "sub": "Snacks",
        "visual": "x-biscuits",
        "visualLabel": "Biscuits",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/candi-original-caramelized-biscuits-family-pack-pack-of-01-i330782381-s1715742966.html",
        "attrs": [
          "Family pack, pack of 1"
        ],
        "note": "Caramelized biscuits for the tea tray. Confirm pack count; family packs and cartons are different listings.",
        "overseas": false
      },
      {
        "id": "colgate-herbal-150",
        "name": "Colgate Herbal Toothpaste 150g",
        "sub": "Personal Essentials",
        "visual": "groceries-21",
        "visualLabel": "Toothpaste",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/colgate-herbal-toothpaste-150g-i142042192.html",
        "attrs": [
          "150g herbal toothpaste"
        ],
        "note": "An everyday essential in the larger tube. Check size and expiry before stocking up.",
        "overseas": false
      },
      {
        "id": "surf-excel-1kg",
        "name": "Surf Excel Washing Powder 1kg",
        "sub": "Household",
        "visual": "x-washingpowder",
        "visualLabel": "Washing powder",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/surf-excel-washing-powder-1kg-i146466556-s1309324016.html",
        "attrs": [
          "1kg detergent powder"
        ],
        "note": "Laundry powder by weight, not by habit. Confirm it suits your machine type and water conditions.",
        "overseas": false
      },
      {
        "id": "hemani-honey-500",
        "name": "Hemani Pure Honey 500g",
        "sub": "Pantry",
        "visual": "groceries-3",
        "visualLabel": "Honey jar",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/hemani-pure-honey-500gm-i103476590.html",
        "attrs": [
          "500g jar"
        ],
        "note": "Honey for tea, breakfast and winter remedies. Read the source and packing details stated on the listing.",
        "overseas": false
      },
      {
        "id": "mixed-dry-fruit-1kg",
        "name": "Mixed Dry Fruit 1kg, 5 x 200g",
        "sub": "Snacks",
        "visual": "groceries-12",
        "visualLabel": "Mixed nuts",
        "merchant": "pk",
        "url": "https://www.daraz.pk/products/1-5-200-i501902300.html",
        "attrs": [
          "5 separately packed 200g items",
          "Cashew, almond, raisins, pistachios, walnuts"
        ],
        "note": "Winter dry fruit, separately packed so nothing goes stale together. Check packing variant and freshness details.",
        "overseas": false
      }
    ]
  }
];
const PRODUCTS = {};
CATS.forEach(function(c,ci){ c.index=ci; c.products.forEach(function(p){ p.cat=c; PRODUCTS[p.id]=p; }); });

const CAT_ALT={
  electronics:"A smartphone, wireless earbuds case and smartwatch on a dark desk",
  gaming:"A big premium curved LCD gaming monitor with a triple-fan graphics card, motherboard, RAM, SSD drives, backlit keyboard, mouse, controller and headset in a dark studio",
  home:"An elegant living room with a grey sofa, floor lamps and dark curtains",
  kitchen:"Two kitchen shelves and a counter of black stainless appliances — a countertop oven, electric kettles, immersion blenders, a coffee grinder, toasters, a slow cooker, a fryer, a hand mixer and utensils",
  women:"Women's handbags, heels, sunglasses, jewellery and folded fabric laid out together in a grey studio",
  men:"A men's flat lay of black dress shoes, wallet, watch, fragrance and pens",
  beauty:"Frosted serum bottles with a red lipstick, an amber perfume bottle and a moisturizer jar on a gold tray and cream fabric",
  fitness:"A large chrome adjustable dumbbell with a black kettlebell, a rolled exercise mat and a massage gun on a wooden home-gym floor",
  auto:"A black sports car and motorbike in a dark premium garage with stacked tires, a bronze alloy wheel, helmet, open tool case, tool cabinet, brake disc and car accessories",
  toys:"The owner's gold FOX Raptor RC truck and its Traxxas remote controller with a grey Traxxas TRX-4 Defender crawler and a solar-flare Traxxas Maxx monster truck in a dark studio",
  sports:"An orange mountain camping tent with a hiking backpack, sleeping mat, camping stove, glowing lantern, camp chair, trekking poles, cooler box and hiking boots below snow-capped peaks",
  groceries:"A premium two-shelf pantry with glass jars of pasta, rice, lentils and coffee, a tea canister, olive oil, spices, honey, dry fruits, dates, chocolate, herbs, biscuits and household essentials"
};

const HERO_TILES=[
  /* a = the desktop angle, exactly as it has always been. m / mr are the
     phone-and-tablet angle and orbit depth (as a share of the circle),
     and they copy the desktop composition itself, scaled down. On
     desktop every big front tile carries a smaller back tile right
     beside it at its corner — Electronics with Women, Gaming with
     Beauty, Kitchen with Auto — pairs of two with clear space between
     one pair and the next, and here and there one tile travelling
     ahead alone. So on the small circle a partner sits 31 degrees from
     its big tile, near enough to touch its corner, while the next pair
     or single is 46 to 60 degrees away: the pairs read at a glance,
     Toys runs ahead on its own past a lone Home, and because every
     tile turns by the same angle (and partners share a bob phase, ph)
     each pair circulates together as one unit, never stretching into
     an even sequence. */
  /* The circling tiles keep their earlier single-product graphics in
     their exact previous state, each on its own original background —
     the dark stone, the bright room, the kitchen counter, the warm
     studio light, and the owner's RC truck with two more Traxxas
     vehicles in the dark studio. */
  /* front layer — the large tiles, as they always sat around the logo */
  {c:"electronics",src:"assets/media/tile-electronics.webp",alt:"White wireless earbuds case on dark stone",lab:"Electronics",s:"Tech",layer:"front",a:210,m:212,mr:.370,ph:0},
  {c:"gaming",src:"assets/media/tile-gaming.webp",alt:"Silver and black game controller in dark studio light",lab:"Gaming",s:"Gaming",layer:"front",a:330,m:334,mr:.370,ph:2.2},
  {c:"home",src:"assets/media/tile-home.webp",alt:"Orange sofa set with cushions, coffee table, rug, lamps and a plant in a modern living room",lab:"Home & Living",s:"Home",layer:"front",a:150,m:166,mr:.372,ph:1.2},
  {c:"kitchen",src:"assets/media/tile-kitchen.webp",alt:"Black digital air fryer on a bright kitchen counter",lab:"Kitchen",s:"Kitchen",layer:"front",a:30,m:22,mr:.370,ph:4.1},
  /* back layer — the smaller partners at the big tiles' corners, and
     Toys, the one travelling ahead alone */
  {c:"women",src:"assets/media/tile-women.webp",alt:"Tan structured handbag with teal studio light",lab:"Women's Fashion",s:"Women",layer:"back",a:235,m:243,mr:.384,ph:0},
  {c:"beauty",src:"assets/media/tile-beauty.webp",alt:"Amber perfume bottle in warm studio light",lab:"Beauty",s:"Beauty",layer:"back",a:305,m:303,mr:.384,ph:2.2},
  {c:"auto",src:"assets/media/tile-auto.webp",alt:"Black motorbike helmet on its original dark background",lab:"Automotive",s:"Auto",layer:"back",a:55,m:53,mr:.384,ph:4.1},
  {c:"toys",src:"assets/media/pullcart-toys-rc-studio.webp",alt:"Gold FOX Raptor RC truck and its Traxxas remote controller with a grey Traxxas Defender crawler and a colourful Traxxas Maxx monster truck in a dark studio",lab:"Toys & Hobbies",s:"Toys",layer:"back",a:125,m:108,mr:.380,ph:5.3}
];

const COLLECTIONS=[
  {t:"The daily carry",k:"Collection",img:"men-17",p:"Small things that solve daily friction: quiet calls, found keys, water within reach.",
   ids:["apple-airtag-2","stanley-quencher-40","esr-cryoboost-car-charger","audionic-airbud-550"]},
  {t:"The home reset",k:"Collection",img:"home-11",p:"Sleep, clean and cook a little better — the rooms you use every day, upgraded in order.",
   ids:["bissell-little-green-3353","hexclad-10-pan","dawlance-dwaf-3374-b","salonika-king-bedsheet"]},
  {t:"The family weekend",k:"Collection",img:"gaming-3",p:"A build, tape-ball cricket, snacks and a proper biryani. Weekend, planned.",
   ids:["lego-75421","jd-cricket-bat","chomps-original-beef-10","shan-bombay-biryani"]}
];
