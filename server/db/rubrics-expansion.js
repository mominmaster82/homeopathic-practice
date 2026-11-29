// কেন্ট রেপার্টরির অধ্যায়-ক্রম অনুসরণে অতিরিক্ত রুব্রিক ও গ্রেড-লিংক।
// ফরম্যাট: add(section, [[text, 'Remedy:grade, ...'], ...])
// data.js ডুপ্লিকেট (section + ইংরেজি টেক্সট) বাদ দিয়ে এগুলো যোগ করে।

export const expansionRubrics = [];
export const expansionLinks = [];

const englishOf = (text) => text.replace(/\s*\([^)]*\)\s*$/, '').trim();

function add(section, rows) {
  for (const [text, remedies] of rows) {
    expansionRubrics.push({ section, text });
    const key = `${section} > ${englishOf(text)}`;
    for (const item of remedies.split(',')) {
      const [name, grade] = item.trim().split(':');
      expansionLinks.push([key, name.trim(), Number(grade)]);
    }
  }
}

// MIND
add('Mind', [
  ['Abuse, ailments from (নির্যাতনের পর অসুখ)', 'Staphysagria:3, Natrum mur:2, Ignatia:2, Aurum met:1'],
  ['Anger from contradiction (বিরোধে রাগ)', 'Nux vomica:2, Lycopodium:2, Chamomilla:2, Bryonia:1'],
  ['Anticipation, ailments from (আগাম ভাবনায় অসুখ)', 'Gelsemium:3, Argentum nitricum:3, Lycopodium:2, Pulsatilla:1'],
  ['Anxiety about others (অন্যদের নিয়ে উদ্বেগ)', 'Phosphorus:2, Sepia:2, Natrum mur:1'],
  ['Anxiety about heart (হৃদযন্ত্র নিয়ে উদ্বেগ)', 'Cactus:2, Digitalis:2, Spigelia:1'],
  ['Aversion to children (শিশুদের প্রতি অনীহা)', 'Sepia:2, Nux vomica:1'],
  ['Aversion to husband (স্বামীর প্রতি অনীহা)', 'Sepia:3, Lilium tigrinum:2, Natrum mur:1'],
  ['Aversion to consolation (সান্ত্বনা অসহ্য)', 'Natrum mur:3, Ignatia:2, Sepia:2'],
  ['Biting nails (নখ কাটা)', 'Cina:2, Natrum mur:2, Staphysagria:1'],
  ['Brooding (বিষাদে ডুবে থাকা)', 'Natrum mur:3, Ignatia:2, Sepia:2'],
  ['Clinging to people (লোককে আঁকড়ে ধরা)', 'Pulsatilla:3, Staphysagria:2, Baryta carb:2, Phosphorus:1'],
  ['Complaining (অতিরিক্ত অভিযোগ)', 'Chamomilla:2, Muriaticum acidum:2, Nux vomica:1'],
  ['Confusion of identity (নিজের পরিচয় নিয়ে বিভ্রান্তি)', 'Anacardium:2, Baryta carb:2'],
  ['Cowardice (সাহসহীনতা)', 'Gelsemium:2, Pulsatilla:2, Lycopodium:1'],
  ['Death, presentiment of (মৃত্যুর পূর্বাভাস)', 'Aconite:3, Arsenicum album:2, Phosphorus:2, Calcarea carb:1'],
  ['Delusion, body divided (শরীর বিভক্ত বোধ)', 'Anacardium:2, Baptisia:2'],
  ['Delusion, double (নিজেকে দ্বিগুণ দেখা)', 'Baptisia:2, Anacardium:1'],
  ['Delusion, ghosts (ভূত-প্রেতের ভ্রম)', 'Stramonium:3, Arsenicum album:2, Phosphorus:1'],
  ['Delusion, robbed (লুণ্ঠিত হওয়ার ভ্রম)', 'Lachesis:2, Stramonium:2'],
  ['Delusion, strange people in room (ঘরে অপরিচিত লোকের ভ্রম)', 'Stramonium:2, Hyoscyamus:2'],
  ['Delusion, possessed by devil (শয়তানে আক্রান্ত বোধ)', 'Stramonium:3, Anacardium:1'],
  ['Discontented with everything (সবকিছুতে অসন্তোষ)', 'Chamomilla:2, Nux vomica:2, Bryonia:1'],
  ['Discouraged (নিরুৎসাহ)', 'Aurum met:2, Sepia:2, Phosphoric acid:2'],
  ['Dwells on past (অতীতে ডুবে থাকা)', 'Natrum mur:2, Ignatia:2, Sepia:1'],
  ['Egotism (আত্মম্ভরিতা)', 'Platina:2, Sulphur:1'],
  ['Excitement alternating with depression (উত্তেজনা ও বিষাদ পালা করে)', 'Aurum met:2, Crocus sativus:2'],
  ['Fear of cancer (ক্যান্সারের ভয়)', 'Arsenicum album:2, Calcarea carb:1, Nitric acid:1'],
  ['Fear of poverty (দারিদ্র্যের ভয়)', 'Bryonia:2, Arsenicum album:1'],
  ['Fear of water (পানির ভয়)', 'Stramonium:2, Belladonna:1'],
  ['Fear of heart disease (হৃদরোগের ভয়)', 'Cactus:2, Digitalis:2'],
  ['Haughty (অহংকারী)', 'Platina:2, Sulphur:1, Lycopodium:1'],
  ['Hypochondriasis (রোগ-ভীতি)', 'Aurum met:2, Arsenicum album:2, Nux vomica:1'],
  ['Imitation, involuntary (অজান্তে অনুকরণ)', 'Hyoscyamus:2, Stramonium:1'],
  ['Indifference to loved ones (প্রিয়জনদের প্রতি উদাসীনতা)', 'Sepia:3, Phosphoric acid:2, Natrum mur:1'],
  ['Lamenting, moaning (বিলাপ, কাতরানো)', 'Muriaticum acidum:2, Chamomilla:2, Veratrum album:1'],
  ['Laughing, involuntary (অনিচ্ছাকৃত হাসি)', 'Hyoscyamus:2, Crocus sativus:2, Cannabis indica:1'],
  ['Laughing at sad news (দুঃসংবাদে হাসি)', 'Crocus sativus:2, Hyoscyamus:2'],
  ['Loquacity during menses (ঋতুতে অতিরিক্ত কথা)', 'Pulsatilla:2, Lachesis:2'],
  ['Memory, weakness for names (নাম মনে রাখতে না পারা)', 'Alumina:2, Baryta carb:2, Lycopodium:1'],
  ['Misanthropy (মানববিদ্বেষ)', 'Aurum met:2, Sepia:2, Natrum mur:1'],
  ['Morbid conscientiousness (অতিরিক্ত নৈতিক বাধ্যবাধকতা)', 'Aurum met:2, Silicea:2, Staphysagria:1'],
  ['Punishment, ailments from (শাস্তির পর অসুখ)', 'Staphysagria:3, Natrum mur:1'],
  ['Religious insanity (ধর্মোন্মাদনা)', 'Stramonium:2, Hyoscyamus:2'],
  ['Remorse (অনুশোচনা)', 'Aurum met:3, Natrum mur:2'],
  ['Reproaches others (অন্যকে দোষারোপ)', 'Nux vomica:2, Chamomilla:2'],
  ['Sadness during menses (ঋতুতে বিষণ্নতা)', 'Sepia:2, Natrum mur:2'],
  ['Sensitive to criticism (সমালোচনায় সংবেদনশীল)', 'Staphysagria:2, Nux vomica:2'],
  ['Starting, easily (সহজে চমকে ওঠা)', 'Belladonna:2, Thuja:2, Arsenicum album:1'],
  ['Suicide by hanging (ফাঁসিতে আত্মহত্যার চিন্তা)', 'Aurum met:2, Merc sol:1'],
  ['Sympathy, desire for (সহানুভূতি চায়)', 'Pulsatilla:2, Phosphorus:2'],
  ['Talking, slow learning (দেরিতে কথা শেখা)', 'Baryta carb:2, Calcarea carb:2'],
  ['Theatrical behavior (নাটকীয় আচরণ)', 'Hyoscyamus:2, Stramonium:1'],
  ['Unconsciousness, fainting (অচেতন হয়ে পড়া)', 'Camphora:2, Moschus:2, Nux moschata:2, Veratrum album:1'],
  ['Wandering aimlessly (উদ্দেশ্যহীন ঘোরা)', 'Lilium tigrinum:2, Stramonium:1'],
  ['Weeping at night (রাতে কান্না)', 'Pulsatilla:2, Ignatia:2'],
  ['Whispering (ফিসফিস করে কথা)', 'Hyoscyamus:2, Lachesis:1'],
  ['Work, despair of (কাজ নিয়ে নিরাশা)', 'Aurum met:2, Nux vomica:1'],
  ['Yielding disposition (সহজে মেনে নেওয়া)', 'Pulsatilla:2, Phosphorus:1'],
]);

