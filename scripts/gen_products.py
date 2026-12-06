"""Generate custom_components/trolley/data/products.json from compact lists."""
import json
import re
import sys

OUT = "/Users/markus/src/github.com/marsadle/trolley/custom_components/trolley/data/products.json"

P = {}

P["fruit_veg"] = """
fruit, veg, vegetable, vegetables, fresh fruit, fresh veg, apple, apples, eating apple, cooking apple, bramley apple,
pink lady, braeburn, gala apple, granny smith, jazz apple, banana, bananas, orange, oranges, blood orange, satsuma, clementine,
tangerine, mandarin, easy peeler, easy peelers, lemon, lime, grapefruit, pear, conference pear, grape, grapes, red grapes,
green grapes, seedless grapes, strawberry, raspberry, blueberry, blackberry, cherry, berries, mixed berries, plum, peach,
peaches, nectarine, apricot, kiwi, kiwi fruit, mango, mangoes, pineapple, melon, watermelon, cantaloupe, galia melon,
honeydew melon, papaya, passion fruit, pomegranate, fresh fig, avocado, avocados, avo, rhubarb, gooseberry, cranberry,
lychee, coconut, plantain, fruit salad, prepared fruit, melon pieces, pineapple chunks fresh,
potato, potatoes, baking potato, jacket potato, new potatoes, salad potatoes, jersey royals, maris piper, king edward,
charlotte potatoes, sweet potato, sweet potatoes, carrot, carrots, baby carrots, parsnip, swede, turnip, beetroot,
celeriac, onion, onions, red onion, white onion, brown onion, spring onion, shallot, garlic, garlic bulb, leek, celery,
cucumber, tomato, tomatoes, cherry tomatoes, vine tomatoes, salad tomatoes, beef tomato, lettuce, iceberg lettuce,
little gem, romaine lettuce, cos lettuce, rocket, spinach, baby spinach, watercress, salad, bagged salad, salad bag,
mixed leaves, salad leaves, bistro salad, kale, cavolo nero, cabbage, red cabbage, white cabbage, savoy cabbage,
pointed cabbage, sweetheart cabbage, spring greens, greens, brussels sprouts, brussel sprouts, sprouts, broccoli,
tenderstem, tenderstem broccoli, purple sprouting broccoli, cauliflower, courgette, courgettes, aubergine, pepper,
peppers, red pepper, green pepper, yellow pepper, orange pepper, mixed peppers, romano pepper, chilli, chillies,
red chilli, green chilli, scotch bonnet, jalapeno pepper, mushroom, mushrooms, chestnut mushrooms, closed cup mushrooms,
button mushrooms, portobello mushrooms, flat mushrooms, oyster mushrooms, shiitake mushrooms, corn on the cob,
baby corn, peas, pea, garden peas fresh, mangetout, sugar snap peas, sugar snaps, green beans, fine beans, runner beans,
broad beans, edamame fresh, asparagus, artichoke, fennel, radish, radishes, butternut squash, squash vegetable, pumpkin,
marrow, okra, pak choi, bok choy, beansprouts, bean sprouts, ginger, root ginger, fresh ginger, lemongrass, galangal,
coriander, fresh coriander, parsley, flat leaf parsley, curly parsley, basil, fresh basil, mint, fresh mint, rosemary,
thyme, sage, dill, chives, tarragon, fresh herbs, herbs, pea shoots, cress, salad cress, stir fry vegetables,
stir fry veg, stir fry mix, prepared veg, veg box, vegetable medley, soup veg, chopped onions, diced onion,
spiralised courgette, cauliflower rice, butternut squash chunks, carrot batons, cassava, yam, sweetcorn cobs,
jerusalem artichoke, chicory, endive, radicchio, samphire, kohlrabi, turnip tops, sharon fruit, persimmon, physalis,
dragon fruit, guava, starfruit, quince, damson, blackcurrants, redcurrants, loganberry, tayberry, mushroom punnet,
salad onions, garlic cloves, horseradish root, flowers, bunch of flowers, tulips, roses, daffodils, houseplant, potted herbs
"""

P["bakery"] = """
bread, loaf, loaves, white bread, brown bread, wholemeal bread, wholemeal, granary bread, granary, seeded bread,
seeded loaf, multigrain bread, sourdough, sourdough bread, farmhouse loaf, tiger bread, giraffe bread, bloomer,
white bloomer, baguette, french stick, part baked baguettes, ciabatta, focaccia, rye bread, pumpernickel,
gluten free bread, sliced bread, sliced white, thick sliced bread, medium sliced bread, toastie loaf, sandwich loaf,
fifty fifty bread, best of both, half loaf, small loaf, large loaf, roll, rolls, bread roll, bread rolls, crusty rolls,
soft rolls, white rolls, brown rolls, bap, baps, batch, batch loaf, barm, barm cake, cob, stottie, finger roll,
finger rolls, sub roll, sub rolls, brioche, brioche buns, brioche rolls, burger buns, burger bun, hot dog rolls,
hot dog buns, panini, pitta, pitta bread, pittas, naan, naan bread, naans, garlic naan, peshwari naan, chapati,
chapatis, roti, paratha, tortilla wraps, wraps, wrap, tortillas, tortilla, flatbread, flatbreads, crumpet, crumpets,
english muffin, english muffins, muffin, muffins, blueberry muffin, bagel, bagels, teacake, teacakes, hot cross buns,
hot cross bun, scone, scones, fruit scones, croissant, croissants, pain au chocolat, pains au chocolat, pain au raisin,
danish pastry, danish, cinnamon swirl, cinnamon roll, doughnut, doughnuts, donut, donuts, iced bun, iced buns,
belgian bun, chelsea bun, eccles cake, eccles cakes, cake, cakes, birthday cake, victoria sponge, carrot cake,
lemon drizzle, lemon drizzle cake, chocolate cake, coffee and walnut cake, swiss roll, angel cake, battenberg,
malt loaf, fruit loaf, banana bread, bara brith, lardy cake, cupcake, cupcakes, fairy cakes, brownie, brownies,
flapjack, flapjacks, mince pie, mince pies, christmas cake, stollen, panettone, yule log, apple pie, bakewell tart,
cherry bakewell, custard tart, jam tarts, apple turnover, cream cakes, eclair, eclairs, profiterole, millionaires shortbread,
rock cakes, welsh cakes, scotch pancakes, pancakes, scotch pancake, pikelets, waffle, waffles, crepes, bread sticks,
breadsticks, grissini, garlic bread, garlic baguette, dough balls, pizza bases, warburtons, hovis, kingsmill, allinson,
allinsons, roberts bakery, jacksons, new york bakery, mission wraps, mission, soreen, mr kipling, genius,
genius bread, schar, st pierre, bonne maman brioche, cadbury cake bars, jaffa cake bar, lardy, rustlers buns,
seeded batch, pittas wholemeal, gluten free rolls, sandwich thins, thins, bagel thins, warburtons thins
"""

