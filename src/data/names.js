const names = [
  // === ARABIC ===
  { name: "Zayn", meaning: "Beauty, grace", origin: "Arabic", gender: "masculine", culturalNotes: "Popular across the Muslim world; risen globally via Zayn Malik.", popularityTrend: "rising" },
  { name: "Layla", meaning: "Night, dark beauty", origin: "Arabic", gender: "feminine", culturalNotes: "Ancient pre-Islamic name, famous in the Layla and Majnun love story.", popularityTrend: "rising" },
  { name: "Amir", meaning: "Prince, commander", origin: "Arabic", gender: "masculine", culturalNotes: "Royal title name used across North Africa and the Middle East.", popularityTrend: "stable" },
  { name: "Noor", meaning: "Light", origin: "Arabic", gender: "unisex", culturalNotes: "Unisex name symbolizing divine illumination; common in many Muslim cultures.", popularityTrend: "rising" },
  { name: "Yusuf", meaning: "God increases", origin: "Arabic", gender: "masculine", culturalNotes: "Prophet Joseph in Islamic tradition; one of the most popular names globally.", popularityTrend: "stable" },
  { name: "Aisha", meaning: "Alive, living", origin: "Arabic", gender: "feminine", culturalNotes: "Mother of the Believers — wife of Prophet Muhammad; deeply revered.", popularityTrend: "stable" },
  { name: "Khalid", meaning: "Eternal, immortal", origin: "Arabic", gender: "masculine", culturalNotes: "Khalid ibn al-Walid was a celebrated companion of the Prophet.", popularityTrend: "stable" },
  { name: "Farah", meaning: "Joy, happiness", origin: "Arabic", gender: "feminine", culturalNotes: "Direct word-name for gladness; used across the Arab world.", popularityTrend: "rising" },
  { name: "Omar", meaning: "Flourishing, long-lived", origin: "Arabic", gender: "masculine", culturalNotes: "Omar ibn al-Khattab was the second Caliph of Islam.", popularityTrend: "stable" },
  { name: "Samira", meaning: "Entertaining companion", origin: "Arabic", gender: "feminine", culturalNotes: "Feminine of Samir; evokes warm evening conversations.", popularityTrend: "stable" },

  // === HEBREW ===
  { name: "Eliana", meaning: "My God has answered", origin: "Hebrew", gender: "feminine", culturalNotes: "Gaining international popularity; blends devotion with lyrical sound.", popularityTrend: "rising" },
  { name: "Ethan", meaning: "Strong, enduring", origin: "Hebrew", gender: "masculine", culturalNotes: "Biblical figure known for wisdom; a top-10 name in the US for decades.", popularityTrend: "stable" },
  { name: "Naomi", meaning: "Pleasantness", origin: "Hebrew", gender: "feminine", culturalNotes: "Ruth's mother-in-law in the Bible; warm and timeless.", popularityTrend: "rising" },
  { name: "Micah", meaning: "Who is like God?", origin: "Hebrew", gender: "unisex", culturalNotes: "A minor prophet; increasingly chosen for its soft, strong sound.", popularityTrend: "rising" },
  { name: "Shoshana", meaning: "Lily, rose", origin: "Hebrew", gender: "feminine", culturalNotes: "Hebrew equivalent of Susan; floral name with ancient roots.", popularityTrend: "rare" },
  { name: "David", meaning: "Beloved", origin: "Hebrew", gender: "masculine", culturalNotes: "The shepherd-king who slew Goliath; enduringly popular worldwide.", popularityTrend: "stable" },
  { name: "Aviva", meaning: "Springtime", origin: "Hebrew", gender: "feminine", culturalNotes: "Vibrant name connected to renewal and the season of spring.", popularityTrend: "rare" },
  { name: "Ariel", meaning: "Lion of God", origin: "Hebrew", gender: "unisex", culturalNotes: "Biblical city and spirit; rose in popularity via The Little Mermaid.", popularityTrend: "stable" },

  // === JAPANESE ===
  { name: "Haruki", meaning: "Shining brightly", origin: "Japanese", gender: "masculine", culturalNotes: "Author Haruki Murakami gave this name international literary cachet.", popularityTrend: "rising" },
  { name: "Yuki", meaning: "Snow, happiness", origin: "Japanese", gender: "unisex", culturalNotes: "Written with different kanji for snow or blessed; gentle winter name.", popularityTrend: "stable" },
  { name: "Sakura", meaning: "Cherry blossom", origin: "Japanese", gender: "feminine", culturalNotes: "Iconic Japanese floral name; symbol of beauty and transience.", popularityTrend: "rising" },
  { name: "Ren", meaning: "Lotus, love", origin: "Japanese", gender: "unisex", culturalNotes: "Short, modern; the lotus has deep Buddhist symbolism.", popularityTrend: "rising" },
  { name: "Hana", meaning: "Flower", origin: "Japanese", gender: "feminine", culturalNotes: "Simple nature name shared across Japanese and Korean cultures.", popularityTrend: "stable" },
  { name: "Sora", meaning: "Sky", origin: "Japanese", gender: "unisex", culturalNotes: "Airy, modern unisex name evoking openness and possibility.", popularityTrend: "stable" },
  { name: "Kai", meaning: "Ocean, shell", origin: "Japanese", gender: "unisex", culturalNotes: "Multi-origin name; in Japanese it conveys the vastness of the sea.", popularityTrend: "rising" },
  { name: "Aoi", meaning: "Hollyhock, blue", origin: "Japanese", gender: "unisex", culturalNotes: "Classic Japanese name tied to the hollyhock flower.", popularityTrend: "stable" },

  // === CHINESE ===
  { name: "Wei", meaning: "Great, valuable", origin: "Chinese", gender: "masculine", culturalNotes: "Single-character name conveying greatness; common across generations.", popularityTrend: "stable" },
  { name: "Mei", meaning: "Beautiful, plum", origin: "Chinese", gender: "feminine", culturalNotes: "The plum blossom is a symbol of resilience and beauty.", popularityTrend: "stable" },
  { name: "Jing", meaning: "Quiet, serene", origin: "Chinese", gender: "feminine", culturalNotes: "Valued quality in Chinese philosophy; evokes stillness and depth.", popularityTrend: "stable" },
  { name: "Long", meaning: "Dragon", origin: "Chinese", gender: "masculine", culturalNotes: "Dragon symbolizes power, luck and strength in Chinese culture.", popularityTrend: "rare" },
  { name: "Lian", meaning: "Lotus, elegant", origin: "Chinese", gender: "feminine", culturalNotes: "The lotus rises pure from muddy water — a Buddhist symbol.", popularityTrend: "rising" },
  { name: "Chen", meaning: "Morning, dawn", origin: "Chinese", gender: "unisex", culturalNotes: "Common as both given name and surname; evokes new beginnings.", popularityTrend: "stable" },
  { name: "Hui", meaning: "Intelligent, bright", origin: "Chinese", gender: "unisex", culturalNotes: "Unisex virtue name; prized for wisdom and radiance.", popularityTrend: "stable" },
  { name: "Tao", meaning: "Way, path", origin: "Chinese", gender: "masculine", culturalNotes: "Central concept in Taoist philosophy; profound and simple.", popularityTrend: "rare" },

  // === HINDI ===
  { name: "Aarav", meaning: "Peaceful, calm", origin: "Hindi", gender: "masculine", culturalNotes: "One of India's most popular baby names; modern yet rooted.", popularityTrend: "rising" },
  { name: "Anaya", meaning: "Caring, protective", origin: "Hindi", gender: "feminine", culturalNotes: "Modern name with a gentle, nurturing quality used across India.", popularityTrend: "rising" },
  { name: "Priya", meaning: "Beloved", origin: "Hindi", gender: "feminine", culturalNotes: "Simple, ancient word of endearment used across Indian languages.", popularityTrend: "stable" },
  { name: "Kiran", meaning: "Ray of light", origin: "Hindi", gender: "unisex", culturalNotes: "Unisex name symbolizing the first ray of dawn.", popularityTrend: "stable" },
  { name: "Rohan", meaning: "Ascending", origin: "Hindi", gender: "masculine", culturalNotes: "Popular across Indian diaspora; spiritual upward journey.", popularityTrend: "rising" },

  // === SANSKRIT ===
  { name: "Divya", meaning: "Divine, heavenly", origin: "Sanskrit", gender: "feminine", culturalNotes: "Radiant name with spiritual luminosity rooted in Sanskrit.", popularityTrend: "stable" },
  { name: "Arjun", meaning: "Bright, shining", origin: "Sanskrit", gender: "masculine", culturalNotes: "Hero of the Mahabharata; archer prince; deeply iconic.", popularityTrend: "rising" },
  { name: "Kavya", meaning: "Poetry, wise", origin: "Sanskrit", gender: "feminine", culturalNotes: "Literary name tied to classical Indian poetry and scholarship.", popularityTrend: "rising" },
  { name: "Neel", meaning: "Blue, sapphire", origin: "Sanskrit", gender: "masculine", culturalNotes: "The deep blue of the sky and the precious gem.", popularityTrend: "rare" },

  // === GREEK ===
  { name: "Sophia", meaning: "Wisdom", origin: "Greek", gender: "feminine", culturalNotes: "Hagia Sophia — Holy Wisdom; consistently global top name.", popularityTrend: "stable" },
  { name: "Alexander", meaning: "Defender of men", origin: "Greek", gender: "masculine", culturalNotes: "Alexander the Great spread Hellenistic culture across three continents.", popularityTrend: "stable" },
  { name: "Iris", meaning: "Rainbow", origin: "Greek", gender: "feminine", culturalNotes: "Goddess of the rainbow and messenger of the gods.", popularityTrend: "rising" },
  { name: "Damon", meaning: "To tame, constant", origin: "Greek", gender: "masculine", culturalNotes: "From the story of Damon and Pythias — a byword for loyalty.", popularityTrend: "rare" },
  { name: "Chloe", meaning: "Blooming, green shoot", origin: "Greek", gender: "feminine", culturalNotes: "Epithet of Demeter; name tied to spring and growth.", popularityTrend: "rising" },
  { name: "Theo", meaning: "God", origin: "Greek", gender: "masculine", culturalNotes: "Short form of Theodore; gaining as a standalone name.", popularityTrend: "rising" },
  { name: "Helena", meaning: "Torch, shining light", origin: "Greek", gender: "feminine", culturalNotes: "Helen of Troy; classic name with literary and mythological weight.", popularityTrend: "stable" },
  { name: "Nico", meaning: "Victory of the people", origin: "Greek", gender: "masculine", culturalNotes: "Short, punchy Mediterranean cross-over name.", popularityTrend: "rising" },

  // === LATIN ===
  { name: "Lucia", meaning: "Light", origin: "Latin", gender: "feminine", culturalNotes: "Saint Lucia carries the light; popular across Europe and Latin America.", popularityTrend: "rising" },
  { name: "Felix", meaning: "Happy, fortunate", origin: "Latin", gender: "masculine", culturalNotes: "A Roman surname meaning lucky; charming and upbeat.", popularityTrend: "rising" },
  { name: "Clara", meaning: "Bright, clear", origin: "Latin", gender: "feminine", culturalNotes: "Associated with clarity and radiance; timeless classic.", popularityTrend: "stable" },
  { name: "Augustus", meaning: "Majestic, venerable", origin: "Latin", gender: "masculine", culturalNotes: "Rome's first emperor; grand, formal, historically monumental.", popularityTrend: "rare" },
  { name: "Flora", meaning: "Flower", origin: "Latin", gender: "feminine", culturalNotes: "Roman goddess of flowers and spring; delicate and antique.", popularityTrend: "rising" },
  { name: "Leo", meaning: "Lion", origin: "Latin", gender: "masculine", culturalNotes: "Zodiac sign; Roman pope name; short and powerful.", popularityTrend: "rising" },

  // === CELTIC ===
  { name: "Brigid", meaning: "Exalted one", origin: "Celtic", gender: "feminine", culturalNotes: "Celtic goddess of poetry, healing and smithcraft; later a saint.", popularityTrend: "rare" },
  { name: "Finnegan", meaning: "Fair, white", origin: "Celtic", gender: "masculine", culturalNotes: "Literary via Joyce; lively Irish surname-name.", popularityTrend: "rising" },
  { name: "Maeve", meaning: "She who intoxicates", origin: "Celtic", gender: "feminine", culturalNotes: "Warrior queen of Connacht in Irish mythology; fierce and regal.", popularityTrend: "rising" },
  { name: "Cian", meaning: "Ancient, enduring", origin: "Celtic", gender: "masculine", culturalNotes: "King of the Tuatha Dé Danann in Irish myth; short, strong.", popularityTrend: "rare" },
  { name: "Niamh", meaning: "Bright, radiant", origin: "Celtic", gender: "feminine", culturalNotes: "Daughter of the sea god in Irish legend; golden-haired otherworldly queen.", popularityTrend: "rare" },
  { name: "Rowan", meaning: "Little red-head / rowan tree", origin: "Celtic", gender: "unisex", culturalNotes: "From the protective rowan tree; rising unisex nature name.", popularityTrend: "rising" },

  // === NORSE ===
  { name: "Astrid", meaning: "Divinely beautiful", origin: "Norse", gender: "feminine", culturalNotes: "Swedish royal name with Viking roots; elegant and strong.", popularityTrend: "rising" },
  { name: "Bjorn", meaning: "Bear", origin: "Norse", gender: "masculine", culturalNotes: "From Viking warrior Bjorn Ironside; animal-name with heft.", popularityTrend: "rare" },
  { name: "Freya", meaning: "Lady, noblewoman", origin: "Norse", gender: "feminine", culturalNotes: "Goddess of love, fertility and war; rising globally.", popularityTrend: "rising" },
  { name: "Erik", meaning: "Eternal ruler", origin: "Norse", gender: "masculine", culturalNotes: "Eric the Red explored Greenland; perennial Scandinavian classic.", popularityTrend: "stable" },
  { name: "Sigrid", meaning: "Beautiful victory", origin: "Norse", gender: "feminine", culturalNotes: "Old Norse compound name; strong and storied.", popularityTrend: "rare" },
  { name: "Leif", meaning: "Heir, descendant", origin: "Norse", gender: "masculine", culturalNotes: "Leif Erikson reached North America centuries before Columbus.", popularityTrend: "rare" },

  // === SLAVIC ===
  { name: "Mila", meaning: "Dear, gracious", origin: "Slavic", gender: "feminine", culturalNotes: "Short form of Milena; cross-cultural hit from Russia to the West.", popularityTrend: "rising" },
  { name: "Dmitri", meaning: "Dedicated to Demeter", origin: "Slavic", gender: "masculine", culturalNotes: "Classic Russian name with Greek origin; literary and distinguished.", popularityTrend: "stable" },
  { name: "Nadia", meaning: "Hope", origin: "Slavic", gender: "feminine", culturalNotes: "Short for Nadezhda; deeply evocative name carried across Eastern Europe.", popularityTrend: "rising" },
  { name: "Vladimir", meaning: "Ruling with peace", origin: "Slavic", gender: "masculine", culturalNotes: "Vladimir the Great Christianized Kyivan Rus; commanding presence.", popularityTrend: "stable" },
  { name: "Anya", meaning: "Grace", origin: "Slavic", gender: "feminine", culturalNotes: "Diminutive of Anna; approachable and internationally friendly.", popularityTrend: "stable" },

  // === GERMANIC ===
  { name: "Adelaide", meaning: "Noble, of noble kind", origin: "Germanic", gender: "feminine", culturalNotes: "Saint Adelaide was a 10th-century Holy Roman Empress.", popularityTrend: "rising" },
  { name: "Oswin", meaning: "Friend of God", origin: "Germanic", gender: "masculine", culturalNotes: "Anglo-Saxon saint; rare revival-name with a gentle sound.", popularityTrend: "rare" },
  { name: "Matilda", meaning: "Battle-mighty", origin: "Germanic", gender: "feminine", culturalNotes: "Matilda of Tuscany was a powerful medieval countess; Roald Dahl's heroine.", popularityTrend: "stable" },
  { name: "Conrad", meaning: "Bold counsel", origin: "Germanic", gender: "masculine", culturalNotes: "German emperor name; old-school gravitas.", popularityTrend: "rare" },

  // === FRENCH ===
  { name: "Eloise", meaning: "Famous warrior", origin: "French", gender: "feminine", culturalNotes: "From Héloïse of the famous medieval love letters; literary romance.", popularityTrend: "rising" },
  { name: "Julien", meaning: "Youthful, downy", origin: "French", gender: "masculine", culturalNotes: "French form of Julian; effortlessly chic and classic.", popularityTrend: "rising" },
  { name: "Camille", meaning: "Attendant at a religious service", origin: "French", gender: "unisex", culturalNotes: "Elegant unisex French name; equally at home on either gender.", popularityTrend: "stable" },
  { name: "Genevieve", meaning: "White wave, tribe woman", origin: "French", gender: "feminine", culturalNotes: "Patron saint of Paris; long and lyrical classic.", popularityTrend: "stable" },
  { name: "Remy", meaning: "Oarsman, remedy", origin: "French", gender: "unisex", culturalNotes: "Saint Remigius baptized Clovis; short, sweet French export.", popularityTrend: "rising" },

  // === SPANISH ===
  { name: "Solana", meaning: "Sunshine, eastern wind", origin: "Spanish", gender: "feminine", culturalNotes: "Warm, luminous name evoking Mediterranean sun.", popularityTrend: "rising" },
  { name: "Mateo", meaning: "Gift of God", origin: "Spanish", gender: "masculine", culturalNotes: "Spanish form of Matthew; hugely popular across Latin America.", popularityTrend: "rising" },
  { name: "Alma", meaning: "Soul, spirit", origin: "Spanish", gender: "feminine", culturalNotes: "Simple, profound word-name; used across the Spanish-speaking world.", popularityTrend: "stable" },
  { name: "Diego", meaning: "Supplanter, -", origin: "Spanish", gender: "masculine", culturalNotes: "Spanish form of James; forever associated with Diego Rivera.", popularityTrend: "stable" },
  { name: "Paloma", meaning: "Dove", origin: "Spanish", gender: "feminine", culturalNotes: "Symbol of peace; Picasso's daughter carried this name.", popularityTrend: "rising" },

  // === ITALIAN ===
  { name: "Sienna", meaning: "Reddish-orange, from Siena", origin: "Italian", gender: "feminine", culturalNotes: "From the Tuscan city; warm earth-toned nature name.", popularityTrend: "rising" },
  { name: "Enzo", meaning: "Home ruler", origin: "Italian", gender: "masculine", culturalNotes: "Short Italian name with racing heritage (Ferrari founder Enzo Ferrari).", popularityTrend: "rising" },
  { name: "Alessia", meaning: "Defender of mankind", origin: "Italian", gender: "feminine", culturalNotes: "Italian feminine of Alessio; melodic and spirited.", popularityTrend: "rising" },
  { name: "Lorenzo", meaning: "From Laurentum / crowned", origin: "Italian", gender: "masculine", culturalNotes: "Magnificent — Lorenzo de' Medici; the golden age of Florence.", popularityTrend: "stable" },

  // === TURKISH ===
  { name: "Deniz", meaning: "Sea", origin: "Turkish", gender: "unisex", culturalNotes: "Unisex nature name; the sea is central to Turkish identity.", popularityTrend: "stable" },
  { name: "Elif", meaning: "Slender, tall (first letter of alphabet)", origin: "Turkish", gender: "feminine", culturalNotes: "Like the alif — the first letter; simple and elegant.", popularityTrend: "stable" },
  { name: "Can", meaning: "Soul, life", origin: "Turkish", gender: "unisex", culturalNotes: "Short, heartfelt; used as a term of endearment in Turkish.", popularityTrend: "stable" },
  { name: "Aylin", meaning: "Moon halo", origin: "Turkish", gender: "feminine", culturalNotes: "Lunar imagery; romantic and widely used across Turkey.", popularityTrend: "stable" },
  { name: "Eren", meaning: "Saint, mature person", origin: "Turkish", gender: "masculine", culturalNotes: "Popular modern Turkish name; gained global reach via anime.", popularityTrend: "rising" },

  // === SWAHILI ===
  { name: "Zuri", meaning: "Beautiful", origin: "Swahili", gender: "feminine", culturalNotes: "Simple, radiant word-name gaining international popularity.", popularityTrend: "rising" },
  { name: "Jabari", meaning: "Brave, fearless", origin: "Swahili", gender: "masculine", culturalNotes: "Strong Swahili name conveying courage and valor.", popularityTrend: "rising" },
  { name: "Amara", meaning: "Grace, mercy", origin: "Swahili", gender: "feminine", culturalNotes: "Multi-origin name meaning grace in Swahili; cross-cultural success.", popularityTrend: "rising" },
  { name: "Kwame", meaning: "Born on Saturday", origin: "Swahili", gender: "masculine", culturalNotes: "Akan day-name tradition; Kwame Nkrumah led Ghana to independence.", popularityTrend: "rare" },
  { name: "Nia", meaning: "Purpose", origin: "Swahili", gender: "feminine", culturalNotes: "One of the Kwanzaa principles; short and meaningful.", popularityTrend: "stable" },

  // === PERSIAN ===
  { name: "Parisa", meaning: "Like a fairy, angelic", origin: "Persian", gender: "feminine", culturalNotes: "Persian compound name evoking delicate otherworldly beauty.", popularityTrend: "rare" },
  { name: "Darius", meaning: "Possessing goodness", origin: "Persian", gender: "masculine", culturalNotes: "Darius the Great — Achaemenid emperor; echoes ancient grandeur.", popularityTrend: "rising" },
  { name: "Laleh", meaning: "Tulip", origin: "Persian", gender: "feminine", culturalNotes: "The tulip is a symbol of love and martyrdom in Persian culture.", popularityTrend: "rare" },
  { name: "Cyrus", meaning: "Sun, throne", origin: "Persian", gender: "masculine", culturalNotes: "Cyrus the Great founded the Persian Empire; universal symbol of justice.", popularityTrend: "rising" },
  { name: "Shirin", meaning: "Sweet, pleasant", origin: "Persian", gender: "feminine", culturalNotes: "Legendary Persian love story of Khosrow and Shirin.", popularityTrend: "rare" },

  // === KOREAN ===
  { name: "Minho", meaning: "Clever, jewel-like", origin: "Korean", gender: "masculine", culturalNotes: "Common two-syllable name combining virtue with preciousness.", popularityTrend: "stable" },
  { name: "Hana", meaning: "One, first", origin: "Korean", gender: "feminine", culturalNotes: "Pure Korean word for 'one'; also overlaps with Japanese Hana.", popularityTrend: "stable" },
  { name: "Joon", meaning: "Talented, handsome", origin: "Korean", gender: "masculine", culturalNotes: "Single-syllable; popular in modern Korean generation.", popularityTrend: "stable" },
  { name: "Soo-jin", meaning: "Wise and precious", origin: "Korean", gender: "feminine", culturalNotes: "Traditional two-syllable name; common in modern Korea.", popularityTrend: "stable" },
  { name: "Seo-yun", meaning: "Blessed and graceful", origin: "Korean", gender: "feminine", culturalNotes: "One of the most popular baby girl names in South Korea currently.", popularityTrend: "rising" },

  // === VIETNAMESE ===
  { name: "Anh", meaning: "Bright, flower, hero", origin: "Vietnamese", gender: "unisex", culturalNotes: "Common Vietnamese name; meaning varies by tone and context.", popularityTrend: "stable" },
  { name: "Minh", meaning: "Bright, intelligent", origin: "Vietnamese", gender: "unisex", culturalNotes: "One of the most common Vietnamese names; clarity and brilliance.", popularityTrend: "stable" },
  { name: "Linh", meaning: "Spirit, soul, bell", origin: "Vietnamese", gender: "unisex", culturalNotes: "Popular unisex name; spiritual and delicate.", popularityTrend: "stable" },
  { name: "Quang", meaning: "Clear, bright", origin: "Vietnamese", gender: "masculine", culturalNotes: "Light-filled name; common across generations.", popularityTrend: "stable" },
  { name: "Mai", meaning: "Apricot blossom, plum", origin: "Vietnamese", gender: "feminine", culturalNotes: "Tet holiday flower; yellow apricot blossoms symbolize luck.", popularityTrend: "stable" },

  // === EXTRA: MORE NAMES TO REACH 100+ ===
  // Arabic extra
  { name: "Rania", meaning: "Gazing, queenly", origin: "Arabic", gender: "feminine", culturalNotes: "Queen Rania of Jordan brought this name to global attention.", popularityTrend: "rare" },
  // Hebrew extra
  { name: "Lev", meaning: "Heart", origin: "Hebrew", gender: "masculine", culturalNotes: "Short, deep; the heart in Hebrew is full of emotional weight.", popularityTrend: "rising" },
  // Japanese extra
  { name: "Hinata", meaning: "Sunflower, facing the sun", origin: "Japanese", gender: "unisex", culturalNotes: "Popular in Japan; cheerful sunflower imagery.", popularityTrend: "rising" },
  // Chinese extra
  { name: "Xin", meaning: "Heart, mind, new", origin: "Chinese", gender: "unisex", culturalNotes: "Single-syllable with deep philosophical resonance.", popularityTrend: "rare" },
  // Sanskrit extra
  { name: "Ishani", meaning: "Goddess, ruling", origin: "Sanskrit", gender: "feminine", culturalNotes: "Feminine form of Ishan; an epithet of the goddess Durga.", popularityTrend: "rare" },
  // Greek extra
  { name: "Penelope", meaning: "Weaver", origin: "Greek", gender: "feminine", culturalNotes: "Odysseus's faithful wife; woven name with epic literary roots.", popularityTrend: "rising" },
  // Norse extra
  { name: "Frida", meaning: "Peace", origin: "Norse", gender: "feminine", culturalNotes: "Frida Kahlo made this name iconic; also royal Swedish lineage.", popularityTrend: "rising" },
  // Celtic extra
  { name: "Eamon", meaning: "Wealthy protector", origin: "Celtic", gender: "masculine", culturalNotes: "Irish form of Edmund; strong traditional Irish name.", popularityTrend: "rare" },
  // Slavic extra
  { name: "Tatiana", meaning: "From the Sabine / fairy queen", origin: "Slavic", gender: "feminine", culturalNotes: "Pushkin's Tatiana is the soul of Eugene Onegin; literary and elegant.", popularityTrend: "stable" },
  // Spanish extra
  { name: "Valentina", meaning: "Strong, healthy", origin: "Spanish", gender: "feminine", culturalNotes: "Feminine of Valentine; passionate and widely loved in Latin America.", popularityTrend: "rising" },
  // Turkish extra
  { name: "Ece", meaning: "Queen", origin: "Turkish", gender: "feminine", culturalNotes: "Short, regal, and distinctly modern Turkish.", popularityTrend: "stable" },
  // Italian extra
  { name: "Gianna", meaning: "God is gracious", origin: "Italian", gender: "feminine", culturalNotes: "Italian diminutive of Giovanna; warm and melodic.", popularityTrend: "rising" },
  // Persian extra
  { name: "Roxana", meaning: "Dawn, bright", origin: "Persian", gender: "feminine", culturalNotes: "Wife of Alexander the Great; luminous and historic.", popularityTrend: "rare" },
  // Korean extra
  { name: "Dohyun", meaning: "Path of virtue", origin: "Korean", gender: "unisex", culturalNotes: "Modern Korean name balancing traditional values with contemporary style.", popularityTrend: "stable" },
  // Vietnamese extra
  { name: "Thanh", meaning: "Blue, clear, finish", origin: "Vietnamese", gender: "unisex", culturalNotes: "Multi-tone name; common across generations in Vietnam.", popularityTrend: "stable" },
]

// Derive unique origins for filtering
export const origins = [...new Set(names.map(n => n.origin))].sort()
export const genders = ["masculine", "feminine", "unisex"]

export default names