// HEAD
add('Head', [
  ['Hair falling after childbirth (প্রসবের পর চুল পড়া)', 'Calcarea carb:2, Sepia:2, Natrum mur:1'],
  ['Hair falling after grief (শোকের পর চুল পড়া)', 'Phosphoric acid:2, Natrum mur:2'],
  ['Hair, tangles easily (চুল সহজে জট পাকায়)', 'Fluoric acid:2, Borax:1'],
  ['Head congestion during menses (ঋতুতে মাথায় রক্তসঞ্চয়)', 'Lachesis:2, Cimicifuga:2'],
  ['Headache from eyestrain (চোখের পরিশ্রমে মাথাব্যথা)', 'Natrum mur:2, Ruta graveolens:2, Onosmodium virginianum:1'],
  ['Headache from sexual excess (যৌন অতিসারে মাথাব্যথা)', 'China:2, Staphysagria:1'],
  ['Headache alternating with other complaints (মাথাব্যথা অন্য লক্ষণের সাথে পালা করে)', 'Phosphorus:2, Nux vomica:1'],
  ['Headache pressing outward (মাথা ভেতর থেকে চাপ দেয়)', 'Bryonia:2, Belladonna:2'],
  ['Headache, better wrapping up (মাথা জড়িয়ে রাখলে ভালো)', 'Silicea:2, Magnesia mur:1'],
  ['Headache, bursting from cough (কাশিতে মাথা ফেটে যাওয়ার মতো)', 'Bryonia:2, Natrum mur:1'],
  ['Headache, frontal (কপালে মাথাব্যথা)', 'Bryonia:2, Kali bich:2, Natrum mur:2'],
  ['Headache, temples, left (বাম কনে মাথাব্যথা)', 'Spigelia:2, Cimicifuga:1'],
  ['Headache, temples, right (ডান কনে মাথাব্যথা)', 'Sanguinaria:2, Belladonna:1'],
  ['Headache, vertex (মাথার চাঁদিতে ব্যথা)', 'Cimicifuga:2, Sepia:1'],
  ['Headache, worse jarring (ঝাঁকুনিতে মাথাব্যথা বাড়ে)', 'Belladonna:2, Bryonia:2, Cimicifuga:1'],
  ['Headache, worse lying down (শুয়ে মাথাব্যথা বাড়ে)', 'Lachesis:2, Silicea:2'],
  ['Headache, worse stool (মলত্যাগে মাথাব্যথা বাড়ে)', 'Podophyllum:2, Nux vomica:1'],
  ['Headache, worse tight collar (শক্ত কলার চাপে বাড়ে)', 'Lachesis:2, Nitric acid:1'],
  ['Headache, worse walking (হাঁটলে মাথাব্যথা বাড়ে)', 'Natrum mur:2, Spigelia:1'],
  ['Headache, occiput extending to neck (পিছন থেকে ঘাড়ে ছড়ায়)', 'Gelsemium:2, Cimicifuga:2'],
  ['Scalp, sweat during sleep (ঘুমে মাথায় ঘাম)', 'Calcarea carb:2, Silicea:2, Sanicula:1'],
  ['Scalp, eruptions (মাথার ত্বকে ফুসকুড়ি)', 'Graphites:2, Mezereum:1, Sulphur:1'],
]);

// VERTIGO
add('Vertigo', [
  ['Vertigo, morning (সকালে মাথা ঘোরা)', 'Nux vomica:2, Silicea:2'],
  ['Vertigo, rising from bed (বিছানা থেকে উঠলে)', 'Bryonia:2, Nux vomica:2, Phosphorus:1'],
  ['Vertigo, rising from sitting (বসা থেকে উঠলে)', 'Gelsemium:2, Phosphorus:2'],
  ['Vertigo, turning head (মাথা ঘোরালে)', 'Conium:2, Nux vomica:1'],
  ['Vertigo, looking up (উপরে তাকালে)', 'Silicea:2, Pulsatilla:1'],
  ['Vertigo, closing eyes (চোখ বন্ধ করলে)', 'Theridion curassavicum:2, Conium:2, Gelsemium:1'],
  ['Vertigo, with nausea (বমি ভাবসহ মাথা ঘোরা)', 'Cocculus indicus:2, Ipecac:2, Nux vomica:2, Bryonia:1'],
  ['Vertigo, with vomiting (বমিসহ মাথা ঘোরা)', 'Iris versicolor:2, Ipecac:2, Veratrum album:1'],
  ['Vertigo, falling forward (সামনে পড়ে যাওয়ার ভাব)', 'Gelsemium:2, Natrum mur:1'],
  ['Vertigo, falling sideways (পাশে পড়ে যাওয়ার ভাব)', 'Cocculus indicus:2, Phosphorus:1'],
  ['Vertigo, with deafness (বধিরতাসহ মাথা ঘোরা)', 'China:2, Chininum sulphuricum:2'],
  ['Vertigo, as if drunk (মাতালের মতো)', 'Nux moschata:2, Gelsemium:2, Opium:2'],
  ['Vertigo, from loss of sleep (ঘুম কম হলে মাথা ঘোরা)', 'Cocculus indicus:2, Nux vomica:1'],
  ['Vertigo, worse stooping (নিচু হলে মাথা ঘোরা)', 'Belladonna:2, Glonoinum:1'],
]);

// VISION
add('Vision', [
  ['Vision, blurred from weakness (দুর্বলতায় ঝাপসা দৃষ্টি)', 'Phosphorus:2, Natrum mur:2, Onosmodium virginianum:2'],
  ['Vision, blurred before headache (মাথাব্যথার আগে ঝাপসা)', 'Natrum mur:2, Kali bich:1'],
  ['Vision, dim from sexual excess (যৌন অতিসারে ম্লান দৃষ্টি)', 'Phosphoric acid:2, China:1'],
  ['Vision, dim from studying (পড়াশোনায় ম্লান দৃষ্টি)', 'Natrum phos:2, Ruta graveolens:1'],
  ['Vision, diplopia (দ্বিগুণ দেখা)', 'Gelsemium:2, Belladonna:1, Cimicifuga:1'],
  ['Vision, flickering before eyes (চোখের সামনে ঝিলিক)', 'Cyclamen:2, Natrum mur:1, Phosphorus:1'],
  ['Vision, sparks before eyes (চোখের সামনে স্ফুলিঙ্গ)', 'Phosphorus:2, Belladonna:2, Glonoinum:1'],
  ['Vision, black spots (কালো দাগ দেখা)', 'Cyclamen:2, Sepia:2'],
  ['Vision, sees only half of object (বস্তুর অর্ধেক দেখা)', 'Stramonium:2, Baptisia:1'],
  ['Vision, sudden loss (হঠাৎ দৃষ্টিহানি)', 'Opium:2, Gelsemium:2'],
  ['Vision, letters blur while reading (পড়তে গিয়ে অক্ষর ঝাপসা)', 'Natrum mur:2, Ruta graveolens:1'],
  ['Vision, green halo around light (আলোর চারপাশে সবুজ বলয়)', 'Phosphorus:2, Digitalis:2'],
  ['Vision, myopia (নিকটদৃষ্টি)', 'Physostigma:2, Phosphorus:1'],
  ['Vision, hemiopia (অর্ধেক দৃষ্টিক্ষেত্র)', 'Sepia:2, Stramonium:1'],
  ['Vision, objects tremble (বস্তু কাঁপতে দেখা)', 'Phosphorus:2, Cyclamen:1'],
  ['Vision, asthenopia (দৃষ্টি-ক্লান্তি)', 'Ruta graveolens:2, Natrum mur:2, Argentum nitricum:1'],
]);

// EYE
add('Eye', [
  ['Eyes, better cold application (ঠান্ডা সেঁকে চোখ ভালো)', 'Apis mellifica:2, Belladonna:2'],
  ['Eyes, better warmth (গরম সেঁকে চোখ ভালো)', 'Arsenicum album:2, Rhus tox:1'],
  ['Eyes, itching (চোখ চুলকায়)', 'Apis mellifica:2, Euphrasia:2, Sulphur:1'],
  ['Eyes, burning during menses (ঋতুতে চোখ জ্বালা)', 'Lachesis:2, Sepia:1'],
  ['Eyes, pain, left (বাম চোখে ব্যথা)', 'Spigelia:2, Cimicifuga:1'],
  ['Eyes, pain, right (ডান চোখে ব্যথা)', 'Sanguinaria:2, Belladonna:1'],
  ['Eyes, pustules (চোখে পুঁজ-ফোঁড়া)', 'Silicea:2, Hepar sulph:2, Merc sol:1'],
  ['Eyes, sandy sensation (চোখে বালির মতো)', 'Natrum mur:2, Argentum nitricum:1, Sulphur:1'],
  ['Eyelids, twitching (চোখের পাতা কাঁপা)', 'Agaricus muscarius:2, Cimicifuga:1'],
  ['Eyelids, crusts (পাতায় খোসা)', 'Graphites:2, Mezereum:1'],
  ['Eyelids, heavy (পাতা ভারী)', 'Gelsemium:2, Conium:1'],
  ['Pupils, dilated (চোখের তারা বড়)', 'Belladonna:3, Hyoscyamus:2, Stramonium:2'],
  ['Pupils, contracted (চোখের তারা ছোট)', 'Opium:2, Camphora:1'],
]);

// HEARING
add('Hearing', [
  ['Hearing, acute (শ্রবণ তীক্ষ্ণ)', 'Coffea cruda:2, Chamomilla:2, China:1'],
  ['Hearing, diminished after cold (ঠান্ডার পর কমে)', 'China:2, Phosphorus:1'],
  ['Hearing, words heard but not understood (শুনলেও অর্থ বোঝে না)', 'Phosphorus:2, China:1'],
  ['Hearing, echo (প্রতিধ্বনি শোনা)', 'China:2, Chininum sulphuricum:2'],
  ['Hearing, buzzing (কানে ভোঁ শব্দ)', 'Chininum sulphuricum:2, China:2'],
  ['Hearing, humming (কানে গুঞ্জন)', 'Nux vomica:2, Kali iod:1'],
  ['Hearing, roaring (কানে গর্জন)', 'Chininum sulphuricum:2, China:2, Cimicifuga:1'],
  ['Hearing, crackling on swallowing (গিললে কানে ফটফট)', 'Cistus canadensis:2, Lycopodium:1'],
  ['Hearing, intolerance to music (সংগীত অসহ্য)', 'Phosphorus:2, Natrum mur:1'],
  ['Hearing, sudden loss (হঠাৎ শ্রবণহানি)', 'China:2, Gelsemium:2'],
  ['Hearing, hard of hearing in old people (বয়স্কদের কম শোনা)', 'Calcarea carb:2, Baryta carb:2, Phosphorus:1'],
  ['Hearing, better lying (শুলে শ্রবণ ভালো)', 'Conium:1, Phosphorus:1'],
]);

// EAR
add('Ear', [
  ['Ear, abscess with pus (কানে পুঁজ)', 'Hepar sulph:2, Silicea:2, Merc sol:1'],
  ['Ear, burning (কানে জ্বালা)', 'Apis mellifica:2, Sulphur:1'],
  ['Ear, eczema behind (কানের পিছনে একজিমা)', 'Graphites:2, Sulphur:2, Mezereum:1'],
  ['Ear, pain, stitching (কানে বিঁধুনুনি ব্যথা)', 'Kali bich:2, Bryonia:2'],
  ['Ear, pain, worse swallowing (গিললে কানব্যথা বাড়ে)', 'Kali bich:2, Belladonna:1'],
  ['Ear, pain, extending to jaw (চোয়াল পর্যন্ত কানব্যথা)', 'Phytolacca:2, Rhus tox:1'],
  ['Ear, swelling of meatus (কানের ছিদ্র ফোলা)', 'Apis mellifica:2, Belladonna:2'],
  ['Ear, stopped sensation (কান বন্ধ ভাব)', 'Merc sol:2, Lycopodium:1'],
]);