P["meat_fish"] = """
meat, chicken, chicken breast, chicken breasts, chicken breast fillets, chicken fillets, chicken thighs, chicken thigh,
boneless chicken thighs, chicken drumsticks, chicken drumstick, chicken wings, chicken legs, chicken leg, whole chicken,
roast chicken, cooked chicken, chicken pieces, diced chicken, chicken mince, chicken strips, chicken mini fillets,
chicken goujons, chicken kebab, turkey, turkey breast, turkey mince, turkey crown, turkey steaks, turkey breast steaks,
beef, mince, minced beef, beef mince, lean mince, steak mince, 5 fat mince, 12 fat mince, steak, steaks, sirloin steak,
sirloin, rump steak, rump, ribeye steak, ribeye, fillet steak, flat iron steak, minute steak, frying steak,
braising steak, stewing steak, diced beef, beef joint, roasting joint, topside, silverside, brisket, beef brisket,
short ribs, beef ribs, ox cheek, oxtail, pork, pork chops, pork chop, pork loin, pork loin steaks, pork steaks,
pork belly, pork belly slices, pork shoulder, pork mince, pulled pork, pork joint, pork tenderloin, pork fillet,
pork ribs, spare ribs, ribs, gammon, gammon steak, gammon steaks, gammon joint, bacon, back bacon, streaky bacon,
smoked bacon, unsmoked bacon, bacon rashers, rashers, bacon medallions, lardons, pancetta, sausage, sausages,
pork sausages, beef sausages, chicken sausages, cumberland sausage, cumberland sausages, lincolnshire sausages,
toulouse sausages, chipolata, chipolatas, cocktail sausages, pigs in blankets, sausage meat, black pudding,
white pudding, haggis, lorne sausage, square sausage, lamb, lamb chops, lamb cutlets, lamb mince, minced lamb,
leg of lamb, lamb leg, lamb shank, lamb shanks, lamb shoulder, rack of lamb, diced lamb, lamb steaks, mutton, goat meat,
liver, lambs liver, chicken livers, kidney, kidneys, duck, duck breast, duck legs, whole duck, venison, rabbit,
pheasant, partridge, ham, cooked ham, wafer thin ham, honey roast ham, smoked ham, ham hock, parma ham, prosciutto,
serrano ham, salami, chorizo, pepperoni, pastrami, sliced chicken, sliced turkey, cooked meat, cooked meats,
deli meat, roast beef, sliced beef, beef burgers, burgers, burger, quarter pounders, steak burgers, meatballs,
beef meatballs, pork meatballs, kebab meat, doner meat, fish, fresh fish, salmon, salmon fillet, salmon fillets,
salmon side, smoked salmon, hot smoked salmon, cod, cod fillet, cod fillets, cod loin, cod loins, haddock,
haddock fillets, smoked haddock, kipper, kippers, mackerel, mackerel fillets, smoked mackerel, sea bass, seabass,
sea bream, bream, trout, rainbow trout, tuna steak, tuna steaks, swordfish, plaice, lemon sole, sole, hake, pollock,
basa, coley, monkfish, halibut, tilapia, sardines fresh, whitebait, prawns, prawn, king prawns, tiger prawns,
cooked prawns, raw prawns, prawn cocktail, scallops, mussels, clams, crab, crab meat, dressed crab, lobster, squid,
calamari, crayfish, crayfish tails, fish pie mix, seafood, seafood selection, seafood sticks, crab sticks,
fishcakes, fish cakes, salmon fishcakes, richmond, richmond sausages, heck, heck sausages, debbie and andrews,
bernard matthews, cauldron sausages, denny bacon, danish bacon, wiltshire cured ham, butcher, butchers counter,
fish counter, fresh meat
"""

P["dairy_eggs"] = """
milk, whole milk, full fat milk, semi skimmed milk, semiskimmed milk, semi skimmed, semiskimmed, skimmed milk,
skimmed, skimmed milk powder, 1 milk, red top milk, green top milk, blue top milk, filtered milk, lactose free milk,
cravendale, arla, lactofree, cows milk, goats milk, goat milk, jersey milk, chocolate milk, strawberry milk,
milkshake, milkshakes, frijj, yazoo, oat milk, oat drink, almond milk, almond drink, soya milk, soy milk, soya drink,
rice milk, rice drink, hazelnut milk, cashew milk, plant milk, milk alternative, barista oat milk, alpro, oatly,
butter, salted butter, unsalted butter, spreadable butter, block butter, garlic butter, lurpak, lurpak spreadable,
anchor, anchor butter, country life, kerrygold, president butter, flora, utterly butterly, i cant believe its not butter,
clover, bertolli spread, vitalite, benecol spread, pure spread, margarine, marg, spread, buttery spread, stork,
cream, single cream, double cream, whipping cream, extra thick double cream, clotted cream, soured cream, sour cream,
creme fraiche, half fat creme fraiche, squirty cream, aerosol cream, elmlea, cornish clotted cream, rodda's, roddas,
yoghurt, yoghurts, yogurt, yogurts, greek yoghurt, greek yogurt, greek style yoghurt, natural yoghurt, natural yogurt,
fruit yoghurt, fruit yogurt, low fat yoghurt, kids yoghurts, yoghurt pots, frube, frubes, petits filous, munch bunch,
muller, muller corner, muller light, muller rice, activia, onken, yeo valley, fage, total yoghurt, skyr, icelandic yoghurt,
arla protein, kefir, actimel, yakult, benecol, flora proactiv, fromage frais, quark, cheese, cheddar, mature cheddar,
extra mature cheddar, mild cheddar, medium cheddar, vintage cheddar, cheddar cheese, grated cheddar, red leicester,
double gloucester, wensleydale, stilton, blue stilton, lancashire cheese, cheshire cheese, caerphilly, brie, camembert,
mozzarella, grated mozzarella, buffalo mozzarella, mozzarella balls, burrata, parmesan, parmigiano reggiano,
grana padano, pecorino, feta, feta cheese, salad cheese, halloumi, goats cheese, cream cheese, soft cheese,
philadelphia, cottage cheese, ricotta, mascarpone, gouda, edam, emmental, gruyere, comte, manchego, jarlsberg,
leerdammer, blue cheese, gorgonzola, dolcelatte, roquefort, grated cheese, cheese slices, sliced cheese, cheese strings,
cheestrings, babybel, mini babybel, dairylea, dairylea dunkers, laughing cow, cathedral city, pilgrims choice,
seriously strong, wyke farms, davidstow, cheese board, cheeseboard, paneer, vegan cheese, dairy free cheese,
violife, applewood, boursin, primula, eggs, egg, free range eggs, large eggs, medium eggs, organic eggs, duck eggs,
quail eggs, happy egg, happy eggs, clarence court, egg whites, half dozen eggs, dozen eggs, custard pots,
rice pudding pots, dessert pots, ski yoghurt, lancashire, cheshire, cheese spread, cheese triangles, cottage cheese pots
"""

P["chilled"] = """
chilled, ready meal, ready meals, meal for one, hummus, houmous, humous, coleslaw, potato salad, pasta salad,
couscous salad, fresh pasta, ravioli, tortellini, tortelloni, gnocchi, fresh lasagne sheets, fresh noodles, pizza,
pizzas, chilled pizza, fresh pizza, garlic bread slices, quiche, quiche lorraine, scotch egg, scotch eggs, pork pie,
pork pies, mini pork pies, sausage roll, sausage rolls, pasty, pasties, cornish pasty, steak bake, cheese and onion pasty,
pie, pies, steak pie, chicken pie, fish pie, cottage pie, shepherds pie, lasagne, macaroni cheese, mac and cheese,
mac n cheese, cannelloni, moussaka, chilli con carne, curry, chicken curry, chicken tikka masala, tikka masala, korma,
chicken korma, jalfrezi, rogan josh, butter chicken, biryani, katsu curry, sweet and sour chicken, stir fry,
risotto, carbonara, spaghetti bolognese, bolognese, toad in the hole, bangers and mash, sandwich, sandwiches,
meal deal, sushi, dip, dips, dip selection, salsa dip, fresh salsa, guacamole, guac, tzatziki, taramasalata,
sour cream and chive dip, onion bhaji, onion bhajis, bhaji, samosa, samosas, pakora, pakoras, indian starters,
falafel, tofu, smoked tofu, firm tofu, tempeh, seitan, quorn, quorn mince, quorn pieces, quorn sausages,
quorn fillets, vegetarian sausages, veggie sausages, veggie burgers, vegan burgers, plant based mince, beyond meat,
beyond burger, this isnt chicken, meat free, meat free mince, vegetarian, puff pastry, shortcrust pastry, filo pastry,
ready rolled pastry, pastry, pastry sheet, jus rol, pizza dough, fresh soup, covent garden soup, covent garden,
cheesecake, trifle, tiramisu, chocolate mousse, mousse, gu puds, gu, panna cotta, eton mess, profiteroles,
sticky toffee pudding, crumble, apple crumble, fresh custard, antipasti, olives deli, pate, chicken liver pate,
smooth pate, coarse pate, sandwich filler, egg mayo, egg mayonnaise, tuna mayo, prawn mayo, coronation chicken,
chicken tikka pieces, cooked chicken pieces, chicken bites, mattessons, peperami sticks, ginsters, pizzaexpress,
pizza express, charlie bigham, charlie bighams, bighams, higgidy, rustlers, dr oetker ristorante, ristorante pizza,
la familia? , cook, waitrose meal, mezze, prepared salad, salad pot, salad bowl, noodle pot, pasta pot, fresh gnocchi,
pesto fresh, fresh pesto, fresh sauce, fresh pasta sauce, giovanni rana, rana, fresh ravioli, kiev chilled,
chicken kiev chilled, yorkshire pudding chilled, mash, mashed potato, potato gratin, dauphinoise, cauliflower cheese,
cheese sauce chilled, gravy pot, cooked rice, sushi rice pot, pierogi, dumplings, gyoza, bao buns, spring rolls,
spring roll, dim sum, prawn toast, pizza slices, pot of olives, stuffed peppers, sausage casserole, beef stew,
stew, casserole, hotpot, lancashire hotpot, scampi chilled, fish pie chilled, dessert, desserts, cheesecake slice,
rice pudding chilled, jelly pot, wicked kitchen, plant chef, linda mccartney chilled
"""

