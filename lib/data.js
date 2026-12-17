export const NAV = [['floor','Floor'],['fight','Fight studio'],['recovery','Recovery'],['bar','Bar'],['membership','Membership'],['visit','Visit']];
export const WA = '6281238581815';
export const SLIDES = [
  { img:'hero1', word:'Do more.', sign:[.2,.14], focus:[.42,0], alt:'Member running beneath the club’s neon sign' },
  { img:'hero2', word:'Be more.', sign:[.6,.2], focus:[.5,.12], alt:'Member on a treadmill beside the Be more neon sign and jungle windows' },
  { img:'hero3', word:'Live more.', sign:[.4,.14], focus:[.5,.05], alt:'Member flexing and laughing in front of the Gymnasium neon sign' },
];
export const FACTS = [
  { t:'Equipment', p:'Technogym and Matrix machines run alongside a full free-weight range, squat racks, Olympic barbells, premium dumbbells and a large functional rig. Everything is zoned by muscle group, so you’re not crossing the building between sets, and there is enough of each station at peak hour.' },
  { t:'Cool air, jungle views', p:'The entire floor is climate-controlled, so an 11am session in February is as good as a 7am one in July. Cardio has its own deck, with treadmills, steppers, bikes, rowers and ellipticals beside windows that look onto the jungle.' },
  { t:'Coaching', p:'InBody scanning shows what is actually changing. Personal training starts there too, followed by a written programme built around your goal, technique correction in every session and progress reviews. Coaching is priced separately, and we match you with a coach on WhatsApp.' },
];
// positions are fractions of the original floor photo
export const SPOTS = [['Olympic barbell',.83,.755],['Weight plates',.765,.55],['Lifting platform',.65,.665],['Squat racks',.69,.46],['Functional rig',.94,.45],['Flat bench',.33,.71],['Plate-loaded machines',.385,.53],['Club shop',.06,.3],['Bumper plates',.58,.605]];
export const ZONES = [
  ['Strength','strength','Full free-weight range, squat racks, Olympic barbells, premium dumbbells and adjustable benches.'],
  ['Cardio','cardio','A separate deck with treadmills, steppers, bikes, rowers and ellipticals. The best view in the building.'],
  ['Functional','functional','A large rig for calisthenics and circuits, with open floor for sled work and kettlebells.'],
  ['Combat','combat','A dedicated boxing and Muay Thai area with bags, coaching and space to work.'],
  ['Mobility','mobility','A clear stretching area with mats, rollers, bands and myofascial release tools.'],
  ['Machines','machines','Technogym and Matrix machines, so every station matches how you actually train.'],
];
export const CLASSES = [
  [8,9,'Boxing Basic','All levels','ring','Technique, pads, bag work and conditioning. No sparring.'],
  [9,10,'Muay Thai Basic','All levels','bags','Punches, kicks, knees and elbows, scaled to your level.'],
  [10,11,'Boxing Drill','Advanced','combat','Faster combinations and light sparring.'],
  [11,16,'Open gym','Coach on request','strength','Train on your own, or with personal training.'],
  [16,17,'Muay Thai Basic','All levels','bags','Punches, kicks, knees and elbows, scaled to your level.'],
  [17,18,'Boxing Basic','All levels','ring','Technique, pads, bag work and conditioning. No sparring.'],
  [18,19,'Muay Thai Drill','Advanced','combat','Faster combinations and light sparring.'],
];
export const STEPS = [
  { t:'Pool', time:'10–15 min', m:15, img:'pool', p:'Swim or float first. Loosen up in the pool before you move into heat, or sit by the water on a day bed with a coffee.' },
  { t:'Sauna or hammam', time:'15–20 min', m:20, img:'sauna', p:'Choose the dry heat of the sauna, or the gentler, humid steam of the hammam. Let it do its work and come out when you’re ready.' },
  { t:'Cold plunge', time:'30–60 sec', m:1, img:'pool', p:'Get in, breathe slow and stay controlled. Members describe it as the part they dread and then can’t skip.' },
  { t:'Sit down', time:'10 min', m:10, img:'sauna', p:'Ten quiet minutes afterwards is when most of it lands. Drink water, then repeat for two or three rounds if you have time.' },
];
export const BLENDS = [
  ['Bali Berry',90,31,8,39,354,'Vanilla protein, coconut water, strawberry, dragon fruit, chia seeds'],
  ['Gymnasium Signature',95,31,12,40,399,'Vanilla protein, almond milk, strawberry, blueberries, almond coconut butter, Himalayan salt, chia seeds'],
  ['Snickers',95,32,7,37,349,'Chocolate protein, milk, dates, cocoa powder, peanut butter'],
  ['Matcha Lovers',90,29,8,27,307,'Vanilla protein, milk, ceremonial matcha, desiccated coconut'],
  ['Spirit Hulk',90,31,5,40,320,'Vanilla protein, coconut water, spinach, lemon juice, banana, spirulina, chia seeds'],
  ['Coconut Ice Cream',90,34,7,30,356,'Vanilla protein, milk, almond coconut butter, desiccated coconut, Himalayan salt'],
  ['Nutella',90,29,6,38,312,'Chocolate protein, almond milk, cocoa powder, hazelnut paste, dates, oats, Himalayan salt'],
  ['Pina Colada',90,30,11,44,392,'Vanilla protein, coconut water, pineapple, chia seeds, desiccated coconut'],
  ['Enduro Booster',90,29,8,33,308,'Vanilla protein, almond milk, peanut butter, maca powder, dates, cocoa powder'],
];
export const EXTRAS = [
  ['Protein',[['Whey, vanilla or chocolate','50K'],['Vegan, vanilla or chocolate','65K'],['Gainer, vanilla or chocolate','65K']]],
  ['Liquid base, up to 150 ml',[['Water','–'],['Coconut water','10K'],['Almond milk','15K'],['Oat milk','15K']]],
  ['Fruit, greens and boosts',[['Banana, strawberry, dragon fruit, blueberry, pineapple or spinach','10K each'],['Nut butters, maca, matcha, dates, oats, spirulina, chia, cocoa or coconut','10K each']]],
  ['Supplements',[['Pre workout','35K'],['BCAA instantised','35K'],['Creatine','15K'],['Tongkat Ali extract (15K in an Enduro Booster)','10K']]],
];
export const DUR = [['1 day',1],['3 days',3],['1 week',7],['2 weeks',14],['1 month',30],['3 months',90],['1 year',365]];
export const TIERS = [
  { t:'Gym', p:[275,550,890,1390,1990,4990,15900], d:'The whole training floor, plus every group class.', inc:['Full training floor','Every class on the schedule','No recovery suite'] },
  { t:'Gym + Recovery', pop:true, p:[350,750,1350,1890,2490,5990,19900], d:'Everything in Gym, plus the full recovery suite.', inc:['Full training floor','Every class on the schedule','Unlimited sauna, hammam and cold plunge'] },
  { t:'Classes', p:[220,430,650,1090,1690,3990,12900], d:'Every group class on the schedule, unlimited.', inc:['Every class on the schedule','Coaching in English','No gym floor or recovery suite'] },
];
export const REVIEWS = [
  ['Abhirama Abim','One of the best gyms in Bali. The facilities are complete, the equipment is high quality, and the atmosphere is amazing.','man'],
  ['Shay Barat','Great atmosphere, great energy — definitely a spot I’d come back to.','shake'],
  ['Lady Kandouw','The most premium quality gym in Ubud! Always enjoyed my workout sesh here!','lift'],
];
export const FAQ = [
  ['Do I need to book ahead?','No. Walk in any time we’re open. Day passes are available at the front desk and classes don’t require pre-booking.'],
  ['Are your prices tax-inclusive?','No. All listed prices exclude 10% government tax.'],
  ['Do you offer a local discount?','Yes. KTP and KITAP holders get 20% off all memberships, excluding promotional rates.'],
  ['Is there a contract or joining fee?','Neither. Every membership is a one-time payment for the period you choose.'],
  ['Can I get a refund or transfer my membership?','No. All sales are final, non-refundable and non-transferable.'],
  ['How long is a 3-day pass valid?','Three consecutive days from the day you activate it.'],
  ['What’s included in Recovery?','Sauna, hammam and cold plunge, with unlimited access for the length of your membership.'],
  ['Do I need experience to join a class?','No. Basic classes are open to all levels and coaches scale the work for you. Drill sessions are advanced, with light sparring. All classes are taught in English.'],
  ['Are there towels and lockers?','Yes. Day pass holders receive a towel on entry, and lockers are in the changing rooms. Bags stay in the lockers; water bottles and small items are fine on the floor.'],
  ['Do you offer personal training?','Yes. It is priced separately from membership. Message us on WhatsApp and we’ll match you to a coach.'],
  ['Is there food on site?','Yes. There is a protein bar on the training floor, plus restaurants throughout the Onyx Park complex.'],
  ['How do I pay?','At the front desk, or message us on WhatsApp to arrange in advance.'],
];