// NOSE
add('Nose', [
  ['Coryza, fluent during menses (ঋতুতে জলীয় সর্দি)', 'Lac caninum:2, Sepia:1'],
  ['Coryza, with loss of smell (ঘ্রাণহানিসহ সর্দি)', 'Silicea:2, Natrum mur:1'],
  ['Nose, bleeding, bright red (উজ্জ্বল লাল রক্ত)', 'Ferrum phos:2, Millefolium:2, Phosphorus:1'],
  ['Nose, bleeding, dark (গাঢ় রক্ত)', 'China:2, Hamamelis:2, Lachesis:1'],
  ['Nose, bleeding instead of menses (ঋতুর বদলে নাক দিয়ে রক্ত)', 'Lachesis:2, Phosphoric acid:1'],
  ['Nose, crusts, offensive (দুর্গন্ধযুক্ত শুষ্ক খোসা)', 'Kali bich:2, Merc sol:2'],
  ['Nose, dryness at night (রাতে নাক শুকনো)', 'Nux moschata:2, Bryonia:1'],
  ['Nose, epistaxis from blowing (নাক ঝাড়লে রক্ত)', 'Phosphorus:2, Millefolium:1'],
  ['Nose, itching inside (নাকের ভেতর চুলকানি)', 'Pulsatilla:2, Sulphur:1'],
  ['Nose, obstruction at night (রাতে নাক বন্ধ)', 'Nux vomica:2, Ammonium carb:2, Kali bich:1'],
  ['Nose, obstruction, right side (ডান নাক বন্ধ)', 'Sanguinaria:2, Kali bich:1'],
  ['Nose, pain at root (নাকের গোড়ায় ব্যথা)', 'Kali bich:2, Merc sol:1'],
  ['Nose, redness of tip (নাকের ডগা লাল)', 'Sulphur:2, Natrum mur:1'],
  ['Nose, sneezing in morning (সকালে হাঁচি)', 'Nux vomica:2, Arsenicum album:2'],
]);

// FACE
add('Face', [
  ['Face, acne on chin (থুতনিতে ব্রণ)', 'Graphites:2, Sepia:2'],
  ['Face, cold sweat (মুখে ঠান্ডা ঘাম)', 'Veratrum album:2, Tabacum:1'],
  ['Face, heat with cold hands (মুখ গরম, হাত ঠান্ডা)', 'Calcarea phos:2, Ferrum met:1'],
  ['Face, hippocratic (মুখ ধসে পড়া, ফ্যাকাশে)', 'Veratrum album:2, Camphora:2, Cuprum met:1'],
  ['Face, pain, left (বাম মুখে ব্যথা)', 'Spigelia:2, Colocynthis:1'],
  ['Face, pain, right (ডান মুখে ব্যথা)', 'Sanguinaria:2, Belladonna:1'],
  ['Face, clammy perspiration (মুখে আঠালো ঘাম)', 'Veratrum album:2, Tabacum:1'],
  ['Face, puffy in morning (সকালে মুখ ফোলা)', 'Apis mellifica:2, Kali carb:2'],
  ['Face, red during menses (ঋতুতে মুখ লাল)', 'Lachesis:2, Belladonna:1'],
  ['Face, swelling, one-sided (একপাশে মুখ ফোলা)', 'Apis mellifica:2, Belladonna:2'],
  ['Face, twitching (মুখের পেশি কাঁপা)', 'Agaricus muscarius:2, Cimicifuga:1'],
  ['Face, erysipelas (মুখে এরিসিপেলাস)', 'Apis mellifica:2, Belladonna:2, Sulphur:1'],
  ['Face, eruption around mouth (মুখের চারপাশে ফুসকুড়ি)', 'Graphites:2, Natrum mur:1'],
]);

// MOUTH
add('Mouth', [
  ['Lips, burning (ঠোঁটে জ্বালা)', 'Apis mellifica:2, Arsenicum album:1'],
  ['Mouth, bleeding (মুখ থেকে রক্ত)', 'Phosphorus:2, Nitric acid:1'],
  ['Mouth, coated (মুখে প্রলেপ)', 'Antimonium crud:2, Bryonia:1'],
  ['Mouth, dryness during menses (ঋতুতে মুখ শুকনো)', 'Lachesis:2, Sepia:1'],
  ['Salivation during sleep (ঘুমে লালা)', 'Merc sol:2, China:1'],
  ['Salivation in pregnancy (গর্ভে লালা)', 'Ipecac:2, Sepia:2'],
  ['Taste, salty (লবণাক্ত স্বাদ)', 'Natrum mur:2, Phosphorus:1'],
  ['Taste, sour (টক স্বাদ)', 'Rheum:2, Chamomilla:1'],
  ['Tongue, black (কালো জিভ)', 'Veratrum album:2, Baptisia:2'],
  ['Tongue, clean red (পরিষ্কার লাল জিভ)', 'Pyrogenium:2, Belladonna:1'],
  ['Tongue, coated yellow (হলুদ প্রলেপ)', 'Kali bich:2, Chelidonium:1'],
  ['Tongue, stiffness (জিভ শক্ত)', 'Gelsemium:2, Baptisia:1'],
  ['Tongue, ulcers, burning (জিভে জ্বালাপোড়া ঘা)', 'Merc sol:2, Kali bich:1'],
]);

// TEETH
add('Teeth', [
  ['Teeth, sensitive to touch (দাঁতে স্পর্শে ব্যথা)', 'Kreosote:2, Merc sol:1'],
  ['Teeth, looseness (দাঁত নড়া)', 'Merc sol:2, Kreosote:2, Silicea:1'],
  ['Toothache, better pressure (চাপে দাঁতব্যথা ভালো)', 'Bryonia:2, Staphysagria:1'],
  ['Toothache, better warmth (গরমে দাঁতব্যথা ভালো)', 'Chamomilla:2, Magnesia phos:1'],
  ['Toothache during menses (ঋতুতে দাঁতব্যথা)', 'Lachesis:2, Cimicifuga:1'],
  ['Toothache from cold air (ঠান্ডা বাতাসে দাঁতব্যথা)', 'Nux vomica:2, Aconite:1'],
  ['Toothache from sweets (মিষ্টিতে দাঁতব্যথা)', 'Antimonium crud:2, Chamomilla:1'],
  ['Toothache, rheumatic (বাতজনিত দাঁতব্যথা)', 'Rhododendron:2, Rhus tox:1'],
  ['Toothache, worse touch (স্পর্শে দাঁতব্যথা বাড়ে)', 'Chamomilla:2, Belladonna:1'],
]);

// THROAT
add('Throat', [
  ['Throat, burning (গলায় জ্বালা)', 'Apis mellifica:2, Arsenicum album:1'],
  ['Throat, choking on waking (ঘুম থেকে উঠে গলা চেপে আসা)', 'Lachesis:2, Phosphorus:2'],
  ['Throat, burning pain, right (ডান গলায় জ্বালাব্যথা)', 'Lycopodium:2, Belladonna:1'],
  ['Throat, pain on empty swallowing (শুকনো গিলায় ব্যথা)', 'Lachesis:2, Nitric acid:1'],
  ['Throat, paralysis (গলার পক্ষাঘাত)', 'Gelsemium:2, Lac caninum:1'],
  ['Throat, sticky mucus in morning (সকালে আঠালো কফ)', 'Kali bich:2, Baryta carb:1'],
  ['Throat, tonsils, recurring (বারবার টনসিল)', 'Baryta carb:2, Silicea:2'],
  ['Throat, food passes wrong way (খাবার ভুল পথে)', 'Silicea:2, Kali carb:1'],
  ['Throat, ulcers (গলায় ঘা)', 'Merc sol:2, Nitric acid:1, Kali bich:1'],
  ['Throat, worse touch (গলা স্পর্শে বাড়ে)', 'Lachesis:2, Hepar sulph:1'],
  ['Throat, sensitive to cold air (ঠান্ডা বাতাসে গলা সংবেদী)', 'Aconite:2, Hepar sulph:1'],
]);

// LARYNX
add('Larynx', [
  ['Larynx, pain from talking (কথা বললে স্বরযন্ত্রে ব্যথা)', 'Arnica montana:2, Phosphorus:1'],
  ['Larynx, tickling (স্বরযন্ত্রে চুলকানি)', 'Drosera:2, Nux vomica:1'],
  ['Larynx, burning (স্বরযন্ত্রে জ্বালা)', 'Phosphorus:2, Causticum:1'],
  ['Larynx, constriction (স্বরযন্ত্র সংকুচিত)', 'Lachesis:2, Spongia tosta:2'],
  ['Larynx, food passes into (খাবার স্বরযন্ত্রে ঢুকে যায়)', 'Silicea:2, Kali carb:1'],
  ['Larynx, hoarseness in morning (সকালে গলা বসা)', 'Carbo veg:2, Kali bich:1'],
  ['Larynx, hoarseness of singers (গায়কদের গলা বসা)', 'Argentum nitricum:2, Phosphorus:1'],
  ['Larynx, hoarseness, syphilitic (উপদংশজনিত গলা বসা)', 'Merc sol:2, Syphilinum:1'],
  ['Larynx, pain extending to ear (কান পর্যন্ত ব্যথা)', 'Phytolacca:2, Belladonna:1'],
  ['Larynx, spasm at night (রাতে স্বরযন্ত্রে খিঁচ)', 'Cuprum met:2, Spongia tosta:1'],
  ['Larynx, voice lost (গলা চলে যাওয়া)', 'Causticum:2, Phosphorus:1'],
  ['Larynx, warm drinks ameliorate (গরম পানে ভালো)', 'Phosphorus:2, Causticum:1'],
]);