P["frozen"] = """
frozen, frozen peas, frozen pea, petits pois, petit pois, garden peas, frozen sweetcorn, frozen veg, frozen vegetables,
frozen mixed veg, mixed veg, frozen spinach, frozen broccoli, frozen cauliflower, frozen carrots, frozen green beans,
frozen sprouts, frozen berries, frozen fruit, frozen raspberries, frozen blueberries, frozen mango, smoothie mix,
frozen herbs, frozen chopped onions, frozen edamame, edamame, edamame beans, chips, oven chips, frozen chips,
french fries, fries, crinkle cut chips, chunky chips, sweet potato fries, potato wedges, wedges, curly fries,
hash browns, hash brown, potato waffles, potato waffle, roast potatoes, frozen roast potatoes, croquettes,
potato croquettes, potato smiles, smiley faces, alphabites, frozen mash, yorkshire puddings, yorkshire pudding,
yorkies, aunt bessies, birds eye, mccain, mccain chips, fish fingers, fish finger, cod fish fingers, chicken nuggets,
nuggets, chicken dippers, dippers, chicken kiev, chicken kievs, kiev, kievs, breaded chicken, breaded fish,
battered fish, battered cod, breaded haddock, fish in sauce, scampi, wholetail scampi, frozen prawns, frozen fish,
frozen salmon, frozen chicken, frozen chicken breasts, frozen mince, frozen burgers, frozen sausages, frozen pizza,
frozen pizzas, chicago town, goodfellas, goodfellas pizza, chicago town pizza, frozen ready meal, frozen ready meals,
frozen meal, frozen pie, frozen pies, crispy pancakes, findus, linda mccartney, linda mccartney sausages,
quorn frozen, frozen quorn, vegetable fingers, veggie fingers, potato fritters, onion rings, frozen garlic bread,
garlic baguette frozen, ice cream, icecream, ice creams, vanilla ice cream, chocolate ice cream, ice cream tub,
ice cream cones, ice lolly, ice lollies, lolly, lollies, ice pops, freeze pops, choc ice, choc ices, magnum, magnums,
cornetto, cornettos, ben and jerrys, ben jerrys, ben and jerry, haagen dazs, carte dor, viennetta, solero, twister,
fab lolly, fab lollies, mini milk, mini milks, calippo, feast ice cream, walls ice cream, walls, kelly's, kellys ice cream,
mackies, swedish glace, oppo, halo top, ice cubes, ice, bag of ice, frozen yoghurt, sorbet, arctic roll,
frozen cheesecake, frozen desserts, frozen profiteroles, frozen pastry, frozen puff pastry, frozen yorkshires,
frozen roast, frozen turkey, frozen croissants, frozen bread, frozen naan, frozen dumplings, frozen gyoza,
frozen spring rolls, frozen samosas, iceland, frozen chips skinny, skinny fries, frozen cod, frozen haddock,
cod in batter, frozen meatballs, frozen lasagne, frozen pasta, potato rosti, rosti, frozen avocado, frozen chillies,
frozen garlic, frozen ginger
"""

