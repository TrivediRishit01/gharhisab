/* GharHisab language toggle: English | Hindi | Gujarati.
   Choice saved in localStorage "gharhisab-lang". Default stays English/Hinglish mix. */
(function(){
"use strict";
var D={
en:{},
hi:{
 nav_calculators:"कैलकुलेटर",nav_guides:"गाइड",nav_faq:"सवाल-जवाब",nav_about:"हमारे बारे में",nav_feedback:"राय दें",nav_privacy:"गोपनीयता",nav_contact:"संपर्क",nav_calculate:"मुफ़्त हिसाब लगाओ",nav_home:"होम",
 hero_pill:"प्री-लॉन्च · भारतीय घरों के लिए बनाया",hero_h1:'घर बनाने का हिसाब,<br><span class="grad">बिना झंझट।</span>',
 hero_sub:"टाइल्स, पेंट, सीमेंट, ईंट, सरिया या पूरे घर का खर्च — स्लाइडर घुमाओ, कुछ सेकंड में साफ़ हिसाब पाओ, और मिस्त्री या परिवार को WhatsApp पर भेजो।",
 hero_start:"हिसाब शुरू करो ↓",hero_share:"WhatsApp पर भेजो",
 trust_nosignup:"✓ साइन-अप नहीं",trust_phone:"✓ हर फ़ोन पर चलता है",trust_edit:"✓ दाम बदल सकते हो",trust_free:"✓ कुछ समय के लिए मुफ़्त",
 who_label:"मैं कौन हूँ?",who_note:"यह बताने से हमें समझ आता है कि साइट किसके काम आ रही है — घर मालिक के लिए सही बजट, और ठेकेदार के लिए ग्राहक को साफ़ हिसाब दिखाना आसान होता है।",
 ut_homeowner:"🏠 घर मालिक",ut_contractor:"👷 ठेकेदार",ut_mistri:"🧱 मिस्त्री",ut_student:"🎓 विद्यार्थी / अन्य",
 tip_rates:"टिप: दाम शहर और ब्रांड के हिसाब से बदलते हैं। अपने इलाके के बाज़ार के हिसाब से दाम बदलकर हिसाब और सटीक बनाओ।",
 your_estimate:"आपका हिसाब",wa_estimate:"WhatsApp पर हिसाब",copy:"कॉपी करो",save_estimate:"हिसाब सेव करो",
 disclaimer_calc:"यह योजना बनाने के लिए हिसाब है, ढाँचे की डिज़ाइन नहीं। सामान खरीदने से पहले ठेकेदार/इंजीनियर से मात्रा पक्की कर लो।",
 guides_pill:"आसान गाइड",guides_title:"सामान खरीदने से पहले जानो",guides_lead:"सबसे ज़्यादा पैसा गलत मात्रा में बर्बाद होता है, गलत ब्रांड में नहीं। ये आसान नियम हर कोटेशन को जाँचने में मदद करेंगे।",
 card_wastage_t:"हमेशा वेस्टेज जोड़ो",card_wastage_p:"टाइल्स टूटती हैं, पेंट गिरता है, ईंटें चटकती हैं। टाइल्स और ईंटों में 5–10% extra रखो, खासकर जब बाद में वही बैच न मिले।",
 card_paint_t:"पेंट कवरेज बदलता है",card_paint_p:"एक लीटर आमतौर पर चिकनी दीवार पर एक कोट में लगभग 90–110 वर्ग फुट कवर करता है। खुरदरी या ताज़ा प्लास्टर वाली दीवार ज़्यादा पेंट पीती है, इसलिए प्राइमर ज़रूरी है।",
 card_cost_t:"प्रति वर्ग फुट खर्च एक रेंज है",card_cost_p:"फिनिशिंग के चुनाव — फ़र्श, फिटिंग, लकड़ी का काम — अंतिम बिल सीमेंट से ज़्यादा बदलते हैं। कोटेशन की तुलना कुल रकम से नहीं, आइटम-दर-आइटम करो।",
 allguides_pill:"गाइड और कैलकुलेटर",allguides_title:"हर काम का हिसाब, अलग पेज पर",allguides_lead:"कैलकुलेटर के साथ पूरी गाइड — फ़ॉर्मूला, उदाहरण और दाम, आसान भाषा में।",
 guide_quick:"गाइड + तुरंत हिसाब →",guide_visualizer:"फ़ोटो पर टाइल्स लगाकर देखो →",
 faq_title:"आम सवाल",
 faq1_q:"12 × 10 फुट के कमरे में कितनी टाइल्स लगेंगी?",faq1_a:"फ़र्श 120 वर्ग फुट है। 2 × 2 फुट की टाइल (4 वर्ग फुट) से वेस्टेज के बिना 30 टाइल्स लगेंगी, इसलिए लगभग 33 टाइल्स या उतने बॉक्स खरीदो। ऊपर टाइल कैलकुलेटर में अपनी टाइल का सही साइज़ डालकर देखो।",
 faq2_q:"कंक्रीट के लिए कितना सीमेंट चाहिए?",faq2_a:"यह मिक्स ग्रेड और मात्रा पर निर्भर करता है। सीमेंट कैलकुलेटर आपकी स्लैब के साइज़ को बोरी, रेत और गिट्टी में बदल देता है।",
 faq3_q:"क्या ये हिसाब सामान मंगाने के लिए काफ़ी सही है?",faq3_a:"बजट बनाने और कोटेशन जाँचने के लिए अच्छे हैं। अंतिम ऑर्डर के लिए मौके पर नाप, दरवाज़े-खिड़की की कटौती और प्रोडक्ट का कवरेज ठेकेदार से पक्का करो।",
 faq4_q:"क्या GharHisab मुफ़्त है?",faq4_a:"हाँ — प्री-लॉन्च के दौरान कुछ समय के लिए कैलकुलेटर मुफ़्त हैं, बिना साइन-अप। बाद में कुछ सुविधाएँ पेड या विज्ञापन-समर्थित हो सकती हैं, और कोई भी बदलाव पहले साफ़ बताया जाएगा।",
 fb_pill:"राय दें",fb_title:"2 मिनट की राय — साइट को बेहतर बनाएँ।",fb_lead:"सिर्फ़ चुनना है, लिखना कुछ नहीं। इससे हमें पता चलेगा कौन इस्तेमाल कर रहा है और क्या सुधारना है।",
 fb_q1:"1. आप कौन हैं?",fb_q2:"2. कौनसा कैलकुलेटर इस्तेमाल किया?",fb_q3:"3. हिसाब काम का लगा?",fb_q4:"4. दाम/मात्रा बाज़ार से कितनी मिली?",fb_q5:"5. अगर आप ठेकेदार/मिस्त्री हैं, तो यह ग्राहक के लिए कैसे फ़ायदेमंद है?",fb_q6:"6. अगला कैलकुलेटर कौनसा चाहिए?",fb_q7:"7. क्या आप यह साइट किसी को भेजेंगे?",
 fb_choose:"चुनें…",fb_choose_contractor:"चुनें… (सिर्फ़ ठेकेदार/मिस्त्री)",
 fb_homeowner:"घर मालिक",fb_contractor:"ठेकेदार",fb_mistri:"मिस्त्री",fb_student:"विद्यार्थी",fb_other:"अन्य",
 fb_tiles:"टाइल्स",fb_paint:"पेंट",fb_cement:"सीमेंट",fb_bricks:"ईंट",fb_steel:"सरिया",fb_housecost:"घर का खर्च",fb_none:"अभी कोई नहीं",
 fb_useful_yes:"हाँ, बहुत काम का",fb_useful_some:"थोड़ा काम का",fb_no:"नहीं",
 fb_acc_exact:"बिल्कुल सही",fb_acc_close:"थोड़ा ऊपर-नीचे",fb_acc_far:"बहुत फ़र्क था",fb_acc_dunno:"पता नहीं",
 fb_ben1:"ग्राहक को साफ़ हिसाब दिखा सकता हूँ",fb_ben2:"सामान का हिसाब जल्दी होता है",fb_ben3:"कोटेशन पर भरोसा बढ़ता है",fb_ben4:"अभी फ़ायदा नहीं दिखा",
 fb_next_stair:"सीढ़ी",fb_next_marble:"संगमरमर / ग्रेनाइट",fb_next_ceiling:"फ़ॉल्स सीलिंग",fb_next_putty:"पुट्टी / POP",fb_next_doors:"दरवाज़े और खिड़कियाँ",fb_next_tank:"पानी की टंकी",
 fb_yes:"हाँ",fb_maybe:"शायद",fb_submit:"राय भेजें ✓",
 fb_deeplink:"डीप लिंक: gharhisab.space/#feedback — यह लिंक किसी को भी भेज सकते हैं।",
 fb_received:"राय मिल गई, धन्यवाद ✓",fb_whatsapp:"राय तैयार है — WhatsApp पर भेजने के लिए बटन दबाएँ।",fb_thanks:"धन्यवाद ✓",
 about_t:"हमारे बारे में",about_p:'GharHisab को अहमदाबाद, गुजरात के <b>रिशित त्रिवेदी</b> ने बनाया है और वही इसके मालिक हैं — कोई बेनामी वेबसाइट नहीं। यह भारतीय परिवारों के लिए घर बनाने का हिसाब आसान भाषा में, बदले जा सकने वाले स्थानीय दामों के साथ समझाता है। <a href="/about/" style="color:var(--blue);font-weight:800">मालिक से मिलो →</a>',
 privacy_t:"गोपनीयता",privacy_p:"हिसाब आपके ब्राउज़र में चलता है। सेव किया हिसाब आपके डिवाइस पर रहता है, जब तक आप उसे भेजना न चाहें। बाद में विज्ञापन आए तो यह पेज कुकीज़ और विकल्प साफ़ समझाएगा।",
 contact_t:"संपर्क",contact_p:'सवाल, सुधार या नए कैलकुलेटर की माँग? हमें <a href="mailto:contact@gharhisab.space" style="color:var(--blue);font-weight:800">contact@gharhisab.space</a> पर ईमेल करो या ऊपर राय वाला बटन इस्तेमाल करो।',
 footer_tag:"योजना के लिए हिसाब, इंजीनियरिंग सलाह नहीं।",footer_tag2:"घर बनाने का हिसाब, बिना झंझट।",footer_contact:"संपर्क:",
 copied:"हिसाब कॉपी हो गया ✓",copy_fail:"इस ब्राउज़र में कॉपी उपलब्ध नहीं",saved:"हिसाब इस डिवाइस पर सेव हो गया ✓",
 calc_tiles:"टाइल्स",calc_paint:"पेंट",calc_cement:"सीमेंट",calc_bricks:"ईंट",calc_steel:"सरिया",calc_house:"घर का खर्च",
 title_tiles:"टाइल कैलकुलेटर",hint_tiles:"आपके फ़र्श या दीवार के लिए कितनी टाइल्स और बॉक्स लगेंगे?",
 title_paint:"पेंट कैलकुलेटर",hint_paint:"कमरे की दीवारों को रंगने के लिए कितने लीटर पेंट लगेगा?",
 title_cement:"सीमेंट और कंक्रीट कैलकुलेटर",hint_cement:"स्लैब या फ़र्श के लिए सीमेंट की बोरी, रेत और गिट्टी।",
 title_brick:"ईंट की दीवार कैलकुलेटर",hint_brick:"आपकी दीवार के लिए कितनी ईंटें लगेंगी?",
 title_steel:"सरिया कैलकुलेटर",hint_steel:"स्लैब/बने हुए क्षेत्र के लिए सरिये का तुरंत हिसाब।",
 title_house:"घर बनाने का खर्च",hint_house:"घर बनाने के लिए असली बजट की रेंज।",
 f_city:"आपका शहर — दाम वहीं का लगेगा",f_tilesize:"टाइल का साइज़ चुनो",f_room_length:"कमरे की लंबाई",f_room_width:"कमरे की चौड़ाई",
 f_tile_width_in:"टाइल की चौड़ाई (इंच)",f_tile_height_in:"टाइल की ऊँचाई (इंच)",f_per_box:"एक बॉक्स में टाइल्स",
 f_price_box_city:"एक बॉक्स का दाम (₹) — शहर के दाम से भरा है, बदल सकते हो",f_wastage:"वेस्टेज",
 f_wall_height:"दीवार की ऊँचाई",f_deduct:"दरवाज़े/खिड़कियों का क्षेत्र (वर्ग फुट)",f_coats:"कोट (परत)",f_coverage:"एक लीटर/कोट का कवरेज (वर्ग फुट)",f_paint_price:"एक लीटर पेंट का दाम (₹)",
 f_length:"लंबाई",f_width:"चौड़ाई",f_thickness:"मोटाई",f_grade:"कंक्रीट ग्रेड",f_cement_price:"एक बोरी सीमेंट का दाम (₹)",
 f_wall_length:"दीवार की लंबाई",f_wall_thickness:"दीवार की मोटाई",f_brick_price:"एक ईंट का दाम (₹)",
 f_builtup:"बना हुआ क्षेत्र",f_steel_rate:"प्रति वर्ग फुट सरिया",f_steel_price:"एक किलो सरिये का दाम (₹)",
 f_floor_area:"एक मंज़िल का क्षेत्र",f_finish:"फिनिश का स्तर",f_floors:"मंज़िलें",
 opt_half_brick:"4.5 इंच (आधी ईंट)",opt_full_brick:"9 इंच (पूरी ईंट)",
 opt_basic:"साधारण · ₹1,650/वर्ग फुट",opt_standard:"मानक · ₹1,950/वर्ग फुट",opt_premium:"प्रीमियम · ₹2,450/वर्ग फुट",
 unit_ft:"फुट",unit_inch:"इंच",unit_sqft:"वर्ग फुट",unit_kg:"किलो",
 boxes:"बॉक्स",tiles_word:"टाइल्स",litres:"लीटर",bags:"बोरी",bricks_word:"ईंटें",tonnes:"टन",lakh:"लाख",crore:"करोड़",floors_word:"मंज़िल",
 res_tiles_label:"{tiles} टाइल्स, {area} वर्ग फुट के लिए ({waste}% वेस्टेज सहित)। संदर्भ: {l} फुट लंबाई = {tw} फुट की {alongL} टाइल्स, {w} फुट चौड़ाई = {alongW} टाइल्स — लेआउट लगभग {alongL} × {alongW} टाइल्स।",
 res_paint_label:"{wall} वर्ग फुट दीवार के लिए, {coats} कोट",res_cement_label:"सीमेंट, {vol} घन फुट कंक्रीट के लिए",
 res_brick_label:"{l} × {h} फुट की दीवार के लिए ({t} इंच)",res_steel_label:"{kg} किलो सरिया, {area} वर्ग फुट के लिए",
 res_house_label:"लगभग {low} – {high}, {built} वर्ग फुट के लिए ({floors} मंज़िल × {area} वर्ग फुट)",
 stat_area_cover:"कवर करने का क्षेत्र",stat_layout:"टाइल्स लेआउट (लंबाई × चौड़ाई)",stat_tiles_needed:"वेस्टेज सहित टाइल्स",stat_cost:"अंदाज़न खर्च",stat_cost_sqft:"प्रति वर्ग फुट खर्च",
 stat_paintable:"रंगने योग्य दीवार",stat_exact:"सटीक ज़रूरत",stat_sand:"रेत",stat_agg:"गिट्टी",stat_cement_cost:"सीमेंट का खर्च",stat_concrete_vol:"कंक्रीट की मात्रा",
 stat_wall_area:"दीवार का क्षेत्र",stat_wall_vol:"दीवार की मात्रा",stat_bricks_sqft:"प्रति वर्ग फुट ईंटें",
 stat_total_steel:"कुल सरिया",stat_assumption:"मान्यता",stat_builtup:"कुल बना हुआ क्षेत्र",stat_rate_used:"इस्तेमाल किया दाम",
 stat_structure:"ढाँचा (~38%)",stat_finishing:"फिनिशिंग (~42%)",stat_services:"सेवाएँ और अन्य (~20%)",
 bar_room:"कमरे का साइज़",bar_paint:"पेंट की मात्रा",bar_cement:"सीमेंट की मात्रा",bar_brick:"ईंटों की मात्रा",bar_steel:"सरिये की मात्रा",bar_house:"घर का साइज़",
 prev_concrete:"{vol} घन फुट कंक्रीट",prev_wall:"{area} वर्ग फुट दीवार",prev_steel:"{kg} किलो सरिया",prev_house:"{floors} मंज़िल · कुल {built} वर्ग फुट",
 size_1x1:"1 × 1 फुट (फ़र्श/दीवार)",size_16:"16 × 16 इंच (दीवार/बाथरूम)",size_2x2:"2 × 2 फुट (सबसे आम फ़र्श)",size_2x4:"2 × 4 फुट (बड़ा फ़र्श)",size_32:"32 × 32 इंच (प्रीमियम फ़र्श)",
 city_rate_title:"{city} में इस साइज़ का आम दाम (अंदाज़): {low}–{high} प्रति वर्ग फुट",
 city_rate_note:"एक बॉक्स ({perBox} टाइल्स, ~{cover} वर्ग फुट) लगभग {boxLow}–{boxHigh} का पड़ता है। ऊपर दाम में बीच वाला दाम ({boxMid}) भरा है — दुकान का पक्का दाम मिले तो बदल दो।",
 city_rate_note2:"एक बॉक्स ({perBox} टाइल्स, ~{cover} वर्ग फुट) लगभग {boxLow}–{boxHigh} का पड़ता है। दाम में बीच वाला दाम ({boxMid}) भरा है।",
 shops_title:"पास की दुकानें — सस्ते से महंगे (अंदाज़)",
 shops_note:"दुकानें अपना पक्का दाम ऑनलाइन नहीं डालतीं, इसलिए यह सिर्फ़ अंदाज़ है। नक्शे पर दुकान देखो, कॉल करके या जाकर पक्का दाम पक्का करो।",
 tier_budget:"💰 बजट दुकान (अंदाज़)",tier_medium:"🏪 मध्यम दुकान (अंदाज़)",tier_premium:"✨ प्रीमियम शोरूम (अंदाज़)",
 per_box:"प्रति बॉक्स",based_on_city:"{city} के दाम पर आधारित अंदाज़।",map_shops:"नक्शे पर दुकानें देखो →",
 near_me:"📍 मेरी जगह के पास की दुकानें",loc_note:"जगह सिर्फ़ नक्शा खोलने के लिए इस्तेमाल होती है, हम सेव नहीं करते।",
 loc_getting:"जगह ले रहे हैं…",loc_fail:"जगह नहीं मिली — शहर की दुकानें खोल रहे हैं",
 // tiles page
 tp_pill:"मुफ़्त कैलकुलेटर · फ़र्श और दीवार",tp_h1:'टाइल्स कितनी लगेंगी?<br><span class="grad">बॉक्स तक का हिसाब।</span>',
 tp_sub:"कमरे का साइज़ और टाइल का साइज़ डालो — वेस्टेज जोड़कर बता देंगे कितनी टाइल्स और कितने बॉक्स खरीदने हैं, ताकि काम बीच में न रुके और extra पैसा भी न लगे।",
 tp_h2:"तुरंत टाइल्स हिसाब",tp_hint:"शहर और टाइल साइज़ चुनो — दाम अपने आप भर जाएगा। फिर कमरे का साइज़ डालो।",
 tp_city:"आपका शहर",tp_size:"टाइल का साइज़",tp_rl:"कमरे की लंबाई (फुट)",tp_rw:"कमरे की चौड़ाई (फुट)",
 tp_tw:"टाइल की चौड़ाई (इंच)",tp_th:"टाइल की ऊँचाई (इंच)",tp_pb:"एक बॉक्स में टाइल्स",tp_ws:"वेस्टेज (%)",
 tp_pr:"एक बॉक्स का दाम (₹) — शहर के दाम से भरा, बदल सकते हो",
 tp_note:"दाम शहर के आम बाज़ार का अंदाज़ है, पक्का दाम नहीं। दुकान का दाम मिले तो ऊपर बदल दो, हिसाब तुरंत बदल जाएगा।",
 tp_full:"पूरा कैलकुलेटर खोलो →",tp_disclaimer:"योजना के लिए हिसाब है, अंतिम ऑर्डर से पहले मिस्त्री/ठेकेदार से नाप पक्का करो।",
 tp_result:"{tiles} टाइल्स, {area} वर्ग फुट के लिए ({ws}% वेस्टेज सहित) · {city} के दाम पर लगभग {cost}",
 // visualizer
 vz_pill:"नई सुविधा · फ़ोटो पर आज़माओ",vz_h1:'फ़ोटो पर टाइल्स लगाकर देखो,<br><span class="grad">खरीदने से पहले।</span>',
 vz_sub:"अपने कमरे की फ़ोटो लो या अपलोड करो, टाइल का डिज़ाइन चुनो — फ़र्श पर वही टाइल बिछी हुई दिखेगी। साथ में हिसाब भी मिलेगा: कितनी टाइल्स, कितने बॉक्स, कितना खर्च। फ़ोटो आपके फ़ोन पर ही रहती है, कहीं अपलोड नहीं होती।",
 vz_h2:"सिर्फ़ 3 स्टेप हैं 👇",vz_hint:"एक-एक करके करो, बाकी हिसाब खुद हो जाएगा।",
 vz_step1:"स्टेप 1 — अपने कमरे की फ़ोटो लगाओ 📸",vz_nophoto:"फ़ोटो नहीं है? कोई बात नहीं, सैंपल कमरे पर ही आज़माओ।",
 vz_step2:"स्टेप 2 — टाइल का रंग चुनो 🎨",vz_step3:"स्टेप 3 — कमरा कितना बड़ा है? 🏠",
 vz_small:"छोटा कमरा",vz_medium:"मध्यम कमरा",vz_big:"बड़ा कमरा",vz_exact:"नाप पता है तो नीचे सटीक भी डाल सकते हो।",
 vz_l:"कमरे की लंबाई (फुट)",vz_w:"कमरे की चौड़ाई (फुट)",
 vz_measure_summary:"फ़ोटो से नापना है? (वैकल्पिक)",
 vz_measure_hint:"फ़ोटो में दरवाज़ा दिख रहा है? दरवाज़े की चौड़ाई आमतौर पर 3 फुट होती है। पहले दरवाज़े के दोनों किनारों पर टैप करो, फिर कमरे के किनारों पर — नाप खुद निकल आएगा।",
 vz_m1:"1. दरवाज़ा नापो",vz_m2:"2. लंबाई नापो",vz_m3:"3. चौड़ाई नापो",vz_ref:"दरवाज़े की चौड़ाई (फुट)",
 vz_measure_status:"बटन दबाओ, फिर दाईं ओर वाली फ़ोटो पर दो जगह टैप करो।",
 vz_detail_summary:"टाइल की जानकारी बदलनी है? (वैकल्पिक)",
 vz_tsize:"टाइल का साइज़ — एक तरफ़ (इंच), आमतौर पर 24",vz_perbox:"एक बॉक्स में कितनी टाइल्स",vz_price:"एक बॉक्स का दाम (₹)",
 vz_preview:"झलक",vz_download:"फ़ोटो डाउनलोड करो",vz_calc_link:"टाइल्स कैलकुलेटर →",
 vz_note:"झलक अंदाज़ है — असली रंग और चमक दुकान पर सैंपल देखकर ही तय करो। हिसाब में 10% वेस्टेज जोड़ा गया है।",
 vz_result:"{tiles} टाइल्स, {area} वर्ग फुट के लिए (लेआउट लगभग {cols} × {rows} टाइल्स, 10% वेस्टेज सहित) · लगभग {cost}",
 style_marble:"सफ़ेद संगमरमर लुक",style_wood:"लकड़ी जैसा",style_grey:"ग्रे पत्थर",style_beige:"बेज सादा",style_pattern:"नीला पैटर्न",style_black:"काला ग्रेनाइट",
 vz_ref_set:"संदर्भ तय हो गया ✓ अब स्टेप 2: लंबाई नापो चुनो और कमरे की लंबाई के दोनों किनारों पर टैप करो।",
 vz_ref_first:"पहले स्टेप 1 में संदर्भ नापो, तभी फ़ोटो से फुट निकलेगा।",
 vz_len_done:"अंदाज़न लंबाई: {ft} फुट ✓ अब स्टेप 3: चौड़ाई नापो।",
 vz_wid_done:"अंदाज़न चौड़ाई: {ft} फुट ✓ नाप मिल गया — नीचे टाइल्स का हिसाब बदल गया है। यह अंदाज़ है, अंतिम ऑर्डर से पहले टेप से पक्का करो।",
 vz_tap_ref:"फ़ोटो पर संदर्भ के दोनों किनारों पर टैप करो (जैसे दरवाज़े के बाएँ-दाएँ किनारे)।",
 vz_tap_len:"फ़ोटो पर कमरे की लंबाई के दोनों किनारों पर टैप करो।",vz_tap_wid:"फ़ोटो पर कमरे की चौड़ाई के दोनों किनारों पर टैप करो।"
},
gu:{
 nav_calculators:"કેલ્ક્યુલેટર",nav_guides:"માર્ગદર્શિકા",nav_faq:"સવાલ-જવાબ",nav_about:"અમારા વિશે",nav_feedback:"અભિપ્રાય આપો",nav_privacy:"ગોપનીયતા",nav_contact:"સંપર્ક",nav_calculate:"મફત હિસાબ કરો",nav_home:"હોમ",
 hero_pill:"પ્રી-લોન્ચ · ભારતીય ઘરો માટે બનાવેલું",hero_h1:'ઘર બનાવવાનો હિસાબ,<br><span class="grad">ઝંઝટ વગર.</span>',
 hero_sub:"ટાઇલ્સ, રંગ, સિમેન્ટ, ઈંટ, સળિયા કે આખા ઘરનો ખર્ચ — સ્લાઇડર ફેરવો, થોડી સેકન્ડમાં ચોખ્ખો હિસાબ મેળવો, અને મિસ્ત્રી કે પરિવારને WhatsApp પર મોકલો.",
 hero_start:"હિસાબ શરૂ કરો ↓",hero_share:"WhatsApp પર મોકલો",
 trust_nosignup:"✓ સાઇન-અપ નહીં",trust_phone:"✓ દરેક ફોન પર ચાલે છે",trust_edit:"✓ ભાવ બદલી શકો છો",trust_free:"✓ થોડા સમય માટે મફત",
 who_label:"હું કોણ છું?",who_note:"આ કહેવાથી અમને સમજાય છે કે સાઇટ કોના કામ આવે છે — ઘરમાલિક માટે સાચું બજેટ, અને કોન્ટ્રાક્ટર માટે ગ્રાહકને ચોખ્ખો હિસાબ બતાવવો સહેલો બને છે.",
 ut_homeowner:"🏠 ઘરમાલિક",ut_contractor:"👷 કોન્ટ્રાક્ટર",ut_mistri:"🧱 મિસ્ત્રી",ut_student:"🎓 વિદ્યાર્થી / અન્ય",
 tip_rates:"ટિપ: ભાવ શહેર અને બ્રાન્ડ પ્રમાણે બદલાય છે. તમારા વિસ્તારના બજાર પ્રમાણે ભાવ બદલીને હિસાબ વધુ ચોક્કસ બનાવો.",
 your_estimate:"તમારો હિસાબ",wa_estimate:"WhatsApp પર હિસાબ",copy:"કૉપી કરો",save_estimate:"હિસાબ સેવ કરો",
 disclaimer_calc:"આ યોજના બનાવવા માટેનો હિસાબ છે, માળખાની ડિઝાઇન નથી. સામાન ખરીદતા પહેલાં કોન્ટ્રાક્ટર/એન્જિનિયર પાસે જથ્થો પાકો કરો.",
 guides_pill:"સરળ માર્ગદર્શિકા",guides_title:"સામાન ખરીદતા પહેલાં જાણો",guides_lead:"સૌથી વધુ પૈસા ખોટા જથ્થામાં બગડે છે, ખોટી બ્રાન્ડમાં નહીં. આ સરળ નિયમો દરેક ક્વોટેશન ચકાસવામાં મદદ કરશે.",
 card_wastage_t:"હંમેશા વેસ્ટેજ ઉમેરો",card_wastage_p:"ટાઇલ્સ તૂટે છે, રંગ ઢોળાય છે, ઈંટો ચટકે છે. ટાઇલ્સ અને ઈંટોમાં 5–10% વધારે રાખો, ખાસ કરીને પછી એ જ બેચ ન મળે ત્યારે.",
 card_paint_t:"રંગનું કવરેજ બદલાય છે",card_paint_p:"એક લિટર સામાન્ય રીતે લીસી દીવાલ પર એક કોટમાં લગભગ 90–110 ચોરસ ફૂટ કવર કરે છે. ખરબચડી કે તાજા પ્લાસ્ટરવાળી દીવાલ વધુ રંગ પીવે છે, એટલે પ્રાઇમર જરૂરી છે.",
 card_cost_t:"દર ચોરસ ફૂટ ખર્ચ એક રેન્જ છે",card_cost_p:"ફિનિશિંગની પસંદગી — ફર્શ, ફિટિંગ, લાકડાનું કામ — છેલ્લું બિલ સિમેન્ટ કરતાં વધુ બદલે છે. ક્વોટેશનની સરખામણી કુલ રકમથી નહીં, વસ્તુ-દર-વસ્તુ કરો.",
 allguides_pill:"માર્ગદર્શિકા અને કેલ્ક્યુલેટર",allguides_title:"દરેક કામનો હિસાબ, અલગ પેજ પર",allguides_lead:"કેલ્ક્યુલેટર સાથે આખી માર્ગદર્શિકા — ફોર્મ્યુલા, ઉદાહરણ અને ભાવ, સરળ ભાષામાં.",
 guide_quick:"માર્ગદર્શિકા + તરત હિસાબ →",guide_visualizer:"ફોટા પર ટાઇલ્સ લગાવીને જુઓ →",
 faq_title:"સામાન્ય સવાલો",
 faq1_q:"12 × 10 ફૂટના રૂમમાં કેટલી ટાઇલ્સ જોઈશે?",faq1_a:"ફર્શ 120 ચોરસ ફૂટ છે. 2 × 2 ફૂટની ટાઇલ (4 ચોરસ ફૂટ)થી વેસ્ટેજ વગર 30 ટાઇલ્સ જોઈશે, એટલે લગભગ 33 ટાઇલ્સ કે એટલા બોક્સ ખરીદો. ઉપર ટાઇલ કેલ્ક્યુલેટરમાં તમારી ટાઇલનું ચોક્કસ માપ નાખીને જુઓ.",
 faq2_q:"કોંક્રિટ માટે કેટલું સિમેન્ટ જોઈએ?",faq2_a:"આ મિક્સ ગ્રેડ અને જથ્થા પર આધાર રાખે છે. સિમેન્ટ કેલ્ક્યુલેટર તમારા સ્લેબના માપને બોરી, રેતી અને કપચીમાં બદલી આપે છે.",
 faq3_q:"શું આ હિસાબ સામાન મંગાવવા માટે પૂરતો સાચો છે?",faq3_a:"બજેટ બનાવવા અને ક્વોટેશન ચકાસવા માટે સારો છે. છેલ્લા ઓર્ડર માટે સ્થળ પર માપ, બારણાં-બારીની કપાત અને પ્રોડક્ટનું કવરેજ કોન્ટ્રાક્ટર પાસે પાકું કરો.",
 faq4_q:"શું GharHisab મફત છે?",faq4_a:"હા — પ્રી-લોન્ચ દરમિયાન થોડા સમય માટે કેલ્ક્યુલેટર મફત છે, સાઇન-અપ વગર. પછી કેટલીક સુવિધાઓ પેઇડ કે જાહેરાત-સમર્થિત થઈ શકે છે, અને કોઈપણ ફેરફાર પહેલાં ચોખ્ખો કહેવાશે.",
 fb_pill:"અભિપ્રાય આપો",fb_title:"2 મિનિટનો અભિપ્રાય — સાઇટને વધુ સારી બનાવીએ.",fb_lead:"ફક્ત પસંદ કરવાનું છે, લખવાનું કંઈ નહીં. એથી અમને ખબર પડશે કોણ વાપરે છે અને શું સુધારવું છે.",
 fb_q1:"1. તમે કોણ છો?",fb_q2:"2. કયું કેલ્ક્યુલેટર વાપર્યું?",fb_q3:"3. હિસાબ કામનો લાગ્યો?",fb_q4:"4. ભાવ/જથ્થો બજારથી કેટલો મળ્યો?",fb_q5:"5. જો તમે કોન્ટ્રાક્ટર/મિસ્ત્રી છો, તો આ ગ્રાહક માટે કેવી રીતે ફાયદાકારક છે?",fb_q6:"6. આગળનું કેલ્ક્યુલેટર કયું જોઈએ છે?",fb_q7:"7. શું તમે આ સાઇટ કોઈને મોકલશો?",
 fb_choose:"પસંદ કરો…",fb_choose_contractor:"પસંદ કરો… (ફક્ત કોન્ટ્રાક્ટર/મિસ્ત્રી)",
 fb_homeowner:"ઘરમાલિક",fb_contractor:"કોન્ટ્રાક્ટર",fb_mistri:"મિસ્ત્રી",fb_student:"વિદ્યાર્થી",fb_other:"અન્ય",
 fb_tiles:"ટાઇલ્સ",fb_paint:"રંગ",fb_cement:"સિમેન્ટ",fb_bricks:"ઈંટ",fb_steel:"સળિયા",fb_housecost:"ઘરનો ખર્ચ",fb_none:"હજુ કોઈ નહીં",
 fb_useful_yes:"હા, બહુ કામનો",fb_useful_some:"થોડો કામનો",fb_no:"ના",
 fb_acc_exact:"બિલકુલ સાચો",fb_acc_close:"થોડો ઉપર-નીચે",fb_acc_far:"બહુ ફેર હતો",fb_acc_dunno:"ખબર નથી",
 fb_ben1:"ગ્રાહકને ચોખ્ખો હિસાબ બતાવી શકું છું",fb_ben2:"સામાનનો હિસાબ જલ્દી થાય છે",fb_ben3:"ક્વોટેશન પર ભરોસો વધે છે",fb_ben4:"હજુ ફાયદો નથી દેખાયો",
 fb_next_stair:"દાદર",fb_next_marble:"આરસ / ગ્રેનાઇટ",fb_next_ceiling:"ફોલ્સ સીલિંગ",fb_next_putty:"પુટ્ટી / POP",fb_next_doors:"બારણાં અને બારીઓ",fb_next_tank:"પાણીની ટાંકી",
 fb_yes:"હા",fb_maybe:"કદાચ",fb_submit:"અભિપ્રાય મોકલો ✓",
 fb_deeplink:"ડીપ લિંક: gharhisab.space/#feedback — આ લિંક કોઈને પણ મોકલી શકો છો.",
 fb_received:"અભિપ્રાય મળી ગયો, આભાર ✓",fb_whatsapp:"અભિપ્રાય તૈયાર છે — WhatsApp પર મોકલવા બટન દબાવો.",fb_thanks:"આભાર ✓",
 about_t:"અમારા વિશે",about_p:'GharHisab અમદાવાદ, ગુજરાતના <b>રિશિત ત્રિવેદી</b>એ બનાવ્યું છે અને એ જ તેના માલિક છે — કોઈ બેનામી વેબસાઇટ નહીં. આ ભારતીય પરિવારો માટે ઘર બનાવવાનો હિસાબ સરળ ભાષામાં, બદલી શકાય એવા સ્થાનિક ભાવ સાથે સમજાવે છે. <a href="/about/" style="color:var(--blue);font-weight:800">માલિકને મળો →</a>',
 privacy_t:"ગોપનીયતા",privacy_p:"હિસાબ તમારા બ્રાઉઝરમાં ચાલે છે. સેવ કરેલો હિસાબ તમારા ડિવાઇસ પર રહે છે, જ્યાં સુધી તમે તેને મોકલવા ન માંગો. પછી જાહેરાત આવે તો આ પેજ કૂકીઝ અને વિકલ્પો ચોખ્ખા સમજાવશે.",
 contact_t:"સંપર્ક",contact_p:'સવાલ, સુધારો કે નવા કેલ્ક્યુલેટરની માંગ? અમને <a href="mailto:contact@gharhisab.space" style="color:var(--blue);font-weight:800">contact@gharhisab.space</a> પર ઇમેઇલ કરો કે ઉપર અભિપ્રાયનું બટન વાપરો.',
 footer_tag:"યોજના માટે હિસાબ, એન્જિનિયરિંગ સલાહ નહીં.",footer_tag2:"ઘર બનાવવાનો હિસાબ, ઝંઝટ વગર.",footer_contact:"સંપર્ક:",
 copied:"હિસાબ કૉપી થઈ ગયો ✓",copy_fail:"આ બ્રાઉઝરમાં કૉપી મળતી નથી",saved:"હિસાબ આ ડિવાઇસ પર સેવ થઈ ગયો ✓",
 calc_tiles:"ટાઇલ્સ",calc_paint:"રંગ",calc_cement:"સિમેન્ટ",calc_bricks:"ઈંટ",calc_steel:"સળિયા",calc_house:"ઘરનો ખર્ચ",
 title_tiles:"ટાઇલ કેલ્ક્યુલેટર",hint_tiles:"તમારા ફર્શ કે દીવાલ માટે કેટલી ટાઇલ્સ અને બોક્સ જોઈશે?",
 title_paint:"રંગ કેલ્ક્યુલેટર",hint_paint:"રૂમની દીવાલો રંગવા કેટલા લિટર રંગ જોઈશે?",
 title_cement:"સિમેન્ટ અને કોંક્રિટ કેલ્ક્યુલેટર",hint_cement:"સ્લેબ કે ફર્શ માટે સિમેન્ટની બોરી, રેતી અને કપચી.",
 title_brick:"ઈંટની દીવાલ કેલ્ક્યુલેટર",hint_brick:"તમારી દીવાલ માટે કેટલી ઈંટો જોઈશે?",
 title_steel:"સળિયા કેલ્ક્યુલેટર",hint_steel:"સ્લેબ/બનેલા વિસ્તાર માટે સળિયાનો તરત હિસાબ.",
 title_house:"ઘર બનાવવાનો ખર્ચ",hint_house:"ઘર બનાવવા માટે સાચા બજેટની રેન્જ.",
 f_city:"તમારું શહેર — ભાવ ત્યાંનો લાગશે",f_tilesize:"ટાઇલનું માપ પસંદ કરો",f_room_length:"રૂમની લંબાઈ",f_room_width:"રૂમની પહોળાઈ",
 f_tile_width_in:"ટાઇલની પહોળાઈ (ઇંચ)",f_tile_height_in:"ટાઇલની ઊંચાઈ (ઇંચ)",f_per_box:"એક બોક્સમાં ટાઇલ્સ",
 f_price_box_city:"એક બોક્સનો ભાવ (₹) — શહેરના ભાવથી ભરેલો છે, બદલી શકો છો",f_wastage:"વેસ્ટેજ",
 f_wall_height:"દીવાલની ઊંચાઈ",f_deduct:"બારણાં/બારીઓનો વિસ્તાર (ચોરસ ફૂટ)",f_coats:"કોટ (પડ)",f_coverage:"એક લિટર/કોટનું કવરેજ (ચોરસ ફૂટ)",f_paint_price:"એક લિટર રંગનો ભાવ (₹)",
 f_length:"લંબાઈ",f_width:"પહોળાઈ",f_thickness:"જાડાઈ",f_grade:"કોંક્રિટ ગ્રેડ",f_cement_price:"એક બોરી સિમેન્ટનો ભાવ (₹)",
 f_wall_length:"દીવાલની લંબાઈ",f_wall_thickness:"દીવાલની જાડાઈ",f_brick_price:"એક ઈંટનો ભાવ (₹)",
 f_builtup:"બનેલો વિસ્તાર",f_steel_rate:"દર ચોરસ ફૂટ સળિયા",f_steel_price:"એક કિલો સળિયાનો ભાવ (₹)",
 f_floor_area:"એક માળનો વિસ્તાર",f_finish:"ફિનિશનું સ્તર",f_floors:"માળ",
 opt_half_brick:"4.5 ઇંચ (અડધી ઈંટ)",opt_full_brick:"9 ઇંચ (આખી ઈંટ)",
 opt_basic:"સાધારણ · ₹1,650/ચોરસ ફૂટ",opt_standard:"માનક · ₹1,950/ચોરસ ફૂટ",opt_premium:"પ્રીમિયમ · ₹2,450/ચોરસ ફૂટ",
 unit_ft:"ફૂટ",unit_inch:"ઇંચ",unit_sqft:"ચોરસ ફૂટ",unit_kg:"કિલો",
 boxes:"બોક્સ",tiles_word:"ટાઇલ્સ",litres:"લિટર",bags:"બોરી",bricks_word:"ઈંટો",tonnes:"ટન",lakh:"લાખ",crore:"કરોડ",floors_word:"માળ",
 res_tiles_label:"{tiles} ટાઇલ્સ, {area} ચોરસ ફૂટ માટે ({waste}% વેસ્ટેજ સાથે). સંદર્ભ: {l} ફૂટ લંબાઈ = {tw} ફૂટની {alongL} ટાઇલ્સ, {w} ફૂટ પહોળાઈ = {alongW} ટાઇલ્સ — લેઆઉટ લગભગ {alongL} × {alongW} ટાઇલ્સ.",
 res_paint_label:"{wall} ચોરસ ફૂટ દીવાલ માટે, {coats} કોટ",res_cement_label:"સિમેન્ટ, {vol} ઘન ફૂટ કોંક્રિટ માટે",
 res_brick_label:"{l} × {h} ફૂટની દીવાલ માટે ({t} ઇંચ)",res_steel_label:"{kg} કિલો સળિયા, {area} ચોરસ ફૂટ માટે",
 res_house_label:"લગભગ {low} – {high}, {built} ચોરસ ફૂટ માટે ({floors} માળ × {area} ચોરસ ફૂટ)",
 stat_area_cover:"કવર કરવાનો વિસ્તાર",stat_layout:"ટાઇલ્સ લેઆઉટ (લંબાઈ × પહોળાઈ)",stat_tiles_needed:"વેસ્ટેજ સાથે ટાઇલ્સ",stat_cost:"અંદાજિત ખર્ચ",stat_cost_sqft:"દર ચોરસ ફૂટ ખર્ચ",
 stat_paintable:"રંગી શકાય એવી દીવાલ",stat_exact:"ચોક્કસ જરૂરિયાત",stat_sand:"રેતી",stat_agg:"કપચી",stat_cement_cost:"સિમેન્ટનો ખર્ચ",stat_concrete_vol:"કોંક્રિટનો જથ્થો",
 stat_wall_area:"દીવાલનો વિસ્તાર",stat_wall_vol:"દીવાલનો જથ્થો",stat_bricks_sqft:"દર ચોરસ ફૂટ ઈંટો",
 stat_total_steel:"કુલ સળિયા",stat_assumption:"ધારણા",stat_builtup:"કુલ બનેલો વિસ્તાર",stat_rate_used:"વાપરેલો ભાવ",
 stat_structure:"માળખું (~38%)",stat_finishing:"ફિનિશિંગ (~42%)",stat_services:"સેવાઓ અને અન્ય (~20%)",
 bar_room:"રૂમનું માપ",bar_paint:"રંગનો જથ્થો",bar_cement:"સિમેન્ટનો જથ્થો",bar_brick:"ઈંટોનો જથ્થો",bar_steel:"સળિયાનો જથ્થો",bar_house:"ઘરનું માપ",
 prev_concrete:"{vol} ઘન ફૂટ કોંક્રિટ",prev_wall:"{area} ચોરસ ફૂટ દીવાલ",prev_steel:"{kg} કિલો સળિયા",prev_house:"{floors} માળ · કુલ {built} ચોરસ ફૂટ",
 size_1x1:"1 × 1 ફૂટ (ફર્શ/દીવાલ)",size_16:"16 × 16 ઇંચ (દીવાલ/બાથરૂમ)",size_2x2:"2 × 2 ફૂટ (સૌથી સામાન્ય ફર્શ)",size_2x4:"2 × 4 ફૂટ (મોટો ફર્શ)",size_32:"32 × 32 ઇંચ (પ્રીમિયમ ફર્શ)",
 city_rate_title:"{city}માં આ માપનો સામાન્ય ભાવ (અંદાજ): {low}–{high} દર ચોરસ ફૂટ",
 city_rate_note:"એક બોક્સ ({perBox} ટાઇલ્સ, ~{cover} ચોરસ ફૂટ) લગભગ {boxLow}–{boxHigh}નું પડે છે. ઉપર ભાવમાં વચ્ચેનો ભાવ ({boxMid}) ભરેલો છે — દુકાનનો પાકો ભાવ મળે તો બદલો.",
 city_rate_note2:"એક બોક્સ ({perBox} ટાઇલ્સ, ~{cover} ચોરસ ફૂટ) લગભગ {boxLow}–{boxHigh}નું પડે છે. ભાવમાં વચ્ચેનો ભાવ ({boxMid}) ભરેલો છે.",
 shops_title:"નજીકની દુકાનો — સસ્તાથી મોંઘા (અંદાજ)",
 shops_note:"દુકાનો પોતાનો પાકો ભાવ ઓનલાઇન નથી નાખતી, એટલે આ ફક્ત અંદાજ છે. નકશા પર દુકાન જુઓ, ફોન કરીને કે જઈને પાકો ભાવ પાકો કરો.",
 tier_budget:"💰 બજેટ દુકાન (અંદાજ)",tier_medium:"🏪 મધ્યમ દુકાન (અંદાજ)",tier_premium:"✨ પ્રીમિયમ શોરૂમ (અંદાજ)",
 per_box:"દર બોક્સ",based_on_city:"{city}ના ભાવ પર આધારિત અંદાજ.",map_shops:"નકશા પર દુકાનો જુઓ →",
 near_me:"📍 મારી જગ્યા નજીકની દુકાનો",loc_note:"જગ્યા ફક્ત નકશો ખોલવા વપરાય છે, અમે સેવ નથી કરતા.",
 loc_getting:"જગ્યા લઈ રહ્યા છીએ…",loc_fail:"જગ્યા ન મળી — શહેરની દુકાનો ખોલી રહ્યા છીએ",
 tp_pill:"મફત કેલ્ક્યુલેટર · ફર્શ અને દીવાલ",tp_h1:'ટાઇલ્સ કેટલી જોઈશે?<br><span class="grad">બોક્સ સુધીનો હિસાબ.</span>',
 tp_sub:"રૂમનું માપ અને ટાઇલનું માપ નાખો — વેસ્ટેજ ઉમેરીને કહીશું કેટલી ટાઇલ્સ અને કેટલા બોક્સ ખરીદવા છે, જેથી કામ વચ્ચે ન અટકે અને વધારાના પૈસા પણ ન લાગે.",
 tp_h2:"તરત ટાઇલ્સ હિસાબ",tp_hint:"શહેર અને ટાઇલ માપ પસંદ કરો — ભાવ આપોઆપ ભરાઈ જશે. પછી રૂમનું માપ નાખો.",
 tp_city:"તમારું શહેર",tp_size:"ટાઇલનું માપ",tp_rl:"રૂમની લંબાઈ (ફૂટ)",tp_rw:"રૂમની પહોળાઈ (ફૂટ)",
 tp_tw:"ટાઇલની પહોળાઈ (ઇંચ)",tp_th:"ટાઇલની ઊંચાઈ (ઇંચ)",tp_pb:"એક બોક્સમાં ટાઇલ્સ",tp_ws:"વેસ્ટેજ (%)",
 tp_pr:"એક બોક્સનો ભાવ (₹) — શહેરના ભાવથી ભરેલો, બદલી શકો છો",
 tp_note:"ભાવ શહેરના સામાન્ય બજારનો અંદાજ છે, પાકો ભાવ નહીં. દુકાનનો ભાવ મળે તો ઉપર બદલો, હિસાબ તરત બદલાઈ જશે.",
 tp_full:"આખું કેલ્ક્યુલેટર ખોલો →",tp_disclaimer:"યોજના માટે હિસાબ છે, છેલ્લા ઓર્ડર પહેલાં મિસ્ત્રી/કોન્ટ્રાક્ટર પાસે માપ પાકું કરો.",
 tp_result:"{tiles} ટાઇલ્સ, {area} ચોરસ ફૂટ માટે ({ws}% વેસ્ટેજ સાથે) · {city}ના ભાવે લગભગ {cost}",
 vz_pill:"નવી સુવિધા · ફોટા પર અજમાવો",vz_h1:'ફોટા પર ટાઇલ્સ લગાવીને જુઓ,<br><span class="grad">ખરીદતા પહેલાં.</span>',
 vz_sub:"તમારા રૂમનો ફોટો લો કે અપલોડ કરો, ટાઇલની ડિઝાઇન પસંદ કરો — ફર્શ પર એ જ ટાઇલ પથરાયેલી દેખાશે. સાથે હિસાબ પણ મળશે: કેટલી ટાઇલ્સ, કેટલા બોક્સ, કેટલો ખર્ચ. ફોટો તમારા ફોન પર જ રહે છે, ક્યાંય અપલોડ નથી થતો.",
 vz_h2:"ફક્ત 3 સ્ટેપ છે 👇",vz_hint:"એક-એક કરીને કરો, બાકીનો હિસાબ જાતે થઈ જશે.",
 vz_step1:"સ્ટેપ 1 — તમારા રૂમનો ફોટો લગાવો 📸",vz_nophoto:"ફોટો નથી? કોઈ વાંધો નહીં, સેમ્પલ રૂમ પર જ અજમાવો.",
 vz_step2:"સ્ટેપ 2 — ટાઇલનો રંગ પસંદ કરો 🎨",vz_step3:"સ્ટેપ 3 — રૂમ કેટલો મોટો છે? 🏠",
 vz_small:"નાનો રૂમ",vz_medium:"મધ્યમ રૂમ",vz_big:"મોટો રૂમ",vz_exact:"માપ ખબર હોય તો નીચે ચોક્કસ પણ નાખી શકો છો.",
 vz_l:"રૂમની લંબાઈ (ફૂટ)",vz_w:"રૂમની પહોળાઈ (ફૂટ)",
 vz_measure_summary:"ફોટાથી માપવું છે? (વૈકલ્પિક)",
 vz_measure_hint:"ફોટામાં બારણું દેખાય છે? બારણાની પહોળાઈ સામાન્ય રીતે 3 ફૂટ હોય છે. પહેલાં બારણાના બંને છેડા પર ટેપ કરો, પછી રૂમના છેડા પર — માપ જાતે નીકળી આવશે.",
 vz_m1:"1. બારણું માપો",vz_m2:"2. લંબાઈ માપો",vz_m3:"3. પહોળાઈ માપો",vz_ref:"બારણાની પહોળાઈ (ફૂટ)",
 vz_measure_status:"બટન દબાવો, પછી જમણી બાજુના ફોટા પર બે જગ્યાએ ટેપ કરો.",
 vz_detail_summary:"ટાઇલની માહિતી બદલવી છે? (વૈકલ્પિક)",
 vz_tsize:"ટાઇલનું માપ — એક બાજુ (ઇંચ), સામાન્ય રીતે 24",vz_perbox:"એક બોક્સમાં કેટલી ટાઇલ્સ",vz_price:"એક બોક્સનો ભાવ (₹)",
 vz_preview:"ઝલક",vz_download:"ફોટો ડાઉનલોડ કરો",vz_calc_link:"ટાઇલ્સ કેલ્ક્યુલેટર →",
 vz_note:"ઝલક અંદાજ છે — સાચો રંગ અને ચમક દુકાન પર સેમ્પલ જોઈને જ નક્કી કરો. હિસાબમાં 10% વેસ્ટેજ ઉમેરેલું છે.",
 vz_result:"{tiles} ટાઇલ્સ, {area} ચોરસ ફૂટ માટે (લેઆઉટ લગભગ {cols} × {rows} ટાઇલ્સ, 10% વેસ્ટેજ સાથે) · લગભગ {cost}",
 style_marble:"સફેદ આરસ લુક",style_wood:"લાકડા જેવી",style_grey:"ગ્રે પથ્થર",style_beige:"બેજ સાદી",style_pattern:"વાદળી પેટર્ન",style_black:"કાળો ગ્રેનાઇટ",
 vz_ref_set:"સંદર્ભ નક્કી થઈ ગયો ✓ હવે સ્ટેપ 2: લંબાઈ માપો પસંદ કરો અને રૂમની લંબાઈના બંને છેડા પર ટેપ કરો.",
 vz_ref_first:"પહેલાં સ્ટેપ 1માં સંદર્ભ માપો, તો જ ફોટાથી ફૂટ નીકળશે.",
 vz_len_done:"અંદાજિત લંબાઈ: {ft} ફૂટ ✓ હવે સ્ટેપ 3: પહોળાઈ માપો.",
 vz_wid_done:"અંદાજિત પહોળાઈ: {ft} ફૂટ ✓ માપ મળી ગયું — નીચે ટાઇલ્સનો હિસાબ બદલાઈ ગયો છે. આ અંદાજ છે, છેલ્લા ઓર્ડર પહેલાં ટેપથી પાકું કરો.",
 vz_tap_ref:"ફોટા પર સંદર્ભના બંને છેડા પર ટેપ કરો (જેમ કે બારણાના ડાબા-જમણા છેડા).",
 vz_tap_len:"ફોટા પર રૂમની લંબાઈના બંને છેડા પર ટેપ કરો.",vz_tap_wid:"ફોટા પર રૂમની પહોળાઈના બંને છેડા પર ટેપ કરો."
}};
/* English defaults for keys used in JS templates (static HTML keeps its own text) */
var EN={
 boxes:"boxes",tiles_word:"tiles",litres:"litres",bags:"bags",bricks_word:"bricks",tonnes:"tonnes",lakh:"lakh",crore:"crore",floors_word:"floor(s)",
 unit_ft:"ft",unit_inch:"inch",unit_sqft:"sq ft",unit_kg:"kg",
 calc_tiles:"Tiles",calc_paint:"Paint",calc_cement:"Cement",calc_bricks:"Bricks",calc_steel:"Steel",calc_house:"House cost",
 title_tiles:"Tile calculator",hint_tiles:"How many tiles and boxes for your floor or wall?",
 title_paint:"Paint calculator",hint_paint:"How many litres to paint your room walls?",
 title_cement:"Cement & concrete calculator",hint_cement:"Bags of cement, sand and aggregate for a slab or floor.",
 title_brick:"Brick wall calculator",hint_brick:"How many bricks for your wall?",
 title_steel:"Steel calculator",hint_steel:"Quick steel estimate for a slab/built-up area.",
 title_house:"House construction cost",hint_house:"A realistic budget range for building your home.",
 f_city:"Aapka sheher (city) — rate wahi ka lagega",f_tilesize:"Tile ka size chunein",f_room_length:"Room length",f_room_width:"Room width",
 f_tile_width_in:"Tile width (inch)",f_tile_height_in:"Tile height (inch)",f_per_box:"Tiles per box",
 f_price_box_city:"Price per box (₹) — city rate se bhara hai, badal sakte hain",f_wastage:"Wastage",
 f_wall_height:"Wall height",f_deduct:"Doors/windows area (sq ft)",f_coats:"Coats",f_coverage:"Coverage per litre/coat (sq ft)",f_paint_price:"Paint price per litre (₹)",
 f_length:"Length",f_width:"Width",f_thickness:"Thickness",f_grade:"Concrete grade",f_cement_price:"Cement price per bag (₹)",
 f_wall_length:"Wall length",f_wall_thickness:"Wall thickness",f_brick_price:"Price per brick (₹)",
 f_builtup:"Built-up area",f_steel_rate:"Steel per sq ft",f_steel_price:"Steel price per kg (₹)",
 f_floor_area:"Area of one floor",f_finish:"Finish level",f_floors:"Floors",
 opt_half_brick:"4.5 inch (half brick)",opt_full_brick:"9 inch (full brick)",
 opt_basic:"Basic · ₹1,650/sq ft",opt_standard:"Standard · ₹1,950/sq ft",opt_premium:"Premium · ₹2,450/sq ft",
 res_tiles_label:"{tiles} tiles for {area} sq ft (incl. {waste}% wastage). Reference: {l} ft length = {alongL} tiles of {tw} ft, {w} ft width = {alongW} tiles — layout lagbhag {alongL} × {alongW} tiles.",
 res_paint_label:"for {wall} sq ft of wall, {coats} coats",res_cement_label:"of cement for {vol} cu ft of concrete",
 res_brick_label:"for a {l} × {h} ft wall ({t} inch)",res_steel_label:"{kg} kg steel for {area} sq ft",
 res_house_label:"approx. {low} – {high} for {built} sq ft ({floors} floor(s) × {area} sq ft)",
 stat_area_cover:"Area to cover",stat_layout:"Tiles layout (length × width)",stat_tiles_needed:"Tiles needed incl. wastage",stat_cost:"Estimated cost",stat_cost_sqft:"Cost per sq ft",
 stat_paintable:"Paintable wall",stat_exact:"Exact need",stat_sand:"Sand",stat_agg:"Aggregate",stat_cement_cost:"Cement cost",stat_concrete_vol:"Concrete volume",
 stat_wall_area:"Wall area",stat_wall_vol:"Wall volume",stat_bricks_sqft:"Bricks per sq ft",
 stat_total_steel:"Total steel",stat_assumption:"Assumption",stat_builtup:"Total built-up area",stat_rate_used:"Rate used",
 stat_structure:"Structure (~38%)",stat_finishing:"Finishing (~42%)",stat_services:"Services & other (~20%)",
 bar_room:"Room size",bar_paint:"Paint quantity",bar_cement:"Cement quantity",bar_brick:"Brick quantity",bar_steel:"Steel quantity",bar_house:"House size",
 prev_concrete:"{vol} cu ft concrete",prev_wall:"{area} sq ft wall",prev_steel:"{kg} kg steel",prev_house:"{floors} floor(s) · {built} sq ft total",
 size_1x1:"1 × 1 ft (floor/wall)",size_16:"16 × 16 inch (wall/bathroom)",size_2x2:"2 × 2 ft (sabse common floor)",size_2x4:"2 × 4 ft (bada floor)",size_32:"32 × 32 inch (premium floor)",
 city_rate_title:"{city} mein is size ka aam rate (andaaz): {low}–{high} per sq ft",
 city_rate_note:"Ek box ({perBox} tiles, ~{cover} sq ft) lagbhag {boxLow}–{boxHigh} ka padta hai. Upar price beech wala rate ({boxMid}) bhara hai — dukaan ka pakka rate mile to badal dein.",
 city_rate_note2:"Ek box ({perBox} tiles, ~{cover} sq ft) lagbhag {boxLow}–{boxHigh} ka padta hai. Price mein beech wala rate ({boxMid}) bhara hai.",
 shops_title:"Paas ki dukanein — saste se mehenge (andaaz)",
 shops_note:"Dukanein apna pakka rate online nahi dalti, isliye ye sirf andaaz hai. Map par dukaan dekho, call karke ya jaakar pakka rate confirm karo.",
 tier_budget:"💰 Budget dukaan (andaaz)",tier_medium:"🏪 Medium dukaan (andaaz)",tier_premium:"✨ Premium showroom (andaaz)",
 per_box:"per box",based_on_city:"{city} ke rate par based andaaz.",map_shops:"Map par dukanein dekho →",
 near_me:"📍 Meri location ke paas ki dukanein",loc_note:"Location sirf map kholne ke liye use hoti hai, hum save nahi karte.",
 loc_getting:"Location le rahe hain…",loc_fail:"Location nahi mili — sheher ki dukanein khol rahe hain",
 tp_result:"{tiles} tiles for {area} sq ft (incl. {ws}% wastage) · {city} rate par approx {cost}",
 vz_result:"{tiles} tiles for {area} sq ft (layout lagbhag {cols} × {rows} tiles, 10% wastage ke saath) · approx {cost}",
 style_marble:"White marble look",style_wood:"Wooden plank",style_grey:"Grey stone",style_beige:"Beige plain",style_pattern:"Blue pattern",style_black:"Black granite",
 vz_ref_set:"Reference set ho gaya ✓ Ab Step 2: Length naapo chuno aur room ki length ke dono kinaro par tap karo.",
 vz_ref_first:"Pehle Step 1 mein reference naapo, tabhi photo se ft nikalega.",
 vz_len_done:"Approx length: {ft} ft ✓ Ab Step 3: Width naapo.",
 vz_wid_done:"Approx width: {ft} ft ✓ Naap mil gaya — neeche tiles ka hisaab update ho gaya hai. Ye approx hai, final order se pehle tape se confirm karo.",
 vz_tap_ref:"Photo par reference ke dono kinaro par tap karo (jaise darwaze ke left-right kinare).",
 vz_tap_len:"Photo par room ki length ke dono kinaro par tap karo.",vz_tap_wid:"Photo par room ki width ke dono kinaro par tap karo.",
 copied:"Estimate copied ✓",copy_fail:"Copy not available on this browser",saved:"Estimate saved on this device ✓",
 fb_received:"Feedback mil gaya, dhanyavaad ✓",fb_whatsapp:"Feedback taiyaar hai — WhatsApp par bhejne ke liye button dabayein.",fb_thanks:"Dhanyavaad ✓",
 footer_tag:"Estimates for planning, not engineering advice.",footer_tag2:"Ghar banane ka hisab, bina jhanjhat.",footer_contact:"Contact:"
};
var CITIES={hi:{"Ahmedabad":"अहमदाबाद","Surat":"सूरत","Delhi":"दिल्ली","Mumbai":"मुंबई","Bangalore":"बेंगलुरु","Pune":"पुणे","Hyderabad":"हैदराबाद","Chennai":"चेन्नई","Kolkata":"कोलकाता","Jaipur":"जयपुर","Lucknow":"लखनऊ","Indore":"इंदौर","Other / All India":"अन्य / पूरा भारत"},
gu:{"Ahmedabad":"અમદાવાદ","Surat":"સુરત","Delhi":"દિલ્હી","Mumbai":"મુંબઈ","Bangalore":"બેંગલુરુ","Pune":"પુણે","Hyderabad":"હૈદરાબાદ","Chennai":"ચેન્નઈ","Kolkata":"કોલકાતા","Jaipur":"જયપુર","Lucknow":"લખનઉ","Indore":"ઇન્દોર","Other / All India":"અન્ય / આખું ભારત"}};
var lang="en";
try{var saved=localStorage.getItem("gharhisab-lang");if(saved==="hi"||saved==="gu"||saved==="en")lang=saved}catch(e){}
var DIGITS={hi:"०१२३४५६७८९",gu:"૦૧૨૩૪૫૬૭૮૯"};
function digits(s){s=String(s);if(lang==="en")return s;var d=DIGITS[lang];return s.replace(/[0-9]/g,function(c){return d[+c]})}
function fmt(n,dec){dec=dec||0;return digits(Number(n).toLocaleString("en-IN",{maximumFractionDigits:dec,minimumFractionDigits:dec}))}
function inr(n){return "₹"+fmt(Math.round(n))}
function lakh(n){if(n>=1e7)return "₹"+fmt(n/1e7,2)+" "+t("crore");if(n>=1e5)return "₹"+fmt(n/1e5,2)+" "+t("lakh");return inr(n)}
function t(key,vars){var s=(D[lang]&&D[lang][key])||EN[key]||key;
 if(vars)for(var k in vars)s=s.split("{"+k+"}").join(vars[k]);
 return digits(s)}
function city(name){return (CITIES[lang]&&CITIES[lang][name])||name}
/* generic chrome: nav/footer/crumb links by original text */
var CHROME={"Calculators":"nav_calculators","Guides":"nav_guides","FAQ":"nav_faq","About":"nav_about","Feedback":"nav_feedback","Privacy":"nav_privacy","Contact":"nav_contact","Calculate free":"nav_calculate","Home":"nav_home"};
function applyChrome(){
 document.querySelectorAll("nav a, footer a, .crumb a").forEach(function(a){
  if(a.classList.contains("logo"))return;
  if(!a.dataset.orig)a.dataset.orig=a.textContent.trim();
  var key=CHROME[a.dataset.orig];if(key)a.textContent=lang==="en"?a.dataset.orig:t(key);
 });
 document.querySelectorAll("footer .foot > div:first-child").forEach(function(div){
  if(!div.dataset.orig)div.dataset.orig=div.innerHTML;
  if(lang==="en"){div.innerHTML=div.dataset.orig;return}
  var h=div.dataset.orig;
  h=h.replace("Estimates for planning, not engineering advice.",t("footer_tag"))
     .replace("Ghar banane ka hisab, bina jhanjhat.",t("footer_tag2"))
     .replace("Contact:",t("footer_contact"));
  div.innerHTML=h;
 });
}
function apply(){
 document.documentElement.lang=lang==="hi"?"hi-IN":lang==="gu"?"gu-IN":"en-IN";
 document.querySelectorAll("[data-i18n]").forEach(function(el){
  if(el.dataset.orig===undefined)el.dataset.orig=el.innerHTML;
  var key=el.getAttribute("data-i18n");
  el.innerHTML=lang==="en"?el.dataset.orig:t(key);
 });
 applyChrome();
 document.querySelectorAll(".langsel button").forEach(function(b){
  var on=b.dataset.lang===lang;b.classList.toggle("active",on);b.setAttribute("aria-pressed",on?"true":"false");
 });
 document.dispatchEvent(new CustomEvent("gh-lang",{detail:{lang:lang}}));
}
function setLang(l){if(l!=="en"&&l!=="hi"&&l!=="gu")return;lang=l;
 try{localStorage.setItem("gharhisab-lang",l)}catch(e){}
 apply();}
function inject(){
 var nav=document.querySelector("nav");if(!nav||nav.querySelector(".langsel"))return;
 var style=document.createElement("style");
 style.textContent=".langsel{display:flex;gap:2px;background:rgba(255,255,255,.72);border:1px solid var(--line,rgba(16,24,40,.09));border-radius:999px;padding:3px;flex:0 0 auto}"
  +".langsel button{border:0;background:transparent;cursor:pointer;font-weight:800;font-size:13px;padding:7px 10px;border-radius:999px;color:#344054;font-family:inherit}"
  +".langsel button.active{background:#101828;color:#fff}"
  +"@media(max-width:640px){nav{flex-wrap:wrap}.langsel{order:3}.langsel button{padding:6px 9px;font-size:12.5px}}";
 document.head.appendChild(style);
 var div=document.createElement("div");div.className="langsel";div.setAttribute("role","group");div.setAttribute("aria-label","Language / भाषा / ભાષા");
 div.innerHTML='<button type="button" data-lang="en">English</button><button type="button" data-lang="hi">हिन्दी</button><button type="button" data-lang="gu">ગુજરાતી</button>';
 div.querySelectorAll("button").forEach(function(b){b.onclick=function(){setLang(b.dataset.lang)}});
 var cta=nav.querySelector(".btn-dark");
 if(cta)nav.insertBefore(div,cta);else nav.appendChild(div);
}
window.GH={get lang(){return lang},t:t,fmt:fmt,inr:inr,lakh:lakh,digits:digits,city:city,setLang:setLang,apply:apply};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){inject();apply()});
else{inject();apply()}
})();