// STOMACH
add('Stomach', [
  ['Appetite absent during fever (জ্বরে ক্ষুধা নেই)', 'China:2, Ferrum phos:1'],
  ['Appetite increased at night (রাতে ক্ষুধা বাড়ে)', 'Psorinum:2, Lycopodium:1'],
  ['Aversion to bread (রুটি অসহ্য)', 'Natrum mur:2, Lycopodium:1'],
  ['Aversion to cooked food (রান্না খাবার অসহ্য)', 'Pulsatilla:2, Sepia:1'],
  ['Aversion to sweets (মিষ্টি অসহ্য)', 'Natrum mur:2, Sepia:1'],
  ['Craving, beer (বিয়ারের ঝোঁক)', 'Sulphur:2, Nux vomica:1'],
  ['Craving, chalk (চক-খড়ির ঝোঁক)', 'Calcarea carb:2, Nitric acid:1'],
  ['Craving, fruit (ফলের ঝোঁক)', 'Pulsatilla:2, Sulphur:1'],
  ['Craving, ice (বরফের ঝোঁক)', 'Phosphorus:2, Veratrum album:2'],
  ['Craving, oysters (ঝিনুকের ঝোঁক)', 'Lycopodium:2, Lachesis:1'],
  ['Craving, sour during menses (ঋতুতে টকের ঝোঁক)', 'Sepia:2, Lachesis:1'],
  ['Craving, tobacco (তামাকের ঝোঁক)', 'Staphysagria:2, Caladium:2'],
  ['Eructations, of food (খাবারের ঢেঁকুর)', 'Carbo veg:2, Antimonium crud:1'],
  ['Eructations, offensive (দুর্গন্ধযুক্ত ঢেঁকুর)', 'Carbo veg:2, Kreosote:1'],
  ['Hiccough after drinking (পানির পর হেঁচকি)', 'Natrum mur:2, Cyclamen:1'],
  ['Nausea better eating (খেলে বমি ভাব কমে)', 'Sepia:2, Arsenicum album:1'],
  ['Nausea in pregnancy (গর্ভে বমি ভাব)', 'Sepia:2, Ipecac:2, Nux vomica:1'],
  ['Nausea, sea sickness (সমুদ্রযাত্রায় বমি)', 'Cocculus indicus:2, Tabacum:2, Petroleum:1'],
  ['Pain, burning, better warm drinks (গরম পানে জ্বালা কমে)', 'Arsenicum album:2, Carbo veg:1'],
  ['Pain, burning, worse pressure (চাপে জ্বালা বাড়ে)', 'Kali bich:2, Bryonia:1'],
  ['Pain, cramping, better eating (খেলে খিঁচ কমে)', 'Anacardium:2, Graphites:1'],
  ['Pain, gnawing, empty stomach (খালি পেটে কুরে কুরে ব্যথা)', 'Anacardium:2, Iodium:2, Sulphur:1'],
  ['Pain, stitching from cough (কাশিতে বিঁধুনুনি ব্যথা)', 'Bryonia:2, Kali carb:1'],
  ['Thirst during chill (কাঁপুনিতে তৃষ্ণা)', 'Capsicum:2, China:1'],
  ['Thirst for large quantities (অনেক পানি পান)', 'Bryonia:2, Phosphoric acid:1'],
  ['Vomiting after cold drinks (ঠান্ডা পানে বমি)', 'Phosphorus:2, Arsenicum album:1'],
  ['Vomiting, bile in morning (সকালে পিত্ত বমি)', 'Iris versicolor:2, Nux vomica:1'],
  ['Vomiting, blood (রক্ত বমি)', 'Millefolium:2, Phosphorus:2'],
  ['Vomiting in pregnancy (গর্ভে বমি)', 'Ipecac:3, Sepia:2, Nux vomica:1'],
  ['Vomiting, sour (টক বমি)', 'Iris versicolor:2, Robinia:1'],
]);

// ABDOMEN
add('Abdomen', [
  ['Abdomen, distension during menses (ঋতুতে পেট ফাঁপা)', 'Lachesis:2, Lycopodium:1'],
  ['Abdomen, flatus, offensive (দুর্গন্ধযুক্ত বায়ু)', 'Carboneum sulphuratum:2, Nux vomica:1'],
  ['Abdomen, heat (পেটে গরম ভাব)', 'Sulphur:2, Phosphorus:1'],
  ['Abdomen, umbilical hernia in children (শিশুর নাভি হার্নিয়া)', 'Nux vomica:2, Calcarea carb:1'],
  ['Abdomen, liver pain, right (ডান দিকে লিভারব্যথা)', 'Chelidonium:2, Lycopodium:2, Carduus marianus:1'],
  ['Abdomen, liver pain lying on left side (বাম কাত হয়ে শুলে লিভারব্যথা)', 'Chelidonium:2, Natrum sulph:1'],
  ['Abdomen, pain, burning (পেটে জ্বালাব্যথা)', 'Arsenicum album:2, Iris versicolor:1'],
  ['Abdomen, pain, better lying on abdomen (উপুড় হয়ে শুলে ভালো)', 'Colocynthis:2, Magnesia phos:1'],
  ['Abdomen, cramping during menses (ঋতুতে পেটে খিঁচ)', 'Cimicifuga:2, Colocynthis:2'],
  ['Abdomen, gall bladder pain (পিত্তথলির ব্যথা)', 'Chelidonium:2, Berberis vulgaris:2, Carduus marianus:1'],
  ['Abdomen, inguinal pain (কুঁচকির ব্যথা)', 'Berberis vulgaris:2, Nux vomica:1'],
  ['Abdomen, stitching from cough (কাশিতে পেটে বিঁধুনুনি)', 'Bryonia:2, Kali carb:1'],
  ['Abdomen, violent pain, doubles up (ব্যথায় কুঁকড়ে যায়)', 'Colocynthis:3, Magnesia phos:2, Dioscorea:1'],
  ['Abdomen, rumbling during menses (ঋতুতে গুড়গুড়)', 'Lachesis:2, Pulsatilla:1'],
  ['Abdomen, sensitive to tight clothing (আঁটসাঁট পোশাক অসহ্য)', 'Lachesis:2, Lycopodium:1'],
  ['Abdomen, swelling in children (শিশুর পেট ফোলা)', 'Calcarea carb:2, Baryta carb:1'],
  ['Abdomen, umbilical pain in children (শিশুর নাভিতে ব্যথা)', 'Nux vomica:2, Chamomilla:2'],
  ['Abdomen, weight sensation (পেটে ভারী ভাব)', 'Nux vomica:2, Lycopodium:1'],
  ['Abdomen, pain, better bending backward (পিছনে হেললে ভালো)', 'Dioscorea:2, Colocynthis:1'],
  ['Abdomen, pain, worse lying on painful side (ব্যথার দিকে শুলে বাড়ে)', 'Bryonia:2, Colocynthis:1'],
]);

// RECTUM
add('Rectum', [
  ['Anus, burning during menses (ঋতুতে মলদ্বারে জ্বালা)', 'Lachesis:2, Sepia:1'],
  ['Anus, fissure, pain after stool (মলত্যাগের পরে ফিশার ব্যথা)', 'Nitric acid:2, Ratanhia:2'],
  ['Anus, itching at night (রাতে মলদ্বারে চুলকানি)', 'Sulphur:2, Teucrium marum:2'],
  ['Anus, prolapse (মলদ্বার বেরিয়ে আসা)', 'Podophyllum:2, Ruta graveolens:1, Nux vomica:1'],
  ['Constipation before menses (ঋতুর আগে কোষ্ঠকাঠিন্য)', 'Lachesis:2, Graphites:1'],
  ['Constipation with headache (কোষ্ঠকাঠিন্য ও মাথাব্যথা)', 'Nux vomica:2, Bryonia:1'],
  ['Constipation, soft stool, ineffectual urging (নরম মলেও বেগ নিষ্ফল)', 'Alumina:2, Nux vomica:1'],
  ['Diarrhoea after midnight (মধ্যরাতের পরে ডায়রিয়া)', 'Arsenicum album:2, Sulphur:1'],
  ['Diarrhoea during teething (দাঁত ওঠার সময় ডায়রিয়া)', 'Chamomilla:2, Rheum:2'],
  ['Diarrhoea from cold (ঠান্ডায় ডায়রিয়া)', 'Dulcamara:2, Aconite:1'],
  ['Diarrhoea from fright (ভয়ে ডায়রিয়া)', 'Gelsemium:2, Opium:1'],
  ['Diarrhoea from overeating (অতিরিক্ত খেয়ে ডায়রিয়া)', 'Antimonium crud:2, Nux vomica:1'],
  ['Diarrhoea in summer (গরমকালে ডায়রিয়া)', 'Bryonia:2, Podophyllum:2'],
  ['Diarrhoea before menses (ঋতুর আগে ডায়রিয়া)', 'Lachesis:2, Sepia:1'],
  ['Haemorrhoids during pregnancy (গর্ভে অর্শ)', 'Collinsonia:2, Hamamelis:2'],
  ['Haemorrhoids with constipation (কোষ্ঠকাঠিন্যসহ অর্শ)', 'Nux vomica:2, Sulphur:1'],
  ['Stool, involuntary (অনিচ্ছাকৃত মল)', 'Aloe:2, Phosphoric acid:2'],
  ['Stool, jelly-like (জেলির মতো মল)', 'Colchicum:2, Merc sol:1'],
  ['Stool, white (সাদা মল)', 'Calcarea carb:2, Podophyllum:1'],
  ['Stool, lumpy like sheep dung (ভেড়ার বিষ্ঠার মতো গুটি মল)', 'Opium:2, Plumbum met:1'],
]);