P["food_cupboard"] = """
rice, white rice, basmati rice, basmati, long grain rice, brown rice, wild rice, jasmine rice, arborio rice, risotto rice,
paella rice, pudding rice, microwave rice, rice pouch, express rice, egg fried rice pouch, uncle bens, bens original,
tilda, pasta, dried pasta, spaghetti, penne, fusilli, macaroni, linguine, tagliatelle, lasagne sheets, lasagna sheets,
farfalle, rigatoni, conchiglie, pasta shells, orzo, cannelloni tubes, wholewheat pasta, gluten free pasta,
egg pasta, pappardelle, couscous, cous cous, bulgur wheat, bulgar wheat, quinoa, pearl barley, polenta, semolina,
noodles, egg noodles, rice noodles, straight to wok noodles, pot noodle, pot noodles, super noodles, instant noodles,
tinned tomatoes, tin of tomatoes, chopped tomatoes, tinned chopped tomatoes, tinned plum tomatoes, plum tomatoes tinned,
cherry tomatoes tinned, passata, tomato puree, tomato paste, sundried tomatoes, sun dried tomatoes, baked beans,
baked bean, beans, heinz beans, heinz baked beans, heinz, branston beans, beans and sausages, kidney beans,
red kidney beans, chickpeas, chick peas, butter beans, cannellini beans, black beans, borlotti beans, pinto beans,
haricot beans, mixed beans, lentils, red lentils, green lentils, puy lentils, split peas, yellow split peas,
mushy peas, processed peas, marrowfat peas, dried peas, sweetcorn, tinned sweetcorn, green giant, tinned carrots,
tinned potatoes, new potatoes tinned, tinned mushrooms, tinned spinach, tinned tuna, tuna, tuna chunks, tin of tuna,
tinned salmon, red salmon, pink salmon, sardines, sardines in tomato sauce, tinned mackerel, mackerel in tomato sauce,
pilchards, anchovies, corned beef, spam, hot dogs, frankfurters, hot dog sausages, tinned hot dogs, fray bentos,
fray bentos pie, tinned meat, tinned chicken, tinned ham, steak and kidney pie tinned, tinned soup, soup, soups,
tomato soup, chicken soup, mushroom soup, vegetable soup, lentil soup, pea and ham soup, oxtail soup, minestrone,
cup a soup, cuppa soup, heinz soup, baxters, baxters soup, tinned fruit, tinned peaches, tinned pears,
tinned pineapple, pineapple chunks, fruit cocktail, mandarin segments, tinned mandarins, tinned apricots,
rice pudding, ambrosia, ambrosia custard, custard, custard powder, birds custard, instant custard, jelly, jelly cubes,
jelly crystals, angel delight, instant whip, stock cubes, stock cube, chicken stock cubes, beef stock cubes,
vegetable stock cubes, chicken stock, beef stock, vegetable stock, fish stock, stock pots, stock pot, stock, oxo,
oxo cubes, knorr, knorr stock pots, kallo, bouillon, marigold bouillon, gravy granules, gravy, chicken gravy,
onion gravy, bisto, bisto gravy, paxo, stuffing, stuffing mix, sage and onion stuffing, bread sauce mix,
yorkshire pudding mix, batter mix, pancake mix, scone mix, cake mix, brownie mix, bread mix, pizza base mix,
pizza base, flour, plain flour, self raising flour, self raising, strong white flour, strong bread flour, bread flour,
wholemeal flour, spelt flour, cornflour, corn flour, gluten free flour, sugar, caster sugar, granulated sugar,
icing sugar, brown sugar, light brown sugar, dark brown sugar, soft brown sugar, demerara sugar, demerara, muscovado,
muscovado sugar, jam sugar, sweetener, canderel, splenda, golden syrup, treacle, black treacle, maple syrup,
agave syrup, date syrup, syrup, baking powder, bicarbonate of soda, bicarb, bicarb soda, cream of tartar, yeast,
dried yeast, fast action yeast, vanilla extract, vanilla essence, vanilla pods, almond extract, cocoa powder, cocoa,
cooking chocolate, dark chocolate for baking, chocolate chips, white chocolate chips, sprinkles, hundreds and thousands,
food colouring, food colouring gel, edible glitter, cake decorations, birthday candles, cake cases, cupcake cases,
marzipan, ready to roll icing, fondant icing, royal icing, icing, glace cherries, mixed peel, dried fruit,
mixed dried fruit, raisins, sultanas, currants, dried apricots, dried cranberries, dried mango, dates, medjool dates,
prunes, dried figs, desiccated coconut, ground almonds, flaked almonds, chopped nuts, walnuts, pecans, pine nuts,
hazelnuts, brazil nuts, chia seeds, flaxseed, linseed, pumpkin seeds, sunflower seeds, sesame seeds, mixed seeds,
oil, cooking oil, olive oil, extra virgin olive oil, light olive oil, vegetable oil, sunflower oil, rapeseed oil,
groundnut oil, coconut oil, sesame oil, avocado oil, frylight, cooking spray, spray oil, lard, suet, atora,
vinegar, white wine vinegar, red wine vinegar, balsamic vinegar, balsamic, balsamic glaze, cider vinegar,
apple cider vinegar, malt vinegar, distilled vinegar, sarsons, salt, sea salt, table salt, rock salt, maldon salt,
low salt, lo salt, black pepper, white pepper, ground black pepper, peppercorns, pepper grinder, salt and pepper,
herbs and spices, spice, spices, dried herbs, mixed herbs, italian herbs, herbes de provence, dried oregano, oregano,
dried basil, dried thyme, dried rosemary, dried parsley, dried chives, dried dill, dried mint, bay leaves, bay leaf,
paprika, smoked paprika, cumin, ground cumin, cumin seeds, ground coriander, coriander seeds, turmeric, chilli powder,
hot chilli powder, chilli flakes, dried chilli flakes, cayenne pepper, cayenne, garam masala, curry powder,
mild curry powder, madras curry powder, cinnamon, ground cinnamon, cinnamon sticks, ground ginger, nutmeg,
ground nutmeg, mixed spice, allspice, ground cloves, whole cloves, cardamom, cardamom pods, star anise,
fennel seeds, mustard seeds, fenugreek, saffron, sumac, garlic powder, garlic granules, onion powder, onion granules,
chinese five spice, five spice, celery salt, steak seasoning, chicken seasoning, cajun seasoning, piri piri seasoning,
seasoning, schwartz, ketchup, tomato ketchup, heinz ketchup, brown sauce, hp sauce, hp, daddies sauce, daddies,
mayonnaise, mayo, light mayonnaise, hellmanns, hellmanns mayonnaise, salad cream, heinz salad cream, mustard,
english mustard, dijon mustard, wholegrain mustard, american mustard, french mustard, colmans, colmans mustard,
horseradish, horseradish sauce, mint sauce, mint jelly, cranberry sauce, apple sauce, bread sauce, tartare sauce,
bbq sauce, barbecue sauce, sweet chilli sauce, hot sauce, chilli sauce, tabasco, franks hot sauce, peri peri sauce,
worcestershire sauce, worcester sauce, lea and perrins, lea perrins, pickle, pickles, branston, branston pickle,
branston small chunk, piccalilli, pickled onions, silverskin onions, gherkins, pickled gherkins, cornichons,
capers, olives, green olives, black olives, kalamata olives, pickled beetroot, beetroot in vinegar, pickled cabbage,
red cabbage pickled, chutney, onion chutney, caramelised onion chutney, tomato chutney, relish, burger relish,
sandwich pickle, pasta sauce, tomato pasta sauce, dolmio, loyd grossman, ragu, bolognese sauce, lasagne sauce,
carbonara sauce, pasta bake sauce, sacla, pesto, green pesto, red pesto, white sauce, cheese sauce, cheese sauce mix,
parsley sauce, bechamel, cooking sauce, cooking sauces, sauce, sauces, sauce mix, chilli con carne mix, chilli mix,
spaghetti bolognese mix, casserole mix, colmans mix, sachet mix, homepride, homepride sauce, soy sauce, light soy sauce,
dark soy sauce, curry paste, tikka paste, korma paste, madras paste, balti paste, thai green curry paste,
thai red curry paste, curry sauce, curry sauce jar, chip shop curry sauce, korma sauce, tikka masala sauce,
jalfrezi sauce, sweet and sour sauce, stir fry sauce, gravy pot, tomato sauce, garlic puree, ginger puree,
lazy garlic, lazy chilli, lazy ginger, garlic paste, ginger paste, chilli paste, breadcrumbs, panko, panko breadcrumbs,
croutons, instant mash, smash, cheese powder, grated parmesan dried, nutritional yeast, jacket potato filling,
canned food, tinned food, tins, tinned, princes, john west, napolina, mutti, cirio, batchelors, bachelors,
batchelors cup a soup, barilla, de cecco, silver spoon, tate and lyle, tate lyle, lyles, lyles golden syrup,
mcdougalls, homepride flour, be ro, bero, allinsons flour, doves farm, dr oetker, supercook, wright's baking,
crisco, uncle bens rice, tilda rice, napolina tomatoes, heinz spaghetti, spaghetti hoops, tinned spaghetti,
ravioli tin, macaroni cheese tin, beanfeast, pasta n sauce, pasta and sauce, rice and things? , savoury rice,
batchelors pasta n sauce, packet pasta, packet rice, quinoa pouch, lentil pouch, grains pouch, tinned beans,
tinned chickpeas, tinned lentils, tinned peas, tinned fish, tinned soup cans, christmas pudding, mincemeat,
brandy butter, cranberry jelly, redcurrant jelly, marshmallows for baking, condensed milk, evaporated milk,
carnation, carnation caramel, caramel, dulce de leche, powdered milk, dried milk, marvel, long life milk,
uht milk, coffee creamer, coffee mate, cream crackers for cheese
"""

P["breakfast"] = """
cereal, cereals, breakfast cereal, cornflakes, corn flakes, frosties, coco pops, rice krispies, crunchy nut,
crunchy nut cornflakes, special k, bran flakes, all bran, fruit and fibre, weetabix, weetabix minis, oatibix,
shredded wheat, shreddies, frosted shreddies, cheerios, honey cheerios, cinnamon grahams, curiously cinnamon,
lion cereal, golden nuggets, sugar puffs, honey monster puffs, cookie crisp, crunchy bran, sultana bran,
krave, kelloggs, kellogg's, nestle cereal, muesli, swiss style muesli, alpen, dorset cereals, jordans,
jordans country crisp, country crisp, granola, porridge, porridge oats, oats, rolled oats, jumbo oats, scottish oats,
oat so simple, oatso simple, porridge pots, porridge sachets, ready brek, quaker, quaker oats, flahavans,
moma porridge, bircher muesli, overnight oats, cereal bars, cereal bar, breakfast bars, breakfast bar, belvita,
nutri grain, pop tarts, jam, strawberry jam, raspberry jam, apricot jam, blackcurrant jam, cherry jam,
seedless raspberry jam, reduced sugar jam, conserve, marmalade, orange marmalade, thick cut marmalade,
lemon curd, honey, runny honey, set honey, manuka honey, clear honey, golden shred, robertsons, frank coopers,
bonne maman, hartleys, hartleys jam, st dalfour, peanut butter, crunchy peanut butter, smooth peanut butter,
sun pat, whole earth, pip and nut, almond butter, cashew butter, nut butter, nutella, chocolate spread,
hazelnut spread, biscoff spread, lotus spread, marmite, vegemite, bovril, yeast extract, sandwich spread,
pancake syrup, breakfast biscuits, granola bars, nature valley breakfast
"""

