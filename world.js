(function(root){
// Original region-specific collections. Art families are shared across regional variations.
// Each row: city id, display name, country, flag, greeting, three six-stage chains.
const WORLD=[
['paris','Paris','France','🇫🇷','Bonjour, Paris!',[
['Bakery',0,'Butter|Pastry dough|Croissant|Pain au chocolat|Éclair|Mille-feuille'],
['Confectionery',4,'Almonds|Almond flour|Macaron|Macaron tower|Berry tart|Paris gateau'],
['Chocolaterie',1,'Cocoa beans|Dark chocolate|Praline|Chocolate mousse|Chocolate tart|Opéra cake']]],
['rome','Rome','Italy','🇮🇹','Ciao, Roma!',[
['Gelateria',3,'Fresh milk|Vanilla cream|Gelato cone|Pistachio gelato|Affogato|Gelato sundae'],
['Dolceria',0,'Ricotta|Sweet pastry shell|Cannoli|Maritozzo|Tiramisu|Festive torta'],
['Cioccolato',1,'Cocoa nibs|Chocolate block|Baci truffle|Budino|Caprese tart|Chocolate torta']]],
['barcelona','Barcelona','Spain','🇪🇸','Hola, Barcelona!',[
['Churrería',0,'Flour|Churro batter|Churros|Chocolate churros|Buñuelos|Festival pastries'],
['Crema',3,'Milk|Custard|Crema catalana|Caramel flan|Orange crema|Catalan dessert platter'],
['Turrón',4,'Almonds|Honey almonds|Turrón bite|Turrón bar|Panellets|Fiesta sweet tower']]],
['lisbon','Lisbon','Portugal','🇵🇹','Olá, Lisboa!',[
['Pastelaria',0,'Flour|Puff dough|Pastel de nata|Cinnamon nata|Pastel de Tentúgal|Lisbon pastry tower'],
['Chocolate',1,'Cocoa|Chocolate|Brigadeiro|Chocolate salami|Chocolate tart|Bolo de chocolate'],
['Frutas',2,'Berries|Fruit preserves|Fruit biscuit|Queijada|Fruit tart|Bolo de festa']]],
['vienna','Vienna','Austria','🇦🇹','Servus, Vienna!',[
['Konditorei',0,'Flour|Strudel dough|Kipferl|Apple strudel|Topfenstrudel|Imperial pastry platter'],
['Schokolade',1,'Cocoa|Couverture|Mozart praline|Chocolate cream|Sachertorte slice|Sachertorte'],
['Beeren',2,'Raspberries|Berry jam|Linzer cookie|Berry torte slice|Linzer tart|Viennese berry torte']]],
['amsterdam','Amsterdam','Netherlands','🇳🇱','Hallo, Amsterdam!',[
['Bakkerij',0,'Flour|Waffle dough|Stroopwafel|Double stroopwafel|Appelflap|Dutch bakery platter'],
['Chocolade',1,'Cocoa|Chocolate|Bonbon|Chocolate custard|Chocolate tart|Dutch chocolate cake'],
['Room',3,'Milk|Cream|Slagroom puff|Ice cream cone|Fruit sundae|Dutch dessert bowl']]],
['london','London','United Kingdom','🇬🇧','Hello, London!',[
['Tea room',0,'Flour|Scone dough|Scone|Cream scone|Bakewell tart|Afternoon tea stand'],
['Berry kitchen',2,'Strawberries|Jam|Jam biscuit|Victoria sponge slice|Berry trifle|Victoria sponge'],
['Chocolate shop',1,'Cocoa|Chocolate|Truffle|Chocolate pudding|Chocolate pie|Fudge cake']]],
['brussels','Brussels','Belgium','🇧🇪','Bonjour, Brussels!',[
['Gaufres',0,'Flour|Waffle batter|Liège waffle|Brussels waffle|Chocolate waffle|Waffle tower'],
['Pralines',1,'Cocoa|Belgian chocolate|Praline|Chocolate ganache|Chocolate tart|Belgian chocolate cake'],
['Fruits',2,'Strawberries|Compote|Berry biscuit|Berry cream cake|Fruit tart|Fruit celebration cake']]],
['athens','Athens','Greece','🇬🇷','Yia sou, Athens!',[
['Filo bakery',0,'Flour|Filo dough|Bougatsa|Galaktoboureko|Portokalopita|Greek pastry platter'],
['Honey nuts',4,'Walnuts|Ground walnuts|Melomakarono|Baklava|Kataifi|Honey nut feast'],
['Creamery',3,'Milk|Greek yogurt|Yogurt cup|Honey yogurt|Fruit cream|Greek parfait']]],
['istanbul','Istanbul','Türkiye','🇹🇷','Merhaba, Istanbul!',[
['Baklava shop',4,'Pistachios|Crushed nuts|Şekerpare|Baklava|Şöbiyet|Imperial baklava platter'],
['Patisserie',0,'Flour|Pastry dough|Poğaça|Sweet börek|Künefe|Turkish pastry feast'],
['Milk sweets',3,'Milk|Milk cream|Sütlaç|Dondurma cone|Kazandibi|Palace dessert bowl']]],
['marrakech','Marrakech','Morocco','🇲🇦','Salam, Marrakech!',[
['Almond kitchen',4,'Almonds|Almond paste|Ghriba|Kaab el ghazal|Briouat|Moroccan sweet platter'],
['Honey bakery',0,'Flour|Honey dough|Chebakia|Msemen|Honey pastry|Festival pastry tower'],
['Fruit garden',2,'Berries|Fruit preserve|Date biscuit|Orange cake slice|Fruit tart|Marrakech celebration cake']]],
['cairo','Cairo','Egypt','🇪🇬','Ahlan, Cairo!',[
['Sweet bakery',0,'Semolina|Sweet dough|Basbousa|Kunafa|Baked sweet pastry|Egyptian dessert platter'],
['Nut kitchen',4,'Pistachios|Nut paste|Kahk|Nut baklava|Honey nut roll|Cairo nut feast'],
['Milk kitchen',3,'Milk|Custard|Roz bel laban|Cream cup|Om Ali|Nile dessert bowl']]],
['dubai','Dubai','United Arab Emirates','🇦🇪','Marhaba, Dubai!',[
['Chocolate lounge',1,'Cacao|Chocolate shell|Pistachio chocolate bite|Chocolate mousse|Knafeh chocolate tart|Dubai chocolate cake'],
['Golden bakery',0,'Flour|Sweet batter|Luqaimat|Date pastry|Saffron cake|Golden dessert tower'],
['Nut atelier',4,'Pistachios|Pistachio paste|Date maamoul|Pistachio baklava|Honey nut sweets|Luxury nut platter']]],
['mumbai','Mumbai','India','🇮🇳','Namaste, Mumbai!',[
['Mithai',4,'Cashews|Cashew paste|Kaju katli|Badam barfi|Pista roll|Mithai gift platter'],
['Flour sweets',0,'Flour|Sweet batter|Jalebi|Balushahi|Ghevar|Festival sweets'],
['Milk sweets',3,'Milk|Malai|Rasgulla|Kulfi|Ras malai|Royal dessert bowl']]],
['bangkok','Bangkok','Thailand','🇹🇭','Sawasdee, Bangkok!',[
['Coconut sweets',3,'Coconut milk|Coconut cream|Khanom tuai|Coconut ice cream|Mango sundae|Thai dessert bowl'],
['Rice sweets',5,'Rice flour|Rice dough|Bua loi|Khanom chan|Mango sticky rice|Thai sweet platter'],
['Tropical fruits',2,'Tropical berries|Fruit jam|Fruit cookie|Mango cake|Tropical tart|Fruit festival cake']]],
['seoul','Seoul','South Korea','🇰🇷','Annyeong, Seoul!',[
['Rice bakery',5,'Rice flour|Rice dough|Songpyeon|Injeolmi|Hwajeon platter|Tteok celebration tower'],
['Dessert café',0,'Flour|Sweet dough|Hotteok|Bungeoppang|Honey bread|Korean café platter'],
['Bingsu bar',3,'Milk|Sweet cream|Milk ice|Melon ice cream|Patbingsu|Deluxe bingsu']]],
['tokyo','Tokyo','Japan','🇯🇵','Konnichiwa, Tokyo!',[
['Wagashi',5,'Rice flour|Mochi dough|Daifuku|Sakura mochi|Wagashi assortment|Spring sweet tower'],
['Bake shop',0,'Flour|Cake batter|Dorayaki|Taiyaki|Castella|Japanese celebration cake'],
['Matcha café',3,'Milk|Matcha cream|Matcha ice cream|Matcha cone|Matcha parfait|Tea garden parfait']]],
['singapore','Singapore','Singapore','🇸🇬','Hello, Singapore!',[
['Kueh shop',5,'Rice flour|Sweet rice dough|Ondeh ondeh|Ang ku kueh|Kueh platter|Celebration kueh tower'],
['Bakery',0,'Flour|Cake batter|Pandan bun|Kaya toast|Pandan chiffon|Singapore cake tower'],
['Ice café',3,'Milk|Coconut cream|Ice cream cup|Coconut cone|Ice kacang|Chendol dessert bowl']]],
['new-york','New York','United States','🇺🇸','Hello, New York!',[
['Bakehouse',0,'Flour|Cookie dough|Bagel|Cinnamon roll|Cronut|New York pastry tower'],
['Cheesecake',2,'Strawberries|Berry sauce|Berry cookie|Cheesecake slice|Strawberry cheesecake|New York cheesecake'],
['Chocolate bar',1,'Cocoa|Chocolate|Brownie bite|Chocolate pudding|Chocolate pie|Brooklyn chocolate cake']]],
['mexico-city','Mexico City','Mexico','🇲🇽','Hola, Mexico City!',[
['Pan dulce',0,'Flour|Sweet dough|Concha|Oreja|Chocolate concha|Pan dulce festival tower'],
['Cacao house',1,'Cacao|Mexican chocolate|Chocolate truffle|Chocolate custard|Chocolate tart|Chocolate fiesta cake'],
['Dulcería',3,'Milk|Cajeta cream|Flan|Ice cream cone|Tres leches slice|Tres leches celebration cake']]]
];

// v4: twelve new destinations appended after Mexico City (keeps existing saves and art mapping).
// Each chain: [name, family, six names, six art keys from the existing sprite sheets].
const MORE=[
['los-angeles','Los Angeles','United States','🇺🇸','Hello, Los Angeles!',[
['Sunset bakery',0,'Flour|Brioche dough|Brioche bun|Butter croissant|Fruit danish|Hollywood party cake',['atlas0','atlas1','atlas2',3,'atlas4','atlas5']],
['Froyo bar',3,'Milk|Yogurt base|Frozen yogurt cup|Waffle cone|Berry sundae|Sunset parfait',['atlas18','atlas19','region2_22','atlas21','atlas22','atlas23']],
['Cookie studio',1,'Cocoa|Chocolate chunks|Chocolate chip cookie|Fudge brownie|Chocolate cream pie|Red-carpet chocolate cake',['atlas6','atlas7','region2_26','region2_28','atlas10','atlas11']]]],
['toronto','Toronto','Canada','🇨🇦','Hello, Toronto!',[
['Tart shop',0,'Flour|Pastry dough|Butter tart|Butter tart tray|Maple danish|Lakeshore celebration cake',['atlas0',2,'region0_6','region0_7','atlas4','atlas5']],
['Chocolate counter',1,'Cocoa|Chocolate|Nanaimo bar|Chocolate mousse|Chocolate tart|Skyline chocolate cake',['atlas6','atlas7','region2_28','atlas9','atlas10','region0_29']],
['Berry farm',2,'Strawberries|Berry jam|Berry cookie|Strawberry cheesecake|Berry tart|Maple leaf berry cake',['atlas12','atlas13','atlas14','atlas15','atlas16','atlas17']]]],
['montreal','Montreal','Canada','🇨🇦','Bonjour, Montréal!',[
['Sugar shack',0,'Flour|Bagel dough|Montreal bagel|Pouding chômeur|Maple croissant|Sugar shack feast',['atlas0','atlas1','region2_24','region1_10',3,'region2_25']],
['Pâtisserie',4,'Almonds|Almond flour|Macaron|Macaron tower|Maple pecan tart|Old Port gâteau',[11,12,13,14,'region1_17',16]],
['Crèmerie',3,'Milk|Maple cream|Soft-serve cup|Maple ice cream|Maple sundae|Festival parfait',['atlas18','atlas19','region2_22','atlas20','atlas22','atlas23']]]],
['buenos-aires','Buenos Aires','Argentina','🇦🇷','¡Hola, Buenos Aires!',[
['Panadería',0,'Flour|Sweet dough|Medialuna|Facturas platter|Pastafrola|Rogel cake',['atlas0','atlas1',3,'region2_25','region0_16','atlas5']],
['Dulce de leche',3,'Milk|Dulce de leche|Flan casero|Dulce de leche ice cream|Panqueque con dulce|Dulce de leche cake',['atlas18','atlas19','region2_34','atlas20','region2_9','region2_35']],
['Alfajorería',1,'Cocoa|Chocolate|Chocolate alfajor|Cornstarch alfajor|Chocolate tart|Tango chocolate cake',['atlas6','atlas7','region0_32','region1_20','atlas10','atlas11']]]],
['rio','Rio de Janeiro','Brazil','🇧🇷','Olá, Rio!',[
['Brigaderia',1,'Cocoa|Condensed chocolate|Brigadeiro|Gourmet brigadeiro|Brigadeiro cake slice|Carnival chocolate cake',['atlas6','atlas7','region0_8','region2_32','region0_9','region2_33']],
['Coconut kiosk',3,'Coconut milk|Grated coconut|Beijinho|Quindim|Coconut ice cream|Copacabana parfait',['region2_0','region2_10','region2_18','region2_34','atlas20','atlas23']],
['Fruit stand',2,'Strawberries|Guava jam|Guava cookie|Fruit cheesecake|Tropical fruit tart|Carnival fruit cake',['atlas12','atlas13','atlas14','atlas15','region0_10','region2_5']]]],
['cape-town','Cape Town','South Africa','🇿🇦','Hello, Cape Town!',[
['Bakery',0,'Flour|Sweet dough|Koeksister|Koeksister platter|Hertzoggie|Table Mountain cake',['atlas0','atlas1','region1_14','region1_15','region0_16','atlas5']],
['Milk kitchen',3,'Milk|Custard|Melktert|Malva pudding|Ice cream sundae|Cape dessert bowl',['atlas18','atlas19','region0_6','region1_18','atlas22','region1_23']],
['Nut roastery',4,'Pistachios|Nut paste|Nut biscuit|Nut brittle|Nut tart|Cape celebration cake',['atlas24','atlas25','atlas26','region0_4','region1_17','atlas29']]]],
['sydney','Sydney','Australia','🇦🇺','G’day, Sydney!',[
['Bakehouse',0,'Flour|Sponge batter|Anzac biscuit|Lamington|Vanilla slice|Harbour party cake',['atlas0','atlas1','region1_16','region2_18','atlas3','atlas5']],
['Pavlova kitchen',2,'Strawberries|Berry coulis|Meringue|Berry cheesecake|Mini pavlova|Grand pavlova',['atlas12','atlas13','region1_12','atlas15','region0_34','atlas17']],
['Chocolate bar',1,'Cocoa|Chocolate|Chocolate truffle|Chocolate mousse|Chocolate tart|Opera House chocolate cake',['atlas6','atlas7','atlas8','atlas9','atlas10','atlas11']]]],
['hong-kong','Hong Kong','China','🇭🇰','Nei hou, Hong Kong!',[
['Cha chaan teng',0,'Flour|Bun dough|Pineapple bun|Egg tart|Egg tart tower|Harbour bakery tower',['atlas0','atlas1','region2_30','region0_6','region0_7','region2_31']],
['Rice sweets',5,'Rice flour|Rice dough|Tong yuen|Mochi|Strawberry daifuku|Lantern dessert tower',['atlas30','atlas31','region2_2','atlas32','region2_12','atlas35']],
['Mango bar',3,'Milk|Coconut cream|Mango pudding|Mango ice cream|Mango pomelo sago|Mango festival parfait',['atlas18','atlas19','region2_34','atlas20','region2_23','atlas23']]]],
['stockholm','Stockholm','Sweden','🇸🇪','Hej, Stockholm!',[
['Bageri',0,'Flour|Cardamom dough|Cardamom bun|Semla|Fika platter|Princess cake',['atlas0','atlas1','region1_8','region0_22','region2_25','region2_21']],
['Choklad',1,'Cocoa|Chocolate|Chokladboll|Kladdkaka|Chocolate tart|Nobel chocolate cake',['atlas6','atlas7','atlas8','region2_28','atlas10','atlas11']],
['Bär',2,'Strawberries|Lingonberry jam|Jam heart cookie|Strawberry sponge slice|Berry tart|Midsummer strawberry cake',['atlas12','atlas13','region0_26','region0_27','atlas16','region2_15']]]],
['warsaw','Warsaw','Poland','🇵🇱','Cześć, Warszawa!',[
['Cukiernia',0,'Flour|Yeast dough|Pączek|Kremówka|Szarlotka|Warsaw celebration torte',['atlas0','atlas1','atlas2','atlas3','atlas4','atlas5']],
['Sernik',3,'Milk|Sweet cream|Sernik slice|Vanilla ice cream|Berry sundae|Royal dessert parfait',['atlas18','atlas19','region2_27','atlas20','atlas22','atlas23']],
['Czekolada',1,'Cocoa|Chocolate|Ptasie mleczko|Wuzetka|Chocolate tart|Old Town chocolate torte',['atlas6','atlas7','region0_20','region0_15','atlas10','atlas11']]]],
['budapest','Budapest','Hungary','🇭🇺','Szia, Budapest!',[
['Pékség',0,'Flour|Sweet dough|Walnut kifli|Strudel|Túrós pite|Danube pastry stand',['atlas0','atlas1','region0_12','atlas3','region1_0','region0_13']],
['Torta',1,'Cocoa|Chocolate|Chocolate truffle|Rigó Jancsi|Dobos torte slice|Esterházy torte',['atlas6','atlas7','atlas8','region0_21','region0_33','region0_35']],
['Gyümölcs',2,'Strawberries|Apricot jam|Jam cookie|Berry tart|Somlói galuska|Grand fruit torte',['atlas12','atlas13','region0_16','atlas16','atlas23','atlas17']]]],
['bucharest','Bucharest','Romania','🇷🇴','Bună, București!',[
['Patiserie',0,'Flour|Cozonac dough|Cozonac|Cremșnit|Papanași|Bucharest celebration cake',['atlas0','atlas1','atlas2','atlas3','region0_34','atlas5']],
['Cofetărie',1,'Cocoa|Chocolate|Chocolate truffle|Amandină|Savarină|Tort Joffre',['atlas6','atlas7','atlas8','region0_9','region0_22','region0_29']],
['Lăptărie',3,'Milk|Sweet cream|Orez cu lapte|Crème caramel|Ice cream sundae|Grand Romanian parfait',['atlas18','atlas19','region1_22','region2_34','atlas22','atlas23']]]]
];
WORLD.push(...MORE);

// v5: eight more cities and ten vacation getaways. Rows keep their slot (ids stay stable); the route order is set below.
const MORE2=[
['havana','Havana','Cuba','🇨🇺','¡Hola, La Habana!',[
['Panadería',0,'Flour|Sweet dough|Pastelito de guayaba|Masa real|Señorita pastry|Havana party cake',['atlas0','atlas1','region0_16','region2_25','atlas4','atlas5']],
['Dulcería',3,'Milk|Condensed milk|Flan cubano|Arroz con leche|Coconut ice cream|Tres leches tower',['atlas18','atlas19','region2_34','region1_22','atlas20','atlas23']],
['Fruit cart',2,'Guavas|Guava paste|Guava cookie|Mango cake|Tropical tart|Carnival fruit cake',['atlas12','atlas13','atlas14','atlas15','region0_10','region2_5']]]],
['new-orleans','New Orleans','United States','🇺🇸','Hey, New Orleans!',[
['Beignet café',0,'Flour|Beignet dough|Beignet|Sugared beignets|King cake slice|Mardi Gras king cake',['atlas0','atlas1','region2_24','atlas3','atlas4','atlas5']],
['Praline shop',4,'Pecans|Candied pecans|Pecan praline|Praline tray|Pecan pie slice|Grand pecan pie',['atlas24','atlas25','atlas26','atlas27','region1_17','atlas29']],
['Sweet kitchen',3,'Milk|Vanilla custard|Bread pudding|Banana caramel sundae|Snowball cup|Jazz parfait',['atlas18','atlas19','region1_18','atlas22','region2_22','atlas23']]]],
['lima','Lima','Peru','🇵🇪','¡Hola, Lima!',[
['Panadería',0,'Flour|Fritter dough|Picarones|Alfajor limeño|Turrón de Doña Pepa|Lima fiesta cake',['atlas0','atlas1','region1_14','region0_32','atlas4','atlas5']],
['Dulces',3,'Milk|Manjar blanco|Suspiro limeño|Arroz zambito|Lúcuma ice cream|Peruvian dessert bowl',['atlas18','atlas19','region2_34','region1_22','atlas20','atlas23']],
['Fruit market',2,'Purple corn|Fruit compote|Mazamorra morada|Lúcuma cake|Fruit tart|Andes celebration cake',['atlas12','atlas13','atlas14','atlas15','atlas16','atlas17']]]],
['taipei','Taipei','Taiwan','🇹🇼','Nǐ hǎo, Taipei!',[
['Bakery',0,'Flour|Pastry dough|Pineapple cake|Sun cake|Egg tart|Taipei gift box',['atlas0','atlas1','region2_30','atlas3','region0_6','region2_31']],
['Tea house',3,'Milk|Milk tea|Bubble tea|Shaved snow ice|Mango shaved ice|Night-market parfait',['atlas18','atlas19','region2_22','atlas20','region2_23','atlas23']],
['Rice sweets',5,'Rice flour|Rice dough|Mochi|Taro balls|Red bean cake|Lantern festival tower',['atlas30','atlas31','atlas32','region2_2','region2_12','atlas35']]]],
['manila','Manila','Philippines','🇵🇭','Mabuhay, Manila!',[
['Kakanin',5,'Rice flour|Glutinous dough|Bibingka|Puto|Sapin-sapin|Fiesta kakanin tray',['atlas30','atlas31','atlas32','atlas33','atlas34','atlas35']],
['Ube kitchen',3,'Milk|Ube jam|Leche flan|Ube ice cream|Halo-halo|Ube celebration cake',['atlas18','atlas19','region2_34','atlas20','atlas22','region2_35']],
['Bakeshop',0,'Flour|Ensaymada dough|Pandesal|Ensaymada|Ube roll|Manila bakeshop tower',['atlas0','atlas1','region2_24','region1_8','atlas4','atlas5']]]],
['prague','Prague','Czechia','🇨🇿','Ahoj, Praha!',[
['Pekárna',0,'Flour|Yeast dough|Kolache|Trdelník|Buchty tray|Old Town pastry tower',['atlas0','atlas1','region0_16','region0_12','region0_7','region0_13']],
['Čokoláda',1,'Cocoa|Chocolate|Chocolate truffle|Chocolate cream|Chocolate tart|Prague chocolate torte',['atlas6','atlas7','atlas8','atlas9','atlas10','region0_35']],
['Ovoce',2,'Plums|Plum jam|Jam cookie|Fruit dumpling|Fruit tart|Bohemian fruit cake',['atlas12','atlas13','region0_26','atlas15','atlas16','atlas17']]]],
['copenhagen','Copenhagen','Denmark','🇩🇰','Hej, København!',[
['Bageri',0,'Flour|Laminated dough|Kanelsnegl|Wienerbrød|Kringle|Danish kringle tower',['atlas0','atlas1','region1_8',3,'region2_25','atlas5']],
['Konditori',1,'Cocoa|Chocolate|Flødebolle|Chocolate cake slice|Chocolate tart|Birthday lagkage',['atlas6','atlas7','region0_20','region0_21','atlas10','atlas11']],
['Bær',2,'Strawberries|Berry jam|Jam cookie|Strawberry tart|Æbleskiver|Summer berry lagkage',['atlas12','atlas13','region0_26','atlas16','region1_16','region2_15']]]],
['edinburgh','Edinburgh','Scotland, UK','🇬🇧','Hello, Edinburgh!',[
['Bakehouse',0,'Flour|Shortbread dough|Shortbread|Scone|Empire biscuit|Highland tea stand',['atlas0','atlas1','region1_16','atlas2','region0_26','atlas5']],
['Berry glen',2,'Raspberries|Raspberry jam|Raspberry cookie|Cranachan|Berry tart|Dundee cake',['atlas12','atlas13','atlas14','atlas22','atlas16','atlas17']],
['Tablet shop',3,'Milk|Condensed milk|Tablet fudge|Caramel pudding|Ice cream sundae|Castle dessert bowl',['atlas18','atlas19','region0_4','region2_34','atlas22','atlas23']]]]
];
const VACATIONS=[
['amalfi-coast','Amalfi Coast','Italy','🇮🇹','Benvenuti, Amalfi Coast!',[
['Lemon grove',2,'Lemons|Lemon curd|Lemon biscuit|Delizia al limone|Lemon tart|Lemon garden cake'],
['Granita kiosk',3,'Milk|Lemon cream|Granita cup|Gelato cone|Seaside sundae|Cliffside parfait'],
['Sfogliatella bakery',0,'Flour|Layered dough|Sfogliatella|Lobster-tail pastry|Babà|Coastal pastry tower']]],
['swiss-alps','Swiss Alps','Switzerland','🇨🇭','Grüezi, Swiss Alps!',[
['Chalet chocolate',1,'Cocoa|Alpine chocolate|Chocolate praline|Chocolate fondue|Chocolate tart|Matterhorn chocolate cake'],
['Mountain dairy',3,'Milk|Double cream|Meringue|Meringue with cream|Cream sundae|Alpine dessert bowl'],
['Nut bakery',4,'Walnuts|Caramel walnuts|Nut biscuit|Engadine nut tart|Nut tart tray|Grand Engadine torte']]],
['santorini','Santorini','Greece','🇬🇷','Kalimera, Santorini!',[
['Seaside bakery',0,'Flour|Sweet dough|Melitinia|Koulourakia|Lemon pie|Sunset pastry tower'],
['Honey terrace',4,'Almonds|Honey nuts|Pasteli|Baklava|Nut pie|Caldera honey platter'],
['Yogurt bar',3,'Milk|Greek yogurt|Yogurt cup|Frozen yogurt|Fruit parfait|Blue-dome parfait']]],
['maldives','Maldives','Maldives','🇲🇻','Welcome to the Maldives!',[
['Coconut hut',3,'Coconut milk|Coconut cream|Coconut pudding|Coconut ice cream|Tropical sundae|Lagoon parfait'],
['Fruit raft',2,'Papayas|Fruit jam|Fruit cookie|Mango cake|Tropical tart|Island fruit cake'],
['Beach kitchen',0,'Flour|Sweet dough|Coconut bun|Banana bread|Fruit roll|Overwater party cake']]],
['bali','Bali','Indonesia','🇮🇩','Om swastiastu, Bali!',[
['Klepon stall',5,'Rice flour|Pandan dough|Klepon|Dadar gulung|Kue lapis|Temple festival tower'],
['Smoothie shack',3,'Milk|Coconut cream|Smoothie bowl|Coconut ice cream|Dragon-fruit sundae|Rice-terrace parfait'],
['Fruit garden',2,'Mangoes|Fruit compote|Fruit cookie|Banana cake|Tropical tart|Bali fruit cake']]],
['cancun','Cancún','Mexico','🇲🇽','¡Bienvenidos a Cancún!',[
['Beach churros',0,'Flour|Churro dough|Churros|Marquesita|Coconut pastry|Caribbean pastry tower'],
['Paleta cart',3,'Milk|Fruit cream|Paleta|Coconut ice cream|Mango sundae|Turquoise parfait'],
['Cacao hut',1,'Cacao|Mayan chocolate|Chocolate truffle|Chocolate mousse|Chocolate tart|Riviera chocolate cake']]],
['hawaii','Hawaiʻi','United States','🇺🇸','Aloha, Hawaiʻi!',[
['Malasada stand',0,'Flour|Sweet dough|Malasada|Filled malasada|Butter mochi|Luau party cake'],
['Shave-ice shack',3,'Milk|Coconut cream|Shave ice|Haupia|Pineapple sundae|Rainbow shave-ice tower'],
['Pineapple farm',2,'Pineapples|Pineapple jam|Pineapple cookie|Pineapple upside-down cake|Lilikoi tart|Aloha fruit cake']]],
['seychelles','Seychelles','Seychelles','🇸🇨','Bonzour, Seychelles!',[
['Coconut grove',3,'Coconut milk|Coconut cream|Coconut nougat|Coconut ice cream|Ladob sundae|Island dessert bowl'],
['Cinnamon bakery',0,'Flour|Cinnamon dough|Cinnamon bun|Banana fritter|Vanilla tart|Beach party cake'],
['Fruit market',2,'Mangoes|Fruit jam|Fruit cookie|Mango cake|Passion-fruit tart|Lagoon fruit cake']]],
['lapland','Lapland','Finland','🇫🇮','Tervetuloa, Lapland!',[
['Gingerbread cabin',0,'Flour|Gingerbread dough|Joulutorttu|Gingerbread cookie|Gingerbread house|Santa village cake'],
['Berry forest',2,'Lingonberries|Berry jam|Berry cookie|Blueberry pie slice|Cloudberry tart|Aurora berry cake'],
['Cocoa hut',1,'Cocoa|Hot chocolate|Chocolate truffle|Chocolate mousse|Chocolate log slice|Northern-lights yule log']]],
['transylvania','Transylvania','Romania','🇷🇴','Bine ați venit în Transilvania!',[
['Chimney-cake stand',0,'Flour|Sweet dough|Kürtőskalács|Cozonac slice|Plum pie|Castle pastry tower'],
['Mountain dairy',3,'Milk|Sweet cream|Rice pudding|Crème caramel|Berry sundae|Carpathian parfait'],
['Orchard',2,'Plums|Plum jam|Jam cookie|Apple pie slice|Berry tart|Orchard festival cake']]]
];
VACATIONS.forEach(v=>v.push({vacation:true}));
WORLD.push(...MORE2,...VACATIONS);
// Travel order: cities with optional vacation getaways in between.
WORLD.order=['paris','rome','amalfi-coast','barcelona','lisbon','vienna','amsterdam','london','brussels','swiss-alps','athens','santorini','istanbul','marrakech','cairo','dubai','maldives','mumbai','bangkok','bali','seoul','tokyo','singapore','new-york','mexico-city','cancun','havana','new-orleans','los-angeles','hawaii','toronto','montreal','lima','buenos-aires','rio','seychelles','cape-town','sydney','taipei','hong-kong','manila','prague','copenhagen','edinburgh','lapland','stockholm','warsaw','budapest','transylvania','bucharest'];
const FACTS={
paris:'Paris\'s Ladurée popularised the modern macaron in the early 1900s by sandwiching two shells around a creamy filling.',
rome:'Roman maritozzi, cream-filled sweet buns, were traditionally given by young men to their sweethearts.',
barcelona:'Crema catalana is traditionally eaten on 19 March, Saint Joseph\'s Day, so it is also called crema de Sant Josep.',
lisbon:'Pastéis de nata were first made by monks at the Jerónimos Monastery in Belém, Lisbon.',
vienna:'The Sachertorte was created in 1832 by Franz Sacher, then a 16-year-old kitchen apprentice.',
amsterdam:'Stroopwafels come from Gouda. Many Dutch people rest one on a hot cup of coffee to soften the syrup.',
london:'The Victoria sponge is named after Queen Victoria, who is said to have enjoyed a slice with her afternoon tea.',
brussels:'Belgium has two famous waffles: the light, rectangular Brussels waffle and the dense, caramelised Liège waffle.',
athens:'Melomakarona are honey-soaked Greek Christmas cookies scented with orange and cinnamon.',
istanbul:'Turkish dondurma is so stretchy, thanks to salep and mastic, that vendors play tricks with the cone.',
marrakech:'Kaab el ghazal means "gazelle horns": crescent pastries filled with almond paste and orange-blossom water.',
cairo:'Om Ali, Egypt\'s rich pastry pudding with milk and nuts, literally means "Ali\'s mother".',
dubai:'Luqaimat, crunchy dumplings drizzled with date syrup, are a favourite during Ramadan across the Emirates.',
mumbai:'Kaju katli, diamond-shaped cashew fudge, is often decorated with edible silver leaf called vark.',
bangkok:'Mango sticky rice is made with glutinous rice soaked in sweet coconut milk, and is most popular in mango season.',
seoul:'Songpyeon, half-moon rice cakes, are made for Chuseok, the Korean harvest festival.',
tokyo:'Taiyaki is a fish-shaped cake, usually filled with sweet red bean paste.',
singapore:'Kaya, the jam on kaya toast, is made from coconut milk, eggs and sugar, often flavoured with pandan leaves.',
'new-york':'New York-style cheesecake is famous for being dense and rich, thanks to plenty of cream cheese.',
'mexico-city':'Conchas are named for their shell-patterned sugar topping: concha means "seashell" in Spanish.',
'los-angeles':'Randy\'s Donuts in Inglewood, Los Angeles, has a giant rooftop donut that has stood since 1953.',
toronto:'Butter tarts are a classic Canadian treat: a flaky shell filled with butter, sugar and syrup, sometimes with raisins or pecans.',
montreal:'Montreal bagels are boiled in honey-sweetened water and baked in a wood-fired oven.',
'buenos-aires':'Alfajores, two soft cookies sandwiching dulce de leche, are one of Argentina\'s favourite sweets.',
rio:'Brigadeiros, chocolate fudge balls rolled in sprinkles, are a must at almost every Brazilian birthday party.',
'cape-town':'Melktert, South Africa\'s milk tart, is a creamy custard tart dusted with cinnamon. 27 February is National Milk Tart Day.',
sydney:'Lamingtons are squares of sponge cake dipped in chocolate and rolled in coconut. 21 July is National Lamington Day in Australia.',
'hong-kong':'Hong Kong\'s pineapple bun contains no pineapple: it is named after its crackly, golden sugar crust.',
stockholm:'Semla, a cardamom bun filled with almond paste and whipped cream, is traditionally eaten on Fat Tuesday.',
warsaw:'On Fat Thursday, Poles eat millions of pączki, jam-filled doughnuts, in a single day.',
budapest:'The Dobos torte, with its shiny caramel top, was created by Budapest confectioner József C. Dobos in the 1880s.',
bucharest:'Papanași are fried cheese doughnuts served with sour cream and jam, one of Romania\'s best-loved desserts.',
havana:'Pastelitos de guayaba, flaky puff pastries filled with guava paste, are a favourite in Cuban bakeries.',
'new-orleans':'Beignets, square doughnuts buried in powdered sugar, are the official state doughnut of Louisiana.',
lima:'Suspiro limeño is a creamy manjar blanco custard topped with meringue. Its name means "sigh of a woman from Lima".',
taipei:'Pineapple cakes, buttery pastries filled with pineapple jam, are Taiwan\'s best-known edible souvenir.',
manila:'Halo-halo means "mix-mix" in Filipino: shaved ice layered with sweet beans, fruit, leche flan and ube.',
prague:'Trdelník, dough wrapped around a stick, grilled and rolled in sugar, is a street-food favourite in Prague\'s Old Town.',
copenhagen:'In Denmark, Danish pastries are called wienerbrød, "Viennese bread", after the Austrian bakers who inspired them.',
edinburgh:'Shortbread was traditionally baked in a round and cut into wedges called petticoat tails.',
'amalfi-coast':'Delizia al limone, a lemon-cream sponge dome, was created on the Amalfi Coast in 1978.',
'swiss-alps':'Meringues served with thick double cream are a classic of the Gruyère region of Switzerland.',
santorini:'Melitinia are small Santorini Easter pastries filled with sweet, soft cheese and scented with mastic.',
maldives:'The Maldives is made of more than 1,000 coral islands, and coconut appears in almost every traditional sweet.',
bali:'Klepon are pandan rice balls filled with palm sugar that bursts into syrup when you bite in.',
cancun:'Marquesitas are crispy rolled crêpes from Yucatán, often filled with cheese and caramel.',
hawaii:'Malasadas came to Hawaiʻi with Portuguese workers from Madeira and the Azores in the late 1800s.',
seychelles:'The Seychelles grows vanilla and cinnamon, and ladob, ripe bananas simmered in coconut milk, is a local favourite.',
lapland:'Joulutorttu, star-shaped Finnish Christmas pastries, are traditionally filled with plum jam.',
transylvania:'Kürtőskalács, or chimney cake, is baked on a spit over embers and is a beloved street treat across Transylvania.'
};
root.SweetWorld=WORLD;root.SweetFacts=FACTS;WORLD.facts=FACTS;if(typeof module!=='undefined')module.exports=WORLD;
})(typeof globalThis!=='undefined'?globalThis:window);