// URINE
add('Urine', [
  ['Urine, acrid, excoriating (জ্বালাকর প্রস্রাব)', 'Cantharis:2, Mercurius corrosivus:1'],
  ['Urine, albuminous (প্রোটিনযুক্ত প্রস্রাব)', 'Apis mellifica:2, Phosphorus:1'],
  ['Urine, clear and profuse (পরিষ্কার ও প্রচুর প্রস্রাব)', 'Phosphoric acid:2, Syzygium jambolanum:1'],
  ['Urine, sweet in diabetes (ডায়াবেটিসে মিষ্টি প্রস্রাব)', 'Syzygium jambolanum:2, Phosphoric acid:1'],
  ['Urine, dark during menses (ঋতুতে গাঢ় প্রস্রাব)', 'Lachesis:2, Sepia:1'],
  ['Urine, brickdust deposit (ইটের গুঁড়ির মতো তলানি)', 'Lycopodium:2, Berberis vulgaris:1'],
  ['Urine, white deposit (সাদা তলানি)', 'Calcarea carb:2, Phosphorus:1'],
  ['Urine, hot (গরম প্রস্রাব)', 'Cantharis:2, Arsenicum album:1'],
  ['Urine, milky (দুধের মতো প্রস্রাব)', 'Phosphoric acid:2, Calcarea carb:1'],
  ['Urine, strong odor (তীব্র গন্ধ)', 'Nitric acid:2, Sepia:2'],
  ['Urine, sandy sediment (বালুময় তলানি)', 'Berberis vulgaris:2, Sarsaparilla:1'],
  ['Urine, pale (ফ্যাকাশে প্রস্রাব)', 'Phosphorus:1, China:1'],
]);

// BLADDER
add('Bladder', [
  ['Bladder, catarrh (মূত্রথলির প্রদাহ)', 'Cantharis:2, Chimaphila umbellata:2'],
  ['Bladder, inflammation after coition (সহবাসের পরে প্রদাহ)', 'Staphysagria:2, Cantharis:1'],
  ['Bladder, pain better urination (প্রস্রাবের পরে ব্যথা কমে)', 'Cantharis:2, Nux vomica:1'],
  ['Bladder, burning at neck (মূত্রথলির মুখে জ্বালা)', 'Berberis vulgaris:2, Cantharis:1'],
  ['Bladder, paralysis after labor (প্রসবের পরে পক্ষাঘাত)', 'Caulophyllum:2, Secale cor:1'],
  ['Bladder, must strain to urinate (প্রস্রাবে জোর দিতে হয়)', 'China:2, Nux vomica:1'],
  ['Bladder, spasmodic pain (খিঁচুনিযুক্ত ব্যথা)', 'Belladonna:2, Cantharis:1'],
  ['Bladder, tenesmus at night (রাতে বারবার বেগ)', 'Nux vomica:2, Causticum:1'],
  ['Bladder, constant urging (অবিরাম প্রস্রাবের বেগ)', 'Cantharis:2, Mercurius corrosivus:1'],
  ['Bladder, ineffectual urging (নিষ্ফল বেগ)', 'Nux vomica:2, Staphysagria:1'],
  ['Bladder, urging during menses (ঋতুতে বেগ)', 'Lachesis:2, Sepia:1'],
  ['Bladder, inflammation after injury (আঘাতের পরে প্রদাহ)', 'Arnica montana:2, Hypericum:1'],
]);

// KIDNEYS
add('Kidneys', [
  ['Kidneys, pain, left (বাম কিডনিতে ব্যথা)', 'Berberis vulgaris:2, Sarsaparilla:1'],
  ['Kidneys, pain, right (ডান কিডনিতে ব্যথা)', 'Lycopodium:2, Berberis vulgaris:1'],
  ['Kidneys, pain extending down ureter (ইউরেটার বরাবর ব্যথা)', 'Berberis vulgaris:2, Dioscorea:1, Cantharis:1'],
  ['Kidneys, pain better passing urine (প্রস্রাবের পরে ব্যথা কমে)', 'Berberis vulgaris:2, Sarsaparilla:1'],
  ['Kidneys, pain worse jarring (ঝাঁকুনিতে ব্যথা বাড়ে)', 'Berberis vulgaris:2, Belladonna:1'],
  ['Kidneys, suppression of urine (প্রস্রাব বন্ধ)', 'Apis mellifica:2, Cantharis:1'],
  ['Kidneys, pain after exposure to cold (ঠান্ডায় লাগার পর ব্যথা)', 'Dulcamara:2, Nux vomica:1'],
  ['Kidneys, pain with vomiting (বমিসহ কিডনিব্যথা)', 'Podophyllum:2, Iris versicolor:1'],
  ['Kidneys, stone colic (পাথরের কলিক)', 'Berberis vulgaris:3, Dioscorea:2, Sarsaparilla:1'],
  ['Kidneys, dull pain with albuminuria (প্রস্রাবে প্রোটিনসহ মৃদু ব্যথা)', 'Apis mellifica:1, Phosphorus:1'],
]);

// MALE
add('Male', [
  ['Erections, absent (উত্তেজনা হয় না)', 'Agnus castus:2, Selenium:2, Lycopodium:1'],
  ['Erections, painful (বেদনাদায়ক উত্তেজনা)', 'Cantharis:2, Merc sol:1'],
  ['Genitals, cold (জননাঙ্গ ঠান্ডা)', 'Camphora:2, Agnus castus:1'],
  ['Genitals, sweating (জননাঙ্গে ঘাম)', 'Selenium:2, Thuja:1'],
  ['Impotence from grief (শোকে যৌনদুর্বলতা)', 'Phosphoric acid:2, Ignatia:1'],
  ['Prostate, pain worse sitting (বসলে প্রস্টেটে ব্যথা)', 'Nux vomica:2, Pulsatilla:1'],
  ['Prostate, discharge (প্রস্টেট স্রাব)', 'Merc sol:2, Pulsatilla:1'],
  ['Sexual desire, increased (অতিরিক্ত যৌন ইচ্ছা)', 'Platina:2, Cantharis:2, Staphysagria:1'],
  ['Testicles, atrophy (অণ্ডকোষ ক্ষয়)', 'Iodium:2, Aurum met:1'],
  ['Testicles, bruised pain (অণ্ডকোষে থেঁতলানো ব্যথা)', 'Hamamelis:2, Arnica montana:1'],
  ['Testicles, swelling (অণ্ডকোষ ফোলা)', 'Apis mellifica:2, Rhododendron:1'],
  ['Genitals, itching (জননাঙ্গে চুলকানি)', 'Sulphur:2, Kreosote:1'],
]);

// FEMALE
add('Female', [
  ['Breast, abscess (স্তনে পুঁজ)', 'Hepar sulph:2, Silicea:2, Phytolacca:1'],
  ['Breast, emptiness sensation (স্তন খালি বোধ)', 'Iodium:2, China:1'],
  ['Breast, lumps painful before menses (ঋতুর আগে স্তনে গোটা)', 'Conium:2, Phytolacca:2'],
  ['Breast, mastitis during lactation (দুগ্ধদানে স্তনপ্রদাহ)', 'Belladonna:2, Bryonia:2, Phytolacca:1'],
  ['Breast, pain, left (বাম স্তনে ব্যথা)', 'Lachesis:2, Phytolacca:1'],
  ['Breast, pain, right (ডান স্তনে ব্যথা)', 'Belladonna:2, Conium:1'],
  ['Genitalia, itching (যোনিতে চুলকানি)', 'Kreosote:2, Sepia:2, Sulphur:1'],
  ['Genitalia, offensive sweat (দুর্গন্ধযুক্ত ঘাম)', 'Kreosote:2, Petroleum:1'],
  ['Leucorrhoea before menses (ঋতুর আগে শ্বেতস্রাব)', 'Sepia:2, Graphites:1'],
  ['Leucorrhoea in pregnancy (গর্ভে শ্বেতস্রাব)', 'Kreosote:2, Sepia:1'],
  ['Menses, early and profuse (আগে ও বেশি ঋতুস্রাব)', 'Calcarea carb:2, China:1'],
  ['Menses, flow only at night (শুধু রাতে রক্তস্রাব)', 'Lachesis:2, Caulophyllum:1'],
  ['Menses, hot flushes during (ঋতুতে গরম ভাব)', 'Lachesis:2, Sepia:2'],
  ['Menses, first period delayed (প্রথম ঋতু দেরিতে)', 'Pulsatilla:2, Natrum mur:1'],
  ['Menses, profuse with fibroids (ফাইব্রয়েডসহ বেশি ঋতু)', 'Calcarea carb:2, Lachesis:2, Phosphorus:1'],
  ['Menses, suppressed after fright (ভয়ের পর ঋতু বন্ধ)', 'Aconite:2, Opium:1'],
  ['Menses, suppressed after wet feet (পা ভিজে ঋতু বন্ধ)', 'Belladonna:2, Pulsatilla:1'],
  ['Ovarian pain, left (বাম ডিম্বাশয়ে ব্যথা)', 'Lachesis:2, Lilium tigrinum:2'],
  ['Ovarian pain, right (ডান ডিম্বাশয়ে ব্যথা)', 'Palladium:2, Sepia:1'],
  ['Uterus, bearing down (জরায়ু নিচে নামার ভাব)', 'Lilium tigrinum:2, Sepia:1'],
  ['Pregnancy, headache (গর্ভে মাথাব্যথা)', 'Sepia:2, Nux vomica:1'],
  ['Pregnancy, heartburn (গর্ভে অম্বল)', 'Iris versicolor:2, Nux vomica:1'],
  ['Uterus, prolapse (জরায়ু নেমে আসা)', 'Sepia:2, Lilium tigrinum:1'],
  ['Vagina, pain during coition (সহবাসে ব্যথা)', 'Staphysagria:2, Platina:1'],
  ['Vagina, dryness (যোনি শুষ্ক)', 'Sepia:2, Lycopodium:1'],
]);