P["world_foods"] = """
world foods, fajita kit, fajita seasoning, fajita mix, taco kit, taco shells, taco seasoning, enchilada kit,
burrito kit, old el paso, refried beans, salsa, jar of salsa, jalapenos, sliced jalapenos, chipotle paste,
chipotle, mole, tortilla kit, poppadoms, poppadom, poppadums, mango chutney, lime pickle, mixed pickle indian,
pataks, sharwoods, sharwoods sauce, geeta's, geetas, curry leaves, ghee, chapati flour, atta, atta flour,
gram flour, besan, basmati rice sack, urid dal, toor dal, moong dal, chana dal, dal, dhal, masoor dal,
paneer cubes, tamarind, tamarind paste, oyster sauce, hoisin sauce, hoisin, fish sauce, nam pla, black bean sauce,
teriyaki sauce, teriyaki, sriracha, gochujang, kimchi, miso, miso paste, white miso, miso soup, rice vinegar,
rice wine vinegar, mirin, sake for cooking, shaoxing wine, sushi rice, sushi nori, nori, seaweed, wasabi,
pickled ginger, sushi ginger, panko japanese, katsu sauce, tonkatsu sauce, ramen, ramen noodles, udon,
udon noodles, soba noodles, vermicelli, rice vermicelli, glass noodles, rice paper, spring roll wrappers,
wonton wrappers, prawn crackers, coconut milk, light coconut milk, coconut cream, creamed coconut, tinned coconut milk,
thai fish sauce, kaffir lime leaves, lime leaves, sweet chilli dipping sauce, satay sauce, peanut satay,
blue dragon, amoy, kikkoman, lee kum kee, yutaka, itsu, wing yip, harissa, harissa paste, rose harissa,
ras el hanout, tahini, pomegranate molasses, za atar, zaatar, sumac spice, dukkah, preserved lemons, bulgur,
freekeh, vine leaves, stuffed vine leaves, halva, jerk seasoning, jerk sauce, jerk marinade, walkerswood,
encona, encona hot sauce, grace, grace foods, ackee, ackee tin, callaloo, saltfish, hard dough bread,
plantain chips, rice and peas mix, nandos, nandos sauce, nandos peri peri, peri peri, tinned jackfruit,
jackfruit, polish food, pierogi polish, sauerkraut, gherkins polish, kabanos, kabanosy, halal, kosher,
matzo, matzah, schwartz curry, tikka seasoning, tandoori paste, tandoori masala, biryani paste, rogan josh paste,
massaman paste, laksa paste, rendang paste, tom yum paste, pho, kecap manis, chinese cooking wine, msg,
chilli oil, crispy chilli oil, lao gan ma, sesame paste, black bean paste, doubanjiang, dried shiitake,
mexican, indian, chinese, thai, japanese, korean, caribbean, middle eastern, african, turkish
"""

P["snacks_sweets"] = """
crisps, crisp, packet of crisps, multipack crisps, crisps multipack, walkers, walkers crisps, pringles, doritos,
quavers, wotsits, monster munch, hula hoops, skips, frazzles, discos, mccoys, kettle chips, tyrrells, sensations,
walkers sensations, squares, french fries crisps, golden wonder, nik naks, space raiders, wheat crunchies, mini cheddars,
cheddars, twiglets, bombay mix, popchips, pop chips, sunbites, sunbites crisps, snack a jacks, rice cakes, corn cakes,
popcorn, sweet popcorn, salted popcorn, microwave popcorn, butterkist, propercorn, tortilla chips, nachos,
nacho chips, pretzels, nuts, peanuts, salted peanuts, dry roasted peanuts, roasted peanuts, cashews, cashew nuts,
pistachios, almonds, mixed nuts, trail mix, kp, kp nuts, pork scratchings, scratchings, pork crackling, biltong, jerky,
beef jerky, peperami, snack, snacks, snack bar, snack bars, protein bar, protein bars, granola bar, nature valley,
nakd, nakd bars, trek bar, trek, graze, eat natural, kind bar, kind bars, fruit winders, fruit bars, yoyos,
crackers, cream crackers, water biscuits, ritz, ritz crackers, tuc, jacobs, jacobs crackers, cheese crackers,
oatcakes, nairns, cheddars biscuits, mini breadsticks, biscuits, biscuit, digestives, digestive, digestive biscuits,
chocolate digestives, milk chocolate digestives, dark chocolate digestives, hobnobs, hobnob, chocolate hobnobs,
rich tea, rich tea biscuits, custard creams, custard cream, bourbons, bourbon biscuits, bourbon creams,
jammie dodgers, jaffa cakes, jaffa cake, ginger nuts, ginger nut, gingernuts, fig rolls, shortbread,
shortbread fingers, walkers shortbread, malted milk, nice biscuits, party rings, pink wafers, wafers, penguin,
penguins, club biscuits, club, kitkat, kit kat, kitkats, twix, gingerbread, gingerbread men, cookies, cookie,
chocolate chip cookies, maryland cookies, oreo, oreos, mcvities, mcvitie, mcvities digestives, foxs, foxs biscuits,
tunnocks, tunnocks teacakes, tunnocks caramel wafers, caramel wafers, viscount, breakaway, blue riband, taxi,
clubs, chocolate fingers, cadbury fingers, lotus biscoff, biscoff, biscoff biscuits, bahlsen, choco leibniz,
borders biscuits, elizabeth shaw, chocolate, chocolates, chocolate bar, chocolate bars, dairy milk, cadbury,
cadburys, cadbury dairy milk, galaxy, mars, mars bar, snickers, bounty, maltesers, buttons, chocolate buttons,
giant buttons, freddo, freddos, crunchie, double decker, twirl, wispa, flake, star bar, boost, picnic, yorkie, aero,
smarties, toblerone, lindt, lindor, green and blacks, kinder, kinder bueno, kinder egg, kinder surprise, ferrero rocher,
celebrations, heroes, quality street, roses, milky bar, milkybar, milky way, terrys chocolate orange,
chocolate orange, after eight, matchmakers, thorntons, hotel chocolat, tony's chocolonely, tonys chocolonely,
dark chocolate, milk chocolate, white chocolate, easter egg, easter eggs, advent calendar, selection box,
chocolate selection, box of chocolates, sweets, sweet, haribo, starmix, tangfastics, fruit pastilles, wine gums,
jelly babies, jelly beans, starburst, skittles, polo, polos, mints, extra strong mints, chewing gum, gum, extra gum,
airwaves, trebor, softmints, glacier mints, rowntrees, randoms, percy pigs, colin the caterpillar,
love hearts, refreshers, drumstick lollies, chupa chups, fudge, toffee, toffees, werthers, werthers original,
liquorice, liquorice allsorts, bassetts, maynards, sherbet, sherbet lemons, candy, marshmallows, marshmallow,
flumps, swizzels, pick and mix, chocolate raisins, chocolate peanuts, revels, minstrels, m and ms, m ms, rolos, rolo,
munchies, milky way magic stars, buttons bag, maltesers buns? , lollipop, lollipops, candy floss, mentos,
tic tac, tic tacs, halls, fishermans friend, popping candy, wafer biscuits, cereal bar snack, dried fruit snacks,
yoghurt raisins, crispbread, ryvita, rice crackers, breadsticks snack, cheese twists, dip and crunch, nibbles,
party food, cocktail snacks, salt and vinegar crisps, cheese and onion crisps, ready salted crisps, prawn cocktail crisps
"""

