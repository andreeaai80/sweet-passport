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
'mexico-city':'Conchas are named for their shell-patterned sugar topping: concha means "seashell" in Spanish.'
};
root.SweetWorld=WORLD;root.SweetFacts=FACTS;WORLD.facts=FACTS;if(typeof module!=='undefined')module.exports=WORLD;
})(typeof globalThis!=='undefined'?globalThis:window);