// RESPIRATION
add('Respiration', [
  ['Asthma, better open air (খোলা বাতাসে হাঁপানি ভালো)', 'Pulsatilla:2, Ipecac:1'],
  ['Asthma, from dust (ধুলায় হাঁপানি)', 'Arsenicum iodatum:2, Sabadilla:1'],
  ['Asthma, humid, better expectoration (কফ ওঠায় ভালো)', 'Antimonium tart:2, Kali carb:1'],
  ['Breathing, arrested on falling asleep (ঘুমিয়ে পড়তে গেলে শ্বাস বন্ধ)', 'Lachesis:2, Grindelia robusta:1'],
  ['Breathing difficult during menses (ঋতুতে শ্বাসকষ্ট)', 'Lachesis:2, Sepia:1'],
  ['Breathing difficult, sitting bent forward (সামনে ঝুঁকে বসলে কমে)', 'Kali carb:2, Arsenicum album:1'],
  ['Breathing difficult, worse inspiration (শ্বাস নিলে কষ্ট বাড়ে)', 'Bryonia:2, Phosphorus:1'],
  ['Breathing, rattling in dying state (মৃত্যুকালে ঘড়ঘড়)', 'Antimonium tart:2, Carbo veg:1'],
  ['Breathing, weak, must be fanned (পাখা লাগাতে হয়)', 'Carbo veg:2, Camphora:1'],
  ['Breath, offensive (শ্বাসে দুর্গন্ধ)', 'Merc sol:2, Kali bich:1'],
  ['Breath, short on exertion (পরিশ্রমে ছোট শ্বাস)', 'Arsenicum album:2, China:1'],
  ['Respiration, hurried at night (রাতে দ্রুত শ্বাস)', 'Lachesis:2, Sulphur:1'],
  ['Respiration, whistling (শ্বাসে সিটি শব্দ)', 'Spongia tosta:2, Hepar sulph:1'],
  ['Respiration, grunting in children (শিশুর ঘোঁৎ ঘোঁৎ শ্বাস)', 'Stramonium:2, Belladonna:1'],
]);

// COUGH
add('Cough', [
  ['Cough after cold dry wind (শুষ্ক ঠান্ডা বাতাসের পরে কাশি)', 'Aconite:2, Hepar sulph:1'],
  ['Cough after measles (হামের পরে কাশি)', 'Drosera:2, Pulsatilla:1'],
  ['Cough before menses (ঋতুর আগে কাশি)', 'Lachesis:2, Sepia:1'],
  ['Cough during menses (ঋতুতে কাশি)', 'Lachesis:2, Cimicifuga:1'],
  ['Cough convulsive, ending in vomiting (খিঁচুনিযুক্ত কাশি, শেষে বমি)', 'Cuprum met:2, Drosera:2'],
  ['Cough dry at night, warm room agg. (গরম ঘরে রাতে শুকনো কাশি)', 'Pulsatilla:2, Spongia tosta:1'],
  ['Cough dry from uncovering (কাপড় সরালে শুকনো কাশি)', 'Hepar sulph:2, Nux vomica:1'],
  ['Cough in children, teasing (শিশুর জ্বালাকর কাশি)', 'Cina:2, Chamomilla:1'],
  ['Cough loud, ringing (জোরে ঝনঝন কাশি)', 'Belladonna:2, Spongia tosta:1'],
  ['Cough, must hold chest (বুক চেপে ধরে কাশি)', 'Bryonia:2, Arnica montana:1'],
  ['Cough spasmodic at midnight (মধ্যরাতে খিঁচুনিযুক্ত কাশি)', 'Drosera:2, Cuprum met:1'],
  ['Cough, winter, recurrent (শীতে বারবার কাশি)', 'Tuberculinum:2, Sulphur:2'],
  ['Cough worse bathing (স্নানে কাশি বাড়ে)', 'Antimonium tart:2, Rhus tox:1'],
  ['Cough worse deep breathing (গভীর শ্বাসে কাশি বাড়ে)', 'Bryonia:2, Phosphorus:1'],
  ['Cough worse eating sweets (মিষ্টি খেলে কাশি বাড়ে)', 'Antimonium crud:2, Chamomilla:1'],
  ['Cough worse touch of throat (গলা স্পর্শে কাশি বাড়ে)', 'Lachesis:2, Hepar sulph:1'],
  ['Cough with burning in chest (বুকে জ্বালাসহ কাশি)', 'Arsenicum album:2, Phosphorus:1'],
]);

// EXPECTORATION
add('Expectoration', [
  ['Expectoration, bloody (রক্তমিশ্রিত কফ)', 'Phosphorus:2, Millefolium:1'],
  ['Expectoration, copious (প্রচুর কফ)', 'Antimonium tart:2, Stannum met:1'],
  ['Expectoration, difficult (কফ ওঠে না)', 'Kali carb:2, Arsenicum album:1'],
  ['Expectoration, greenish (সবুজাভ কফ)', 'Kali sulph:2, Lycopodium:1'],
  ['Expectoration, grey (ধূসর কফ)', 'Stannum met:2, Sepia:1'],
  ['Expectoration, jelly-like (জেলির মতো কফ)', 'Kali bich:2, Natrum sulph:1'],
  ['Expectoration, lumpy (গোটা গোটা কফ)', 'Calcarea carb:2, Kali carb:1'],
  ['Expectoration, purulent (পুঁজযুক্ত কফ)', 'Hepar sulph:2, Silicea:2'],
  ['Expectoration, salty (লবণাক্ত কফ)', 'Natrum mur:2, Calcarea carb:1'],
  ['Expectoration, sweetish (মিষ্টি স্বাদের কফ)', 'Phosphorus:2, Squilla:1'],
  ['Expectoration, tenacious (আঠালো কফ)', 'Kali bich:2, Ammonium carb:1'],
  ['Expectoration, white (সাদা কফ)', 'Natrum mur:1, Calcarea carb:1'],
  ['Expectoration, yellow (হলুদ কফ)', 'Pulsatilla:2, Kali sulph:1'],
]);

// CHEST
add('Chest', [
  ['Chest, anxiety in (বুকে উদ্বেগ-ভাব)', 'Cactus:2, Digitalis:1'],
  ['Chest, burning (বুকে জ্বালা)', 'Arsenicum album:2, Phosphorus:1'],
  ['Chest, cannot bear tight clothes (আঁটসাঁট পোশাক অসহ্য)', 'Lachesis:2, Nux vomica:1'],
  ['Chest, coldness (বুকে ঠান্ডা ভাব)', 'Camphora:1, Carbo veg:1'],
  ['Chest, fluttering (বুকে মোচড়-ফড়ফড়)', 'Cactus:2, Crataegus:2'],
  ['Chest, heart pain extending to left arm (হৃদ্ব্যথা বাম হাতে ছড়ায়)', 'Cactus:2, Latrodectus mactans:2, Spigelia:1'],
  ['Chest, stitching during menses (ঋতুতে বুকে বিঁধুনুনি)', 'Lachesis:2, Cimicifuga:1'],
  ['Chest, sore from coughing (কাশিতে বুক থেঁতলানো)', 'Bryonia:2, Arnica montana:1'],
  ['Chest, palpitation lying on left side (বাম কাত হয়ে শুলে ধড়ফড়)', 'Lachesis:2, Natrum mur:1'],
  ['Chest, weakness from talking (কথা বললে বুক দুর্বল)', 'Stannum met:2, Phosphorus:1'],
  ['Chest, oppression after eating (খাওয়ার পরে বুকে চাপ)', 'Nux vomica:2, Carbo veg:1'],
  ['Chest, rattling with cough (কাশিতে বুকে ঘড়ঘড়)', 'Antimonium tart:2, Ipecac:1'],
  ['Chest, tuberculosis with night sweats (যক্ষ্মায় রাতে ঘাম)', 'Phosphorus:2, Calcarea carb:1, Tuberculinum:1'],
  ['Chest, heat (বুকে গরম ভাব)', 'Sulphur:1, Phosphorus:1'],
]);

// BACK
add('Back', [
  ['Back, curvature (মেরুদণ্ড বাঁকা)', 'Calcarea phos:2, Silicea:1'],
  ['Back, cervical pain extending to head (ঘাড়ের ব্যথা মাথায় ছড়ায়)', 'Cimicifuga:2, Gelsemium:1'],
  ['Back, dorsal pain, sitting bent (ঝুঁকে বসলে পিঠে ব্যথা)', 'Kali carb:2, Lycopodium:1'],
  ['Back, lumbar pain during menses (ঋতুতে কোমরব্যথা)', 'Cimicifuga:2, Sepia:1'],
  ['Back, lumbar pain from cough (কাশিতে কোমরব্যথা)', 'Bryonia:2, Kali carb:1'],
  ['Back, lumbar pain, better lying on back (চিত হয়ে শুলে ভালো)', 'Rhus tox:2, Bryonia:1'],
  ['Back, sacral pain after childbirth (প্রসবের পরে ত্রিকব্যথা)', 'Arnica montana:2, Bellis perennis:2, Rhus tox:1'],
  ['Back, sacral pain during menses (ঋতুতে ত্রিকব্যথা)', 'Sepia:2, Cimicifuga:1'],
  ['Back, stitching pain (পিঠে বিঁধুনুনি ব্যথা)', 'Bryonia:2, Kali carb:1'],
  ['Back, weakness from lifting (ভার তোলায় পিঠ দুর্বল)', 'Rhus tox:2, Arnica montana:1'],
  ['Back, coldness between shoulders (কাঁধের মাঝে ঠান্ডা ভাব)', 'Ledum:2, Cimicifuga:1'],
  ['Back, pain, better pressure (চাপে পিঠব্যথা ভালো)', 'Bryonia:2, Rhus tox:1'],
]);