P["drinks"] = """
drinks, drink, soft drinks, fizzy drinks, fizzy drink, pop, water, sparkling water, still water, mineral water,
bottled water, spring water, flavoured water, evian, volvic, highland spring, buxton, san pellegrino, perrier,
radnor hills, juice, juices, fruit juice, orange juice, oj, smooth orange juice, orange juice with bits,
apple juice, cloudy apple juice, cranberry juice, pineapple juice, grapefruit juice, tomato juice, mango juice,
tropical juice, pomegranate juice, grape juice, carrot juice, juice cartons, juice boxes, smoothie, smoothies,
innocent, innocent smoothie, tropicana, copella, cawston press, pressed juice, squash, orange squash,
blackcurrant squash, lemon squash, summer fruits squash, apple and blackcurrant squash, no added sugar squash,
high juice, robinsons, robinsons squash, ribena, vimto, kia ora, cordial, elderflower cordial, lime cordial,
belvoir, bottlegreen, coke, coca cola, cola, diet coke, coke zero, coca cola zero, cherry coke, pepsi, pepsi max,
diet pepsi, lemonade, cloudy lemonade, sprite, 7up, seven up, fanta, fanta orange, irn bru, irn-bru, dr pepper,
tango, lilt, ginger beer, ginger ale, tonic, tonic water, slimline tonic, fever tree, fevertree, schweppes,
soda water, club soda, mixers, energy drink, energy drinks, red bull, monster, monster energy, lucozade,
lucozade sport, relentless, rockstar, prime drink, sports drink, powerade, gatorade, oasis, j2o, fruit shoot,
fruit shoots, capri sun, caprisun, ubet, ice tea, iced tea, lipton ice tea, kombucha, coconut water, tea,
tea bags, teabags, tea bag, pg tips, yorkshire tea, yorkshire gold, tetley, twinings, typhoo, clipper, clipper tea,
english breakfast tea, breakfast tea, earl grey, green tea, herbal tea, peppermint tea, chamomile tea, chamomile,
camomile tea, fruit tea, redbush, rooibos, decaf tea, decaf tea bags, loose leaf tea, chai, chai tea, lemon and ginger tea,
pukka, pukka tea, teapigs, coffee, instant coffee, ground coffee, coffee beans, filter coffee, decaf coffee, decaf,
coffee pods, coffee capsules, nespresso pods, nespresso, dolce gusto pods, tassimo pods, tassimo, dolce gusto,
coffee bags, nescafe, nescafe gold, kenco, douwe egberts, taylors, taylors coffee, carte noire, lavazza,
starbucks coffee, costa coffee, illy, cafe direct, percol, espresso, cappuccino sachets, latte sachets,
iced coffee, cold brew, coffee syrup, hot chocolate, drinking chocolate, cadbury hot chocolate, options hot chocolate,
options, galaxy hot chocolate, horlicks, ovaltine, malted drink, nesquik, milkshake powder, bovril drink, cocoa drink,
alcohol free spirits, seedlip, mocktail, elderflower presse, appletiser, shloer, schloer, purdeys, san pellegrino limonata,
tonic water slimline
"""

P["alcohol"] = """
alcohol, booze, wine, wines, red wine, white wine, rose wine, bottle of wine, box of wine, wine box, prosecco, champagne,
cava, sparkling wine, fizz, merlot, malbec, shiraz, syrah, rioja, tempranillo, pinot grigio, sauvignon blanc,
chardonnay, pinot noir, cabernet sauvignon, chianti, montepulciano, primitivo, zinfandel, chenin blanc, riesling,
albarino, picpoul, gavi, soave, sauvignon, viognier, grenache, cotes du rhone, beaujolais, bordeaux, claret,
port, sherry, madeira, marsala, vermouth, cooking wine, mulled wine, dessert wine, echo falls, blossom hill,
jacobs creek, yellow tail, hardys, barefoot, gallo, oyster bay, campo viejo, casillero del diablo, isla negra,
beer, beers, lager, lagers, ale, ales, real ale, ipa, pale ale, craft beer, bitter, stout, porter, wheat beer,
guinness, stella, stella artois, peroni, corona, budweiser, bud light, carling, fosters, heineken, san miguel,
birra moretti, moretti, madri, cobra, cobra beer, kronenbourg, coors, coors light, carlsberg, becks, amstel,
estrella, estrella damm, desperados, sol, asahi, kirin, tiger beer, brewdog, punk ipa, camden hells, camden,
beavertown, neck oil, london pride, fullers, old speckled hen, hobgoblin, doom bar, john smiths, tetleys bitter,
newcastle brown ale, boddingtons, greene king, abbot ale, spitfire, cider, ciders, strongbow, strongbow dark fruit,
thatchers, thatchers gold, thatchers haze, magners, kopparberg, rekorderlig, old mout, bulmers, westons,
aspall, somersby, henry westons, perry, gin, gins, gordons, gordons gin, pink gin, gordons pink, bombay sapphire,
tanqueray, hendricks, whitley neill, beefeater, sipsmith, warner's gin, edinburgh gin, malfy, vodka, smirnoff,
absolut, grey goose, ciroc, glens vodka, au vodka, rum, white rum, dark rum, spiced rum, bacardi, captain morgan,
kraken, sailor jerry, havana club, malibu, morgans spiced, whisky, whiskey, scotch, scotch whisky, single malt,
blended whisky, bourbon, jack daniels, jim beam, makers mark, jameson, famous grouse, bells, bells whisky,
johnnie walker, glenfiddich, glenlivet, laphroaig, talisker, monkey shoulder, teachers, whyte and mackay, grants,
brandy, cognac, courvoisier, hennessy, baileys, tequila, jose cuervo, patron, mezcal, liqueur, liqueurs, aperol,
campari, pimms, martini, disaronno, amaretto, sambuca, jagermeister, archers, southern comfort, cointreau,
triple sec, tia maria, kahlua, limoncello, midori, chambord, sloe gin, advocaat, snowball, wkd, smirnoff ice,
hooch, alcopop, alcopops, premixed, pre mixed cans, gin and tonic cans, hard seltzer, white claw, spirits,
spirit, alcohol free beer, alcohol free lager, low alcohol beer, non alcoholic beer, 0 beer, alcohol free wine,
low alcohol wine, alcohol free cider, guinness 0, heineken 0, peroni 0, lucky saint, beer multipack, crate of beer
"""

P["baby"] = """
baby, nappies, nappy, nappys, pampers, huggies, baby wipes, wet wipes, water wipes, waterwipes, sensitive wipes,
baby food, baby foods, jar of baby food, baby pouches, baby food pouches, baby snacks, baby milk, formula,
formula milk, infant formula, first infant milk, follow on milk, growing up milk, toddler milk, ready made formula,
aptamil, cow and gate, cow gate, sma, kendamil, hipp, hipp organic, ellas kitchen, organix, piccolo, little freddie,
baby rice, baby porridge, baby cereal, rusks, farleys rusks, farleys, teething gel, teething granules, ashton and parsons,
baby shampoo, baby bath, baby wash, baby lotion, baby oil, baby powder, johnsons baby, johnsons, sudocrem,
bepanthen, metanium, nappy cream, barrier cream, nappy bags, nappy sacks, swim nappies, swimming nappies,
little swimmers, pull ups, pull up pants, night pants, drynites, training pants, dummy, dummies, soother,
baby bottle, baby bottles, bottle teats, teats, tommee tippee, mam bottles, steriliser tablets, milton, milton tablets,
sterilising fluid, muslins, muslin cloths, bibs, breast pads, nipple cream, lansinoh, maternity pads,
baby toothbrush, baby toothpaste, kids toothpaste, baby sun cream, baby calpol, infant paracetamol, gripe water,
colief, infacol, baby vitamins, baby grow, babygrow, baby clothes, cotton wool pleats? , baby food jars, kiddylicious,
heinz baby, heinz by nature, munchkin, sippy cup, beaker, weaning
"""

