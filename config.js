/* EDIT WEEKLY. Everything here is DEMO DATA. */
const C={name:"AAROGYA PHARMACY",whatsapp:"910000000000",phone:"+91 00000 00000",email:"hello@example.com",
address:"Shop 00 (sample), Sector 00, Greater Noida, Uttar Pradesh 201310",map:"Greater Noida, Uttar Pradesh",
hours:"Daily 8 am to 10 pm (sample)",updated:"28 Dec 2026 (DEMO)",showQty:true,hospital:false,
licence:[["Firm name","Aarogya Pharmacy (demo)"],["Drug licence numbers","DEMO-20-0000, DEMO-21-0000"],["Licence forms","Form 20 and Form 21 (sample)"],["Licence holder","Sample Holder (demo)"],["Licence validity","Sample: valid to 31 Dec 2029"]],
pharmacist:{Name:"Sample Pharmacist (demo)",Qualification:"B.Pharm (sample)","UP Pharmacy Council registration":"DEMO-000000","Duty timings":"9 am to 6 pm (sample)"},pharmacistPhoto:"",
editorial:{"shelves":{"q":"Generic medicines with the yellow G stripe on pharmacy shelves, São Paulo","src":"assets/editorial/hero-shelves.jpg","credit":"https://commons.wikimedia.org/wiki/File:Generic_medicines_with_the_yellow_G_stripe_on_pharmacy_shelves,_S%C3%A3o_Paulo.jpg","title":"File:Generic medicines with the yellow G stripe on pharmacy shelves, São Paulo.jpg"},"mortar":{"q":"Glass pestle and mortar, Europe Wellcome L0057551","src":"assets/editorial/hero-mortar.jpg","credit":"https://commons.wikimedia.org/wiki/File:Glass_pestle_and_mortar,_Europe_Wellcome_L0057551.jpg","title":"File:Glass pestle and mortar, Europe Wellcome L0057551.jpg"},"interior":{"q":"Interior of a CVS pharmacy store in Clayton, Georgia","src":"assets/editorial/store-interior.jpg","credit":"https://commons.wikimedia.org/wiki/File:Interior_of_a_CVS_pharmacy_store_in_Clayton,_Georgia.jpg","title":"File:Interior of a CVS pharmacy store in Clayton, Georgia.jpg"}},
heroShots:[{"src":"assets/cutouts/hero-sanitiser.png","alt":"Dettol hand sanitiser","credit":"https://www.apollopharmacy.in/search-medicines/dettol%20hand%20sanitizer"},{"src":"assets/cutouts/hero-paracetamol.png","alt":"Paracetamol 500 mg tablets","credit":"https://www.apollopharmacy.in/search-medicines/paracetamol%20500"},{"src":"assets/cutouts/hero-spray.png","alt":"Saline nasal spray","credit":"https://www.apollopharmacy.in/search-medicines/nasal%20spray%20saline"},{"src":"assets/cutouts/hero-bandages.png","alt":"Adhesive bandages","credit":"https://www.apollopharmacy.in/search-medicines/band%20aid%20plaster"}],
catShots:{"Medicines":"assets/cutouts/cat-medicines.png","Personal Care":"assets/cutouts/cat-personal.png","Vitamins & Supplements":"assets/cutouts/cat-vitamins.png","Baby Care":"assets/cutouts/cat-baby.png","First Aid":"assets/cutouts/cat-firstaid.png","Healthcare Devices":"assets/cutouts/cat-devices.png"},
prices:[["Sample Labs","Demo Brand","Paracetamol","₹0.00 (demo)","₹0.00 (demo)"]]};
/* name|generic|pack|quantity|photo search. Add |image-url to use your own photo. */
const P={
"Medicines":`Paracetamol 500 mg|Paracetamol|10 tablets|40|paracetamol tablets|assets/products/01-paracetamol-500-mg.jpg
ORS sachet|Oral rehydration salts|1 sachet|60|oral rehydration salts|assets/products/02-ors-sachet.jpg
Antacid gel|Antacid|170 ml|12|antacid bottle|assets/products/03-antacid-gel.jpg
Antacid tablets|Antacid|15 tablets|20|antacid tablets|assets/products/04-antacid-tablets.jpg
Throat lozenges|Lozenges|8 lozenges|30|throat lozenges|assets/products/05-throat-lozenges.jpg
Saline nasal spray|Sodium chloride|20 ml|9|nasal spray bottle|assets/products/06-saline-nasal-spray.jpg
Lubricant eye drops|Carboxymethylcellulose|10 ml|0|eye drops bottle|assets/products/07-lubricant-eye-drops.jpg
Isabgol husk|Psyllium husk|100 g|14|psyllium husk|assets/products/08-isabgol-husk.jpg`,
"Personal Care":`Hand sanitiser|-|100 ml|25|hand sanitizer bottle|assets/products/09-hand-sanitiser.jpg
Bath soap|-|100 g|50|bar of soap|assets/products/10-bath-soap.jpg
Shampoo|-|180 ml|10|shampoo bottle|assets/products/11-shampoo.jpg
Toothpaste|-|100 g|30|toothpaste tube|assets/products/12-toothpaste.jpg
Toothbrush|-|1 unit|35|toothbrush|assets/products/13-toothbrush.jpg
Sunscreen|-|50 g|8|sunscreen tube|assets/products/14-sunscreen.jpg
Moisturising lotion|-|200 ml|11|body lotion bottle|assets/products/15-moisturising-lotion.jpg
Lip balm|-|4 g|18|lip balm|assets/products/16-lip-balm.jpg
Sanitary pads|-|8 pads|22|sanitary pads|assets/products/17-sanitary-pads.jpg`,
"Vitamins & Supplements":`Vitamin C tablets|Ascorbic acid|20 tablets|17|vitamin C tablets|assets/products/18-vitamin-c-tablets.jpg
Vitamin D3|Cholecalciferol|30 units|8|vitamin D capsules|assets/products/19-vitamin-d3.jpg
Multivitamin|Multivitamin|30 tablets|13|multivitamin pills|assets/products/20-multivitamin.jpg
Calcium tablets|Calcium|30 tablets|0|calcium tablets|assets/products/21-calcium-tablets.jpg
Fish oil capsules|Omega-3|30 capsules|7|fish oil capsules|assets/products/22-fish-oil-capsules.jpg
Protein powder|-|200 g|5|whey protein powder|assets/products/23-protein-powder.jpg
Zinc tablets|Zinc|10 tablets|16|zinc tablets|assets/products/24-zinc-tablets.jpg
B-complex|Vitamin B complex|20 capsules|21|vitamin B capsules|assets/products/25-b-complex.jpg`,
"Baby Care":`Baby diapers|-|20 units|9|disposable diaper|assets/products/26-baby-diapers.jpg
Baby wipes|-|72 wipes|15|wet wipes pack|assets/products/27-baby-wipes.jpg
Baby oil|-|100 ml|10|baby oil bottle|assets/products/28-baby-oil.jpg
Baby powder|-|100 g|12|talcum powder|assets/products/29-baby-powder.jpg
Baby soap|-|75 g|24|baby soap|assets/products/30-baby-soap.jpg
Feeding bottle|-|1 unit|6|baby feeding bottle|assets/products/31-feeding-bottle.jpg
Baby lotion|-|100 ml|0|baby lotion|assets/products/32-baby-lotion.jpg
Pacifier|-|1 unit|8|baby pacifier|assets/products/33-pacifier.jpg`,
"First Aid":`Adhesive bandages|-|20 strips|40|adhesive bandage|assets/products/34-adhesive-bandages.jpg
Gauze roll|-|1 roll|28|gauze bandage roll|assets/products/35-gauze-roll.jpg
Cotton wool|-|100 g|19|cotton wool|assets/products/36-cotton-wool.jpg
Antiseptic liquid|Chloroxylenol|100 ml|14|antiseptic liquid bottle|assets/products/37-antiseptic-liquid.jpg
Povidone iodine|Povidone iodine|15 g|11|povidone iodine|assets/products/38-povidone-iodine.jpg
Surgical tape|-|1 roll|17|medical tape|assets/products/39-surgical-tape.jpg
Crepe bandage|-|1 roll|9|elastic bandage|assets/products/40-crepe-bandage.jpg
First aid kit|-|1 kit|4|first aid kit|assets/products/41-first-aid-kit.jpg`,
"Healthcare Devices":`Digital thermometer|-|1 unit|12|digital thermometer|assets/products/42-digital-thermometer.jpg
BP monitor|-|1 unit|3|blood pressure monitor|assets/products/43-bp-monitor.jpg
Glucometer|-|1 kit|5|glucose meter|assets/products/44-glucometer.jpg
Pulse oximeter|-|1 unit|7|pulse oximeter|assets/products/45-pulse-oximeter.jpg
Nebuliser|-|1 unit|2|nebulizer|assets/products/46-nebuliser.jpg
Weighing scale|-|1 unit|4|bathroom scale|assets/products/47-weighing-scale.jpg
Heating pad|-|1 unit|0|electric heating pad|assets/products/48-heating-pad.jpg
Face masks|-|50 masks|33|surgical mask|assets/products/49-face-masks.jpg
Stethoscope|-|1 unit|3|stethoscope|assets/products/50-stethoscope.jpg`};