// EXTREMITIES
add('Extremities', [
  ['Arms, coldness (হাত ঠান্ডা)', 'Carbo veg:2, Veratrum album:1'],
  ['Arms, heaviness (হাত ভারী)', 'Gelsemium:2, Nux vomica:1'],
  ['Arms, pain, left (বাম হাতে ব্যথা)', 'Cactus:1, Spigelia:1'],
  ['Arms, pain, right (ডান হাতে ব্যথা)', 'Sanguinaria:1, Bryonia:1'],
  ['Arms, weakness from writing (লিখলে হাত দুর্বল)', 'Causticum:2, Rhus tox:1'],
  ['Feet, cold during menses (ঋতুতে পা ঠান্ডা)', 'Lachesis:2, Sepia:1'],
  ['Feet, cold with burning (পা ঠান্ডা ও জ্বালা)', 'Agaricus muscarius:2, Secale cor:1'],
  ['Feet, hot (পা গরম)', 'Sulphur:2, Pulsatilla:1'],
  ['Feet, painful at night (রাতে পায়ে ব্যথা)', 'Chamomilla:1, Magnesia phos:1'],
  ['Fingers, numbness at night (রাতে আঙুল অবশ)', 'Rhus tox:2, Causticum:1'],
  ['Hands, burning (হাতে জ্বালা)', 'Sulphur:1, Phosphorus:1'],
  ['Hands, hot (হাত গরম)', 'Phosphorus:1, Sulphur:1'],
  ['Hips, pain, left (বাম নিতম্বে ব্যথা)', 'Colocynthis:2, Magnesia phos:1'],
  ['Hips, pain, right (ডান নিতম্বে ব্যথা)', 'Nux vomica:1, Bryonia:1'],
  ['Knees, swelling (হাঁটু ফোলা)', 'Apis mellifica:2, Bryonia:1'],
  ['Knees, pain going upstairs (সিঁড়ি ভাঙতে হাঁটু ব্যথা)', 'Ruta graveolens:1, Rhus tox:1'],
  ['Legs, heaviness during menses (ঋতুতে পা ভারী)', 'Sepia:2, Lachesis:1'],
  ['Legs, paralysis in childhood (শিশুর পা পক্ষাঘাত)', 'Calcarea phos:2, Gelsemium:1'],
  ['Shoulder, pain, left (বাম কাঁধে ব্যথা)', 'Cimicifuga:1, Spigelia:1'],
  ['Shoulder, pain, right (ডান কাঁধে ব্যথা)', 'Sanguinaria:1, Bryonia:1'],
  ['Toes, chilblains (পায়ের আঙুলে চিলব্লেন)', 'Agaricus muscarius:1, Nitric acid:1'],
  ['Wrists, pain (কব্জিতে ব্যথা)', 'Ruta graveolens:2, Rhus tox:1'],
  ['Hands, dryness and cracks (হাত শুকনো ও ফাটা)', 'Graphites:2, Petroleum:1'],
]);

// SLEEP
add('Sleep', [
  ['Dreams of falling (পড়ে যাওয়ার স্বপ্ন)', 'Argentum nitricum:1, Calcarea carb:1'],
  ['Dreams of robbers (ডাকাতের স্বপ্ন)', 'Aurum met:1, Stramonium:1'],
  ['Dreams, vivid (স্পষ্ট স্বপ্ন)', 'Opium:1, Phosphorus:1'],
  ['Sleep, deep, difficult to wake (গভীর ঘুম, ওঠা কঠিন)', 'Opium:2, Nux moschata:2'],
  ['Sleep, falling asleep suddenly (হঠাৎ ঘুম)', 'Nux moschata:2, Sulphur:1'],
  ['Sleep, knees drawn up (হাঁটু গুটিয়ে ঘুম)', 'Colocynthis:1, Magnesia phos:1'],
  ['Sleepiness after eating (খাওয়ার পরে ঘুম)', 'Nux vomica:2, Lycopodium:1'],
  ['Sleepiness during conversation (কথা বলতে বলতে ঘুম)', 'Nux moschata:2, Gelsemium:1'],
  ['Sleeplessness after midnight (মধ্যরাতের পরে অনিদ্রা)', 'Nux vomica:2, Sulphur:1'],
  ['Sleeplessness during menses (ঋতুতে অনিদ্রা)', 'Lachesis:2, Sepia:1'],
  ['Sleeplessness from grief (শোকে অনিদ্রা)', 'Ignatia:2, Natrum mur:2'],
  ['Sleeplessness from itching (চুলকানিতে অনিদ্রা)', 'Sulphur:2, Psorinum:1'],
  ['Sleeplessness from pain (ব্যথায় অনিদ্রা)', 'Aconite:1, Chamomilla:1'],
  ['Yawning, convulsive (খিঁচুনিযুক্ত হাই)', 'Ignatia:1, Nux vomica:1'],
  ['Yawning, frequent (ঘন ঘন হাই)', 'Nux vomica:1, Lycopodium:1'],
  ['Sleep, talking in (ঘুমে কথা বলা)', 'Hyoscyamus:1, Phosphorus:1'],
]);

// CHILL
add('Chill', [
  ['Chill, afternoon (বিকেলে কাঁপুনি)', 'Lycopodium:2, Nux vomica:1'],
  ['Chill, evening (সন্ধ্যায় কাঁপুনি)', 'Pulsatilla:2, Lycopodium:1'],
  ['Chill, morning (সকালে কাঁপুনি)', 'Nux vomica:2, Bryonia:1'],
  ['Chill, night (রাতে কাঁপুনি)', 'Arsenicum album:2, China:1'],
  ['Chill beginning in back (পিঠ থেকে কাঁপুনি শুরু)', 'Rhus tox:2, Nux vomica:1'],
  ['Chill during menses (ঋতুতে কাঁপুনি)', 'Lachesis:2, Sepia:1'],
  ['Chill with thirst (তৃষ্ণাসহ কাঁপুনি)', 'Bryonia:2, Capsicum:1'],
  ['Chill without thirst (তৃষ্ণাহীন কাঁপুনি)', 'Apis mellifica:2, Pulsatilla:1'],
  ['Chill and heat alternating (কাঁপুনি ও জ্বর পালা করে)', 'China:2, Veratrum album:1'],
  ['Chill better warmth (গরমে কাঁপুনি কমে)', 'Nux vomica:1, Psorinum:1'],
  ['Chill preceded by thirst (তৃষ্ণার পরে কাঁপুনি)', 'Bryonia:2, China:1'],
  ['Chill with violent shaking (তীব্র কাঁপুনি)', 'China:2, Camphora:1'],
  ['Chill in bed in morning (সকালে বিছানায় কাঁপুনি)', 'Nux vomica:2, Sulphur:1'],
  ['Chill in single parts (শরীরের নির্দিষ্ট অংশে কাঁপুনি)', 'Ledum:1, Calcarea carb:1'],
  ['Chill with blue face (নীল মুখসহ কাঁপুনি)', 'Camphora:2, Veratrum album:1'],
  ['Chill from drinking cold water (ঠান্ডা পানি খেলে কাঁপুনি)', 'Capsicum:1, Silicea:1'],
]);

// FEVER
add('Fever', [
  ['Fever, continued (একটানা জ্বর)', 'Baptisia:2, Pyrogenium:2'],
  ['Fever, remittent (ওঠানামা জ্বর)', 'Baptisia:2, China:1'],
  ['Fever, catarrhal (ক্যাটারহাল জ্বর)', 'Allium cepa:1, Euphrasia:1'],
  ['Fever, eruptive (চর্মপ্রকোপসহ জ্বর)', 'Belladonna:2, Sulphur:1'],
  ['Fever, hectic (ক্ষয়জ্বর)', 'Calcarea carb:2, Phosphorus:1'],
  ['Fever, puerperal (প্রসব-পরবর্তী জ্বর)', 'Pyrogenium:2, Lachesis:2'],
  ['Fever, rheumatic (বাতজ্বর)', 'Bryonia:2, Rhododendron:1'],
  ['Fever, septic (সেপটিক জ্বর)', 'Pyrogenium:3, Baptisia:2'],
  ['Heat burning during menses (ঋতুতে দাহ)', 'Lachesis:2, Sepia:1'],
  ['Heat with cold feet (গা গরম, পা ঠান্ডা)', 'Calcarea phos:1, Ferrum met:1'],
  ['Fever with sweat after (জ্বরের পরে ঘাম)', 'China:2, Veratrum album:1'],
  ['Fever without sweat (ঘামহীন জ্বর)', 'Belladonna:2, Aconite:1'],
  ['Temperature subnormal (শরীরের তাপমাত্রা কম)', 'Carbo veg:2, Camphora:1'],
  ['Fever with prostration (তীব্র দুর্বলতাসহ জ্বর)', 'Baptisia:2, Muriaticum acidum:1'],
]);

// PERSPIRATION
add('Perspiration', [
  ['Perspiration, anxious (উদ্বেগজনিত ঘাম)', 'Arsenicum album:2, Phosphorus:1'],
  ['Perspiration, cold during pain (ব্যথায় ঠান্ডা ঘাম)', 'Veratrum album:2, Tabacum:1'],
  ['Perspiration during stool (মলত্যাগে ঘাম)', 'China:1, Veratrum album:1'],
  ['Perspiration during menses (ঋতুতে ঘাম)', 'Lachesis:2, Sepia:1'],
  ['Perspiration after eating (খাওয়ার পরে ঘাম)', 'Calcarea carb:1, Lycopodium:1'],
  ['Perspiration after exertion (পরিশ্রমের পরে ঘাম)', 'China:1, Sepia:1'],
  ['Perspiration, clammy (আঠালো-ঠান্ডা ঘাম)', 'Veratrum album:2, Carbo veg:1'],
  ['Perspiration on upper lip (উপরের ঠোঁটে ঘাম)', 'Veratrum album:1, Tabacum:1'],
  ['Perspiration, offensive, whole body (সারা শরীরে দুর্গন্ধযুক্ত ঘাম)', 'Sulphur:2, Psorinum:2'],
  ['Perspiration, profuse in morning (সকালে প্রচুর ঘাম)', 'Sulphur:1, Nux vomica:1'],
  ['Perspiration, sour (টক গন্ধযুক্ত ঘাম)', 'Rheum:2, Mag carb:1'],
  ['Perspiration, suppressed (ঘাম বন্ধ)', 'Belladonna:2, Bryonia:1'],
  ['Perspiration on forehead, cold (কপালে ঠান্ডা ঘাম)', 'Veratrum album:1, Tabacum:1'],
  ['Perspiration, staining (কাপড়ে দাগ ফেলে)', 'Sulphur:1, Psorinum:1'],
  ['Perspiration, greasy (তেলতেলে ঘাম)', 'Bryonia:1, Natrum mur:1'],
]);