P["health_beauty"] = """
health and beauty, toiletries, toothpaste, toothbrush, toothbrushes, electric toothbrush, toothbrush heads,
brush heads, mouthwash, floss, dental floss, interdental brushes, tepe, denture tablets, steradent, poligrip,
colgate, colgate toothpaste, aquafresh, sensodyne, oral b, oralb, macleans, listerine, corsodyl, shampoo,
conditioner, shampoo and conditioner, head and shoulders, head shoulders, pantene, tresemme, herbal essences,
elvive, loreal, l'oreal, garnier, fructis, aussie, alberto balsam, simple shampoo, dove, dove soap,
body wash, shower gel, showergel, soap, bar of soap, hand soap, hand wash, handwash, liquid soap, bath soak,
bubble bath, bath salts, bath bombs, radox, imperial leather, carex, palmolive, original source, sanex, deodorant,
deodorants, deo, roll on, roll on deodorant, antiperspirant, body spray, sure, sure deodorant, lynx, right guard,
mitchum, dove deodorant, nivea deodorant, razor, razors, razor blades, disposable razors, shaving foam, shaving gel,
shaving cream, aftershave, gillette, gillette fusion, wilkinson sword, venus razors, bic razors, moisturiser,
moisturizer, face cream, night cream, eye cream, body lotion, body cream, body butter, hand cream, foot cream,
face wash, cleanser, micellar water, toner, serum, face mask, exfoliator, sun cream, suncream, sunscreen, sun lotion,
spf, after sun, aftersun, ambre solaire, nivea sun, nivea, simple, e45, cetaphil, cerave, aveeno, vaseline,
palmers cocoa butter, cocoa butter, bio oil, lip balm, lip salve, chapstick, blistex, carmex, makeup, make up,
mascara, foundation, concealer, powder compact, lipstick, lip gloss, eyeliner, eyeshadow, blusher, bronzer,
nail varnish, nail polish, nail polish remover, nail file, emery boards, makeup remover, make up remover,
cotton wool, cotton wool balls, cotton wool pads, cotton pads, cotton buds, make up wipes, makeup wipes, face wipes,
cleansing wipes, hair dye, hair colour, root touch up, hairspray, hair spray, hair gel, hair wax, mousse hair,
hair mousse, dry shampoo, batiste, hair bobbles, hair ties, hair clips, hair grips, hairbrush, comb, sanitary towels,
sanitary pads, pads, tampons, panty liners, pantyliners, always, always pads, tampax, bodyform, lil lets,
period pants, menstrual cup, incontinence pads, tena, tena lady, condoms, durex, lube, pregnancy test,
ovulation test, paracetamol, ibuprofen, aspirin, co codamol, codeine, painkillers, pain relief, calpol, nurofen,
anadin, solpadeine, lemsip, beechams, cold and flu, cold and flu tablets, day and night nurse, night nurse,
throat lozenges, throat sweets, strepsils, lockets, tunes, soothers, cough syrup, cough medicine, benylin,
covonia, decongestant, sudafed, nasal spray, vicks, vicks vaporub, olbas oil, antihistamine, antihistamines,
hay fever tablets, hayfever tablets, piriton, cetirizine, loratadine, clarityn, piriteze, benadryl, rennie, gaviscon,
indigestion tablets, antacid, imodium, dioralyte, rehydration sachets, laxative, laxatives, senokot, dulcolax,
fybogel, plasters, plaster, elastoplast, bandage, bandages, gauze, micropore, antiseptic cream, antiseptic wipes,
savlon, germolene, tcp, dettol antiseptic, first aid kit, burn gel, bite cream, insect repellent, anthisan,
hydrocortisone cream, canesten, athletes foot cream, daktarin, compeed, blister plasters, verruca treatment,
headlice treatment, nit comb, hedrin, vitamins, vitamin, multivitamins, multivitamin, vitamin d, vitamin c,
vitamin b12, iron tablets, folic acid, pregnacare, omega 3, fish oil, cod liver oil, seven seas, berocca,
centrum, wellwoman, wellman, vitabiotics, zinc, magnesium, probiotics, melatonin, sleep aid, nytol, kalms,
rescue remedy, eye drops, optrex, contact lens solution, contact lenses, reading glasses, hand sanitiser,
hand sanitizer, hand gel, antibacterial hand gel, ear plugs, earplugs, ear drops, cold sore cream, zovirax,
mouth ulcer gel, bonjela, thermometer, hot water bottle, heat patches, deep heat, ibuleve, voltarol, talc,
talcum powder, veet, hair removal cream, wax strips, tweezers, fake tan, self tan, st tropez, perfume, fragrance,
body mist, nail clippers, foot spray, scholl, corn plasters, deodorant spray, mens grooming, beard oil,
electric razor, shaver, condom, vitamin tablets, prescription, pharmacy, medicine, medicines, tablets, pills,
capsules medicine, boots own, no7, superdrug own, collection makeup, maybelline, rimmel, max factor, bourjois,
revlon, soap and glory, sanctuary spa, the ordinary, neutrogena, olay, simple face wash, clean and clear,
witch hazel, sudocrem adult, savlon spray, lip balm stick, sun spray, lynx africa
"""

P["household"] = """
household, cleaning, cleaning products, toilet roll, toilet rolls, toilet paper, loo roll, loo rolls, bog roll,
andrex, cushelle, velvet, velvet toilet tissue, charmin, nicky, kitchen roll, kitchen rolls, kitchen towel,
paper towels, plenty, regina, thirst pockets, tissues, tissue, box of tissues, kleenex, man size tissues,
pocket tissues, napkins, serviettes, washing up liquid, washing-up liquid, fairy, fairy liquid, fairy platinum,
ecover, method, dishwasher tablets, dishwasher tabs, finish, finish tablets, fairy dishwasher tablets,
dishwasher salt, rinse aid, dishwasher cleaner, washing powder, washing liquid, laundry liquid, laundry detergent,
detergent, washing capsules, laundry capsules, washing pods, laundry pods, non bio, bio washing powder, persil,
persil non bio, ariel, bold, surf, daz, fairy non bio, fabric conditioner, fabric softener, softener, lenor,
comfort, comfort fabric conditioner, stain remover, vanish, colour catcher, dylon, dettol, dettol spray,
dettol wipes, bleach, thick bleach, domestos, toilet cleaner, toilet duck, harpic, bloo, toilet blocks,
toilet rim blocks, cleaning spray, multi surface cleaner, multi purpose cleaner, antibacterial spray,
surface spray, kitchen spray, kitchen cleaner, bathroom cleaner, bathroom spray, shower cleaner, limescale remover,
flash, flash spray, cif, cif cream, mr muscle, viakal, astonish, the pink stuff, pink stuff, glass cleaner,
window cleaner, mirror cleaner, polish, pledge, furniture polish, mr sheen, disinfectant, zoflora, jeyes fluid,
floor cleaner, antibacterial wipes, cleaning wipes, surface wipes, floor wipes, sponges, scourer, scourers, sponge,
scourer sponges, scrubbing brush, washing up brush, dish brush, marigolds, rubber gloves, washing up gloves,
cleaning gloves, cloths, cloth, dishcloth, dishcloths, microfibre cloth, microfibre cloths, j cloths, jcloths,
e cloth, tea towel, tea towels, steel wool, wire wool, bin bags, bin liners, black bags, black bin bags,
swing bin liners, pedal bin liners, compost bags, food waste bags, refuse sacks, recycling bags, food bags,
freezer bags, sandwich bags, zip lock bags, ziploc bags, cling film, clingfilm, food wrap, tin foil, foil,
kitchen foil, aluminium foil, baking paper, greaseproof paper, parchment paper, baking parchment, foil trays,
foil containers, cake tin liners, muffin cases, cocktail sticks, skewers, batteries, aa batteries, aaa batteries,
duracell, energizer, light bulb, light bulbs, lightbulb, lightbulbs, led bulb, matches, candles, tea lights,
tealights, lighter, lighters, air freshener, air fresheners, febreze, glade, airwick, air wick, plug in, plug in refill,
reed diffuser, oven cleaner, oven pride, descaler, kettle descaler, drain unblocker, mr muscle drain, unblocker,
caustic soda, washing soda, soda crystals, white vinegar cleaning, borax, mop, mop head, bucket, dustpan,
dustpan and brush, broom, hoover bags, vacuum bags, vacuum cleaner bags, duster, feather duster, pegs, clothes pegs,
washing line, clothes airer, laundry basket, ironing water, starch, spray starch, de icer, deicer, screenwash,
screen wash, firelighters, charcoal, bbq charcoal, kindling, logs, coal, paper plates, paper cups, plastic cups,
disposable cups, plastic cutlery, straws, party plates, kitchen bin, storage containers, tupperware, lunch box,
shoe polish, kiwi shoe polish, insect spray, fly spray, raid, ant powder, mouse traps, slug pellets, compost,
plant food, miracle gro, bird seed garden? , weed killer, extension lead, plugs, fuse, fuses, sellotape, tape,
parcel tape, duct tape, glue, superglue, pritt stick, envelopes, stamps, pens, pencils, notebook, printer paper,
greetings card, birthday card, card, cards, gift wrap, wrapping paper, gift bag, gift bags, ribbon, christmas cards,
fabric freshener, odour eliminator, carpet cleaner, carpet freshener, 1001, dishwasher freshener,
washing machine cleaner, dr beckmann, ecover washing up, smol, bio d, toilet brush, plunger, sink strainer,
hand towels, kitchen paper, paper, wipes
"""

