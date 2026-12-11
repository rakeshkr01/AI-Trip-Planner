const makeGuide = (
    title,
    tagline,
    overview,
    history,
    culture,
    attractions,
    food,
    bestSeason,
    travel
) => ({
    title,
    tagline,
    overview,
    history,
    culture,
    attractions: attractions.map(([name, description]) => ({
        name,
        description,
    })),
    food: food.map(([name, description]) => ({
        name,
        description,
    })),
    bestSeason,
    travel,
});

const destinationGuides = {
    ranchi: makeGuide(
        "Ranchi, Jharkhand",
        "Discover waterfalls, green landscapes and tribal heritage",

        "Ranchi is the capital city of Jharkhand in eastern India. It is located on the Chota Nagpur Plateau and is known for its green hills, waterfalls, lakes and natural beauty. The city has a mix of modern buildings, busy markets, educational institutions and traditional communities. Hundru Falls, Dassam Falls and Rock Garden are popular places for visitors. Ranchi is also a good starting point for exploring the forests, villages and cultural heritage of Jharkhand. People who enjoy nature, photography and learning about local traditions can find many interesting experiences here.",

        "Ranchi is part of the historic Chota Nagpur region, which has been home to Indigenous communities such as the Munda and Oraon for generations. These communities have their own languages, customs, festivals and traditional ways of life. During British rule, Ranchi became an important administrative centre. The region also has a history of tribal movements connected with land, rights and identity. Birsa Munda is one of the most respected historical figures associated with the region's struggle for tribal rights. After India became independent, Ranchi continued to develop as a centre for education, administration and industry. On 15 November 2000, Jharkhand became a separate state, and Ranchi became its capital. Today, the city combines modern development with natural beauty and a rich cultural past.",

        "The culture of Ranchi reflects the traditions of many communities living in Jharkhand. Sarhul is an important festival that celebrates nature and the relationship between people and the environment. Karma is another well-known festival associated with community gatherings, traditional songs and dances. Folk performances, local crafts and traditional clothing are important parts of cultural life. Regional foods such as dhuska and thekua are popular in many households and local markets. Visitors can learn about the region's traditions through cultural events, museums and local festivals. When visiting villages or religious places, travellers should respect local customs and ask permission before taking photographs of people.",

        [
            ["Hundru Falls", "A famous waterfall formed by the Subarnarekha River. The surrounding rocks and green landscape make it a popular place for nature lovers."],
            ["Dassam Falls", "A scenic waterfall on the Kanchi River. It is a popular day-trip destination, but visitors should follow safety instructions, especially during the monsoon."],
            ["Rock Garden", "A recreational attraction near Kanke Dam with rock features, walking areas and views of the surroundings."],
            ["Jagannath Temple", "A historic temple located on a hill in Ranchi. It is known for its religious importance and annual Rath Yatra celebration."]
        ],

        [
            ["Dhuska", "A popular regional snack made from rice and lentils. It is usually fried and served with curry."],
            ["Thekua", "A traditional sweet made with wheat flour and jaggery or sugar. It is commonly prepared during festivals and family celebrations."],
            ["Rugra", "A seasonal edible mushroom enjoyed in parts of Jharkhand. It is usually available during particular seasons in local markets."]
        ],

        "October to March is generally a comfortable time to explore Ranchi. The weather is often suitable for sightseeing and outdoor activities. Waterfalls may have more water during and after the monsoon, but heavy rain can make the surrounding rocks slippery and dangerous.",

        "Ranchi is connected to other Indian cities by air, railway and road. Birsa Munda Airport serves the city, and Ranchi Junction connects it with several railway routes. Visitors can use taxis, buses and other local transport to explore the city. Check current travel schedules and waterfall safety conditions before starting your journey."
    ),

    goa: makeGuide(
        "Goa, India",
        "Explore beaches, historic landmarks and coastal culture",

        "Goa is a small coastal state in western India along the Arabian Sea. It is famous for its beaches, historic churches, old forts, colourful markets and coastal scenery. Visitors can enjoy beach walks, local food, heritage buildings and trips to green countryside areas. North Goa is known for several popular beaches and lively visitor areas, while South Goa offers many quieter coastal locations. Goa also has villages, temples, wildlife areas and traditional markets that provide a different experience from the beaches. Its combination of natural beauty, history and local culture makes it a popular destination for domestic and international travellers.",

        "Goa has a long history shaped by maritime trade and contact with different communities. It was an important location for trade along the western coast of India. Portuguese rule began in 1510 and continued for several centuries, influencing parts of Goa's architecture, food, religious buildings and cultural life. Many historic churches and old buildings still show this influence. Goa became part of India in 1961 and achieved statehood in 1987. Over time, tourism became an important part of its economy, alongside fishing, agriculture and other industries. Today, Goa's heritage reflects local traditions as well as the influences of different periods in its history.",

        "Goan culture is strongly connected with the Konkani language, coastal life, music, food and village traditions. Local celebrations include religious festivals, village feasts and community events. Traditional music and dance remain important in many parts of the state. Goan cuisine uses ingredients such as coconut, rice, seafood and regional spices. Local markets sell handicrafts, clothing and food products. Goa also has Hindu temples, Christian churches and other places of worship that reflect its diverse communities. Visitors should dress respectfully at religious sites, follow local rules and help keep beaches and public places clean.",

        [
            ["Fort Aguada", "A historic Portuguese-era fort overlooking the Arabian Sea. It offers views of the coastline and helps visitors understand Goa's maritime history."],
            ["Old Goa", "A historic area known for churches, religious monuments and heritage architecture from the Portuguese period."],
            ["Baga Beach", "A well-known beach in North Goa with restaurants, shops and visitor facilities. Sea conditions should be checked before swimming."],
            ["Dudhsagar Falls", "A large waterfall surrounded by forested landscapes near Goa's eastern border. Access and transport arrangements may change with the season."]
        ],

        [
            ["Goan Fish Curry", "A coastal dish often prepared with fish, coconut and spices. Ingredients and cooking styles vary between households."],
            ["Bebinca", "A traditional layered dessert made with ingredients such as coconut milk, eggs, sugar and flour."],
            ["Ros Omelette", "A popular local dish consisting of an omelette served with spicy gravy, often accompanied by bread."]
        ],

        "November to February is popular for beaches and outdoor sightseeing because the weather is generally drier. The monsoon brings heavy rain and green landscapes, but it may affect beach activities, road travel and access to waterfalls.",

        "Goa is served by Manohar International Airport and Goa International Airport. The state also has railway stations and road connections with neighbouring states. Local taxis, buses and other transport options help visitors move between beaches and towns. Choose the airport or railway station closest to your planned destination and check current transport information before booking."
    ),

    jaipur: makeGuide(
        "Jaipur, Rajasthan",
        "Discover royal architecture, historic forts and traditional crafts",

        "Jaipur is the capital of Rajasthan and is popularly known as the Pink City. It is famous for its royal palaces, historic forts, traditional markets, colourful clothing and handicrafts. The city attracts visitors who want to learn about Rajasthan's history and architecture. Its old streets contain shops selling jewellery, textiles, pottery and other traditional products. Jaipur is also known for its regional food and festivals. Visitors can explore historic buildings, museums and markets to understand how royal traditions and modern city life exist together.",

        "Jaipur was founded in 1727 by Maharaja Sawai Jai Singh II, the ruler of Amber. He planned the city with organised streets, markets and public spaces. Jaipur's design reflected the planning ideas and knowledge of the period. In 1876, many buildings were painted pink to welcome the Prince of Wales, helping create the appearance for which the city is now famous. Jaipur later became part of independent India and continued to grow as an important centre of administration, trade and tourism. Its historic walled city was recognised as a UNESCO World Heritage Site in 2019. Today, Jaipur preserves many examples of royal architecture and traditional craftsmanship while also developing as a modern urban centre.",

        "Jaipur's culture reflects the wider traditions of Rajasthan. Folk music, traditional dances, colourful clothing, jewellery and handicrafts are important parts of local life. The city is especially known for block printing, blue pottery, gemstone work and traditional textiles. Festivals and fairs bring people together through music, performances, food and craft displays. Popular dishes include dal baati churma and pyaaz kachori, which are widely available in local restaurants and markets. Visitors can learn about local traditions by exploring heritage areas, craft workshops and museums. At religious sites and historic buildings, travellers should follow local rules and respect the cultural importance of these places.",

        [
            ["Hawa Mahal", "An iconic palace facade built in 1799. Its many small windows were designed to allow royal women to observe street life while maintaining privacy."],
            ["Amber Fort", "A historic hilltop fort near Jaipur with large courtyards, gateways and decorated halls. It reflects the history and architecture of the former Amber kingdom."],
            ["City Palace", "A palace complex in central Jaipur that reflects the city's royal history. Parts of the complex contain collections connected with the former royal household."],
            ["Jantar Mantar", "An astronomical observatory built under Sawai Jai Singh II. Its large instruments were designed to observe celestial movements and measure time."]
        ],

        [
            ["Dal Baati Churma", "A well-known Rajasthani meal combining lentils, baked wheat dumplings and a sweet preparation made from crushed wheat."],
            ["Ghewar", "A traditional disc-shaped sweet associated with Rajasthan. It is especially popular during festivals and celebrations."],
            ["Pyaaz Kachori", "A savoury pastry filled with seasoned onion. It is commonly available in Jaipur's snack shops and local markets."]
        ],

        "October to March is generally a comfortable time to visit Jaipur. Daytime temperatures are often more suitable for walking around forts, palaces and markets. Summers can be very hot, so visitors should carry water and plan outdoor sightseeing carefully.",

        "Jaipur has an airport, a major railway station and road connections to Delhi and other cities in Rajasthan. Visitors can use taxis, buses and local transport to reach forts, markets and historic sites. Check attraction opening times and transport schedules before travelling."
    ),

    manali: makeGuide(
        "Manali, Himachal Pradesh",
        "Explore Himalayan scenery and mountain traditions",

        "Manali is a mountain town in Himachal Pradesh, located in the Kullu Valley. It is surrounded by mountains, forests, villages and the Beas River. Visitors come to enjoy Himalayan scenery, explore temples and local markets, and experience seasonal outdoor activities. Nearby areas offer mountain viewpoints, walking routes and opportunities to learn about local traditions. Manali is also a starting point for journeys to other parts of the Himalayas. Its natural beauty makes it popular throughout the year, although weather and road conditions can change quickly.",

        "Manali's history is connected with the wider Kullu Valley and the communities that have lived in this Himalayan region for generations. Traditional settlements, temples and local customs reflect the importance of agriculture, trade and religious life in the mountains. The name Manali is traditionally linked with Manu in Hindu mythology. Over time, better road connections and the growth of tourism helped the town develop into a major travel destination. Hotels, restaurants and other visitor services have expanded as more people visit the area. Tourism has also created challenges related to traffic, waste and pressure on the natural environment. Responsible travel and respect for local communities are important for protecting Manali's heritage.",

        "Manali's culture reflects Himachali traditions, mountain lifestyles and local religious practices. Traditional wooden architecture, woollen clothing, handicrafts and regional food are common features of the area. Temple festivals and community celebrations remain important in nearby villages. Local dishes such as siddu and dham reflect the food traditions of Himachal Pradesh. Visitors can explore local markets to find handmade items and regional products. When visiting temples and villages, travellers should follow local customs, respect religious places and ask permission before photographing people. Keeping mountain trails clean and avoiding damage to plants and wildlife also helps protect the region.",

        [
            ["Hadimba Devi Temple", "A historic wooden temple set among deodar trees. Its architecture and religious importance make it one of Manali's best-known landmarks."],
            ["Solang Valley", "A mountain valley known for its views and seasonal outdoor activities. Weather and activity availability vary throughout the year."],
            ["Old Manali", "An area with traditional settlements, guesthouses, cafes and mountain views. It offers a different atmosphere from the busy central market."],
            ["Vashisht", "A village near Manali known for temple traditions and hot springs. Visitors should respect the local community and follow site rules."]
        ],

        [
            ["Siddu", "A traditional Himachali steamed bread that may contain a filling and is often served with ghee or local accompaniments."],
            ["Dham", "A traditional festive meal in Himachal Pradesh, usually consisting of several dishes served together. Recipes vary by region and occasion."],
            ["Babru", "A wheat-based snack with a seasoned filling, often served with chutney."]
        ],

        "March to June is popular for sightseeing because the weather is often milder. Winter can bring snow to nearby areas and create opportunities for snow-related activities, but roads may close because of snow, landslides or bad weather. Check forecasts and road advisories before travelling.",

        "Manali is mainly reached by road from towns and cities in Himachal Pradesh and neighbouring states. Some major railway and air connections require onward road travel. Journey times can vary because of traffic, road repairs and weather. Book reliable transport and check local advisories before travelling to mountain areas."
    ),

    andhraPradesh: makeGuide(
        "Andhra Pradesh, India",
        "Explore historic temples, coastal scenery and Telugu traditions",

        "Andhra Pradesh is a state in southeastern India with a long coastline along the Bay of Bengal. It is known for its ancient temples, fertile river plains, beaches, agricultural areas and historic towns. The state has a strong connection with Telugu language and literature. Visitors can explore religious sites, coastal cities, traditional markets and areas of natural beauty. Tirupati is an important pilgrimage destination, while Visakhapatnam is known for its beaches and coastal setting. The state's landscape includes hills, rivers, farmland and seaside areas, giving travellers a variety of places to explore.",

        "The history of Andhra Pradesh includes several important dynasties and kingdoms. The Satavahanas played an important role in the history of the Deccan, while later rulers supported temples, trade and regional art. The Vijayanagara Empire also influenced the wider region's political and cultural history. Ancient Buddhist sites and historic temples show that the area was connected with religious learning, trade and artistic development. Telugu literature grew over many centuries and became an important part of regional identity. In 1953, Andhra State was formed, and Andhra Pradesh was created in 1956. The state was reorganised in 2014 when Telangana became a separate state. Andhra Pradesh continues to preserve historic monuments, religious traditions and cultural practices.",

        "Telugu is the main language of Andhra Pradesh and is an important part of local identity. The state is known for Kuchipudi, a classical dance form that developed in the region. Traditional music, literature, handloom weaving and temple festivals are also important. Festivals such as Sankranti are celebrated with family gatherings, special food, decorations and local customs. Regional cuisine often includes rice, lentils, vegetables, tamarind and spices. Handloom products and traditional crafts can be found in different towns. Visitors should respect religious customs at temples and follow local guidance at crowded pilgrimage sites.",

        [
            ["Tirumala Temple", "A major Hindu pilgrimage destination in the Tirumala hills near Tirupati. Visitors should check current entry and darshan arrangements before travelling."],
            ["Araku Valley", "A hill region known for green landscapes, coffee plantations and views of the Eastern Ghats."],
            ["Visakhapatnam", "A coastal city with beaches, viewpoints, a harbour and access to nearby natural attractions."],
            ["Lepakshi", "A historic village known for its temple architecture, stone carvings and links with the Vijayanagara period."]
        ],

        [
            ["Pulihora", "A tangy rice dish prepared with tamarind, spices and other ingredients. It is often served during festivals and family occasions."],
            ["Gongura Pachadi", "A tangy chutney made with gongura leaves. It is a well-known part of Andhra cuisine."],
            ["Pootharekulu", "A delicate traditional sweet made using thin rice starch sheets and a sweet filling."]
        ],

        "October to March is generally suitable for many sightseeing trips. Coastal areas can be hot and humid during summer, and heavy rain or cyclones may affect travel at certain times of the year. Check weather conditions before visiting beaches and coastal destinations.",

        "Visakhapatnam and Vijayawada are major transport centres in Andhra Pradesh. The state has railway and road connections with many Indian cities, and Visakhapatnam has an airport. Tirupati also has transport links for visitors travelling to the pilgrimage area. Check current schedules and local arrangements before departure."
    ),

    ArunachalPradesh: makeGuide(
        "Arunachal Pradesh, India",
        "Discover Himalayan valleys, forests and diverse local traditions",

        "Arunachal Pradesh is a mountainous state in northeastern India. It is known for the Eastern Himalayas, deep valleys, rivers, forests and a wide range of plants and animals. The state is home to many Indigenous communities, each with its own languages, customs and traditions. Visitors can explore mountain scenery, monasteries, villages and nature destinations. Tawang is known for its important Buddhist monastery, while Ziro Valley is recognised for its landscape and cultural heritage. Because many areas are remote and mountainous, travel requires planning and attention to weather and road conditions.",

        "Arunachal Pradesh has a long history of settlement by many Indigenous communities. Their traditional systems of community life, farming, crafts and local leadership have helped shape the region's identity. The area has also had historical links with neighbouring Himalayan regions through trade, religion and cultural exchange. Buddhist traditions have a strong presence in parts of the state, particularly around Tawang and other western areas. Modern administration developed over time, and the region became the Union Territory of Arunachal Pradesh in 1972. It became a full state of India on 20 February 1987. Today, its heritage includes monasteries, village traditions, local crafts and the knowledge communities have developed while living in mountain environments.",

        "The culture of Arunachal Pradesh is highly diverse because the state is home to many different communities. Traditional weaving, bamboo and cane crafts, folk songs and dances are important in many areas. Festivals often celebrate community life, seasonal changes, farming and religious beliefs. Buddhist monasteries and festivals are significant in some districts, while other communities follow their own traditional practices. Local food often includes rice, vegetables, meat and dishes prepared with regional herbs. Visitors should learn about local customs before entering villages or religious sites. Respecting community rules and asking permission before photography helps support responsible cultural tourism.",

        [
            ["Tawang Monastery", "A major Buddhist monastery known for its religious importance, architecture and mountain setting."],
            ["Ziro Valley", "A scenic valley with fields, hills and Apatani cultural heritage. Visitors should respect village customs and local rules."],
            ["Sela Pass", "A high mountain pass with dramatic views. Snow, fog and changing weather can affect road safety."],
            ["Namdapha National Park", "A large protected forest area known for rich biodiversity. Visitors should follow conservation rules and local guidance."]
        ],

        [
            ["Thukpa", "A noodle soup popular in Himalayan areas. It is often prepared with vegetables or meat and served hot."],
            ["Momos", "Dumplings that are commonly available in local eateries, with different fillings and cooking styles."],
            ["Apong", "A traditional rice-based drink associated with some communities. Customs and preparation vary across the region."]
        ],

        "March to April and October to November can be suitable for many visits, but the best period depends on altitude and location. Heavy rain, landslides, snow and road closures can affect travel. Check local forecasts and road updates before leaving.",

        "Itanagar and other towns connect visitors with different parts of Arunachal Pradesh by road. Some routes involve long mountain journeys. Entry permits may be required for travellers, depending on citizenship and destination. Check current permit rules, road conditions and weather advisories before planning a trip."
    ),

    assam: makeGuide(
        "Assam, India",
        "Explore tea gardens, river islands, wildlife and Assamese traditions",

        "Assam is a state in northeastern India, known for the Brahmaputra River, tea gardens, green hills, wildlife reserves and rich cultural traditions. The river shapes much of the landscape and supports farming, fishing and transport in many areas. Assam is one of India's best-known tea-producing regions. Visitors can explore national parks, historic temples, river islands and traditional communities. Kaziranga National Park is famous for the Indian one-horned rhinoceros, while Majuli is known for its river-island setting and cultural institutions. Assam offers a mix of nature, history and everyday life that can be explored through towns, villages and local markets.",

        "Assam has a long history that includes the ancient kingdom of Kamarupa and the Ahom kingdom, which ruled much of the region for several centuries. The Ahoms developed systems of administration and left important historical sites and cultural traditions. Assam was also connected with regional trade and religious movements. During British rule, commercial tea production expanded and became a major part of the economy. The region experienced important political and social changes during the colonial period and after Indian independence. Today, Assam's heritage can be seen in its temples, historic monuments, traditional settlements, tea estates and cultural institutions. Its history reflects the contributions of many communities that have lived in the Brahmaputra Valley and surrounding hills.",

        "Assamese is an important language in the state, and the culture also includes many other languages and community traditions. Bihu is the best-known festival and is connected with farming seasons, music, dance and community celebrations. Traditional handloom weaving, silk production and local crafts are important in many households. Assamese cuisine often includes rice, fish, vegetables, herbs and simple regional preparations. Tea is also an important part of the state's identity and economy. Visitors can learn about local traditions at festivals, cultural centres, markets and villages. At wildlife sites, travellers should follow park rules, avoid disturbing animals and help protect the natural environment.",

        [
            ["Kaziranga National Park", "A UNESCO World Heritage Site famous for its population of Indian one-horned rhinoceroses and other wildlife."],
            ["Kamakhya Temple", "An important pilgrimage site on Nilachal Hill in Guwahati, visited by many devotees throughout the year."],
            ["Majuli", "A large river island known for satras, traditional performances and Assamese cultural heritage. River conditions can affect transport."],
            ["Sivasagar", "A historic town with monuments and structures connected with the Ahom kingdom."]
        ],

        [
            ["Assamese Thali", "A meal that may include rice, vegetables, lentils, fish and regional side dishes."],
            ["Pitha", "Traditional rice-based snacks prepared in different forms, especially during festivals."],
            ["Masor Tenga", "A tangy fish curry commonly associated with Assamese cuisine."]
        ],

        "October to April is generally suitable for many sightseeing activities. The monsoon brings heavy rain and may cause flooding, especially near rivers. Wildlife viewing conditions vary by park and season, so check official opening information before travelling.",

        "Guwahati is Assam's main transport gateway, with air, railway and road connections. Other towns are linked by road and rail, while river transport serves some areas. Travel to wildlife parks and river islands may require additional local transport. Check current weather, ferry schedules and park access rules before departure."
    ),

    bihar: makeGuide(
        "Bihar, India",
        "Explore ancient learning, Buddhist heritage and historic towns",

        "Bihar is a state in eastern India with a long history of learning, religion and political development. The Ganges River and its tributaries flow through large parts of the state, supporting farming and settlement. Bihar is closely connected with the lives of Gautama Buddha and Mahavira, the founders of Buddhism and Jainism. Bodh Gaya, Nalanda and Rajgir attract visitors interested in history and spiritual traditions. The state also has old temples, historic towns, local markets and important cultural festivals. Visitors can explore ancient monuments while learning about the ideas and traditions that developed in this region over many centuries.",

        "Bihar was part of ancient Magadha, one of the most influential kingdoms in early Indian history. Magadha later became central to the Mauryan Empire, which reached a high point under Emperor Ashoka. The region is also closely connected with the life of Gautama Buddha, who attained enlightenment at Bodh Gaya, and with Mahavira, an important teacher of Jainism. Nalanda developed into a renowned centre of learning that attracted students and scholars from different places. Over the centuries, the region experienced changes in dynasties, administration and trade. Bihar became a separate province in 1912 during British rule and became a state in independent India. In 2000, the southern part of Bihar became the separate state of Jharkhand. Bihar's archaeological sites and religious landmarks continue to attract historians, pilgrims and travellers.",

        "Bihar's culture includes several languages and regional traditions, including Bhojpuri, Maithili and Magahi. Chhath Puja is one of the state's best-known festivals and involves prayers and offerings to the Sun. Folk music, local theatre, traditional crafts and family celebrations are also important parts of community life. The region has a rich tradition of sweets and savoury foods, with recipes varying between districts. Litti chokha is widely associated with Bihar, while thekua is prepared for festivals and family occasions. Visitors can learn about local traditions by visiting markets, heritage sites and cultural events. At Buddhist and Jain pilgrimage sites, visitors should respect religious customs and keep historic places clean.",

        [
            ["Mahabodhi Temple", "A major Buddhist pilgrimage site in Bodh Gaya associated with the place where Gautama Buddha attained enlightenment."],
            ["Nalanda", "The remains of an ancient centre of learning that attracted students and scholars from across Asia."],
            ["Rajgir", "A historic town surrounded by hills and associated with Buddhist, Jain and ancient Magadha heritage."],
            ["Vikramshila", "An archaeological site connected with an important ancient Buddhist learning centre."]
        ],

        [
            ["Litti Chokha", "Roasted wheat balls filled with sattu and served with mashed vegetables, often with chutney or other accompaniments."],
            ["Thekua", "A traditional sweet made with wheat flour and jaggery or sugar, especially associated with Chhath Puja."],
            ["Khaja", "A layered sweet pastry associated with parts of Bihar and commonly found at local sweet shops."]
        ],

        "October to March is usually comfortable for heritage visits and outdoor sightseeing. Summers can be very hot, while monsoon rain may affect road travel and river areas. Check local conditions before planning long outdoor visits.",

        "Patna is the main transport gateway, with an airport, railway connections and roads to other cities. Bodh Gaya, Rajgir and Nalanda can be reached by road, with routes varying by starting point. Visitors should check train schedules, local transport and monument opening times before travelling."
    ),

    Chhattisgarh: makeGuide(
        "Chhattisgarh, India",
        "Discover forests, waterfalls, historic sites and tribal traditions",

        "Chhattisgarh is a state in central India known for its forests, rivers, waterfalls, wildlife and diverse communities. Large areas of the state have natural landscapes that support many kinds of plants and animals. It also contains historic temples, archaeological sites and villages where traditional crafts remain important. Chitrakote Falls is one of its best-known natural attractions, while Sirpur is important for its archaeological and religious heritage. Visitors interested in nature can explore protected forest areas, while those interested in history can discover old temples and monuments. Travel plans should take account of distances between attractions and local conditions in rural areas.",

        "The region now known as Chhattisgarh has a long history of settlement, with many Indigenous communities maintaining their own customs and local traditions. Over different periods, parts of the region were ruled by dynasties and kingdoms that supported temples, trade and agriculture. Sirpur became an important historical centre and contains remains associated with Buddhist, Hindu and Jain traditions. The area later experienced changes under regional rulers and British administration. After Indian independence, it remained part of Madhya Pradesh until Chhattisgarh became a separate state on 1 November 2000. Since statehood, Raipur has developed as an important centre of administration, education and business. The state's heritage includes archaeological remains, traditional community life, historic religious sites and craft traditions.",

        "Chhattisgarh's culture reflects the traditions of many communities, including Indigenous groups with distinctive languages, music, dances and festivals. Folk dances such as Panthi and Raut Nacha are associated with particular communities and celebrations. Local crafts include metalwork, woodwork, bamboo products and traditional weaving. Many festivals are connected with farming, seasonal changes and community gatherings. The local diet often includes rice, lentils, vegetables and regional snacks. Dishes such as chila and fara are found in local food traditions. Visitors should learn about community customs before entering village areas, ask permission before taking photographs and respect local rules at religious or protected sites.",

        [
            ["Chitrakote Falls", "A broad waterfall on the Indravati River, known for its wide flow and surrounding forest scenery."],
            ["Sirpur", "An archaeological area with remains connected with Buddhist, Hindu and Jain heritage."],
            ["Barnawapara Wildlife Sanctuary", "A protected natural area known for forests and wildlife. Visitors should follow conservation rules and park guidance."],
            ["Bhoramdeo Temple", "A historic temple complex known for its stone carvings and regional architectural style."]
        ],

        [
            ["Chila", "A savoury pancake prepared using rice or lentil batter, with recipes varying by household."],
            ["Faraa", "A steamed rice-based snack often served with chutney or other accompaniments."],
            ["Bafauri", "A steamed preparation made mainly from ground lentils and spices."]
        ],

        "October to February is generally comfortable for sightseeing and visiting outdoor attractions. Monsoon rain can make roads and waterfall areas difficult to access. Always follow safety instructions near rivers, waterfalls and forest areas.",

        "Raipur is the main transport gateway, with air, rail and road connections. Other destinations may require several hours of road travel. Local transport availability can vary outside major towns. Check current road conditions, attraction access and local guidance before visiting remote areas."
    ),


    gujarat: makeGuide(
        "Gujarat, India",
        "Explore ancient heritage, colourful traditions and the white desert",
        "Gujarat is a state in western India known for its long coastline, ancient cities, beautiful temples, historic forts, wildlife and traditional handicrafts. It is home to the famous white salt desert of the Rann of Kutch and the Statue of Unity near the Narmada River. Gujarat offers many different travel experiences, including religious tourism, heritage walks, wildlife exploration, beach visits and cultural festivals. Ahmedabad is an important centre of business, architecture and history.",
        "Gujarat has a long history of trade and settlement. Lothal, an important archaeological site, is associated with the ancient Indus Valley Civilisation and its maritime trade. Over the centuries, the region was ruled by different dynasties and developed important trading towns, temples and ports. Ahmedabad became a major historic city known for its architecture and textile trade. Gujarat played an important role in India's freedom movement, particularly through Mahatma Gandhi, who was born in Porbandar. The modern state of Gujarat was formed on 1 May 1960.",
        "Gujarati culture is known for its hospitality, colourful clothing, folk music, traditional dance and strong food traditions. Garba and Dandiya Raas are popular dances, especially during Navratri. Gujarati is the main language, although Hindi and English are also widely understood in many cities. Bandhani tie-dye, Patola silk, embroidery, wood carving and traditional jewellery reflect the region's artistic skills. Festivals such as Navratri, Uttarayan and the Rann Utsav attract visitors from across India and other countries.",
        [
            ["Rann of Kutch", "A vast seasonal salt marsh that becomes a striking white landscape in the dry season. Visitors can enjoy local crafts, cultural performances and desert scenery during the Rann Utsav."],
            ["Statue of Unity", "A monumental statue of Sardar Vallabhbhai Patel near the Narmada River. The surrounding area includes viewpoints, gardens and visitor attractions."],
            ["Somnath Temple", "A famous coastal temple dedicated to Lord Shiva. It has great religious and historical importance and offers views of the Arabian Sea."],
            ["Sabarmati Ashram", "A historic place in Ahmedabad associated with Mahatma Gandhi and India's freedom movement."],
            ["Rani ki Vav", "A UNESCO World Heritage stepwell in Patan, famous for its detailed stone carvings and impressive architecture."]
        ],
        [
            ["Dhokla", "A soft, steamed savoury snack commonly prepared from fermented gram flour or other lentil-based mixtures."],
            ["Thepla", "A spiced flatbread often made with wheat flour, fenugreek leaves and Indian spices."],
            ["Undhiyu", "A traditional mixed vegetable dish associated with winter and Gujarati festive meals."],
            ["Khandvi", "Thin, soft rolls made from gram flour and yoghurt, usually seasoned with mustard seeds and curry leaves."]
        ],
        "November to February is generally comfortable for sightseeing. The winter season is especially popular for visiting the Rann of Kutch. Festival dates and desert conditions can vary each year.",
        "Ahmedabad, Vadodara, Surat and Rajkot are major transport centres. Ahmedabad has an international airport and strong rail and road connections. Check local transport and accommodation availability during major festivals."
    ),

    haryana: makeGuide(
        "Haryana, India",
        "Discover historic battlefields, rural traditions and modern cities",
        "Haryana is a state in northern India known for its agricultural land, historic towns, religious sites and growing modern cities. It surrounds much of Delhi and includes important business centres such as Gurugram and Faridabad. The state offers a mix of historical tourism, nature visits, pilgrimage destinations and rural experiences. Its green fields, traditional villages and cultural festivals show an important part of northern India's heritage.",
        "Haryana has a long history connected with ancient settlements and important events described in Indian historical and religious traditions. Kurukshetra is traditionally associated with the Mahabharata and the Bhagavad Gita. The region later came under several kingdoms and empires because of its location on important routes in northern India. Haryana became a separate state on 1 November 1966 after the reorganisation of Punjab. Agriculture and industrial development have both played major roles in its modern growth.",
        "Haryanvi culture is known for folk songs, traditional dance, wrestling, rural sports and community celebrations. Haryanvi and Hindi are widely spoken. Traditional clothing, local crafts and village fairs remain important in many areas. The state has a strong sporting culture and has produced athletes who have represented India in national and international competitions. Festivals such as Teej, Baisakhi and seasonal harvest celebrations bring communities together.",
        [
            ["Kurukshetra", "A historic and religious region associated with the Mahabharata tradition. Important sites include Brahma Sarovar and places connected with the teachings of the Bhagavad Gita."],
            ["Sultanpur National Park", "A protected wetland near Gurugram known for its birdlife. It is a popular destination for birdwatching, especially during the migratory season."],
            ["Morni Hills", "A scenic hill area near Panchkula with forest landscapes, viewpoints and opportunities for short walks."],
            ["Pinjore Gardens", "Historic Mughal-style gardens known for landscaped grounds, water features and seasonal cultural events."],
            ["Rakhigarhi", "An important archaeological site associated with the Indus Valley Civilisation, offering insight into ancient urban life."]
        ],
        [
            ["Bajra Khichdi", "A filling traditional dish made with pearl millet and often combined with lentils."],
            ["Hara Cholia", "A preparation made with fresh green chickpeas, commonly cooked with spices."],
            ["Bajra Roti", "A flatbread made from pearl millet flour and often served with vegetables or yoghurt."],
            ["Kadhi", "A yoghurt-based curry thickened with gram flour and seasoned with spices."]
        ],
        "October to March is generally pleasant for sightseeing. Winter is suitable for exploring historic sites and wetlands, while summers can be very hot.",
        "Haryana has extensive road and rail connections. Delhi and Chandigarh are useful gateways, while Gurugram and Faridabad connect well with the Delhi metropolitan transport network. Check access conditions before visiting protected areas."
    ),

    HimachalPradesh: makeGuide(
        "Himachal Pradesh, India",
        "Explore Himalayan valleys, mountain villages and peaceful landscapes",
        "Himachal Pradesh is a Himalayan state in northern India known for snow-covered mountains, green valleys, rivers, forests, apple orchards and traditional hill towns. It attracts visitors interested in nature, hiking, winter sports, temples and village life. Shimla, Manali, Dharamshala and Dalhousie are popular destinations. Each valley has its own scenery, architecture and local customs, making the state suitable for many different kinds of travellers.",
        "The region developed through a collection of historic hill states and mountain communities. Local rulers built temples, forts and settlements adapted to the Himalayan landscape. The area also became important during the British period, when Shimla served as the summer capital of British India. Himachal Pradesh became a full state of India on 25 January 1971. Its history reflects the influence of local kingdoms, religious traditions and connections between the Himalayan regions and the plains.",
        "Himachali culture varies from one valley to another. Folk music, traditional dances, colourful caps, woollen weaving, wood carving and temple fairs are important features. Hindi and several local Pahari languages are spoken. Festivals often include community meals, music and processions. The state's traditional wooden temples and stone-and-wood houses show how local communities adapted their architecture to mountain weather and available materials.",
        [
            ["Shimla", "A historic hill station known for colonial-era buildings, mountain views, markets and walks along the Ridge and Mall Road."],
            ["Dharamshala", "A mountain destination with Tibetan cultural institutions, monasteries, markets and views of the Dhauladhar range."],
            ["Manali", "A popular Himalayan town known for mountain scenery, nearby villages, temples and access to outdoor activities."],
            ["Great Himalayan National Park", "A UNESCO World Heritage property protecting mountain forests, wildlife and rich biodiversity."],
            ["Kangra Fort", "A historic fort associated with the Kangra region and its former ruling families, offering views of the surrounding landscape."]
        ],
        [
            ["Dham", "A traditional festive meal served at celebrations and community gatherings. The dishes vary by region."],
            ["Siddu", "A steamed wheat bread traditionally prepared in parts of Himachal Pradesh and often served with ghee or chutney."],
            ["Madra", "A regional dish made with pulses, yoghurt and spices."],
            ["Babru", "A local snack made from wheat dough filled with a spiced black gram mixture."]
        ],
        "March to June is popular for mild weather and outdoor activities. September to November is also suitable for many destinations. Winter brings snow to some areas, but road conditions can change quickly.",
        "Shimla, Kullu, Dharamshala and other towns have road connections, while rail access varies by destination. Check weather forecasts, road closures, landslide warnings and snow conditions before travelling in the mountains."
    ),

    Jharkhand: makeGuide(
        "Jharkhand, India",
        "Discover forest landscapes, waterfalls and Indigenous heritage",
        "Jharkhand is a state in eastern India known for its forested plateaus, waterfalls, hills, rivers, mineral resources and rich Indigenous heritage. The landscape includes rocky hills, green forests and scenic picnic areas. Ranchi, the state capital, is a major gateway to many natural attractions. Jharkhand also has important religious sites, archaeological remains and communities with distinct languages, art, music and traditions.",
        "The region has a long history shaped by Indigenous communities, local kingdoms and forest-based ways of life. Its mineral resources later became important to India's industrial development. The region was part of Bihar before Jharkhand became a separate state on 15 November 2000, the birth anniversary of tribal leader Birsa Munda. Ranchi was chosen as the capital. The state's heritage includes historic settlements, religious centres and movements connected with land, identity and community rights.",
        "Jharkhand has a diverse cultural life shaped by communities such as the Santhal, Munda, Oraon and Ho, among others. Sarhul celebrates the relationship between communities and nature, while Karma is associated with seasonal and community traditions. Folk dances, drums, traditional songs, woodcraft, painting and hand-made objects are important cultural expressions. Hindi is widely used, while several regional and Indigenous languages are spoken across the state.",
        [
            ["Betla National Park", "A protected forest area in the Palamu region known for wildlife, woodland landscapes and nature experiences. Sightings of animals are never guaranteed."],
            ["Netarhat", "A high plateau known for forest scenery, sunrise and sunset viewpoints, and cooler weather than many nearby lowland areas."],
            ["Deoghar", "An important pilgrimage destination known for Baba Baidyanath Dham, one of the major Shiva pilgrimage sites in India."],
            ["Hundru Falls", "A well-known waterfall near Ranchi formed by the Subarnarekha River. The scenery is especially impressive during the rainy season, although access can be slippery."],
            ["Dassam Falls", "A scenic waterfall near Ranchi surrounded by green landscapes and popular for short nature trips."]
        ],
        [
            ["Dhuska", "A popular local snack made from a rice-and-lentil batter and deep-fried. It is often served with chickpea curry."],
            ["Rugra", "A seasonal edible mushroom enjoyed in parts of Jharkhand when available."],
            ["Thekua", "A sweet snack made from wheat flour and jaggery, also prepared for festivals."],
            ["Pitha", "A family of traditional rice-based snacks that may be steamed or cooked with different fillings."]
        ],
        "October to March is generally comfortable for sightseeing and outdoor trips. Waterfalls are often fuller during the monsoon, but heavy rain can make roads and rocks dangerous.",
        "Ranchi is the main air, rail and road hub. Deoghar, Jamshedpur and Dhanbad are also important travel centres. Check local road conditions and park rules before visiting forests and waterfalls."
    ),

    Karnataka: makeGuide(
        "Karnataka, India",
        "Explore historic kingdoms, ancient temples and diverse landscapes",
        "Karnataka is a state in southern India with a wide variety of landscapes, including the Western Ghats, Arabian Sea coastline, forests, coffee-growing hills and the Deccan Plateau. It is known for historic temples, royal palaces, ancient ruins, wildlife reserves and modern technology centres. Bengaluru is a major technology and business city, while Mysuru, Hampi, Coorg and coastal towns attract visitors interested in culture, history and nature.",
        "Karnataka's history includes the rule of the Chalukyas, Rashtrakutas, Hoysalas and the Vijayanagara Empire. Hampi was the capital of the Vijayanagara Empire and remains an important archaeological landscape. Mysuru later became a major centre under the Wodeyar dynasty. The region also contains historic Jain, Hindu and Buddhist sites. The modern state was formed in 1956 as Mysore State and was renamed Karnataka in 1973.",
        "Kannada is the main language and has a long literary tradition. Karnataka is known for classical music, Yakshagana theatre, folk dances, Mysore painting, sandalwood crafts and traditional weaving. Festivals such as Mysuru Dasara are celebrated with cultural programmes and processions. Food traditions differ between the coast, northern districts, the Malnad region and southern cities, reflecting the state's varied geography and communities.",
        [
            ["Hampi", "A UNESCO World Heritage Site containing the remains of the Vijayanagara capital, including temples, market streets, stone monuments and dramatic rocky scenery."],
            ["Mysuru Palace", "A famous royal palace known for its detailed architecture, decorative interiors and illuminated appearance during special occasions."],
            ["Coorg", "Also known as Kodagu, this hill region is known for coffee estates, forests, waterfalls and scenic drives."],
            ["Hoysaleswara Temple", "A historic temple in Halebidu famous for detailed stone carvings and the artistic achievements of the Hoysala period."],
            ["Jog Falls", "A major waterfall in Karnataka that is particularly impressive during and after the monsoon, depending on water levels."]
        ],
        [
            ["Bisi Bele Bath", "A flavourful dish made with rice, lentils, vegetables and spices."],
            ["Mysore Pak", "A traditional sweet made with gram flour, sugar and ghee, associated with Mysuru."],
            ["Masala Dosa", "A thin fermented rice-and-lentil crepe filled with a spiced potato mixture."],
            ["Ragi Mudde", "A traditional food made from finger millet flour and usually served with curry or lentil-based dishes."]
        ],
        "October to March is suitable for many cities and heritage sites. The Western Ghats are lush during the monsoon, but heavy rain may affect hiking and road travel.",
        "Bengaluru is the state's main air, rail and road hub. Mysuru, Mangaluru, Hubballi and other cities provide additional connections. Travel times can be long between inland heritage sites and coastal or hill destinations."
    ),

    Kerala: makeGuide(
        "Kerala, India",
        "Experience peaceful backwaters, green hills and coastal traditions",
        "Kerala is a state in southwestern India known for its backwaters, beaches, tropical forests, spice-growing regions and the Western Ghats. Its landscape includes coastal towns, rivers, lagoons, tea gardens and wildlife habitats. Visitors can enjoy boat journeys, heritage walks, nature trips, traditional performances and local food. Kochi, Munnar, Alappuzha, Wayanad and Thiruvananthapuram are among the well-known destinations.",
        "Kerala's history has been shaped by maritime trade, spice production and connections with traders from different parts of the world. Historic ports on the Malabar Coast connected the region with trade networks across the Arabian Sea. Different kingdoms developed temples, palaces and trading centres. The modern state of Kerala was formed on 1 November 1956 through the reorganisation of Malayalam-speaking regions. Its history reflects a mix of local traditions and long-standing international connections.",
        "Malayalam is the main language of Kerala. The state is known for Kathakali, Mohiniyattam, Theyyam, traditional boat races, mural painting and handloom textiles. Onam is a major festival celebrated with floral decorations, special meals and cultural events. Temple festivals and other religious celebrations are also important. Kerala's food traditions use rice, coconut, spices, seafood and vegetables in many different combinations.",
        [
            ["Alappuzha Backwaters", "A network of canals, lakes and lagoons where visitors can experience Kerala's waterways by boat. Overnight houseboat trips are available on selected routes."],
            ["Munnar", "A hill destination known for tea gardens, misty viewpoints, cool weather and access to mountain landscapes."],
            ["Fort Kochi", "A historic coastal area with heritage buildings, old trading streets, museums, cafés and the famous Chinese fishing nets nearby."],
            ["Periyar National Park", "A protected landscape in Thekkady known for forests, a reservoir and opportunities for guided nature experiences."],
            ["Wayanad", "A green hill district with forests, waterfalls, caves, plantations and scenic rural areas."]
        ],
        [
            ["Appam and Stew", "A soft fermented rice pancake commonly served with a mildly spiced vegetable, chicken or other stew."],
            ["Puttu and Kadala Curry", "Steamed cylinders of rice flour and coconut served with a black chickpea curry."],
            ["Sadya", "A traditional festive meal served with several vegetarian dishes, often on a banana leaf."],
            ["Kerala Fish Curry", "A regional curry that often uses local fish, spices and tamarind or another souring ingredient, depending on the recipe."]
        ],
        "October to March is popular for many destinations. The monsoon season brings heavy rain and lush scenery, but may affect beach activities, hiking and road conditions.",
        "Kochi, Thiruvananthapuram and Kozhikode are major transport hubs. Kerala has extensive rail and road connections, and several airports serve different parts of the state. Check monsoon advisories before planning outdoor activities."
    ),

    MadhyaPradesh: makeGuide(
        "Madhya Pradesh, India",
        "Explore ancient temples, historic forts and wildlife reserves",
        "Madhya Pradesh is a large state in central India known for archaeological sites, historic cities, temples, forts, forests and tiger reserves. It offers a mix of heritage tourism, religious journeys and wildlife experiences. The landscape includes plateaus, river valleys and forested areas. Bhopal, Indore, Gwalior, Jabalpur and Ujjain are important cities, each offering different cultural and historical experiences.",
        "The region has been home to ancient settlements and several powerful kingdoms. The Mauryas, Guptas, Paramaras and other dynasties influenced its history and architecture. Later, regional rulers built forts, palaces and temples. Khajuraho developed as an important temple centre, while Sanchi became a major Buddhist site. Chhattisgarh separated from Madhya Pradesh in 2000, and Bhopal serves as the state capital.",
        "Madhya Pradesh has a rich mix of regional and Indigenous cultural traditions. Tribal art, Gond painting, folk music, dance, handloom weaving and metal crafts are important. Hindi is widely spoken, alongside several regional languages and dialects. Festivals, religious fairs and traditional markets are common across the state. The food varies by region and includes snacks, wheat-based dishes, lentils and local sweets.",
        [
            ["Khajuraho Temples", "A UNESCO World Heritage Site known for medieval temples, detailed stone carvings and impressive architectural design."],
            ["Sanchi Stupa", "A major Buddhist monument and UNESCO World Heritage Site associated with the spread of Buddhism in ancient India."],
            ["Kanha National Park", "A protected forest landscape known for wildlife, including tigers and barasingha. Animal sightings depend on natural conditions."],
            ["Gwalior Fort", "A historic hilltop fort with palaces, temples and views over Gwalior."],
            ["Bhimbetka Rock Shelters", "A UNESCO World Heritage Site containing prehistoric rock shelters and paintings that provide evidence of early human life."]
        ],
        [
            ["Poha", "Flattened rice cooked with spices and commonly served as a breakfast dish."],
            ["Bhutte ka Kees", "A regional dish made from grated corn cooked with milk and spices."],
            ["Dal Bafla", "A traditional wheat-based dish served with lentils and ghee."],
            ["Jalebi", "A popular sweet made by frying batter into spirals and soaking them in sugar syrup."]
        ],
        "October to March is generally comfortable for heritage visits and wildlife trips. Summer can be very hot, while monsoon conditions may affect forest access.",
        "Bhopal, Indore, Jabalpur and Gwalior are major transport centres. Wildlife reserves may require advance safari bookings, and park entry rules can change by season."
    ),

    Maharashtra: makeGuide(
        "Maharashtra, India",
        "Discover historic forts, vibrant cities and beautiful coastlines",
        "Maharashtra is a state in western India known for its large cities, historic forts, ancient caves, beaches and hill stations. Mumbai is a major financial and cultural centre, while Pune is known for education, industry and history. The state also includes the Western Ghats, Konkan coastline, vineyards, forests and religious destinations. Travellers can explore urban landmarks, archaeological sites, nature trails and traditional towns.",
        "Maharashtra has a long history of settlement and trade. Ancient Buddhist cave complexes at Ajanta and Ellora reflect important religious and artistic traditions. The region was shaped by several dynasties and later became closely associated with the Maratha kingdom under Chhatrapati Shivaji Maharaj. British rule influenced the growth of Mumbai as a major port and commercial city. Maharashtra became a separate state on 1 May 1960.",
        "Marathi is the main language of Maharashtra. Its cultural traditions include Lavani dance, Marathi theatre, folk music, traditional crafts and regional festivals. Ganeshotsav is widely celebrated, particularly in cities and towns. Warli painting, Paithani textiles and traditional metalwork are examples of local artistic heritage. Food varies across the state, from coastal seafood dishes to spicy inland meals and well-known street snacks.",
        [
            ["Ajanta Caves", "A UNESCO World Heritage Site known for Buddhist monuments, paintings and sculpture created over several centuries."],
            ["Ellora Caves", "A UNESCO World Heritage Site featuring Buddhist, Hindu and Jain monuments carved into rock."],
            ["Gateway of India", "A well-known waterfront landmark in Mumbai, built during the British period and located near the city's historic harbour."],
            ["Raigad Fort", "A hill fort closely associated with Chhatrapati Shivaji Maharaj and the history of the Maratha kingdom."],
            ["Mahabaleshwar", "A hill station known for forested hills, viewpoints, strawberry farms and pleasant weather during suitable seasons."]
        ],
        [
            ["Vada Pav", "A popular street food made with a spiced potato fritter served inside a bread roll."],
            ["Puran Poli", "A sweet flatbread filled with a mixture commonly made from lentils and jaggery."],
            ["Misal Pav", "A spicy curry made with sprouted beans and served with bread, often topped with crunchy ingredients."],
            ["Modak", "A traditional sweet dumpling associated with Ganesh Chaturthi, with fillings that vary by recipe."]
        ],
        "October to February is generally comfortable for cities and heritage visits. The monsoon brings lush scenery to the Western Ghats but may cause heavy rain and travel disruptions.",
        "Mumbai and Pune are major transport hubs, with additional airports and rail connections across the state. Long-distance travel may be needed between coastal areas, forts and cave sites, so plan routes in advance."
    ),

    Manipur: makeGuide(
        "Manipur, India",
        "Discover Loktak Lake, green hills and northeastern cultural heritage",
        "Manipur is a state in northeastern India known for its green hills, central valley, Loktak Lake, handloom traditions and classical dance. Imphal is the state capital and an important centre of history and culture. The state offers natural landscapes, local markets, historic sites and community festivals. Its combination of hills, wetlands and traditional settlements makes it an interesting destination for visitors who want to learn about northeastern India's cultural diversity.",
        "Manipur has a long history of local kingdoms, royal traditions and connections with neighbouring regions. Kangla, in Imphal, was an important historic and political centre. Manipur later became a princely state within independent India and became a full state on 21 January 1972. Its modern history includes important developments in education, sport, art and public life. Historical sites and community traditions remain important parts of its identity.",
        "Manipuri culture is known for its classical dance, traditional music, handloom weaving, handicrafts and community festivals. Meitei is widely spoken in the Imphal Valley, while several other languages are spoken among communities in the hills. Manipuri classical dance is recognised for its graceful movements and religious themes. Local markets, traditional clothing and regional food offer visitors insight into everyday life. Cultural practices differ among the state's many communities.",
        [
            ["Loktak Lake", "A large freshwater lake famous for floating masses of vegetation called phumdis. The lake supports local livelihoods and has a distinctive natural landscape."],
            ["Kangla Fort", "A historic site in Imphal associated with Manipur's former rulers and cultural heritage. Visitors can explore important structures and open grounds."],
            ["Keibul Lamjao National Park", "A unique wetland park on Loktak Lake associated with the endangered Sangai deer and its floating habitat."],
            ["Ima Keithel", "A well-known market in Imphal traditionally run by women, offering textiles, food, household goods and local products."],
            ["Shree Govindajee Temple", "An important temple in Imphal that reflects the region's religious traditions and architectural heritage."]
        ],
        [
            ["Eromba", "A traditional dish made with boiled vegetables and fermented ingredients, often combined with chilli."],
            ["Singju", "A local salad made from vegetables, herbs and other ingredients that vary by recipe."],
            ["Kangshoi", "A simple vegetable stew prepared with seasonal ingredients and herbs."],
            ["Chamthong", "Another name used for a traditional vegetable-based stew in Manipuri cuisine."]
        ],
        "October to March is often suitable for sightseeing, although weather varies between the valley and hills. Check local conditions and travel advisories before planning a trip.",
        "Imphal is the main transport gateway, with road connections to other parts of the state. Confirm current travel advisories, local transport arrangements and access rules before visiting remote areas or protected habitats."
    ),


    Meghalaya: makeGuide(
        "Meghalaya, India",
        "Explore living-root bridges, hidden caves and misty green hills",
        "Meghalaya is a beautiful state in northeastern India known for its green hills, heavy rainfall, waterfalls, caves and unique living-root bridges. The name Meghalaya means 'abode of clouds'. The state is home to the Khasi, Garo and Jaintia communities, each with its own languages, customs and traditions. Visitors can explore mountain villages, walk through forests, discover limestone caves and enjoy views of rivers and valleys. Shillong, the state capital, is known for its pleasant hill scenery, music, markets and cafés.",
        "The region has a long history shaped by Khasi, Garo and Jaintia communities and their traditional systems of local leadership. Many communities maintained their own customs and social structures before and during British rule. The Khasi Hills and other areas later became part of the wider political history of northeastern India. Meghalaya became an autonomous state within Assam in 1970 and a full state of India on 21 January 1972. Its historical heritage includes traditional villages, sacred forests, ancient pathways and community institutions.",
        "Meghalaya has a rich cultural life shaped by Khasi, Garo and Jaintia traditions. Khasi and Garo are important regional languages, while English is used for official purposes. Many Khasi and Garo communities follow matrilineal traditions, in which family descent is traced through the mother's line. Traditional music, community dances, weaving and seasonal festivals are important parts of local life. Festivals such as Wangala among the Garo and Shad Suk Mynsiem among the Khasi celebrate community, nature and traditional beliefs. The region is also known for its musical talent and strong local music culture.",
        [
            ["Living Root Bridges", "These remarkable bridges are formed by guiding the roots of rubber fig trees across streams and pathways. Some have developed over many years and show how local communities work with nature."],
            ["Dawki and Umngot River", "Dawki is known for the Umngot River, whose water can appear very clear during suitable conditions. Boat rides are popular, but water clarity changes with rainfall and other natural conditions."],
            ["Shillong", "The capital city is known for its hills, markets, music culture and nearby viewpoints. Visitors can explore local food, cultural sites and traditional shopping areas."],
            ["Cherrapunji (Sohra)", "A famous destination known for heavy rainfall, waterfalls, limestone caves and green valleys. The landscape is especially dramatic during and after the monsoon."],
            ["Mawlynnong", "A village known for community cleanliness efforts, gardens and traditional village scenery. Visitors can learn about local life and enjoy the surrounding landscape."],
            ["Mawsmai Cave", "A limestone cave with natural rock formations and narrow passages. Visitors should follow local safety instructions and check access conditions."]
        ],
        [
            ["Jadoh", "A traditional Khasi rice dish commonly prepared with meat and a variety of local spices. Different cooks and communities use different recipes."],
            ["Pumaloi", "A traditional preparation made from rice flour that is steamed and often served with other local dishes."],
            ["Dohneiiong", "A Khasi dish often prepared with pork and black sesame seeds, giving it a rich flavour."],
            ["Tungrymbai", "A traditional fermented soybean preparation commonly cooked with spices and local ingredients."]
        ],
        "October to April is often more suitable for sightseeing because rainfall is generally lower than during the monsoon. The rainy season offers powerful waterfalls and green scenery, but heavy rain may affect roads, caves and walking routes.",
        "Shillong is commonly reached by road from Guwahati in Assam. Guwahati is an important railway and air gateway for the region. Check weather forecasts and local road conditions before visiting waterfalls, caves and remote villages."
    ),

    Mizoram: makeGuide(
        "Mizoram, India",
        "Discover green mountain ridges, peaceful valleys and Mizo traditions",
        "Mizoram is a hilly state in northeastern India known for forested mountains, deep valleys, winding roads and a rich Mizo cultural identity. Aizawl, the state capital, is built across mountain slopes and offers scenic viewpoints, local markets and cultural experiences. The state is attractive to visitors who enjoy nature, traditional villages, handmade textiles and quiet mountain landscapes. Its forests and hills also support a variety of plants and wildlife.",
        "The history of Mizoram is closely connected with Mizo communities and their village traditions. British administration expanded into the region during the nineteenth century, changing its political and administrative structure. After Indian independence, the area became part of Assam and later developed a separate administrative identity. Mizoram became a Union Territory in 1972 and a full state of India on 20 February 1987. Its modern history includes important political developments and efforts to build peace and regional development.",
        "Mizo is the main language, while English is also used in education and official settings. Community life, cooperation, music, choral singing and traditional weaving are important parts of Mizo culture. Cheraw, often called the bamboo dance, is a well-known traditional dance performed with coordinated movements between bamboo poles. Festivals such as Chapchar Kut celebrate seasonal traditions and community life. Colourful woven textiles and local handicrafts reflect the creativity and skills of Mizo communities.",
        [
            ["Aizawl", "The capital city sits along green mountain ridges and offers viewpoints, local markets, churches and opportunities to learn about Mizo life."],
            ["Reiek", "A scenic hill destination near Aizawl known for forest views, walking routes and a traditional Mizo cultural village experience."],
            ["Vantawng Falls", "A tall waterfall surrounded by forest and steep hills. The viewpoint provides impressive scenery, particularly when water levels are high."],
            ["Phawngpui (Blue Mountain)", "One of Mizoram's highest mountain areas, known for scenic views, forests and distinctive plant life. Access and trekking conditions should be checked before visiting."],
            ["Tam Dil", "A natural lake surrounded by green landscapes and trees. It is a peaceful place for nature visits and short outings."]
        ],
        [
            ["Bai", "A traditional Mizo dish made with vegetables and local ingredients. Some versions include fermented components and a mild flavour."],
            ["Sawhchiar", "A rice-based dish commonly cooked with meat or other ingredients, depending on local and family recipes."],
            ["Vawksa Rep", "A traditional smoked pork preparation often cooked with herbs, chilli and local spices."],
            ["Chhum Han", "A vegetable-based dish prepared with seasonal ingredients and commonly served as part of a meal."]
        ],
        "November to March is often comfortable for sightseeing, with generally cooler and less rainy conditions than the monsoon months. Weather can still change quickly in the hills.",
        "Aizawl is the main transport centre. Visitors should check current entry permit requirements, road conditions and local travel guidance before travelling. Mountain journeys can take longer than expected because roads follow winding hills."
    ),

    Nagaland: makeGuide(
        "Nagaland, India",
        "Experience mountain scenery, village heritage and Naga festivals",
        "Nagaland is a mountainous state in northeastern India known for green hills, traditional villages, handwoven textiles, music and diverse Naga communities. Each community has its own customs, clothing, crafts and festivals. Kohima is the state capital, while Dimapur is an important commercial and transport centre. Visitors can explore cultural villages, memorials, mountain trails and local markets. The state is especially known for the Hornbill Festival, which brings together many cultural performances and traditional activities.",
        "Nagaland's history is closely connected with its many Naga communities and their village-based social traditions. The region came under British administration during the colonial period. After India's independence, political developments led to the creation of Nagaland as a separate state on 1 December 1963. The state has continued to develop its education, transport, tourism and cultural institutions. Historic memorials and traditional villages help explain the region's past and the experiences of its communities.",
        "Naga culture includes many distinct communities, languages, dances, music styles and traditional clothing. Weaving is an important craft, and shawls often carry patterns linked with local identity and heritage. Community festivals celebrate harvests, friendship, traditional skills and village life. The Hornbill Festival is held at Kisama Heritage Village near Kohima and showcases music, dance, crafts, food and cultural displays. Visitors should approach local traditions respectfully and follow community guidelines when visiting villages.",
        [
            ["Kohima War Cemetery", "A memorial to soldiers who died during the Second World War, including those who fought in the Battle of Kohima. It is an important historical site maintained in remembrance of those who lost their lives."],
            ["Kisama Heritage Village", "A cultural venue near Kohima that hosts the Hornbill Festival. Traditional-style structures and performances introduce visitors to different Naga communities."],
            ["Dzukou Valley", "A highland valley known for green slopes, seasonal flowers and trekking routes. Weather can change quickly, so visitors should prepare carefully and follow local guidance."],
            ["Khonoma Village", "A historic village known for its community traditions, surrounding hills and conservation efforts. Visitors can learn about village life and local history."],
            ["Dimapur", "An important commercial centre with transport connections and historical sites, including the remains associated with the ancient Kachari kingdom."]
        ],
        [
            ["Smoked Pork with Bamboo Shoot", "A well-known Naga preparation combining smoked pork with bamboo shoots and local spices. Recipes vary among communities."],
            ["Galho", "A comforting rice-based one-pot dish cooked with vegetables and sometimes meat."],
            ["Axone Dishes", "Foods prepared with axone, a fermented soybean ingredient used in several Naga cuisines."],
            ["Naga Rice Dishes", "Rice is a staple food and is commonly served with vegetables, herbs, meat or other local preparations."]
        ],
        "October to May can be suitable for many destinations, depending on rainfall and mountain conditions. December is especially popular for visitors attending the Hornbill Festival.",
        "Dimapur is an important transport gateway, while Kohima is connected by road. Check current permit requirements, local travel advisories, trekking conditions and accommodation availability before visiting remote areas."
    ),

    Odisha: makeGuide(
        "Odisha, India",
        "Explore magnificent temples, coastal scenery and classical arts",
        "Odisha is a state in eastern India known for historic temples, beaches, Buddhist heritage, forests, lakes and traditional arts. Bhubaneswar is an important temple city, while Puri attracts pilgrims and beach visitors. The state also offers wildlife areas, tribal art, handicrafts and peaceful coastal landscapes. Odisha is especially known for its temple architecture, Odissi classical dance and the annual Rath Yatra festival in Puri.",
        "The region was historically known as Kalinga and played an important role in ancient Indian history. The Kalinga War, associated with Emperor Ashoka, is remembered for its major impact on his life and support for Buddhism. Later dynasties built important temples, including the famous Sun Temple at Konark. Odisha's coastal location supported trade and cultural exchange. The modern state was formed as a separate province in 1936 and became part of independent India after 1947.",
        "Odia is the main language and has a long literary tradition. Odisha is famous for Odissi, one of India's classical dance forms, along with Pattachitra painting, stone carving, silver filigree and handwoven textiles. Rath Yatra is a major religious festival in Puri and attracts large numbers of visitors. Tribal communities across the state maintain distinctive languages, art forms, music and seasonal celebrations. Local culture reflects both coastal traditions and inland regional diversity.",
        [
            ["Konark Sun Temple", "A UNESCO World Heritage Site known for its monumental stone architecture and design inspired by a giant chariot. Its detailed carvings reflect the artistic achievements of the period."],
            ["Jagannath Temple", "A major pilgrimage site in Puri dedicated to Lord Jagannath. The temple is central to the annual Rath Yatra and has great religious importance."],
            ["Chilika Lake", "A large coastal lagoon known for migratory birds, fishing communities and scenic boat trips. Wildlife sightings depend on season and local conditions."],
            ["Lingaraj Temple", "An important historic temple in Bhubaneswar, known for its traditional Kalinga-style architecture."],
            ["Udayagiri and Khandagiri Caves", "Historic rock-cut caves near Bhubaneswar associated with Jain heritage and ancient inscriptions."],
            ["Similipal National Park", "A protected forest landscape known for waterfalls, forests and wildlife. Access may be seasonal and is subject to park rules."]
        ],
        [
            ["Dalma", "A traditional dish made with lentils and vegetables, commonly cooked with spices and served with rice."],
            ["Chhena Poda", "A baked cheese dessert made from chhena, sugar and other ingredients. It is especially associated with Odisha."],
            ["Pakhala Bhata", "A rice dish soaked in water or lightly fermented and commonly eaten during hot weather."],
            ["Rasagola", "A soft, syrup-soaked sweet made from chhena and associated with eastern Indian sweet-making traditions."]
        ],
        "October to February is generally pleasant for sightseeing, temple visits and wildlife trips. Summer can be hot, while the monsoon may bring heavy rain and coastal weather changes.",
        "Bhubaneswar is the main air and rail gateway, with good road connections to Puri and Konark. Plan ahead for Rath Yatra because crowds and transport arrangements can be substantial."
    ),

    Punjab: makeGuide(
        "Punjab, India",
        "Discover Sikh heritage, farming traditions and lively Punjabi culture",
        "Punjab is a state in northwestern India known for fertile agricultural land, historic cities, Sikh heritage, traditional music and energetic festivals. Amritsar is a major religious and cultural destination, while Ludhiana and Jalandhar are important commercial centres. Visitors can explore historic gurdwaras, memorials, rural landscapes and local food markets. Punjab's agricultural traditions have strongly influenced its food, celebrations and daily life.",
        "Punjab has a long history shaped by ancient settlements, trade routes and different kingdoms. Sikhism developed in the Punjab region during the fifteenth century through the teachings of Guru Nanak and the Sikh Gurus. During British rule, Punjab became an important agricultural and military region. The 1919 Jallianwala Bagh massacre in Amritsar became a major event in India's freedom struggle. Partition in 1947 divided historical Punjab between India and Pakistan. The present Indian state of Punjab was reorganised in 1966.",
        "Punjabi is the main language in Indian Punjab. Sikh traditions, community service and the practice of sharing meals in a langar are important cultural features. Bhangra and Giddha are well-known folk dances associated with celebration and harvest traditions. Punjabi music, poetry, embroidery and colourful clothing are widely recognised. Festivals such as Vaisakhi celebrate the harvest and hold special importance in Sikh history. Hospitality and shared meals are central to many Punjabi gatherings.",
        [
            ["Golden Temple", "Also known as Harmandir Sahib, this is the central Sikh shrine in Amritsar. Visitors can experience its architecture, peaceful surroundings and community kitchen, while following the site's dress and conduct rules."],
            ["Jallianwala Bagh", "A memorial in Amritsar connected with the 1919 massacre, when British troops fired on a gathering. The site is important to the history of India's freedom movement."],
            ["Wagah-Attari Border", "A border crossing near Amritsar known for its public flag-lowering ceremony. Access and schedules may change, so check arrangements before visiting."],
            ["Anandpur Sahib", "An important Sikh pilgrimage town associated with the history of the Khalsa and several major gurdwaras."],
            ["Patiala", "A historic city known for its royal heritage, traditional clothing, markets and regional cultural identity."]
        ],
        [
            ["Sarson da Saag and Makki di Roti", "A popular combination of mustard greens and corn flatbread, especially enjoyed during the winter season."],
            ["Amritsari Kulcha", "A stuffed flatbread commonly served with chickpeas, chutney and other accompaniments."],
            ["Chole Bhature", "A popular meal combining spicy chickpeas with deep-fried bread."],
            ["Lassi", "A traditional yoghurt-based drink that can be sweet or savoury."]
        ],
        "October to March is generally comfortable for sightseeing. Winter is especially suitable for exploring cities and historic sites, while summer temperatures can become very high.",
        "Amritsar and Chandigarh are important transport gateways, with rail and road connections across the state. Visitors to religious sites should follow local dress requirements and be respectful during prayers and ceremonies."
    ),

    Rajasthan: makeGuide(
        "Rajasthan, India",
        "Explore desert landscapes, royal forts and colourful traditions",
        "Rajasthan is a large state in northwestern India known for desert scenery, historic forts, royal palaces, lakes, colourful markets and traditional crafts. The Thar Desert covers part of the state, while other areas contain hills, forests and agricultural land. Jaipur, Udaipur, Jodhpur, Jaisalmer and Bikaner offer different views of Rajasthan's history and architecture. The state is a popular destination for heritage tourism, desert experiences, wildlife and local festivals.",
        "Rajasthan's history was shaped by many Rajput kingdoms and princely states, each with its own forts, palaces and traditions. These kingdoms developed trade centres and defended important routes across the region. Mughal relations and later British rule also influenced the history of the area. After India's independence, the princely states were gradually integrated into a larger state, and Rajasthan took its present form in 1956. Historic forts, stepwells, temples and royal residences preserve evidence of its past.",
        "Rajasthani culture is known for folk music, Ghoomar dance, puppetry, colourful clothing, block printing, miniature painting and jewellery. Hindi and Rajasthani language varieties are widely used. Traditional crafts include blue pottery, leatherwork, textiles and stone carving. Festivals such as the Pushkar Fair and desert festivals celebrate local music, livestock traditions, crafts and community life. Food traditions often use grains, lentils, dairy products and spices suited to the region's climate.",
        [
            ["Jaisalmer Fort", "A historic fort rising above the Thar Desert, with homes, temples, shops and narrow streets inside its walls. It is a living heritage area, so visitors should respect residents and local buildings."],
            ["Udaipur City Palace", "A large palace complex overlooking Lake Pichola, known for courtyards, balconies, historic rooms and views of the lake."],
            ["Ranthambore National Park", "A protected forest area known for wildlife and historic ruins. Tiger sightings are not guaranteed, and safaris usually require advance booking."],
            ["Amber Fort", "A major historic fort near Jaipur, known for its courtyards, decorative halls and views of the surrounding hills."],
            ["Mehrangarh Fort", "A hilltop fort in Jodhpur with museums, historic rooms and wide views of the blue-painted city."],
            ["Pushkar", "A town known for its sacred lake, Brahma Temple, markets and annual camel and livestock fair."]
        ],
        [
            ["Dal Baati Churma", "A classic Rajasthani meal combining lentils, baked wheat dumplings and sweet crushed wheat mixed with ghee and sugar or jaggery."],
            ["Gatte ki Sabzi", "A curry made with gram-flour dumplings cooked in a spiced yoghurt-based sauce."],
            ["Ker Sangri", "A traditional preparation made with desert beans and berries, usually cooked with spices."],
            ["Pyaaz Kachori", "A fried pastry filled with a spiced onion mixture, commonly sold as a snack."]
        ],
        "October to March is generally the most comfortable season for sightseeing. Desert areas can become very hot during summer, while winter nights may be cold, especially in the desert.",
        "Jaipur, Jodhpur and Udaipur are major travel gateways, with additional rail and road connections to other cities. Plan desert excursions and wildlife safaris in advance and follow local guidance on heat and water safety."
    ),

    Sikkim: makeGuide(
        "Sikkim, India",
        "Discover Himalayan monasteries, alpine lakes and mountain views",
        "Sikkim is a small Himalayan state in northeastern India known for its mountain landscapes, Buddhist monasteries, alpine lakes, forests and views of the Kanchenjunga range. Gangtok is the state capital and a popular base for exploring nearby areas. The state is home to Lepcha, Bhutia, Nepali and other communities with distinct traditions. Visitors can experience mountain villages, local markets, trekking routes and peaceful religious sites.",
        "Sikkim was historically a Himalayan kingdom ruled by the Namgyal dynasty. Its location created long-standing cultural and trade links with Tibet, Nepal, Bhutan and other Himalayan regions. Sikkim became a protectorate of India in the twentieth century and joined the Indian Union as a state in 1975. Monasteries, royal heritage sites and traditional settlements help preserve the region's history. Its modern development includes tourism, road connections and environmental protection in sensitive mountain areas.",
        "Sikkim's cultural life reflects Lepcha, Bhutia, Nepali and other regional traditions. Nepali, Sikkimese and several local languages are spoken. Buddhist monasteries, traditional music, masked dances, handcrafts and seasonal festivals are important features. Losar and other community celebrations mark important times in the cultural calendar. Local food often includes rice, vegetables, noodles and warming soups suited to the mountain climate.",
        [
            ["Rumtek Monastery", "A major Tibetan Buddhist monastery near Gangtok, known for its religious importance, architecture and traditional ceremonies."],
            ["Tsomgo Lake", "A high-altitude lake surrounded by mountain scenery. Access is controlled by permit requirements and can be affected by snow and road conditions."],
            ["Yumthang Valley", "A mountain valley known for seasonal flowers, river scenery and surrounding peaks. Weather and road conditions strongly affect visits."],
            ["Nathula Pass", "A high mountain pass near the India-China border. Access is restricted and subject to permits, official rules and weather conditions."],
            ["Pelling", "A scenic destination in western Sikkim known for mountain views, monasteries and access to historic sites."],
            ["Khecheopalri Lake", "A lake regarded as sacred by local communities and valued for its peaceful forest surroundings."]
        ],
        [
            ["Momos", "Steamed or fried dumplings filled with vegetables or meat, commonly served with a spicy dipping sauce."],
            ["Thukpa", "A warming noodle soup with vegetables or meat that is popular in Himalayan regions."],
            ["Phagshapa", "A traditional Sikkimese dish often prepared with pork, radish and dried chillies."],
            ["Gundruk", "A fermented leafy vegetable preparation used in several Himalayan food traditions."]
        ],
        "March to May and October to December are popular periods for many destinations. Weather can change quickly, and winter snow may close high-altitude roads.",
        "Gangtok is the main travel base, while Bagdogra Airport and New Jalpaiguri railway station in neighbouring West Bengal are common gateways. Check permits, road closures, weather and altitude precautions before visiting remote areas."
    ),

    TamilNadu: makeGuide(
        "Tamil Nadu, India",
        "Explore ancient temples, classical arts and coastal heritage",
        "Tamil Nadu is a state in southern India known for its grand Dravidian temples, classical music, Bharatanatyam dance, historic towns and long coastline. Chennai is the capital and a major centre for business, education and the arts. Madurai, Thanjavur, Kanchipuram and Mahabalipuram are important destinations for history and architecture. The state also offers hill stations, beaches, wildlife reserves and a distinctive regional food culture.",
        "Tamil Nadu has one of the world's long-standing literary traditions, with Tamil literature dating back many centuries. The Chola, Pandya and Pallava dynasties shaped its temples, sculpture, trade and political history. The Cholas developed a powerful maritime network and built major temples, including the Brihadisvara Temple at Thanjavur. Colonial rule influenced coastal cities and trade. The modern state was formed after India's independence and was renamed Tamil Nadu in 1969.",
        "Tamil is the main language and is central to the state's literature, theatre and identity. Bharatanatyam is a major classical dance form, while Carnatic music is an important musical tradition. Temple festivals, kolam designs, silk weaving, bronze sculpture and traditional crafts remain significant. Pongal is a major harvest festival celebrated with special food and family gatherings. Tamil Nadu's food culture includes rice dishes, fermented foods, lentils, spices and regional sweets.",
        [
            ["Meenakshi Amman Temple", "A major temple complex in Madurai, known for its colourful towers, sculpted figures, halls and religious importance."],
            ["Brihadisvara Temple", "A Chola-era temple in Thanjavur and a UNESCO World Heritage property, famous for its monumental architecture and stone construction."],
            ["Mahabalipuram", "A coastal heritage site with rock-cut caves, stone temples and monuments associated with the Pallava period. Several monuments are recognised by UNESCO."],
            ["Rameswaram", "An important pilgrimage town known for Ramanathaswamy Temple, long corridors and connections with India's religious traditions."],
            ["Ooty", "A hill station in the Nilgiri Hills known for tea gardens, mountain views and a cooler climate."],
            ["Kanyakumari", "A coastal town at the southern tip of mainland India, known for its sea views and important memorials."]
        ],
        [
            ["Idli and Sambar", "Soft steamed rice-and-lentil cakes served with a spiced lentil and vegetable stew."],
            ["Pongal", "A rice-and-lentil dish cooked in different savoury styles. Sweet pongal is also prepared during the harvest festival of the same name."],
            ["Dosa", "A thin fermented crepe made from rice and lentils, served with chutney and often sambar."],
            ["Chettinad Chicken", "A regional chicken preparation known for its complex spice blend and strong flavours."],
            ["Filter Coffee", "A popular coffee prepared using a traditional South Indian filter and commonly mixed with milk."]
        ],
        "November to February is often more comfortable for many cities and heritage sites. Hill stations can be visited in other seasons, while coastal weather and monsoon rainfall vary by region.",
        "Chennai is the main air, rail and road hub. Madurai, Coimbatore, Tiruchirappalli and other cities provide additional connections. Plan temple visits around festival crowds and check dress and photography rules at individual sites."
    ),

    Telangana: makeGuide(
        "Telangana, India",
        "Discover Deccan heritage, historic forts and distinctive food",
        "Telangana is a state in southern India known for Hyderabad's historic landmarks, Deccan architecture, lakes, temples and Telugu traditions. Hyderabad combines historic neighbourhoods with a major modern technology and business sector. Outside the capital, visitors can explore ancient temples, forts, forests and cultural centres. The state offers a mix of history, city experiences, regional cuisine and nature-based trips.",
        "The region was shaped by the Kakatiya dynasty, the Deccan sultanates and the Nizams of Hyderabad. Warangal became an important centre under the Kakatiyas, while Hyderabad developed into a major city under the Qutb Shahi rulers and later the Nizams. Telangana was part of the former Hyderabad State and later Andhra Pradesh. It became a separate Indian state on 2 June 2014, with Hyderabad serving as its capital under the state reorganisation arrangements.",
        "Telugu is the main language, and Urdu also has a strong cultural presence, especially in Hyderabad. The region's cultural traditions include folk music, dance, handloom weaving, metal crafts and celebrations such as Bathukamma and Bonalu. Bathukamma is a floral festival with special importance for women and community gatherings. Telangana cuisine is known for bold spices, rice-based meals and a variety of regional snacks and curries.",
        [
            ["Charminar", "The iconic historic monument in Hyderabad's old city, surrounded by busy markets and streets known for traditional shopping and food."],
            ["Golconda Fort", "A major fort associated with the Deccan sultanates, known for its defensive design, historic buildings and panoramic views."],
            ["Ramappa Temple", "A Kakatiya-era temple recognised by UNESCO for its architectural and artistic value, located near the historic region of Warangal."],
            ["Thousand Pillar Temple", "A historic temple in Hanamkonda associated with Kakatiya architecture and detailed stonework."],
            ["Hussain Sagar Lake", "A large lake in Hyderabad known for its waterfront areas and the statue located on an island in the lake."],
            ["Bhongir Fort", "A hilltop fort known for its rocky setting and views of the surrounding countryside."]
        ],
        [
            ["Hyderabadi Biryani", "A celebrated rice dish prepared with fragrant spices and commonly cooked with chicken or meat, with different regional styles."],
            ["Sarva Pindi", "A savoury Telangana pancake made with rice flour, lentils, peanuts and spices."],
            ["Sakinalu", "A traditional crunchy snack made from rice flour and sesame seeds, often prepared during festivals."],
            ["Qubani ka Meetha", "A popular Hyderabad dessert made from dried apricots and commonly served with cream or another accompaniment."]
        ],
        "October to February is generally more comfortable for sightseeing. Summer temperatures can be high, so outdoor visits are best planned for cooler hours.",
        "Hyderabad is the main air, rail and road hub. Warangal and other towns are connected by road and rail. Allow extra time for traffic in Hyderabad and check opening times for monuments and museums."
    ),

    Tripura: makeGuide(
        "Tripura, India",
        "Explore royal palaces, ancient carvings and northeastern traditions",
        "Tripura is a state in northeastern India known for royal heritage, temples, lakes, green forests and diverse communities. Agartala is the capital and the main centre for transport and cultural activities. The state offers historic palaces, religious sites, rock carvings, traditional villages and handicrafts. Bengali and Indigenous Tripuri traditions both contribute to its cultural identity, making the region an important part of northeastern India's diversity.",
        "Tripura was ruled for centuries by the Manikya dynasty, which developed palaces, temples and administrative centres. The kingdom maintained cultural and political links with neighbouring regions. After India's independence, Tripura joined the Indian Union in 1949 and became a full state on 21 January 1972. Its historical heritage includes royal buildings, religious monuments and ancient rock carvings. Agartala developed as the main urban and administrative centre.",
        "Tripura's cultural life reflects Bengali, Kokborok-speaking and other Indigenous communities. Kokborok and Bengali are important languages, alongside other languages spoken by local communities. Traditional dance forms, handloom weaving, bamboo and cane crafts, music and seasonal festivals are important. Garia Puja is a notable festival among Tripuri communities, while Durga Puja is widely celebrated in many areas. Local traditions vary by community and region.",
        [
            ["Ujjayanta Palace", "A historic palace in Agartala that now houses a museum. Its architecture and exhibits introduce visitors to Tripura's royal history, communities and cultural traditions."],
            ["Neermahal", "A palace built on Rudrasagar Lake, known for its distinctive setting and combination of architectural influences. Boat access and local conditions should be checked before visiting."],
            ["Unakoti", "A historic Shaivite site known for large rock carvings and stone images set within a green landscape."],
            ["Tripura Sundari Temple", "An important pilgrimage site in Udaipur, associated with religious traditions and the region's historic temple heritage."],
            ["Sepahijala Wildlife Sanctuary", "A protected natural area known for forest habitats, birds and other wildlife. Follow local rules and avoid disturbing animals."],
            ["Jampui Hills", "A scenic hill area known for green landscapes, village life and seasonal views. Road conditions may affect travel times."]
        ],
        [
            ["Mui Borok", "A broad term used for traditional Tripuri food. Meals often include rice, vegetables, herbs and locally available ingredients."],
            ["Chakhwi", "A traditional Tripuri preparation made with local ingredients. Recipes vary among families and communities."],
            ["Wahan Mosdeng", "A spicy preparation often made with pork, chilli and other ingredients."],
            ["Mosdeng Serma", "A traditional tomato-based preparation with chilli and other flavourings, often served as a side dish."]
        ],
        "October to March is generally comfortable for sightseeing, with less rain than during the monsoon season. Check local weather before visiting hills, forests and remote areas.",
        "Agartala is the main transport gateway, with air, road and rail connections. Travel times to remote attractions can be long, so plan transport in advance and check opening hours and local access conditions."
    ),

    UttarPradesh: makeGuide(
        "Uttar Pradesh, India",
        "Discover sacred cities, Mughal monuments and ancient heritage",
        "Uttar Pradesh is a state in northern India known for its ancient cities, religious destinations, historic monuments and rich cultural traditions. The River Ganges flows through important parts of the state, supporting settlements and pilgrimage centres for centuries. Agra is famous for Mughal architecture, Varanasi is known for its sacred riverfront and religious traditions, and Lucknow is recognised for its historic buildings and traditional cuisine. The state also has important Buddhist sites, wildlife areas, craft centres and historic towns.",
        "The region has played an important role in Indian history since ancient times. It was home to important kingdoms and cities associated with early religious and philosophical traditions. The Buddha delivered important teachings in places such as Sarnath, near Varanasi. During the medieval period, the Delhi Sultanate and Mughal Empire influenced the region's architecture, administration and culture. Agra became a major Mughal capital, while Lucknow developed as an important centre of Awadhi culture. The region also contributed significantly to India's freedom movement.",
        "Hindi is the main official language, while Urdu has a strong literary and cultural presence. Uttar Pradesh is known for classical music, Kathak dance, poetry, embroidery, weaving and traditional crafts. Banarasi silk, Lucknow's Chikankari embroidery and brassware are well-known examples of local craftsmanship. Religious festivals such as Kumbh Mela, Diwali, Holi and Eid are celebrated in different parts of the state. The culture varies from the Awadh region to the Braj area and eastern Uttar Pradesh.",
        [
            ["Taj Mahal", "A UNESCO World Heritage Site in Agra built by Mughal emperor Shah Jahan in memory of Mumtaz Mahal. It is famous for its white marble architecture, gardens and detailed stone decoration."],
            ["Varanasi Ghats", "Historic steps along the River Ganges used for religious ceremonies, prayers and daily activities. Visitors can explore the riverfront and learn about the city's long spiritual history."],
            ["Fatehpur Sikri", "A historic Mughal city near Agra recognised by UNESCO. It contains palaces, courtyards, gateways and religious buildings associated with Emperor Akbar."],
            ["Sarnath", "An important Buddhist pilgrimage site near Varanasi, traditionally associated with the Buddha's first sermon after enlightenment."],
            ["Bara Imambara", "A major historic complex in Lucknow known for its architecture and large central hall, reflecting the city's Awadhi heritage."],
            ["Mathura and Vrindavan", "Important religious destinations associated with traditions about Lord Krishna. Visitors can explore temples, historic streets and seasonal festivals."]
        ],
        [
            ["Awadhi Kebabs", "A group of delicately spiced dishes associated with Lucknow's culinary heritage. Different varieties use different ingredients and cooking methods."],
            ["Agra Petha", "A sweet traditionally associated with Agra, commonly made from ash gourd and sugar."],
            ["Tunday Kebab", "A famous Lucknow speciality known for its soft texture and carefully prepared spice mixture."],
            ["Banarasi Chaat", "A variety of popular street foods prepared with ingredients such as potatoes, chickpeas, chutneys and spices."],
            ["Bedai and Jalebi", "A popular combination in parts of Uttar Pradesh featuring a savoury fried bread and a sweet syrup-soaked dessert."]
        ],
        "October to March is generally suitable for sightseeing. Summers can be very hot, while winter mornings may bring fog that affects road and train journeys.",
        "Lucknow, Agra and Varanasi have major rail and road connections. Delhi is also a useful gateway for western Uttar Pradesh. Book accommodation early during major religious festivals and check monument opening hours."
    ),

    Uttarakhand: makeGuide(
        "Uttarakhand, India",
        "Explore Himalayan pilgrimage routes, rivers and peaceful hill towns",
        "Uttarakhand is a Himalayan state in northern India known for snow-covered mountains, river valleys, forests, lakes and religious destinations. It is often called Devbhoomi, meaning the land of the gods, because of its many pilgrimage sites. Rishikesh and Haridwar attract visitors interested in spirituality and yoga, while Nainital and Mussoorie are popular hill destinations. The state also contains wildlife reserves, trekking routes and mountain villages.",
        "The region has a long history of Himalayan communities, local kingdoms and religious traditions. Ancient pilgrimage routes connected temples and settlements across the mountains. Garhwal and Kumaon developed distinctive cultural and political histories before becoming part of modern India. Uttarakhand was formed as a separate state on 9 November 2000, originally under the name Uttaranchal. Its name was changed to Uttarakhand in 2007. The region remains important for Hindu pilgrimage, mountain trade and nature conservation.",
        "Garhwali and Kumaoni are important regional languages, while Hindi is widely used. Traditional folk music, dances, woollen crafts, woodwork and seasonal festivals reflect the culture of mountain communities. Religious celebrations and village fairs remain important in many areas. The Char Dham pilgrimage includes Yamunotri, Gangotri, Kedarnath and Badrinath. Local cuisine often uses lentils, grains and mountain vegetables suited to the climate.",
        [
            ["Rishikesh", "A riverside town on the Ganges known for yoga centres, ashrams, suspension bridges and adventure activities. Visitors should use authorised operators for rafting and other outdoor experiences."],
            ["Nainital", "A hill town centred on Naini Lake, surrounded by green hills and known for boating, viewpoints and local markets."],
            ["Valley of Flowers", "A UNESCO World Heritage Site famous for alpine flowers and mountain scenery. It is reached by trekking, and access is seasonal."],
            ["Kedarnath Temple", "A major Himalayan pilgrimage site dedicated to Lord Shiva. The journey involves high altitude and careful planning, and seasonal opening dates can vary."],
            ["Jim Corbett National Park", "A protected area known for forests, river landscapes and wildlife. Safari zones, access rules and animal sightings depend on official arrangements."],
            ["Mussoorie", "A popular hill station known for mountain views, walking areas, waterfalls and access to nearby Himalayan scenery."]
        ],
        [
            ["Kafuli", "A traditional preparation made with green leafy vegetables and local ingredients."],
            ["Aloo ke Gutke", "A regional potato dish cooked with spices and often served with local chutney."],
            ["Phaanu", "A traditional lentil-based dish prepared in several stages to create a rich and filling meal."],
            ["Bal Mithai", "A well-known sweet from the Kumaon region, made with roasted khoya and coated with small sugar balls."]
        ],
        "March to June is popular for hill stations and outdoor activities. September to November is also suitable for many areas. Heavy monsoon rain can cause landslides, and winter snow may close mountain routes.",
        "Dehradun, Haridwar, Rishikesh and Kathgodam are useful transport gateways for different regions. Check road conditions, weather warnings, pilgrimage opening dates and official registration requirements before mountain travel."
    ),

    WestBengal: makeGuide(
        "West Bengal, India",
        "Experience literary heritage, historic cities and Himalayan hills",
        "West Bengal is a state in eastern India that stretches from the Himalayan foothills to the Bay of Bengal. It includes the busy city of Kolkata, tea-growing areas around Darjeeling, historic temple towns, forests and coastal landscapes. The state is known for literature, music, art, festivals and a rich food culture. Visitors can explore colonial-era buildings, terracotta temples, mountain viewpoints, mangrove forests and traditional markets.",
        "The region has a long history of trade, learning and cultural exchange. Ancient Bengal was home to important kingdoms and Buddhist learning centres. During the colonial period, Kolkata became a major administrative and commercial centre of British India. The region also played a major role in social reform, literature and the Indian independence movement. Partition in 1947 divided Bengal between India and Pakistan, with West Bengal becoming part of independent India. Its history continues to influence its architecture, language and public life.",
        "Bengali is the main language and has a rich literary tradition associated with writers, poets and thinkers such as Rabindranath Tagore. The state is known for theatre, classical and folk music, cinema, terracotta art, handloom textiles and pottery. Durga Puja is a major festival, particularly in Kolkata, where decorated temporary structures and cultural programmes attract large crowds. Bengali food traditions include rice, fish, sweets and many regional vegetarian and non-vegetarian dishes.",
        [
            ["Victoria Memorial", "A major Kolkata landmark and museum built during the British period. Its marble architecture, gardens and exhibits introduce visitors to parts of the city's colonial history."],
            ["Darjeeling", "A Himalayan hill town famous for tea gardens, mountain views, historic railway journeys and its cool climate."],
            ["Sundarbans", "A UNESCO World Heritage mangrove landscape spread across the Ganges-Brahmaputra delta. It supports rich biodiversity, including the Bengal tiger, although wildlife sightings are never guaranteed."],
            ["Dakshineswar Kali Temple", "A well-known temple on the Hooghly River near Kolkata, associated with the worship of Goddess Kali."],
            ["Bishnupur", "A historic town famous for terracotta temples, traditional music and Baluchari silk weaving."],
            ["Kalimpong", "A hill town known for mountain views, monasteries, flower nurseries and its mix of Himalayan cultural influences."]
        ],
        [
            ["Macher Jhol", "A traditional Bengali fish curry prepared with spices and vegetables. Recipes vary across households and regions."],
            ["Rasgulla", "A soft, syrup-soaked sweet made from chhena and closely associated with eastern India's sweet-making traditions."],
            ["Mishti Doi", "A sweetened yoghurt dessert traditionally prepared by allowing sweetened milk to ferment."],
            ["Shorshe Ilish", "A well-known Bengali preparation of hilsa fish cooked with mustard paste, where the fish is available."],
            ["Kathi Roll", "A popular street food associated with Kolkata, made by wrapping fillings in a flatbread."]
        ],
        "October to March is popular for Kolkata and many heritage destinations. Darjeeling can be visited in several seasons, while monsoon rain may affect mountain roads and forest trips.",
        "Kolkata is the main air, rail and road hub. New Jalpaiguri and Bagdogra are common gateways for Darjeeling and nearby hill destinations. Check forest permits, weather and authorised tour arrangements before visiting the Sundarbans."
    ),

    andamanNicobar: makeGuide(
        "Andaman and Nicobar Islands, India",
        "Discover tropical beaches, coral reefs and maritime history",
        "The Andaman and Nicobar Islands are a group of islands in the Bay of Bengal known for sandy beaches, coral reefs, tropical forests and marine life. Port Blair, officially renamed Sri Vijaya Puram in 2024, is the main administrative and travel centre. The islands offer opportunities for snorkelling, diving, boating and learning about their history. Some areas are protected to preserve fragile ecosystems and the rights and privacy of Indigenous communities.",
        "The islands have a long maritime history and were visited by seafarers from different regions. During British rule, the Andaman Islands became known for the Cellular Jail, where many Indian freedom fighters were imprisoned. The islands also experienced Japanese occupation during the Second World War. After Indian independence, the territory developed as an important part of India's island administration. Indigenous communities have lived in the islands for thousands of years, and some communities remain highly protected by law.",
        "The islands are home to diverse communities with different languages, histories and traditions. People who settled from mainland India have also contributed to the cultural life of towns and villages. Seafood, coconut-based cooking and island produce feature in many local meals. Visitors should respect environmental protection rules and avoid any activity that intrudes on Indigenous communities. Entry to certain areas is restricted, and visitors must follow official regulations.",
        [
            ["Cellular Jail", "A historic prison in Port Blair associated with India's freedom struggle. The building and museum explain the experiences of prisoners held during British rule."],
            ["Swaraj Dweep", "An island known for beaches, forest scenery and diving locations. Ferry services and sea conditions affect travel plans."],
            ["Shaheed Dweep", "An island popular for beaches, coral areas and quiet natural scenery. Visitors should follow marine conservation rules."],
            ["Mahatma Gandhi Marine National Park", "A protected marine area near Wandoor known for coral ecosystems and marine biodiversity. Access to individual islands may be controlled."],
            ["Baratang Island", "Known for limestone caves and natural landscapes. Visits may require organised transport and must follow local access rules."],
            ["Chidiya Tapu", "A coastal destination near Port Blair known for birdlife, sunset views and forest scenery."]
        ],
        [
            ["Seafood Dishes", "Island restaurants serve fish, prawns and other seafood prepared in a variety of Indian and local styles."],
            ["Coconut-Based Curries", "Coconut milk or grated coconut is used in several island recipes, often combined with seafood, vegetables and spices."],
            ["Fish Fry", "A popular meal prepared by seasoning fish with spices and frying it, with recipes varying by restaurant and community."],
            ["Tropical Fruit Dishes", "Depending on the season, local menus may include mango, banana, papaya and other tropical fruits."]
        ],
        "October to May is often popular for island travel, although weather and sea conditions vary. Monsoon rain and rough seas can disrupt ferries and outdoor activities.",
        "Flights connect the islands with mainland India, and inter-island travel commonly depends on ferry services. Check ferry schedules, permits, weather and marine activity rules in advance. Never enter restricted Indigenous reserves or arrange unauthorised contact with protected communities."
    ),

    Chandigarh: makeGuide(
        "Chandigarh, India",
        "Explore planned architecture, landscaped gardens and modern city life",
        "Chandigarh is a Union Territory in northern India and serves as the shared capital of Punjab and Haryana. It is known for planned streets, modernist architecture, landscaped gardens, educational institutions and organised urban spaces. The city offers a different experience from many older Indian cities because its layout was planned after independence. Visitors can explore architecture, museums, lakes, gardens, shopping areas and nearby foothill destinations.",
        "After the Partition of India in 1947, a new capital was needed for Indian Punjab. Chandigarh was planned as a modern city, with architect Le Corbusier playing a major role in its design. Construction began in the early 1950s, and the city became an important example of modernist urban planning. After the reorganisation of Punjab in 1966, Chandigarh became a Union Territory and the shared capital of Punjab and Haryana. Its architecture and city layout remain central to its identity.",
        "Chandigarh's cultural life reflects Punjabi and Haryanvi influences alongside modern urban traditions. Hindi, Punjabi and English are widely used. The city has cultural centres, theatres, museums, public gardens and markets. Its planned layout, open spaces and architectural landmarks make it an important destination for people interested in urban design. Local food includes Punjabi dishes, street snacks and popular North Indian meals.",
        [
            ["Rock Garden", "A unique sculpture garden created by Nek Chand using discarded materials and recycled objects. Its winding paths, courtyards and sculptures make it one of the city's best-known attractions."],
            ["Sukhna Lake", "An artificial lake at the edge of the city, popular for walking, birdwatching and boating when services are available."],
            ["Capitol Complex", "A modernist architectural ensemble associated with Le Corbusier and recognised by UNESCO as part of the architectural work of Le Corbusier."],
            ["Rose Garden", "A large public garden known for its rose varieties, landscaped paths and seasonal flower displays."],
            ["Government Museum and Art Gallery", "A cultural institution with art, sculpture and historical collections that help explain regional and wider Indian heritage."],
            ["Sector 17 Plaza", "A well-known shopping and public gathering area with shops, cafés and open spaces."]
        ],
        [
            ["Chole Bhature", "A popular meal combining spicy chickpea curry with deep-fried bread."],
            ["Punjabi Paratha", "A stuffed flatbread commonly served with yoghurt, pickle or butter."],
            ["Rajma Chawal", "A comforting meal of kidney bean curry served with rice."],
            ["Lassi", "A yoghurt-based drink that can be sweet or savoury and is popular in the wider Punjab region."]
        ],
        "October to March is generally comfortable for sightseeing and walking around the city. Summers can be very hot, while the monsoon brings rain and greener gardens.",
        "Chandigarh has an airport, railway station and strong road links. The city's sector-based layout can make navigation easier, but confirm attraction opening hours and local transport options before travelling."
    ),

    dadraNagarHaveliDamanDiu: makeGuide(
        "Dadra and Nagar Haveli and Daman and Diu, India",
        "Explore coastal forts, beaches and green forest landscapes",
        "Dadra and Nagar Haveli and Daman and Diu is a Union Territory on India's western side. It combines inland areas with forests and rivers and coastal areas with beaches, historic forts and fishing communities. Daman and Diu are known for their seaside scenery and Portuguese-era architecture, while Dadra and Nagar Haveli offers green landscapes and nature-based experiences. Because the regions are geographically separate, travel between them requires planning.",
        "The territory has different historical backgrounds. Daman and Diu were under Portuguese rule for centuries before becoming part of India in 1961. Dadra and Nagar Haveli also had a history of Portuguese administration before its integration with India in the twentieth century. Dadra and Nagar Haveli became a Union Territory in 1961. In January 2020, it was merged administratively with Daman and Diu to form the present Union Territory.",
        "The region's culture combines Gujarati, tribal, coastal and Portuguese influences. Gujarati and Hindi are widely used, while other regional and community languages are also spoken. Traditional music, dance, festivals, handicrafts, fishing and agriculture are important parts of local life. Food varies between the coastal settlements and inland communities, with seafood and Gujarati-style dishes commonly available. Historic churches, forts and village traditions reflect the region's varied past.",
        [
            ["Diu Fort", "A coastal fort built during Portuguese rule, known for its stone walls, sea views and historic structures."],
            ["Nagoa Beach", "A curved beach in Diu popular for relaxing by the sea. Water conditions and permitted activities should be checked locally."],
            ["Dudhni Lake", "A scenic reservoir in Dadra and Nagar Haveli surrounded by green hills. Boating and other activities depend on local operating conditions."],
            ["Silvassa", "The administrative centre of Dadra and Nagar Haveli, with gardens, museums and access to nearby forest landscapes."],
            ["Devka Beach", "A coastal destination in Daman known for its seaside setting and nearby leisure areas."],
            ["Moti Daman Fort", "A historic fort area in Daman with old buildings, gateways and architectural features associated with Portuguese rule."]
        ],
        [
            ["Gujarati Thali", "A meal that includes a variety of dishes such as vegetables, lentils, flatbread, rice and accompaniments."],
            ["Seafood Curry", "Coastal restaurants offer fish and other seafood prepared with regional spices and different cooking styles."],
            ["Dhokla", "A soft savoury snack commonly prepared with fermented gram flour or lentil-based mixtures."],
            ["Local Fish Fry", "A popular coastal preparation made by seasoning fish with spices and frying it."]
        ],
        "November to February is usually pleasant for beaches, historic sites and outdoor sightseeing. Summer can be hot, while monsoon weather may affect beach activities.",
        "Daman, Diu and Silvassa have different transport connections. Plan transfers between these separate areas carefully and check accommodation, road conditions and local beach safety guidance."
    ),

    Delhi: makeGuide(
        "Delhi, India",
        "Discover historic empires, grand monuments and a vibrant capital",
        "Delhi is India's capital territory and one of its most important historic and cultural centres. The city combines ancient monuments, Mughal architecture, busy markets, museums, government buildings and modern business districts. Old Delhi is known for historic streets, traditional food and important religious sites, while New Delhi features planned avenues and major national institutions. Visitors can explore several centuries of architecture and experience the city's diverse food and cultural traditions.",
        "Delhi has served as a centre of power for several kingdoms and empires. The Delhi Sultanate built important forts, mosques and urban settlements, while the Mughal Empire added major monuments and gardens. Shah Jahan developed Shahjahanabad, now known as Old Delhi, and established the Red Fort. During British rule, New Delhi was planned as the imperial capital and inaugurated in 1931. After India's independence in 1947, Delhi became the national capital and grew into a major centre of government, commerce and education.",
        "Delhi's culture reflects Punjabi, Mughal, North Indian and many other Indian traditions. Hindi and English are widely used, alongside Urdu, Punjabi and other languages. The city is known for classical music, theatre, crafts, street markets and religious festivals. Historic neighbourhoods contain mosques, temples, gurdwaras and churches that reflect the city's cultural diversity. Delhi's food culture includes traditional Mughlai dishes, street snacks, sweets and meals from many regions of India.",
        [
            ["Red Fort", "A UNESCO World Heritage Site built during the Mughal period. Its red sandstone walls, courtyards and historic buildings are closely connected with India's political history."],
            ["Qutub Minar", "A medieval minaret complex and UNESCO World Heritage Site known for its tall tower, stone carvings and nearby historic structures."],
            ["Humayun's Tomb", "A UNESCO World Heritage Site and an important example of Mughal garden-tomb architecture. Its design influenced later Mughal monuments."],
            ["India Gate", "A major war memorial located along a broad ceremonial avenue in New Delhi."],
            ["Lotus Temple", "A well-known modern architectural landmark designed in the shape of a lotus flower and open to visitors of all faiths, subject to site rules."],
            ["Jama Masjid", "A major historic mosque in Old Delhi built during the Mughal period, located near traditional markets and historic streets."]
        ],
        [
            ["Chole Bhature", "A popular meal combining spicy chickpea curry with deep-fried bread."],
            ["Paratha", "A flatbread that can be plain or filled with potatoes, vegetables or other ingredients."],
            ["Chaat", "A broad group of street snacks combining ingredients such as potatoes, chickpeas, yoghurt, chutneys and spices."],
            ["Butter Chicken", "A widely known North Indian dish made with chicken in a creamy tomato-based sauce."],
            ["Jalebi", "A sweet made from fried batter soaked in sugar syrup and sold in many markets."]
        ],
        "October to March is generally best for outdoor sightseeing. Summers are very hot, and winter mornings may have dense fog or poor air quality, which can affect travel plans.",
        "Delhi has an international airport, major railway stations and an extensive metro network. Use reliable transport, check monument opening days and allow extra time for traffic around busy tourist areas."
    ),

    JammuKashmir: makeGuide(
        "Jammu and Kashmir, India",
        "Explore Himalayan valleys, lakes, gardens and historic shrines",
        "Jammu and Kashmir is a Union Territory in northern India known for Himalayan mountains, lakes, gardens, rivers and religious heritage. The Kashmir Valley is famous for its scenic landscapes, traditional houseboats and gardens, while the Jammu region contains important pilgrimage destinations and historic sites. The area offers experiences ranging from mountain walks and lake visits to cultural exploration and seasonal snow activities. Conditions vary greatly between valleys, plains and high mountain routes.",
        "The region has a long history influenced by Hindu, Buddhist, Islamic and other traditions. Ancient Kashmir was an important centre of learning and religious thought. Later kingdoms and sultanates shaped its architecture, art and political history, followed by Mughal, Afghan, Sikh and Dogra rule in different periods. Jammu and Kashmir became a princely state under Dogra rule in the nineteenth century. Following the events of 1947, the region's political status became closely connected with the India-Pakistan dispute. The former state was reorganised into the Union Territories of Jammu and Kashmir and Ladakh in 2019.",
        "The region has diverse languages and cultural traditions. Kashmiri is widely spoken in the Kashmir Valley, while Dogri is important in the Jammu region. Urdu, Hindi and other languages are also used. Traditional crafts include Pashmina weaving, carpet making, papier-mâché and wood carving. Music, poetry, seasonal festivals and regional clothing reflect the area's cultural history. Food traditions include rice-based meals, fragrant tea and dishes prepared with local spices, vegetables and meat.",
        [
            ["Dal Lake", "A famous lake in Srinagar known for houseboats, shikara rides, floating gardens and mountain views. Water activities depend on weather and local conditions."],
            ["Mughal Gardens", "Historic gardens in Srinagar, including Shalimar Bagh and Nishat Bagh, known for terraced layouts, fountains and views of Dal Lake."],
            ["Vaishno Devi Shrine", "A major pilgrimage destination in the Trikuta Hills near Katra. The journey involves a significant uphill walk, and visitors should check registration and travel arrangements."],
            ["Gulmarg", "A mountain destination known for meadows, forest scenery and winter sports when snow conditions permit."],
            ["Pahalgam", "A scenic town in the Lidder Valley known for rivers, mountain views and access to nearby walking routes."],
            ["Mubarak Mandi Palace", "A historic palace complex in Jammu associated with the former Dogra rulers and regional architectural heritage."]
        ],
        [
            ["Rogan Josh", "A well-known Kashmiri curry traditionally prepared with meat and a carefully balanced mixture of spices."],
            ["Kahwa", "An aromatic tea commonly prepared with green tea, spices and sometimes almonds or other nuts."],
            ["Dum Aloo", "A potato dish cooked in a spiced gravy, with recipes varying across the region."],
            ["Modur Pulao", "A sweet-flavoured rice preparation associated with Kashmiri cuisine, often made with spices and dried fruits."]
        ],
        "Spring and autumn are popular for gardens, valleys and comfortable weather. Winter is suitable for snow experiences in some areas, while heavy snowfall can affect roads and transport.",
        "Srinagar and Jammu are major transport gateways for different parts of the Union Territory. Check current official travel advisories, weather warnings, road conditions and any applicable permit requirements before visiting remote or high-altitude areas."
    ),

    Ladakh: makeGuide(
        "Ladakh, India",
        "Discover high-altitude deserts, Buddhist monasteries and mountain lakes",
        "Ladakh is a high-altitude region in northern India known for dramatic mountains, cold deserts, clear skies, Buddhist monasteries and beautiful lakes. Leh is the main town and a common starting point for journeys across the region. Ladakh's landscape includes rocky valleys, mountain passes, rivers and settlements adapted to a dry climate. It attracts visitors interested in photography, trekking, cultural heritage and road journeys through the Himalayas.",
        "Ladakh has a long history of Himalayan trade and cultural exchange linking the Indian subcontinent with Tibet and Central Asia. Buddhist monasteries became important centres of learning, art and community life. The region also developed local kingdoms and trading settlements along mountain routes. Ladakh was part of the former state of Jammu and Kashmir and became a separate Union Territory on 31 October 2019. Its history is reflected in monasteries, old villages, traditional houses and historic trade routes.",
        "Ladakhi culture reflects Tibetan Buddhist traditions as well as Muslim communities and other local influences. Ladakhi and Tibetan-related languages are spoken, while Hindi and English are also used in tourism and public services. Monasteries, prayer flags, traditional music, masked dances and community festivals are important cultural features. Losar and monastery festivals are celebrated at different times of the year. Local clothing, weaving and handicrafts reflect the region's high-altitude environment and cultural history.",
        [
            ["Pangong Tso", "A high-altitude lake famous for its changing blue colours and dramatic mountain setting. Access depends on permits, weather and road conditions."],
            ["Thiksey Monastery", "A hilltop Buddhist monastery near Leh known for its traditional architecture, religious art and panoramic views."],
            ["Nubra Valley", "A high-altitude valley known for mountain scenery, sand dunes and villages along the Shyok and Nubra river systems."],
            ["Leh Palace", "A historic palace overlooking Leh, associated with Ladakh's former royal family and traditional architecture."],
            ["Hemis Monastery", "An important Buddhist monastery known for its religious heritage and annual festival, whose date varies according to the Tibetan calendar."],
            ["Tso Moriri", "A high-altitude lake surrounded by mountains and open landscapes. Access is subject to conservation rules, permits and road conditions."]
        ],
        [
            ["Skyu", "A traditional Ladakhi stew-like dish commonly prepared with dough pieces and vegetables."],
            ["Thukpa", "A warming noodle soup popular in Himalayan regions and often made with vegetables or meat."],
            ["Momos", "Dumplings filled with vegetables or meat and usually served with a spicy sauce."],
            ["Butter Tea", "A traditional Himalayan drink prepared with tea, butter and salt, valued for its warmth in cold weather."],
            ["Chhurpi", "A traditional Himalayan cheese product that can be eaten fresh or dried, depending on the preparation."]
        ],
        "May to September is the main visitor season for many routes because temperatures are generally more suitable and several high mountain roads are open. Conditions can still change suddenly, especially at high passes.",
        "Leh is the main travel gateway, with flights and road access depending on season and conditions. Spend time acclimatising to the altitude before strenuous activity, drink water regularly and seek medical advice if altitude sickness symptoms develop. Check permits, road closures and official travel guidance before remote journeys."
    ),

    Lakshadweep: makeGuide(
        "Lakshadweep, India",
        "Discover coral islands, lagoons and marine life",
        "Lakshadweep is a group of coral islands in the Arabian Sea known for lagoons and marine ecosystems.",
        "The islands have a maritime history and distinctive island communities. Access is regulated.",
        "Island life reflects local maritime traditions and cultural connections with Kerala.",
        [
            ["Agatti Island", "An island with lagoon scenery and an airport."],
            ["Bangaram Island", "A coral island known for beaches and marine surroundings."],
            ["Kavaratti", "The administrative capital with a lagoon and cultural sites."]
        ],
        [
            ["Tuna Preparations", "Tuna is used in several local dishes."],
            ["Coconut-Based Dishes", "Coconut features in many island recipes."]
        ],
        "October to mid-May is often preferred, subject to sea conditions.",
        "Obtain required permits and confirm transport and accommodation rules."
    ),

    Puducherry: makeGuide(
        "Puducherry, India",
        "Explore coastal promenades and heritage streets",
        "Puducherry is known for French-era architecture, Tamil heritage, beaches and spiritual destinations.",
        "Puducherry's history includes French colonial rule and transfer to India in the twentieth century.",
        "Tamil culture blends with French-era architecture, cafes, local festivals and crafts.",
        [
            ["White Town", "A heritage district with colonial-era streets and colourful buildings."],
            ["Promenade Beach", "A popular seafront for walks."],
            ["Auroville", "An experimental township near Puducherry."]
        ],
        [
            ["South Indian Meals", "Rice, lentils, vegetables and regional accompaniments."],
            ["Pondicherry Creole Dishes", "Some dishes combine Tamil ingredients with French influences."]
        ],
        "November to February is generally comfortable.",
        "Puducherry is connected by road to Chennai and nearby Tamil Nadu cities."
    )

};

export default destinationGuides;