// SKIN
add('Skin', [
  ['Eruptions, boils recurring (বারবার ফোঁড়া)', 'Sulphur:2, Psorinum:2, Calcarea carb:1'],
  ['Eruptions, crusty yellow (হলুদ খোসাযুক্ত ফুসকুড়ি)', 'Graphites:2, Mezereum:1'],
  ['Eruptions, dry (শুকনো ফুসকুড়ি)', 'Sulphur:1, Graphites:1'],
  ['Eruptions, herpetic (হারপিস-সদৃশ)', 'Natrum mur:2, Sepia:1'],
  ['Eruptions, moist (ভেজা ফুসকুড়ি)', 'Graphites:2, Petroleum:1'],
  ['Eruptions, pustular (পুঁজযুক্ত ফুসকুড়ি)', 'Silicea:2, Hepar sulph:1'],
  ['Eruptions, red before menses (ঋতুর আগে লাল ফুসকুড়ি)', 'Lachesis:2, Sepia:1'],
  ['Eruptions, syphilitic (উপদংশজনিত চর্মপ্রকোপ)', 'Merc sol:2, Syphilinum:1'],
  ['Eruptions, vesicular (ফোস্কাযুক্ত)', 'Rhus tox:2, Cantharis:1'],
  ['Itching after undressing (কাপড় খুললে চুলকানি)', 'Sulphur:2, Psorinum:1'],
  ['Itching, burning after scratching (চুলকালে জ্বালা)', 'Sulphur:2, Mezereum:1'],
  ['Itching before menses (ঋতুর আগে চুলকানি)', 'Sepia:2, Lachesis:1'],
  ['Itching at night (রাতে চুলকানি)', 'Sulphur:2, Psorinum:2'],
  ['Nails, ingrowing (নখ মাংসে ঢুকে যাওয়া)', 'Silicea:2, Graphites:1, Nitric acid:1'],
  ['Skin, cracked in winter (শীতে ত্বক ফাটা)', 'Petroleum:2, Graphites:1'],
  ['Skin, oily (তৈলাক্ত ত্বক)', 'Sulphur:1, Natrum mur:1'],
  ['Skin, sensitive to touch (ত্বক স্পর্শকাতর)', 'Lachesis:2, Belladonna:1'],
  ['Skin, thin and fragile (পাতলা ও ভঙ্গুর ত্বক)', 'Fluoric acid:2, Calcarea fluorica:1'],
  ['Ulcers, burning (জ্বালাযুক্ত ক্ষত)', 'Arsenicum album:2, Kreosote:1'],
  ['Ulcers, varicose (শিরাস্থ ক্ষত)', 'Hamamelis:2, Calcarea fluorica:1'],
  ['Warts, bleeding (রক্তপাতী আঁচিল)', 'Thuja:2, Calcarea carb:1'],
  ['Warts, flat (চ্যাপ্টা আঁচিল)', 'Thuja:2, Nitric acid:1'],
  ['Warts, painful (ব্যথাযুক্ত আঁচিল)', 'Nitric acid:2, Thuja:1'],
  ['Warts, pedunculated (কাণ্ডযুক্ত আঁচিল)', 'Thuja:2, Calcarea fluorica:1'],
  ['Eruptions, better bathing (স্নানে চর্মপ্রকোপ ভালো)', 'Sulphur:1, Graphites:1'],
  ['Skin, blue spots (ত্বকে নীল ছোপ)', 'Lachesis:1, Crotalus horridus:1'],
]);

// GENERALITIES
add('Generalities', [
  ['Ailments from abuse of mercury (বুধের অপব্যবহারে অসুখ)', 'Nitric acid:2, Hepar sulph:1'],
  ['Ailments from taking cold (ঠান্ডা লাগার পর অসুখ)', 'Aconite:2, Dulcamara:1'],
  ['Ailments from loss of fluids (শরীরের তরলক্ষয়ে অসুখ)', 'China:2, Phosphoric acid:1'],
  ['Ailments from suppressed menses (ঋতুস্রাব দমনে অসুখ)', 'Lachesis:2, Pulsatilla:1'],
  ['Aversion to open air (খোলা বাতাস অসহ্য)', 'Nux vomica:1, Hepar sulph:1'],
  ['Alternating symptoms (লক্ষণ পালা করে)', 'Phosphorus:2, Nux vomica:1'],
  ['Burning internally (ভেতরে জ্বালা)', 'Arsenicum album:2, Sulphur:1'],
  ['Becoming cold easily (সহজে ঠান্ডা হয়ে যাওয়া)', 'Aconite:2, Nux vomica:1'],
  ['Coldness of single parts (শরীরের অংশবিশেষ ঠান্ডা)', 'Carbo veg:2, Camphora:1'],
  ['Collapse (শক্তির সম্পূর্ণ পতন)', 'Camphora:2, Carbo veg:2, Veratrum album:1'],
  ['Constriction sensation (শরীরে সংকোচন-ভাব)', 'Lachesis:2, Cactus:1'],
  ['Slow convalescence (ধীরে আরোগ্য)', 'China:2, Phosphoric acid:2, Calcarea carb:1'],
  ['Discharges, acrid (জ্বালাকর স্রাব)', 'Nitric acid:2, Merc sol:1'],
  ['Discharges, bloody (রক্তমিশ্রিত স্রাব)', 'Phosphorus:2, Millefolium:1'],
  ['Discharges, offensive (দুর্গন্ধযুক্ত স্রাব)', 'Kreosote:2, Psorinum:1'],
  ['Emaciation (শীর্ণতা)', 'Iodium:2, Tuberculinum:2, Natrum mur:1'],
  ['Fainting from pain (ব্যথায় অচেতন)', 'Chamomilla:1, Nux vomica:1'],
  ['Cold food aggravates (ঠান্ডা খাবারে বাড়ে)', 'Lycopodium:1, Silicea:1'],
  ['Glands enlarged (গ্রন্থি ফোলা)', 'Baryta carb:2, Calcarea carb:1, Iodium:1'],
  ['Growths (অভিবৃদ্ধি)', 'Thuja:2, Calcarea carb:1'],
  ['Injuries from blows (আঘাত-চোট)', 'Arnica montana:2, Bellis perennis:1'],
  ['Strains from lifting (ভার তোলায় টান)', 'Rhus tox:2, Arnica montana:1'],
  ['Numbness, one-sided (একপাশে অবশতা)', 'Cimicifuga:2, Lachesis:1'],
  ['Obesity with fatigue (ক্লান্তিসহ স্থূলতা)', 'Calcarea carb:2, Graphites:1'],
  ['Pain, burning (জ্বালাব্যথা)', 'Arsenicum album:2, Sulphur:1'],
  ['Pain, pressing (চাপা ব্যথা)', 'Bryonia:2, Nux vomica:1'],
  ['Pain, stitching (বিঁধুনুনি ব্যথা)', 'Bryonia:2, Kali carb:1'],
  ['Periodicity of complaints (নির্দিষ্ট সময়ে ফিরে আসা)', 'China:2, Arsenicum album:1, Cedron:1'],
  ['Pulse, slow (নাড়ি ধীর)', 'Digitalis:2, Veratrum album:1'],
  ['Pulse, rapid (নাড়ি দ্রুত)', 'Aconite:2, Belladonna:1'],
  ['Restlessness during fever (জ্বরে অস্থিরতা)', 'Rhus tox:2, Arsenicum album:1'],
  ['Trembling from weakness (দুর্বলতায় কাঁপা)', 'Gelsemium:2, Phosphoric acid:1'],
  ['Wounds healing slowly (ক্ষত ধীরে সারে)', 'Calendula:2, Silicea:1'],
  ['Worse before menses (ঋতুর আগে বাড়ে)', 'Sepia:2, Lachesis:1'],
  ['Worse during menses (ঋতুতে বাড়ে)', 'Lachesis:2, Sepia:1'],
  ['Worse after eating (খাওয়ার পরে বাড়ে)', 'Nux vomica:2, Lycopodium:1'],
]);

// CLINICAL
add('Clinical', [
  ['Carbuncle (ফোড়াবিশেষ)', 'Arsenicum album:2, Anthracinum:2, Tarentula:1'],
  ['Cellulitis (কোষ্ঠকলার প্রদাহ)', 'Belladonna:1, Lachesis:1'],
  ['Cholera (কলেরা)', 'Camphora:2, Veratrum album:2'],
  ['Colitis (কোলাইটিস)', 'Colchicum:2, Mercurius corrosivus:1'],
  ['Delirium tremens (মদ্যপানের প্রলাপ)', 'Lachesis:2, Opium:1'],
  ['Diabetes insipidus (মূত্রবহুলতা)', 'Phosphoric acid:1, Syzygium jambolanum:1'],
  ['Emphysema (ফুসফুসে বাতাস-সঞ্চয়)', 'Antimonium tart:2, Kali carb:1'],
  ['Erysipelas (এরিসিপেলাস)', 'Apis mellifica:2, Belladonna:1'],
  ['Glaucoma (গ্লুকোমা)', 'Phosphorus:1, Spigelia:1'],
  ['Hepatitis (যকৃতের প্রদাহ)', 'Chelidonium:2, Carduus marianus:1'],
  ['Herpes simplex (হারপিস)', 'Natrum mur:1, Rhus tox:1'],
  ['Insufficient lactation (দুধ কম হওয়া)', 'Ricinus:2, Urtica urens:1, Agnus castus:1'],
  ['Lumbago (কোমরব্যথা)', 'Rhus tox:2, Nux vomica:1'],
  ['Meniere disease (মেনিয়ার রোগ)', 'Chininum sulphuricum:1, Gelsemium:1'],
  ['Ovarian cyst (ডিম্বাশয়ের সিস্ট)', 'Apis mellifica:1, Lachesis:1'],
  ['Pancreatitis (অগ্ন্যাশয়ের প্রদাহ)', 'Iris versicolor:1, Chelidonium:1'],
  ['Periodontitis (দাঁতের মাড়ির প্রদাহ)', 'Merc sol:1, Silicea:1'],
  ['Pharyngitis (গলার প্রদাহ)', 'Belladonna:1, Apis mellifica:1'],
  ['Pruritus vulvae (যোনিতে চুলকানি)', 'Kreosote:2, Sepia:1'],
  ['Rheumatic fever (বাতজ্বর)', 'Bryonia:1, Rhododendron:1'],
  ['Sinus headache (সাইনাস-মাথাব্যথা)', 'Kali bich:1, Natrum mur:1'],
  ['Sunburn (রোদে পোড়া)', 'Belladonna:1, Cantharis:1'],
  ['Tendinitis (টেন্ডনের প্রদাহ)', 'Ruta graveolens:1, Arnica montana:1'],
  ['Urethritis (ইউরেথ্রার প্রদাহ)', 'Cantharis:2, Mercurius corrosivus:1'],
  ['Vitiligo (শ্বেতী)', 'Nitric acid:1, Silicea:1'],
]);