P["pets"] = """
pet food, pets, cat food, cat foods, dry cat food, wet cat food, cat pouches, cat biscuits, kitten food, senior cat food,
dog food, dry dog food, wet dog food, puppy food, dog biscuits, dog treats, dog treat, cat treats, cat treat,
dog chews, chews, rawhide, cat litter, kitty litter, clumping litter, litter tray liners, catsan, felix,
felix pouches, whiskas, sheba, gourmet cat food, purina, purina one, iams, pedigree, pedigree chum, chum,
bakers, bakers dog food, butchers dog food, butchers tins, winalot, harringtons, james wellbeloved, wellbeloved,
lily's kitchen, lilys kitchen, royal canin, hills, hills science plan, applaws, encore, webbox, dreamies,
temptations, bonio, schmackos, dentastix, markies, good boy, gravy bones, pigs ears, dog poo bags, poop bags,
dog poop bags, poo bags, flea treatment, flea collar, frontline, advocate, worming tablets, wormer, drontal,
cat milk, catmilk, cat toy, dog toy, cat scratcher, bird seed, bird food, wild bird food, fat balls, suet balls,
niger seed, mealworms, bird feeder, rabbit food, hamster food, guinea pig food, small animal food,
small animal bedding, hay, timothy hay, sawdust, wood shavings, straw bedding, fish food, fish flakes, tetra,
aquarium, pet shampoo, pet bowl, puppy pads, training pads, cat flap, dog lead, dog collar, tuna for cats,
dog food tins, cat food tins, cat food sachets, cat sachets, dog food pouches, kitten milk
"""

P["other"] = """
other, misc, miscellaneous, newspaper, magazine, lottery ticket, lottery, scratch card, phone top up, top up,
gift card, voucher, cashback, carrier bag, bag for life, bags for life, carrier bags
"""

KEYWORDS = {
    "fruit_veg": "fruit veg vegetable vegetables salad lettuce apples potato potatoes onion onions tomato tomatoes "
                 "berries herb herbs mushroom mushrooms organic loose punnet",
    "bakery": "bread loaf loaves rolls roll baps buns bun bagel bagels croissant croissants cake cakes muffin muffins "
              "wraps pitta naan crumpets sourdough baguette pastries tart doughnut doughnuts",
    "meat_fish": "meat chicken beef pork lamb steak steaks mince bacon sausage sausages fish fillet fillets salmon "
                 "cod haddock prawns prawn ham turkey gammon burgers burger chops joint diced butcher",
    "dairy_eggs": "milk cheese cheddar yoghurt yoghurts yogurt yogurts cream butter eggs egg dairy custard",
    "chilled": "chilled ready meal deli dip dips pizza quiche pasty pie pies houmous hummus tofu vegan vegetarian",
    "frozen": "frozen ice lolly lollies chips",
    "food_cupboard": "tin tins tinned can canned jar dried flour sugar oil vinegar rice pasta noodles spice spices "
                     "seasoning sauce sauces soup stock gravy beans lentils puree paste baking ketchup mustard pickle "
                     "salt syrup",
    "breakfast": "cereal cereals porridge oats muesli granola jam marmalade honey spread",
    "world_foods": "mexican indian chinese thai japanese korean caribbean halal kosher fajita taco tortilla curry",
    "snacks_sweets": "crisps snack snacks chocolate chocolates biscuits biscuit sweets sweet nuts popcorn mints gum "
                     "cookies crackers bar bars",
    "drinks": "juice drink drinks water squash cola lemonade tea coffee decaf smoothie fizzy pop cordial",
    "alcohol": "wine beer lager ale cider gin vodka rum whisky whiskey brandy prosecco spirits liqueur alcohol",
    "baby": "baby babies nappy nappies infant toddler newborn formula weaning",
    "health_beauty": "shampoo conditioner toothpaste soap deodorant razor razors tablets medicine vitamins lotion "
                     "moisturiser makeup plasters skincare sunscreen",
    "household": "cleaner cleaning detergent bleach wipes bags foil polish spray washing laundry dishwasher batteries "
                 "bulbs candles bin",
    "pets": "cat cats dog dogs kitten puppy pet pets litter",
}


def parse(block):
    out = []
    for raw in block.replace("\n", " ").split(","):
        k = raw.strip()
        if not k or k.endswith("?"):
            continue
        out.append(k)
    return out


def normalise(k):
    k = k.lower().replace("'", "").replace("-", " ")
    k = re.sub(r"[^a-z0-9 ]", " ", k)
    return re.sub(r"\s+", " ", k).strip()


REMOVE = set("""
taxi|sure|always|simple|options|cook|mission|grace|monster|club|clubs|cards|sol|grants|teachers|hills|encore|advocate
|bakers|finish|method|nicky|squash vegetable|pineapple chunks fresh|mousse hair|olives deli|kiev chilled
|chicken kiev chilled|yorkshire pudding chilled|cheese sauce chilled|scampi chilled|fish pie chilled
|linda mccartney chilled|rice pudding chilled|garlic baguette frozen|frozen chips skinny|breadsticks snack
|cereal bar snack|nature valley breakfast|tonic water slimline|cream crackers for cheese|lip balm stick|sudocrem adult
|grated parmesan dried|marshmallows for baking|tinned soup cans|white vinegar cleaning|capsules medicine
|sake for cooking|panko japanese|pierogi polish|gherkins polish|schwartz curry|sushi rice pot|0 beer|roses fruit
|gravy pot chilled|1 milk|12 fat mince|5 fat mince
""".replace("\n", "").split("|"))
DROP = {("chilled", "gravy pot"), ("fruit_veg", "roses")}

products = {}
errors = []
for section, block in P.items():
    for k in parse(block):
        nk = normalise(k)
        if nk in REMOVE or (section, nk) in DROP:
            continue
        if nk in products and products[nk] != section:
            errors.append(f"duplicate {nk!r}: {products[nk]} vs {section}")
        products[nk] = section

keywords = {}
for section, words in KEYWORDS.items():
    for w in words.split():
        if w in keywords and keywords[w] != section:
            errors.append(f"dup keyword {w!r}: {keywords[w]} vs {section}")
        keywords[w] = section

if errors:
    print("\n".join(errors))
    sys.exit(1)

data = {
    "version": 1,
    "products": dict(sorted(products.items())),
    "keywords": dict(sorted(keywords.items())),
}
with open(OUT, "w", encoding="utf-8") as fh:
    json.dump(data, fh, indent=1, ensure_ascii=False)
    fh.write("\n")
from collections import Counter
print(len(products), "products,", len(keywords), "keywords")
print(Counter(products.values()))
