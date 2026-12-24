/* =====================================================================
   EDIT EVERYTHING HERE.
   Wrap anything not final in [[double brackets]] – it shows with a dotted
   underline while `draft` is true. Remove the brackets once it's real.
   ===================================================================== */
const SITE = {
  draft: false,                       // shows the "draft preview" banner
  password: "",                      // e.g. "kingware2027" to lock the site; "" = open
  partner1: { first: "Joseph", last: "King", nick: "Joseph" },
  partner2: { first: "Savannah", last: "Ware", nick: "Savannah" },
  weddingStart: "2027-07-24T15:30:00-04:00",   // ceremony start, Eastern time
  weddingEnd:   "2027-07-24T22:30:00-04:00",
  venue: "Swan Harbor Farm",
  city: "Havre de Grace, Maryland",
  mapsQuery: "Swan Harbor Farm, 401 Oakington Rd, Havre de Grace, MD 21078",                     // e.g. "The Glasshouse, Greenville SC" – builds the directions link

  // Short welcome under the photo on the home page
  welcome: [
    "We're getting married! We made this site so you have everything you need in one place: the schedule, travel and hotels, what to wear, and your RSVP.",
    "We can't wait to celebrate with you."
  ],

  story: [],
  moments: [],
  // Our Story, exactly as Savannah wrote it: her question headings, then her answer and his answer.
  chapters: [
    {
      "title": "How did you two meet?",
      "her": "We met in the summer of 2022. Joey and I started talking for a few days before our first date, which mostly consisted of me telling Joey the entire plot of a book I had just read. He asked questions, seemed genuinely interested, and somehow convinced me that he was a fellow reader. I would later learn that he is, in fact, not a reader. Somehow, years later, he still knows the plots of every book I read because I continue to give him the full synopsis whether he asks for it or not.",
      "his": "We met through one of Savannah’s friends. One day, Savannah posted on her story about trying dragon fruit, so I asked her if it even tasted like dragons. Yes, that was the smoothest thing I could come up with, and from that moment, Savannah and I talked every single day."
    },
    {
      "title": "Describe the beginning",
      "her": "Our first date was at Nemacolin, where Joey worked. We went to the zoo, played mini golf, ate sushi, and spent the day getting to know each other. I went home that night and told my mom about him. A short while later, on July 24, 2022, he asked me to be his girlfriend.",
      "his": "During our first date, the main thing I remember is the pure joy I felt. Every single moment had us laughing with each other, from the silly jokes we told, to the random stories and moments during mini-golf (which I definitely let her win and I definitely wasn’t trying my best to beat her). After she left that night, that happiness didn’t go away, because all I could think about was her. I knew I needed her in my life.",
      "after": [
        "They met during the summer between Savannah's freshman and sophomore year of college. She went to school in Pittsburgh, about an hour and a half away from Joey, but he made the drive more times than she could count. He helped her move into her apartment, and they spent their time exploring Pittsburgh together—Phipps, restaurants, Penguins games, the zoo, Top Golf, and pretty much anywhere in between. Over the years, they've traveled to the Outer Banks, Virginia Beach, Erie, West Virginia, and eventually Havre de Grace. \"We played countless games, explored new places, and somehow picked up so many of each other's mannerisms that we can usually tell what the other is thinking without saying much at all.\""
      ]
    },
    {
      "title": "How would you describe each other to a stranger?",
      "her": "Joey is a bit of a nerd in the best way. He loves video games, basketball, pickleball, cooking, cards, and board games (especially chess), and he can somehow memorize an entire song or monologue from a show after hearing it once. He's also incredibly silly when it's just the two of us and is constantly making me laugh. But more than anything, he's thoughtful. He changes the oil in my car without me asking, brings me my favorite flowers, remembers my go-to snacks and restaurant orders, gives me honest advice, and somehow remembers things I've mentioned once months ago. He's a devoted cat dad, loves his nieces and nephews, and has even learned that our house is a no-bug-killing zone because he knows I'll feel bad about it.",
      "his": "Savannah is one of the kindest people you will genuinely ever get the pleasure of meeting. She loves and cares for all things, whether it’s people, animals, bugs, plants, or even inanimate objects. I have to remind her that she doesn’t have to feel bad if she picks up an item at the store, and decides to put it back, that it won’t feel bad because it almost had a new home. She is an amazing piano player, creative crafter, home decorator, and cat mom(even if she’s allergic). She is an English teacher and it goes without saying that she loves to read. Do not ask her about the new Frankenstein movie that aired on Netflix. It’s for your own good."
    },
    {
      "title": "When did you know you were going to marry each other?",
      "her": "There wasn't one particular moment when I knew I wanted to marry him. It was hundreds of little things adding up over time—the way he pays attention, supports me, takes care of me, and always seems to know what I need. More recently, one of the most meaningful parts of our relationship has been growing in our faith together. What started as nightly prayers when we were dating has grown into something we both want at the center of our life and our marriage.",
      "his": "I knew within the first 6 months of being together that I wanted to marry her. It was this overwhelming sensation of love that I felt from her. Not just that she loved me, but this feeling of love that goes beyond her. Love that I felt for everything about her, and the love of how she made me feel loved. I knew I wanted to spend the rest of my life by her side almost instantly.",
      "after": [
        "On July 24, 2025—three years after Joey asked Savannah to be his girlfriend—Joey asked her to marry him."
      ]
    },
    {
      "title": "How did the proposal happen?",
      "her": "We had gone mini golfing at the same place we'd gone on our first date, and we had some time to fill before dinner. Joey suggested we take a walk and told me there was a little chapel nearby that he wanted to show me. I thought we were just going for a walk. At one point, I even stopped to take a selfie while Joey was apparently having a minor internal crisis trying to get ready to propose. When we reached the chapel, I noticed it was lit with candles. I turned around, and Joey was taking the ring out of his pocket. He told me I was his best friend, and then he asked me to marry him. His sister came in afterward with a camera, and we went to dinner to celebrate.",
      "his": "I originally wanted to propose during our vacation to West Virginia, but it didn’t feel that special. Yes I was going to have my sister come out and surprise us, and decorate our cabin, but it just felt like a little mini surprise ; Not like a surprise worthy enough to remember for the rest of our lives. I started to retrace my steps of our first date. As fate would have it, there was a small chapel right next to the minigolf course that we played. It was during this timeframe, July 2025, that we were both building our relationship with God, and this chapel felt like the perfect place. From picking out her engagement ring, to formulating this plan, everything felt so correct, that it was almost effortless to plan. Every step of the way, it just felt right."
    }
  ],
  storyEnd: [
    "A few months later, we found ourselves in Havre de Grace looking at wedding venues by the Chesapeake Bay. We fell in love with Swan Harbor Farm and decided it was the place where we'd start the next chapter of our story.",
    "And now, on July 24, 2027, we're getting married. Apparently, July 24 has always been a pretty important day for us.",
    "We can't wait to celebrate it with the people who have loved us, supported us, and been part of our story along the way."
  ],

  // icon: swans | coupes | place-setting | dancing | car | ribbon (any file in assets/, without .png)
  // The weekend. kicker = small line above the day. icon = any doodle in assets/ (without .png).
  // Events alternate sides automatically, with the doodle on the opposite side.
  days: [
    { title: "Saturday, July 24, 2027", kicker: "The wedding day", note: "Times are approximate and may shift a little.", events: [
      { time: "3:30 PM", name: "Ceremony", icon: "sched/kiss", place: "Swan Harbor Farm", note: "Please arrive fifteen minutes early to find your seat." },
      { time: "4:00 PM", name: "Cocktail Hour", icon: "sched/champagne", place: "Swan Harbor Farm", note: "" },
      { time: "5:00 PM", name: "Dinner & Reception", icon: "sched/dance", place: "Swan Harbor Farm", note: "Dinner, toasts, and dancing." },
      { time: "10:15 PM", name: "Send-off", icon: "car", place: "Swan Harbor Farm", note: "The celebration wraps up at 10:30." }
    ]}
  ],

  // Wyndham booking page for the hotel room block (group code 072327SAV, July 23–25, 2027). The block button opens it.
  hotelBlockUrl: "https://www.wyndhamhotels.com/hotels/54170?checkInDate=07/23/2027&checkOutDate=07/25/2027&groupCode=072327SAV",
  // Travel cards. The hotel block button above them links to hotelBlockUrl; the Directions card is added automatically.
  // Add cards here if you ever want them back, e.g. { kind: "Fly", name: "BWI Airport", text: "About 45 minutes from the venue.", link: "", linkText: "Airport info" }
  travel: [],
  travelNote: "",

  // "Things to do" on the Plan Your Trip page. Add or remove groups and places freely.
  thingsToDoNote: "Making a weekend of it? Here's our little guide to Havre de Grace and the Chesapeake: waterfront strolls, wine, seafood, antiques, and a few easy day trips.",
  thingsToDo: [
    {
      "group": "Around the Chesapeake",
      "note": "Waterfront strolls, little shops, and time on the water.",
      "places": [
        {
          "name": "Concord Point Lighthouse & Park",
          "pic": "assets/places/lighthouse.jpg",
          "text": "Maryland's second-oldest lighthouse, built in 1827 right where the Susquehanna River meets the Chesapeake Bay.",
          "link": "https://www.google.com/maps/search/?api=1&query=Concord%20Point%20Lighthouse%20%26%20Park%2C%20Havre%20de%20Grace%2C%20MD",
          "linkText": "Map it"
        },
        {
          "name": "Havre de Grace Promenade",
          "pic": "assets/places/promenade.jpg",
          "text": "A wooden boardwalk along the water, about three-quarters of a mile, running from Concord Point Park up to Tydings Park. Perfect for a morning walk.",
          "link": "https://www.google.com/maps/search/?api=1&query=Havre%20de%20Grace%20Promenade%2C%20Havre%20de%20Grace%2C%20MD",
          "linkText": "Map it"
        },
        {
          "name": "Downtown Boutiques & Antiques",
          "pic": "assets/places/downtown.jpg",
          "text": "Wander Washington and Market Streets for vintage finds and antiques. Don't miss Found Vintage Co. for curated vintage home goods and handmade candles, and Bahoukas Antique Mall & Beer MuZeum.",
          "link": "https://www.google.com/maps/search/?api=1&query=Washington%20St%2C%20Havre%20de%20Grace%2C%20MD",
          "linkText": "Map it"
        },
        {
          "name": "Sailing on the Chesapeake",
          "pic": "assets/places/sailing.jpg",
          "text": "Get out on the bay with a captained day sail or a romantic evening sail from the marinas in town. Baysail, right in Havre de Grace, offers both.",
          "link": "https://www.google.com/maps/search/?api=1&query=Baysail%2C%20100%20Bourbon%20St%2C%20Havre%20de%20Grace%2C%20MD",
          "linkText": "Map it"
        }
      ]
    },
    {
      "group": "Sip, Savor & Sweeten Your Day",
      "road": "left",
      "note": "Wine, local beer, seafood with a view, and something sweet.",
      "places": [
        {
          "name": "Mount Felix Vineyard & Winery",
          "pic": "assets/places/mountfelix.jpg",
          "text": "A local winery overlooking the Susquehanna River, the Chesapeake Bay, and its own vineyard. Grab a glass and stay for the view.",
          "link": "https://www.google.com/maps/search/?api=1&query=Mount%20Felix%20Vineyard%20%26%20Winery%2C%202000%20Level%20Rd%2C%20Havre%20de%20Grace%2C%20MD",
          "linkText": "Map it"
        },
        {
          "name": "Fiore Winery & Distillery",
          "kind": "About 35 min",
          "pic": "assets/places/fiore.jpg",
          "text": "Worth the drive for wine tastings, vineyard tours, and gardens to wander.",
          "link": "https://www.google.com/maps/search/?api=1&query=Fiore%20Winery%20%26%20Distillery%2C%20Pylesville%2C%20MD",
          "linkText": "Map it"
        },
        {
          "name": "Hopkins Farm Brewery",
          "pic": "assets/places/hopkins.jpg",
          "text": "Craft beer on a working family farm, with a barn-wood taproom and sunsets over the fields. Check their calendar for food trucks and live music on select weekends.",
          "link": "https://www.google.com/maps/search/?api=1&query=Hopkins%20Farm%20Brewery%2C%203833%20Rider%20Ln%2C%20Havre%20de%20Grace%2C%20MD",
          "linkText": "Map it"
        },
        {
          "name": "Waterfront Dining",
          "pic": "assets/places/dining.jpg",
          "text": "Fresh seafood with a view of the water.",
          "items": [
            {
              "name": "Tidewater Grille",
              "text": "Local seafood and cream of crab soup right on the river.",
              "link": "https://www.google.com/maps/search/?api=1&query=Tidewater%20Grille%2C%20Havre%20de%20Grace%2C%20MD"
            },
            {
              "name": "Water Street Seafood",
              "text": "A crab house where the Susquehanna meets the bay.",
              "link": "https://www.google.com/maps/search/?api=1&query=Water%20Street%20Seafood%2C%20654%20Water%20St%2C%20Havre%20de%20Grace%2C%20MD"
            },
            {
              "name": "MacGregor's Restaurant & Tavern",
              "text": "Waterfront views and a menu revamped on Gordon Ramsay's Secret Service. One of our favorites!",
              "link": "https://www.google.com/maps/search/?api=1&query=MacGregor%27s%20Restaurant%2C%20Havre%20de%20Grace%2C%20MD"
            }
          ],
          "link": false
        },
        {
          "name": "Sweet Treats",
          "pic": "assets/places/sweets.jpg",
          "text": "For a little something sweet.",
          "items": [
            {
              "name": "Bomboy's Homemade Candy",
              "text": "A local favorite for handmade chocolates, fudge, and ice cream.",
              "link": "https://www.google.com/maps/search/?api=1&query=Bomboy%27s%20Homemade%20Candy%2C%20Havre%20de%20Grace%2C%20MD"
            },
            {
              "name": "Jaime Bakes",
              "text": "The bakery making our wedding cake and cupcakes, so stop in for a sneak taste!",
              "link": "https://www.google.com/maps/search/?api=1&query=Jaime%20Bakes%2C%20311%20Saint%20John%20St%2C%20Havre%20de%20Grace%2C%20MD"
            }
          ],
          "link": false
        }
      ]
    },
    {
      "group": "Little Day Adventures",
      "road": "right",
      "note": "Easy trips if you're in town for a few days.",
      "places": [
        {
          "name": "Chesapeake City, MD",
          "kind": "About 30 min",
          "pic": "assets/places/chescity.jpg",
          "text": "A cute historic waterfront town on the C&D Canal, with restaurants, little shops, and big ships gliding right past.",
          "link": false
        },
        {
          "name": "Baltimore, MD",
          "kind": "About 45–55 min",
          "pic": "assets/places/baltimore.jpg",
          "text": "About 37 miles southwest on I-95, or take the MARC Penn Line train from Aberdeen.",
          "link": false
        },
        {
          "name": "Annapolis, MD",
          "kind": "About 1 hr 15 min",
          "pic": "assets/places/annapolis.jpg",
          "text": "Maryland's capital: 18th-century architecture, brick streets, boutiques, and sailboats in the harbor.",
          "link": false
        },
        {
          "name": "Philadelphia, PA",
          "kind": "About 1 hr 15 min",
          "pic": "assets/places/philly.jpg",
          "text": "About 68 miles northeast on I-95, or hop on Amtrak from Aberdeen.",
          "link": false
        },
        {
          "name": "Washington, D.C.",
          "kind": "About 1 hr 40 min",
          "pic": "assets/places/dc.jpg",
          "text": "About 75 miles southwest. Skip the traffic and take Amtrak or the MARC train from Aberdeen straight into Union Station.",
          "link": false
        }
      ]
    },
    {
      "group": "Nearby Beaches",
      "note": "If you're making a longer trip of it.",
      "places": [
        {
          "name": "Cape May, NJ",
          "kind": "About 2 hr 15 min",
          "pic": "assets/places/capemay.jpg",
          "text": "Drive the whole way, or make it scenic: drive to Lewes, Delaware, and take the Cape May–Lewes Ferry across the bay.",
          "link": false
        },
        {
          "name": "Ocean City, MD",
          "kind": "About 2.5 hr",
          "pic": "assets/places/oceancity.jpg",
          "text": "Wide sandy beaches and the classic boardwalk with rides and amusements.",
          "link": false
        }
      ]
    },
    {
      "group": "Local Favorites",
      "note": "A few more little things worth a visit.",
      "places": [
        {
          "name": "Havre de Grace Opera House",
          "pic": "assets/places/opera.jpg",
          "text": "Concerts, plays, and community shows in the heart of the arts district.",
          "link": "https://www.google.com/maps/search/?api=1&query=Havre%20de%20Grace%20Opera%20House%2C%20Havre%20de%20Grace%2C%20MD",
          "linkText": "Map it"
        },
        {
          "name": "Havre de Grace Decoy Museum",
          "pic": "assets/places/decoy.jpg",
          "text": "Hand-carved decoys and waterfowling history in the town known as the Decoy Capital of the World.",
          "link": "https://www.google.com/maps/search/?api=1&query=Havre%20de%20Grace%20Decoy%20Museum%2C%20Havre%20de%20Grace%2C%20MD",
          "linkText": "Map it"
        }
      ]
    }
  ],

  // Wedding party. photo: a square-ish headshot in assets/party/ (leave "" for a placeholder).
  // about: shown in the lace card when a guest clicks their photo. from: whose words they are.
  bridesmaids: {
    title: "Bridesmaids", color: "#F2EDB2", colorName: "Lemon sorbet chiffon",
    people: [
      { role: "Matron of Honor", name: "Cheyenne", photo: "", from: "Savannah", about: "Chey is my older sister and lifelong built-in friend. I wouldn't be who I am without her. I spent my whole life looking up to her, always thinking, “I hope to be a percentage of who she is when I'm older.” She has shaped me in more ways than she knows, and I'm so grateful to have grown up beside her and to have her by my side through every stage of life, especially on this day." },
      { role: "Maid of Honor", name: "Brooke", photo: "", from: "Savannah", about: "Brooke and I met in middle school, and our friendship has blossomed throughout so many different chapters of life since. From late-night phone calls to navigating college from a distance and growing up, we've managed to stay close through all the changes. She's laughed with me through my most awkward times, supported me during my lowest times, and celebrated me at my highest times. She's been a constant through it all, and I'm so honored to have her with me on my wedding day." },
      { role: "Bridesmaid", name: "Emma", photo: "", from: "Savannah", about: "Emma and I have been friends since elementary school, when we spent our days dreaming up our futures together. From childhood plans and imaginary adventures to growing up and now planning our weddings, we've shared so many memories over the years. Here's to living the moments we used to dream about as kids. It's so special to have your friendship and your presence as my bridesmaid." },
      { role: "Bridesmaid", name: "Kaitlin", photo: "", from: "Savannah", about: "Kaitlin and I met in college while studying education, and she became one of my closest friends in what feels like overnight. Between late-night study sessions, sleepovers, church, concerts, and countless adventures, we made so many of my favorite college memories. I'm so glad college brought us together and has given us a friendship that will last a lifetime. She is what made those four years of college a home away from home. I'm so excited for her to join me for the next big moment in my life." },
      { role: "Bridesmaid", name: "Leanne", photo: "", from: "Savannah", about: "Leanne and I met as teenagers working at CVS. Little did I know that my high school job would lead to such a meaningful friendship! Over the past few years, she's become my go-to person for late-night deep talks, adventures, and just about everything in between. I'm so happy we found each other when we did, and I'm even happier she's going to be a part of my special day." },
      { role: "Bridesmaid", name: "Savannah", photo: "", from: "Savannah", about: "Savannah and I met during similar seasons of our lives without even knowing it, and through that, we have carried each other through so many good and bad times. From everyday laughs to navigating life's ups and downs, she's become such an important part of my life and of starting my relationship with Joey. I'm so glad our paths crossed, and I'm excited to have her in my corner for this next chapter." }
    ]
  },
  groomsmen: {
    title: "Groomsmen", color: "#BBA188", colorName: "Warm tan linen",
    people: [
      { role: "Best Man", name: "Nick", photo: "", from: "Joseph", about: "Nick and I became best friends in 3rd grade. I always have and still look up to him, and thought he was so cool. I still have so many memories of going to his house, playing video games, singing the night away on karaoke, and pranking his dad with the water faucet on his sink. Throughout high school, it was no different. Even to this day, I feel like that scene in the movie Step Brothers where they interview as a team. We have always been a powerful duo, and we have such opposite brains that, when put together, we feel like we could solve anything." },
      { role: "Groomsman", name: "Trevor", photo: "", from: "Joseph", about: "Trevor and I met in school, much like everyone on my list. Almost every single day since then, Trevor and I have played almost every single video game together that you could imagine. So much so that I can always tell what he is going to do without him saying anything. We've developed a chemistry that Savannah sometimes calls “weird” and “strange.” It was an added bonus that Savannah is best friends with Trevor's girlfriend, Leanne. That only brought us closer, and I feel like I could count on him for everything. To this day, I await a text from Trevor asking me where I am, because it's probably time to turn my computer on for the day." },
      { role: "Groomsman", name: "Bryar", photo: "", from: "Joseph", about: "Bryar and I of course met in school, but it was work that really brought us close together. A fellow nerd like myself, Bryar is the main person I go to whenever I have questions on video games, need suggestions on animes to watch, or just want to genuinely get a good laugh out. Bryar is a very down-to-earth guy, and one of the kindest guys I know. He is a rock-solid dude who would genuinely help you with anything you needed, and he would never expect something in return. He is also a man of many nicknames that I love creating for him. Ask him for some, he loves them." },
      { role: "Groomsman", name: "Khen", photo: "", from: "Joseph", about: "Khen and I met because of work. It didn't take long at all to realize this goofy guy is actually one of the coolest people you will ever meet. He will always be there for you, and he never fails to amaze you with some of the scenarios he comes up with. If Khen asks you “would you rather,” you need to prepare yourself for a 30-minute conversation, at least. Jokes and scenarios aside, Khen is also there for you no matter what. I still remember times when I just didn't want to go home, so he and I would sit in my car for hours, just listening to music, going to McDonald's, or shooting basketball. He was there for me when a lot of people weren't, and I will never forget that." },
      { role: "Groomsman", name: "Michael", photo: "", from: "Joseph", about: "Mike and I became very close friends early on in my life, around the 3rd grade. I was scared of him at first, because he wore skull t-shirts and liked WWE. After Manny really introduced me, I realized this guy might be the funniest human I have ever met. Something about Mike is that no matter what he does, he can't help but make me laugh. He also has the most contagious laugh of all time, and is such a caring person. In high school, you probably wouldn't see him or me in class, but rather walking the halls listening to Eminem's newest album or diss track. To this day, I still go up to him randomly with a random Eminem line and make him guess what song it's from. (He usually never gets it wrong.) I'll never forget us getting our shoes stuck in the lake when we were kids. At least you got yours free." },
      { role: "Groomsman", name: "Manny", photo: "", from: "Joseph", about: "Last but definitely not least, we have Manny. When I moved to Addison in the 3rd grade, I was so scared to make new friends. I am blessed to say that Manny was the first friend I made. His weirdness matched mine in the best ways. We had everything in common, from video games to shows, humor, animes, you name it. We spent so many days and nights together, from sleepovers to waterparks to road trips and even swimming lessons. No matter what stage of my life I'm in, or how long it's been since I've seen him, it always feels like no time has passed, and we are back at his grandmother's house playing with toy guns, or getting into some sort of trouble with Mike involved. There is such an endless amount of memories of him and me from my childhood that I hold near and dear to my heart. Another one of the funniest people I've ever met, and such a kindhearted person." }
    ]
  },

  dressCode: "Colorful Garden Party",
  dressNote: "Think colorful, romantic, and garden-party ready! Florals, bright pastels, and pretty summer colors are encouraged.",
  dressTips: [
    { who: "Ladies", text: "Midi or maxi dresses and flowy summer styles." },
    { who: "Gentlemen", text: "Lightweight suits, khakis, linen, or dressy button-ups." },
    { who: "Shoes", text: "Since we'll be on the grass, flats, wedges, and block heels are recommended!" }
  ],
  dressAvoid: "Please avoid jeans and white/ivory.",
  // Savannah's inspiration board, shown on the Party & Attire page
  dressInspo: [
    { src: "assets/attire/inspo-1.jpg", alt: "Guests in bright floral midi dresses and light suits at a garden party" },
    { src: "assets/attire/inspo-2.jpg", alt: "Two guests laughing, one in a pastel floral dress and one in a pale blue blouse" },
    { src: "assets/attire/inspo-3.jpg", alt: "A guest in a dark suit beside women in a cream blazer and a pink gingham halter dress" },
    { src: "assets/attire/inspo-4.jpg", alt: "Women in gold, champagne, pink, magenta and chartreuse dresses holding wildflower bouquets" },
    { src: "assets/attire/inspo-5.jpg", alt: "Guests in pink satin, yellow floral and blush dresses greeting each other outdoors" },
    { src: "assets/attire/inspo-6.jpg", alt: "Three women in a coral floral dress, a teal dress and a lilac floral dress" },
    { src: "assets/attire/inspo-7.jpg", alt: "A lawn full of guests in teal, pink, yellow floral maxi dresses and tan and navy suits" },
    { src: "assets/attire/inspo-8.jpg", alt: "Seated guests in sage, mint and floral dresses with men in tan linen suits" }
  ],
  palette: [
    { name: "Soft blush", hex: "#F4CFC6" }, { name: "Pale yellow", hex: "#F2EDB2" },
    { name: "Faded blue", hex: "#8FA5B6" }, { name: "Light apricot", hex: "#E9A56B" },
    { name: "Greenery", hex: "#AAA655" }, { name: "Lilac", hex: "#B7B2D2" }
  ],

  // ---------- Registry (laid out like The Knot's registry page) ----------
  registryNote: "Your presence is the best gift. If you'd like to give something more, our registry is on The Knot.",
  // Public link to the full registry on The Knot. Every "Add to cart" / "Choose amount" button opens it,
  // so guests buy and pay on The Knot's secure checkout. Check this once the Knot website is published.
  registryUrl: "https://www.theknot.com/us/savannah-ware-and-joseph-king-2027-07-24/registry",
  // One entry per gift. type: "fund" or "gift". store shows above the name and is used by the Store filter.
  // price: number (leave out for funds). top: true shows the "Our top choice" badge. needs: how many they want.
  // purchased: true once it's bought. link: this gift's own page on The Knot (optional; defaults to registryUrl).
  gifts: [
    { type: "fund", store: "The Knot Registry Store", name: "Honeymoon Fund", photo: "assets/photos/photo-15.jpg", top: true },
    { type: "fund", store: "The Knot Registry Store", name: "New Home Fund", photo: "assets/photos/photo-11.jpg", top: true },
    { type: "gift", store: "Nespresso", name: "Vertuo Next Deluxe Coffee Machine with Aeroccino", price: 259, photo: "assets/registry/nespresso.jpg", needs: 1, shipping: "Free shipping & returns" },
    { type: "gift", store: "iRobot", name: "Roomba 105 Combo Robot Vacuum and Mop", price: 249.99, photo: "assets/registry/roomba.jpg", needs: 1, shipping: "Free shipping & returns" }
    // add the rest: { type: "gift", store: "Amazon", name: "...", price: 89, photo: "assets/registry/item.jpg", needs: 1 }
  ],
  registryFooter: "Prefer to give in person? There will be a card box at the reception.",

  // Big banner photo on the home page
  heroPhoto: { src: "assets/field-2000.jpg", small: "assets/field-1200.jpg", alt: "Joseph kissing Savannah's forehead in a field of tall grass at sunset" },

  photos: [
    { src: "assets/photos/photo-01.jpg", alt: "Joseph and Savannah smiling cheek to cheek in a sunlit field" },
    { src: "assets/photos/photo-02.jpg", alt: "Joseph and Savannah touching foreheads in tall golden grass" },
    { src: "assets/photos/photo-03.jpg", alt: "Joseph lifting Savannah in a wide field of wildflowers" },
    { src: "assets/photos/photo-04.jpg", alt: "Joseph and Savannah lying on a blanket in the tall grass, smiling at each other" },
    { src: "assets/photos/photo-05.jpg", alt: "Savannah leaning down to kiss Joseph's forehead as he sits on a quilt" },
    { src: "assets/photos/photo-06.jpg", alt: "Joseph and Savannah lying on a patchwork quilt, holding hands up toward the sky" },
    { src: "assets/photos/photo-07.jpg", alt: "Savannah cupping Joseph's face as they sit on a patchwork quilt in the grass" },
    { src: "assets/photos/photo-09.jpg", alt: "Savannah's engagement ring resting on a pink coneflower in her bouquet" },
    { src: "assets/photos/photo-10.jpg", alt: "The engagement ring on a coneflower among black-eyed Susans" },
    { src: "assets/photos/photo-11.jpg", alt: "Joseph hugging Savannah from behind at the edge of the woods" },
    { src: "assets/photos/photo-12.jpg", alt: "Joseph dipping Savannah, seen in an old mirror set in the grass" },
    { src: "assets/photos/photo-13.jpg", alt: "Joseph and Savannah embracing among the trees at golden hour" },
    { src: "assets/photos/photo-14.jpg", alt: "Savannah smiling up at Joseph with her wildflower bouquet over his shoulder" },
    { src: "assets/photos/photo-15.jpg", alt: "Savannah leading Joseph through a field of wildflowers at sunset" }
    // add more: { src: "assets/photos/photo-16.jpg", alt: "..." }
  ],
  photoSlots: 0,                     // empty "coming soon" frames; 0 hides them
  // Each photo hangs in a gold frame from assets/frames/, taken in turn. Add frame: 3 to a photo to pick one (1-10),
  // and focus: "50% 30%" to choose which part of the photo shows inside the frame.
  frameColor: "#F7F3ED",             // mat color around the photo in the full-size viewer

  faq: [
    { q: "When should I RSVP by?", a: "Please reply by Tuesday, May 11, 2027 using the form below." },
    { q: "Can I bring a plus one?", a: "We've included everyone invited by name on your invitation. When you look up your invitation below, you'll see every guest in your party." },
    { q: "Are kids welcome?", a: "[[Let guests know if the celebration is adults-only.]]" },
    { q: "What should I wear?", a: "The dress code is [[garden formal]]. The ceremony is [[outdoors on grass]], so block heels or flats are a good idea." },
    { q: "Who can I contact with questions?", a: "[[Name and phone or email.]]" }
  ],

  rsvpBy: "May 11, 2027",
  meals: [],   // buffet dinner, so no meal choice on the RSVP   // [] hides the meal question
  // Paste your Google Apps Script web-app URL here (see README). Leave "" to run in preview mode.
  rsvpEndpoint: "https://script.google.com/macros/s/AKfycbx0UzJmy1hO2HZHLKuoLwL2pvOsI9YFPtYfyQbJi5GeDqYLkMyjHOG5FLrXZwJqHZCd/exec",
  // Each party is one invitation. Guests type any one name to pull up the whole party.
  // Leave empty ([]) to let anyone RSVP by typing their own name.
  // The real guest list lives in js/rsvp-list.js (built from the Wedding Guests sheet, each invitation locked with the
  // guest's own name). This list is only used if that file is missing.
  guests: []
};
