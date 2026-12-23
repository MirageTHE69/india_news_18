/**
 * India News 18 / Breaking Edition - Dynamic Store
 * Handles persistent state for Articles, Videos, Tickers, Tips, and Site Settings.
 */

const STORAGE_KEYS = {
  ARTICLES: 'in18_articles_v2', // bumped so browsers with cached sample articles reset to the empty default
  VIDEOS: 'in18_videos_v1',
  TICKERS: 'in18_tickers_v1',
  TIPS: 'in18_tips_v1',
  SETTINGS: 'in18_settings_v1',
  TEAM: 'in18_team_v1',
  SEED: 'in18_seed_version'
};

// Bump when new stories are added to INSTAGRAM_STORIES, so browsers that
// already hold saved data pick them up without losing what they have stored.
const SEED_VERSION = 7;

const DEFAULT_SETTINGS = {
  siteName: 'India News 18',
  editionName: 'Breaking Edition',
  deskTitle: 'City & District Desk',
  tagline: 'Eleven wards · Forty villages · Since 2016',
  whatsappTipNumber: '+91 98220 41122',
  editorPhone: '+91 98220 41130',
  deskEmail: 'desk@breakingedition.in',
  editorEmail: 'rahul@breakingedition.in',
  officeAddress: 'Breaking Edition, 2nd floor, Above Shree Stationers, Market Road, Near Old Bus Stand — 422001',
  whatsappChannelUrl: 'https://whatsapp.com/channel/in18-breaking',
  youtubeChannelUrl: 'https://youtube.com',
  announcement: 'Ward-wise water and power cuts, mandi rates, court dates and the day\'s bulletin — sent by 7 a.m.'
};

const DEFAULT_TICKERS = [
  { id: 't-1', text: 'Water supply to wards 4, 7 and 12 cut till Thursday for pipeline repair', active: true, priority: 1 },
  { id: 't-2', text: 'Two-wheeler theft ring busted near the bus stand, three held', active: true, priority: 2 },
  { id: 't-3', text: 'Municipal school results out; district pass rate up to 88%', active: true, priority: 3 },
  { id: 't-4', text: 'Heavy rain alert for the taluka; schools shut on Wednesday', active: true, priority: 4 },
  { id: 't-5', text: 'Weekly market shifts to the new ground from Sunday', active: true, priority: 5 }
];

// Stories published from the newsroom's Instagram account (@indianews18_).
// Each one becomes both an article and a video/reel entry. The original
// Gujarati copy ships alongside the English so the Gujarati edition shows the
// newsroom's own wording instead of a machine translation. `cardTag` is only
// the place label printed on a story's headline image when it isn't Vadodara.
const TELE_MANAS = 'If you or someone close to you is going through financial or mental stress, do not stay alone. The Tele-MANAS helpline 14416 offers free help 24 hours a day, including in Gujarati.';
const TELE_MANAS_GU = 'જો તમે કે તમારા કોઈ પ્રિયજન આર્થિક કે માનસિક તણાવમાંથી પસાર થઈ રહ્યા હોય, તો એકલા ન રહો. ટેલી-માનસ હેલ્પલાઇન 14416 પર 24 કલાક નિઃશુલ્ક મદદ ઉપલબ્ધ છે, ગુજરાતીમાં પણ.';

const INSTAGRAM_STORIES = [
  {
    code: 'DhSKvboSnXM',
    kind: 'reel',
    publishedAt: '2026-12-23T08:10:53.000Z',
    category: 'Crime',
    videoCategory: 'Vadodara District',
    filterType: 'Bulletins',
    location: 'Muval, Savli',
    title: 'Savli: Vadodara rural LCB seizes 1,920 bottles of foreign liquor near Muval village; two detained',
    titleGu: 'સાવલીના મુવાલ ગામની સીમમાંથી વિદેશી દારૂનો મોટો જથ્થો ઝડપાયો',
    excerpt: 'Vadodara rural LCB raided the outskirts of Muval village on the Mevli–Savli road and caught liquor being smuggled.',
    excerptGu: 'મેવલીથી સાવલી રોડ પર મુવાલ ગામની સીમમાં વડોદરા ગ્રામ્ય LCBએ દરોડો પાડી દારૂની હેરાફેરી ઝડપી પાડી છે.',
    points: [
      '1,920 bottles were seized from 40 boxes of foreign liquor.',
      'The liquor is worth ₹6,43,200.',
      'A vehicle worth ₹5 lakh used for smuggling was seized.',
      'Two mobile phones were also seized.',
      'Goods worth ₹11,53,200 in all were seized.',
      'Police have detained two accused and begun legal action.'
    ],
    pointsGu: [
      'વિદેશી દારૂની 40 પેટીમાંથી કુલ 1,920 બોટલ જપ્ત',
      'દારૂના જથ્થાની કિંમત ₹6,43,200',
      'હેરાફેરીમાં વપરાયેલી ₹5 લાખની ગાડી કબજે',
      'બે મોબાઈલ ફોન પણ જપ્ત',
      'કુલ ₹11,53,200નો મુદ્દામાલ કબજે',
      'પોલીસે બે આરોપીઓની અટકાયત કરી કાયદેસરની કાર્યવાહી હાથ ધરી'
    ],
    tags: ['Savli', 'LCB', 'Prohibition'],
    cardTag: 'સાવલી',
    isLead: true,
    isBreaking: true,
    isTrending: true
  },
  {
    code: 'DhSKUT3SNjg',
    kind: 'reel',
    publishedAt: '2026-12-23T08:07:11.000Z',
    category: 'City',
    videoCategory: 'Vadodara District',
    filterType: 'Ground reports',
    location: 'K.J. Campus, Savli',
    title: 'Savli: anti-drug awareness drive at K.J. Campus; students urged to stay away from drugs',
    titleGu: 'સાવલીના K.J. કેમ્પસમાં નશામુક્તિ અભિયાન: વિદ્યાર્થીઓને નશાથી દૂર રહેવાની અપીલ',
    excerpt: 'As part of the anti-drug campaign running across the country and Gujarat, an awareness programme for students was held at K.J. Campus in Savli.',
    excerptGu: 'દેશભરમાં અને ગુજરાતમાં ચાલી રહેલા નશામુક્તિ અભિયાન અંતર્ગત સાવલી ખાતે આવેલા K.J. કેમ્પસમાં વિદ્યાર્થીઓ માટે જનજાગૃતિ કાર્યક્રમ યોજાયો હતો.',
    points: [
      'The programme was chaired by Vadodara district rural police DySP Dr. K.K. Thakur.',
      'Managing trustee Dharmeshbhai Pandya and Savli PI K.J. Chauhan were present.',
      'Students from several faculties took part.',
      'Students took the pledge “Say Yes to Life, No to Drugs”.',
      'Drugs break up not just one person but the whole family; students were given a deeper understanding of how to stay away from them.',
      'To share information about drugs, call the MANAS helpline 1933.'
    ],
    pointsGu: [
      'વડોદરા જિલ્લા ગ્રામ્ય પોલીસના DySP ડૉ. કે.કે. ઠાકુરની અધ્યક્ષતામાં કાર્યક્રમ',
      'મેનેજીંગ ટ્રસ્ટી ધર્મેશભાઈ પંડ્યા અને સાવલી PI કે.જે. ચૌહાણ ઉપસ્થિત',
      'વિવિધ ફેકલ્ટીના વિદ્યાર્થીઓએ ભાગ લીધો',
      '“Say Yes to Life, No to Drugs”ના શપથ લેવાયા',
      'નશાથી માત્ર એક વ્યક્તિ જ નહીં, આખો પરિવાર વિખરાઈ જાય છે; વિદ્યાર્થીઓને નશાના દૂષણથી દૂર રહેવા ઊંડી સમજ આપવામાં આવી',
      'નશા અંગે માહિતી આપો: MANAS હેલ્પલાઇન 1933'
    ],
    tags: ['Savli', 'Say No To Drugs', 'Education'],
    cardTag: 'સાવલી'
  },
  {
    code: 'DhNqANAIJpL',
    kind: 'reel',
    publishedAt: '2026-12-21T14:07:51.000Z',
    category: 'City',
    videoCategory: 'Vadodara News',
    filterType: 'Ground reports',
    location: 'Gajrawadi',
    title: 'Gajrawadi’s Kavi Premanand government school to become a modern ‘concept school’',
    titleGu: 'ગાજરાવાડીની કવિ પ્રેમાનંદ શાળા બનશે અત્યાધુનિક ‘કોન્સેપ્ટ સ્કૂલ’',
    excerpt: 'The Nagar Prathmik Shikshan Samiti’s Kavi Premanand school at Gajrawadi will be developed as a modern ‘concept school’.',
    excerptGu: 'નગર પ્રાથમિક શિક્ષણ સમિતિની ગાજરાવાડી સ્થિત કવિ પ્રેમાનંદ શાળાને આધુનિક ‘કોન્સેપ્ટ સ્કૂલ’ તરીકે વિકસાવવામાં આવશે.',
    points: [
      'A new 25-classroom building will cost about ₹3.50 crore, with support from the Samagra Shiksha Abhiyan.',
      'Education from Balvatika to Class 10 on one campus.',
      'Robotics and coding labs.',
      'A sports complex and a well-equipped library.',
      'CCTV cameras, a smart attendance system and air-conditioned halls.',
      'More than 3,000 students are expected to benefit, getting facilities like those of private schools.'
    ],
    pointsGu: [
      'સમગ્ર શિક્ષા અભિયાનના સહયોગથી આશરે ₹3.50 કરોડના ખર્ચે 25 વર્ગખંડનું નવું ભવન',
      'બાલવાટિકાથી ધોરણ-10 સુધીનું શિક્ષણ એક જ કેમ્પસમાં',
      'રોબોટિક્સ લેબ અને કોડિંગ લેબ',
      'સ્પોર્ટ્સ કોમ્પ્લેક્સ અને સુસજ્જ લાઈબ્રેરી',
      'CCTV કેમેરા, સ્માર્ટ એટેન્ડન્સ સિસ્ટમ અને વાતાનુકૂલિત હોલ',
      '3,000થી વધુ વિદ્યાર્થીઓને લાભ મળવાની અપેક્ષા; સરકારી શાળાના બાળકોને પણ ખાનગી શાળાઓ જેવી આધુનિક સુવિધાઓ મળશે'
    ],
    tags: ['Vadodara', 'Concept School', 'Education'],
    isTrending: true
  },
  {
    code: 'DhNFf89osBL',
    kind: 'reel',
    publishedAt: '2026-12-21T08:48:53.000Z',
    category: 'Crime',
    videoCategory: 'Vadodara Breaking',
    filterType: 'Bulletins',
    location: 'Makarpura',
    title: 'Makarpura: video of man beaten at home over money recovery goes viral',
    titleGu: 'મકરપુરામાં પઠાણી ઉઘરાણીનો વીડિયો વાયરલ: ઘરમાં ઘૂસી યુવકને માર મારતા દૃશ્યો',
    excerpt: 'A video circulating on social media shows people entering a home and assaulting a young man over a money matter.',
    excerptGu: 'સોશિયલ મીડિયા પર એક વીડિયો વાયરલ થયો છે, જેમાં સામાન્ય નાણાકીય બાબતમાં ઘરમાં ઘૂસીને એક યુવક સાથે મારામારી કરાતી હોવાના દૃશ્યો જોવા મળે છે.',
    points: [
      'The video is initially believed to be from the Makarpura area.',
      'The young man is alleged to have been beaten over aggressive debt recovery (pathani ughrani).',
      'India News 18 does not independently verify this viral video.',
      'If you are being harassed by moneylenders, complain at your nearest police station or call 100/112.'
    ],
    pointsGu: [
      'વાયરલ વીડિયો મકરપુરા વિસ્તારનો હોવાનું પ્રાથમિક અનુમાન',
      'પઠાણી ઉઘરાણી મામલે યુવકને માર મારવામાં આવતો હોવાનો આક્ષેપ',
      'India News 18 આ વાયરલ વીડિયોની સ્વતંત્ર પુષ્ટિ કરતું નથી',
      'વ્યાજખોરોના ત્રાસનો ભોગ બન્યા હોવ તો નજીકના પોલીસ સ્ટેશન અથવા 100/112 પર ફરિયાદ કરો'
    ],
    tags: ['Makarpura', 'Viral Video', 'Moneylenders']
  },
  {
    code: 'DhLZemrosAd',
    kind: 'reel',
    publishedAt: '2026-12-20T17:04:59.000Z',
    category: 'Crime',
    videoCategory: 'National News',
    filterType: 'Bulletins',
    location: 'Pune',
    title: 'Cyber attack on Bank of Maharashtra: about ₹92 crore stolen, including from BCCI and government accounts',
    titleGu: 'બેંક ઓફ મહારાષ્ટ્ર પર સાયબર હુમલો: BCCI અને સરકારી ખાતામાંથી ₹92 કરોડની ચોરી',
    excerpt: 'Between 14 and 17 December, cyber criminals broke into Bank of Maharashtra’s online banking and OTP systems and withdrew about ₹92 crore.',
    excerptGu: '14થી 17 ડિસેમ્બર દરમિયાન સાયબર ગુનેગારોએ બેંક ઓફ મહારાષ્ટ્રની ઓનલાઇન બેંકિંગ અને OTP સિસ્ટમમાં ઘૂસણખોરી કરી આશરે ₹92 કરોડ ઉપાડી લીધા.',
    points: [
      'About ₹88 crore was taken from the account of the Maharashtra government’s CM Gram Sadak Yojana.',
      'About ₹3.5 crore was taken from BCCI’s account, according to Pune Police Commissioner Amitesh Kumar.',
      'The money was moved to 57 banks through 1,113 transactions.',
      'According to BCCI’s statement, its ₹3.92 crore has been recovered.',
      'Never share your OTP, PIN or password with anyone. If you are hit by cyber fraud, call 1930 immediately.'
    ],
    pointsGu: [
      'મહારાષ્ટ્ર સરકારની CM ગ્રામ સડક યોજનાના ખાતામાંથી આશરે ₹88 કરોડ',
      'BCCIના ખાતામાંથી આશરે ₹3.5 કરોડ (પુણે પોલીસ કમિશનર અમિતેશ કુમાર મુજબ)',
      '1,113 ટ્રાન્ઝેક્શનથી 57 બેંકોમાં પૈસા ટ્રાન્સફર',
      'BCCIના નિવેદન મુજબ તેના ₹3.92 કરોડ પરત મળી ગયા',
      'તમારો OTP, PIN કે પાસવર્ડ ક્યારેય કોઈ સાથે શેર ન કરો. સાયબર ફ્રોડ થાય તો તરત 1930 પર કોલ કરો'
    ],
    tags: ['Cyber Fraud', 'Bank of Maharashtra', 'BCCI'],
    cardTag: 'પુણે',
    isTrending: true
  },
  {
    code: 'DhLYbtooM9v',
    kind: 'reel',
    publishedAt: '2026-12-20T16:55:51.000Z',
    category: 'Crime',
    videoCategory: 'Vadodara District',
    filterType: 'Bulletins',
    location: 'Madodhar Canal Road, Waghodia',
    title: 'Waghodia: bloody clash between two groups over an Instagram friend request; 8 booked',
    titleGu: 'વાઘોડિયામાં ઇન્સ્ટાગ્રામ ફ્રેન્ડ રિક્વેસ્ટ મુદ્દે લોહિયાળ મારામારી',
    excerpt: 'A violent clash broke out between two groups on Madodhar Canal Road in Waghodia, Vadodara district.',
    excerptGu: 'વડોદરા જિલ્લાના વાઘોડિયાના માડોધર કેનાલ રોડ પર બે જૂથો વચ્ચે હિંસક અથડામણ સર્જાઈ હતી.',
    points: [
      'The quarrel was over a friend request sent to a man’s wife.',
      'The two sides attacked each other with a blade, stones and sharp bangles (kadas).',
      'A young man was seriously injured by a blade cut to his neck and was taken to hospital.',
      'The other side alleges one of them was hit on the forehead with a kada.',
      'Both sides have filed complaints against each other at Waghodia police station.',
      'Police have registered a case against 8 people in all and stepped up the investigation.',
      'In the video: Yograj Parmar, the injured young man.'
    ],
    pointsGu: [
      'પત્નીને ફ્રેન્ડ રિક્વેસ્ટ મોકલવા બાબતે તકરાર થઈ હતી',
      'બ્લેડ, પથ્થર અને ધારદાર કડાં વડે સામસામે હુમલો',
      'ગળા પર બ્લેડ વાગતા યુવક ગંભીર, હોસ્પિટલમાં ખસેડાયો',
      'સામે પક્ષે કપાળમાં કડું મારી ઇજા પહોંચાડ્યાનો આક્ષેપ',
      'વાઘોડિયા પોલીસ સ્ટેશનમાં બંને પક્ષોની સામસામે ફરિયાદ',
      'પોલીસે કુલ 8 શખ્સો વિરુદ્ધ ગુનો નોંધી તપાસ તેજ કરી છે',
      'વીડિયોમાં: યોગરાજ પરમાર, ઇજાગ્રસ્ત યુવક'
    ],
    tags: ['Waghodia', 'Instagram', 'Waghodia Police'],
    cardTag: 'વાઘોડિયા'
  },
  {
    code: 'DhPvcssSXm9',
    kind: 'reel',
    publishedAt: '2026-12-22T09:33:55.000Z',
    category: 'Crime',
    videoCategory: 'Vadodara Breaking',
    filterType: 'Bulletins',
    location: 'Nandesari',
    title: 'Nandesari: man arrested with heroin near railway crossing; supplier declared wanted',
    titleGu: 'વડોદરાના નંદેસરીમાં હેરોઇનના જથ્થા સાથે એક શખ્સની ધરપકડ',
    excerpt: 'Acting on a tip-off, Nandesari police raided an area near the Nandesari railway crossing and caught the accused.',
    excerptGu: 'નંદેસરી પોલીસે બાતમીના આધારે નંદેસરી રેલ્વે ફાટક નજીક દરોડો પાડી આરોપીને ઝડપી પાડ્યો છે.',
    points: [
      '0.060 grams of heroin was seized from the accused, Dhavalsinh Chavda.',
      'Goods worth ₹66,870, including the heroin, a mobile phone and a bike, were seized.',
      'Pankajbhai of Dashrath village, who allegedly supplied the heroin, has been declared wanted.',
      'Nandesari police have registered a case under the NDPS Act and begun further investigation.',
      'To share information about drugs, call the MANAS helpline 1933.'
    ],
    pointsGu: [
      'આરોપી ધવલસિંહ ચાવડા પાસેથી 0.060 ગ્રામ હેરોઇન જપ્ત',
      'હેરોઇન, મોબાઈલ અને બાઈક સહિત ₹66,870નો મુદ્દામાલ કબજે',
      'હેરોઇન આપનાર દશરથ ગામના પંકજભાઈને વોન્ટેડ જાહેર કરાયો',
      'નંદેસરી પોલીસે NDPS એક્ટ હેઠળ ગુનો નોંધી વધુ તપાસ હાથ ધરી છે',
      'ડ્રગ્સ અંગે માહિતી આપો: MANAS હેલ્પલાઇન 1933'
    ],
    tags: ['Nandesari', 'NDPS', 'Vadodara Police'],
    isBreaking: true,
    isTrending: true
  },
  {
    code: 'DhPl2mBo-W7',
    kind: 'reel',
    publishedAt: '2026-12-22T08:10:04.000Z',
    category: 'Crime',
    videoCategory: 'Vadodara Breaking',
    filterType: 'Bulletins',
    location: 'Fatehgunj',
    title: 'Fatehgunj: man beaten with a stick in a busy market; video goes viral',
    titleGu: 'વડોદરાના ફતેગંજમાં ભરબજારમાં મારામારી: લાકડી વડે માર મારતો વીડિયો વાયરલ',
    excerpt: 'On a public road in the Fatehgunj area, three young men held a man while a fourth beat him with a stick.',
    excerptGu: 'ફતેગંજ વિસ્તારમાં જાહેર માર્ગ પર ત્રણ યુવકોએ એક વ્યક્તિને પકડી રાખ્યો હતો, જ્યારે ચોથા યુવકે લાકડી વડે તેને માર માર્યો હતો.',
    points: [
      'Footage of the fight has gone viral on social media.',
      'The incident in the middle of a busy market has caused a stir.',
      'Residents are afraid.',
      'It raises questions about law and order: are anti-social elements no longer afraid of the police?',
      'India News 18 does not independently verify this viral video.'
    ],
    pointsGu: [
      'મારામારીના દ્રશ્યો સોશિયલ મીડિયામાં વાયરલ',
      'ભરબજારમાં બનેલી ઘટનાથી ચકચાર',
      'સ્થાનિકોમાં ભયનો માહોલ',
      'કાયદો અને વ્યવસ્થાની સ્થિતિ સામે સવાલો: શું અસામાજિક તત્વોમાં પોલીસનો કોઈ ડર રહ્યો નથી?',
      'India News 18 આ વાયરલ વીડિયોની સ્વતંત્ર પુષ્ટિ કરતું નથી'
    ],
    tags: ['Fatehgunj', 'Viral Video', 'Vadodara Police'],
    isTrending: true
  },
  {
    code: 'DhPjfy3ICB3',
    kind: 'reel',
    publishedAt: '2026-12-22T07:49:29.000Z',
    category: 'Crime',
    videoCategory: 'Vadodara Breaking',
    filterType: 'Bulletins',
    location: 'Vadodara',
    title: 'Update: police seize Rashmi Kundra’s BMW, but she is still not found',
    titleGu: 'અપડેટ: રશ્મી કુન્દ્રાની BMW કાર પોલીસે કબજે કરી',
    excerpt: 'DCB police had formed several teams to search for Rashmi Kundra.',
    excerptGu: 'DCB પોલીસે વિવિધ ટીમો બનાવી રશ્મી કુન્દ્રાની શોધખોળ હાથ ધરી હતી.',
    points: [
      'The police did not find Rashmi Kundra.',
      'But they found her BMW car.',
      'Police have seized the car and begun further investigation.'
    ],
    pointsGu: [
      'પોલીસને રશ્મી કુન્દ્રા તો મળી નહીં',
      'પરંતુ તેની BMW કાર મળી આવી',
      'પોલીસે કાર કબજે કરી વધુ તપાસ હાથ ધરી'
    ],
    tags: ['DCB Police', 'Vadodara']
  },
  {
    code: 'DgE4NuLyb83',
    kind: 'reel',
    publishedAt: '2026-11-23T07:47:29.000Z',
    category: 'City',
    videoCategory: 'Gujarat News',
    filterType: 'Bulletins',
    location: 'Kheda–Dholka Highway',
    title: 'Eicher truck loaded with paddy overturns on Kheda–Dholka highway; 500 maunds of paddy spill on road',
    titleGu: 'ખેડા-ધોળકા હાઈવે પર ડાંગર ભરેલી આઈસર પલટી: 500 મણ ડાંગર રસ્તા પર વેરવિખેર',
    excerpt: 'An Eicher truck loaded with paddy overturned near Gandhipura on the Kheda–Dholka highway. Fortunately, no one was injured.',
    excerptGu: 'ખેડા-ધોળકા હાઈવે પર ગાંધીપુરા નજીક ડાંગર ભરેલી આઈસર ગાડી પલટી ગઈ. સદનસીબે અકસ્માતમાં કોઈને ઈજા થઈ નથી.',
    points: [
      'The truck was going from Kadi towards Tarapur.',
      'A pair of rear tyres broke, the driver lost control of the steering and the truck overturned on the road.',
      'About 500 maunds of paddy it was carrying spilled across the road.',
      'No one was injured and there were no casualties.',
      'Get the tyres of heavy vehicles checked regularly.'
    ],
    pointsGu: [
      'કડીથી તારાપુર તરફ જઈ રહી હતી આઈસર',
      'પાછળના ટાયરનો જોટો તૂટી જતાં ચાલકે સ્ટિયરિંગ પરથી કાબૂ ગુમાવ્યો અને ગાડી રસ્તા પર પલટી ગઈ',
      'ગાડીમાં ભરેલું અંદાજે 500 મણ ડાંગર રસ્તા પર વેરવિખેર થઈ ગયું',
      'અકસ્માતમાં કોઈને ઈજા થઈ નથી અને કોઈ જાનહાનિ પણ નથી',
      'ભારે વાહનોના ટાયરની નિયમિત તપાસ કરાવો'
    ],
    tags: ['Kheda', 'Dholka', 'Highway Accident'],
    cardTag: 'ખેડા'
  },
  {
    code: 'DgE3MzVyjyk',
    kind: 'reel',
    publishedAt: '2026-11-23T07:38:37.000Z',
    category: 'Crime',
    videoCategory: 'Vadodara Breaking',
    filterType: 'Bulletins',
    location: 'Haveli Char Rasta, Makarpura',
    title: 'Makarpura police raid online cricket betting; two held with 26 mobile phones and 4 laptops',
    titleGu: 'ક્રિકેટ સટ્ટા પર મકરપુરા પોલીસનો દરોડો: 26 મોબાઇલ, 4 લેપટોપ સાથે 2 ઝડપાયા',
    excerpt: 'During a raid at Paradise Palms near Haveli Char Rasta, Makarpura police found online betting under way on the England–Australia T20 match.',
    excerptGu: 'વડોદરાની મકરપુરા પોલીસે હવેલી ચાર રસ્તા પાસે આવેલા પેરેડાઇઝ પામ્સમાં રેડ દરમિયાન ઇંગ્લેન્ડ-ઓસ્ટ્રેલિયા T-20 મેચ પર ઓનલાઈન સટ્ટો રમાતો હોવાનો ખુલાસો કર્યો.',
    points: [
      'The betting network was being run through WhatsApp groups.',
      'Police caught two men who were betting.',
      'Seized: ₹1,52,410 in cash, 26 mobile phones and 4 laptops, worth ₹5,65,410 in all.',
      'A case has been registered under the Gambling Act and legal action is under way.'
    ],
    pointsGu: [
      'વોટ્સએપ ગ્રુપ મારફતે સટ્ટાનું નેટવર્ક ચલાવાતું હોવાનું સામે આવ્યું',
      'પોલીસે સટ્ટો રમતા બે શખ્સોને ઝડપી પાડ્યા',
      '₹1,52,410 રોકડ, 26 મોબાઇલ ફોન અને 4 લેપટોપ મળી કુલ ₹5,65,410નો મુદ્દામાલ જપ્ત',
      'જુગારધારા હેઠળ ગુનો નોંધી કાયદેસરની કાર્યવાહી હાથ ધરાઈ'
    ],
    tags: ['Makarpura', 'Cricket Betting', 'Vadodara Police'],
    isBreaking: true,
    isTrending: true
  },
  {
    code: 'DgExH5byZWF',
    kind: 'reel',
    publishedAt: '2026-11-23T06:45:31.000Z',
    category: 'Crime',
    videoCategory: 'Gujarat News',
    filterType: 'Bulletins',
    location: 'Thakkar Faliya, Dahod',
    title: 'Dahod: speeding car hits five vehicles in Thakkar Faliya, woman injured; driver arrested',
    titleGu: 'દાહોદમાં બેકાબૂ કારનો આતંક: 5 વાહનો અડફેટે, મહિલા ઈજાગ્રસ્ત',
    excerpt: 'Late at night in the crowded Thakkar Faliya area of Dahod, a driver lost control of his car, which hit five vehicles and injured a woman.',
    excerptGu: 'દાહોદ શહેરના ભરચક ઠક્કર ફળિયા વિસ્તારમાં મોડી રાત્રે કાર ચાલકે સ્ટેરીંગ પરનો કાબૂ ગુમાવતાં કારે 5 વાહનોને અડફેટે લીધા, જેમાં એક મહિલા ઈજાગ્રસ્ત થઈ.',
    points: [
      'Police rushed to the spot, arrested the car driver and began further investigation.',
      'The whole incident was caught on CCTV.',
      'Drive slowly and carefully in crowded areas.'
    ],
    pointsGu: [
      'પોલીસ કાફલો ઘટનાસ્થળે દોડી આવ્યો અને કાર ચાલકની ધરપકડ કરી વધુ તપાસ હાથ ધરી',
      'સમગ્ર ઘટના CCTVમાં કેદ થઈ છે',
      'ભીડવાળા વિસ્તારોમાં વાહન ધીમે અને સાવચેતીથી ચલાવો'
    ],
    tags: ['Dahod', 'Road Accident'],
    cardTag: 'દાહોદ'
  },
  {
    code: 'DgEu3nxyJgf',
    kind: 'reel',
    publishedAt: '2026-11-23T06:25:49.000Z',
    category: 'Crime',
    videoCategory: 'Vadodara Breaking',
    filterType: 'Ground reports',
    location: 'Navlakhi ground',
    title: 'Vadodara police raid 8 drug “dark spots” at once; 40 caught drink-driving',
    titleGu: 'નશેડીઓ પર વડોદરા પોલીસની સર્જિકલ સ્ટ્રાઇક: 8 ડાર્ક સ્પોટ પર એકસાથે દરોડા',
    excerpt: 'In a night-time crackdown on drugs, Vadodara police raided eight dark spots at the same time, including Navlakhi ground, known as a drug hotspot.',
    excerptGu: 'ડ્રગ્સના દૂષણ સામે સર્જિકલ સ્ટ્રાઇક કરતાં વડોદરા પોલીસે નવલખી મેદાન સહિત શહેરના એકસાથે 8 ડાર્ક સ્પોટ પર દરોડા પાડ્યા.',
    points: [
      'Police caught addicts who become active after dark.',
      'The raids were carried out with the dog squad.',
      'The anti-drug drive has alarmed the drug mafia.',
      '40 people were also caught driving after drinking during the drive.'
    ],
    pointsGu: [
      'અંધારું પડતાં સક્રિય થતા નશેબાજોને પોલીસે દબોચ્યા',
      'ડોગ સ્ક્વોડ સાથે દરોડા પાડવામાં આવ્યા',
      'પોલીસની એન્ટી ડ્રગ્સ ડ્રાઇવથી ડ્રગ્સ માફિયાઓમાં ફફડાટ',
      'ડ્રાઇવ દરમિયાન દારૂ પીને ગાડી હંકારતા 40 લોકો પણ પકડાયા'
    ],
    tags: ['Vadodara Police', 'Anti-Drug Drive', 'Navlakhi'],
    isTrending: true
  },
  {
    code: 'DgEt6xhyhjW',
    kind: 'reel',
    publishedAt: '2026-11-23T06:17:31.000Z',
    category: 'Politics',
    videoCategory: 'Vadodara Politics',
    filterType: 'Interviews',
    location: 'Dabhoi',
    title: '“I fear no one”: Dabhoi MLA Shailesh Mehta warns sand and soil thieves',
    titleGu: '“ડંકો વગાડીને કહું છું, કોઈનાથી ડરતો નથી!” ડભોઈ ધારાસભ્યનો હુંકાર',
    excerpt: 'Dabhoi MLA Shaileshbhai Mehta has openly warned those involved in illegal sand and soil mining.',
    excerptGu: 'ડભોઈના ધારાસભ્ય શૈલેષભાઈ મહેતાએ રેતીચોરી અને માટીચોરી કરનારાઓને ખુલ્લી ચેતવણી આપી છે.',
    points: [
      'He made the outspoken remarks at a Snehmilan programme.',
      'He also referred to an application and investigation at the Chhota Udepur CID.',
      '“We will protect you as long as you remain members of the family,” the MLA said.',
      'Taking an aggressive stand against illegal mining, he said: “I say it with a drumbeat, I am not afraid of anyone.”'
    ],
    pointsGu: [
      'સ્નેહમિલન કાર્યક્રમમાં બેબાક નિવેદન',
      'છોટાઉદેપુર CIDમાં થયેલી અરજી અને તપાસનો પણ ઉલ્લેખ',
      '“પરિવારના સભ્ય બની રહેશો ત્યાં સુધી બચાવ કરીશું”',
      'ગેરકાયદે ખનન કરનારાઓ સામે આક્રમક વલણ: “ડંકો વગાડીને કહું છું, કોઈનાથી ડરતો નથી”'
    ],
    tags: ['Dabhoi', 'Shailesh Mehta', 'Illegal Mining'],
    cardTag: 'ડભોઈ'
  },
  {
    code: 'DgEsyZUIBIB',
    kind: 'reel',
    publishedAt: '2026-11-23T06:07:38.000Z',
    category: 'Politics',
    videoCategory: 'Vadodara Politics',
    filterType: 'Bulletins',
    location: 'Padra',
    title: 'Padra Congress members join BJP; MLA Chaitanyasinh Zala challenges Rahul Gandhi to a debate',
    titleGu: 'પાદરા કોંગ્રેસમાં ગાબડું: ધારાસભ્યની રાહુલ ગાંધીને ચર્ચાની ચેલેન્જ',
    excerpt: 'Members of Padra municipality and the taluka panchayat, along with a large number of Congress workers, have joined the BJP.',
    excerptGu: 'વડોદરા જિલ્લાના પાદરા તાલુકા અને શહેર કોંગ્રેસમાં મોટું ગાબડું પડ્યું છે; પાદરા નગરપાલિકાના સદસ્યો અને તાલુકા પંચાયતના સદસ્યો સાથે મોટી સંખ્યામાં કોંગ્રેસ કાર્યકરો ભાજપમાં જોડાયા.',
    points: [
      'The switch is a major blow to the Congress in Padra taluka and town.',
      'On the occasion, Padra MLA Chaitanyasinh Zala challenged Rahul Gandhi to debate him.',
      '“If you want a debate, an MLA is enough for you; our Prime Minister Modi will not need to come,” he said.'
    ],
    pointsGu: [
      'પાદરા તાલુકા અને શહેર કોંગ્રેસમાં મોટું ગાબડું',
      'પાદરાના ધારાસભ્ય ચૈતન્યસિંહ ઝાલાએ રાહુલ ગાંધીને ચર્ચા (ડિબેટ)ની ચેલેન્જ આપી',
      '“ચર્ચા કરવી હોય તો ધારાસભ્ય તમને કાફી છે, અમારા વડાપ્રધાન મોદીજીને આવવાની જરૂર નહીં પડે”'
    ],
    tags: ['Padra', 'BJP', 'Congress'],
    cardTag: 'પાદરા',
    isTrending: true
  },
  {
    code: 'DgDP6y8oDLh',
    kind: 'reel',
    publishedAt: '2026-11-22T16:36:08.000Z',
    category: 'City',
    videoCategory: 'Vadodara District',
    filterType: 'Ground reports',
    location: 'Udalpur, Desar',
    title: 'Modern-day Shravan Kumar: Bihar youth running to the 12 Jyotirlingas for his mother reaches Desar',
    titleGu: 'કળિયુગના શ્રવણકુમાર! માતા માટે 12 જ્યોતિર્લિંગની દોડીને યાત્રા',
    excerpt: 'Monubhai, a 19-year-old devotee of Shiva from Bihar, has vowed to run to the 12 Jyotirlingas and the Char Dham so that his mother recovers from her illness. He reached Udalpur village in Desar taluka.',
    excerptGu: 'માતાની બીમારીમાંથી મુક્તિ મળે તે માટે બિહારના 19 વર્ષીય શિવભક્ત મોનુભાઈએ 12 જ્યોતિર્લિંગ અને ચારધામની દોડીને યાત્રા કરવાની માનતા રાખી છે; તેઓ ડેસર તાલુકાના ઉદલપુર ગામે પહોંચ્યા.',
    points: [
      'Villagers and Shiva devotees gave him a grand welcome to the beat of a DJ.',
      'He has completed darshan at 8 Jyotirlingas so far and has now reached Gujarat.',
      'He runs 30 to 50 kilometres every day.',
      'Villagers gathered in Udalpur chanting “Har Har Mahadev”, and Desar police made security arrangements.',
      'Seeing his devotion to his mother and to Shiva, people have called him the “Shravan Kumar of Kaliyug”.'
    ],
    pointsGu: [
      'ગ્રામજનો અને શિવભક્તોએ ડીજેના તાલે ભવ્ય સ્વાગત કર્યું',
      'અત્યાર સુધીમાં 8 જ્યોતિર્લિંગનાં દર્શન પૂર્ણ કરી ગુજરાત પહોંચ્યા',
      'દરરોજ 30થી 50 કિલોમીટર દોડીને યાત્રા',
      'ઉદલપુરમાં ‘હર હર મહાદેવ’ના નાદ સાથે ગ્રામજનો ઉમટી પડ્યા, ડેસર પોલીસ દ્વારા બંદોબસ્ત ગોઠવાયો',
      'લોકોએ મોનુભાઈને ‘કળિયુગના શ્રવણકુમાર’નું બિરુદ આપ્યું'
    ],
    tags: ['Desar', 'Shivbhakt', 'Har Har Mahadev'],
    cardTag: 'ડેસર',
    isTrending: true
  },
  {
    code: 'Dfy2TaWIMso',
    kind: 'reel',
    publishedAt: '2026-11-16T07:44:27.000Z',
    category: 'City',
    videoCategory: 'Vadodara Breaking',
    filterType: 'Bulletins',
    location: 'Bill-Chapad Road',
    title: 'Man killed after collision with VMC garbage van on Bill-Chapad Road; van had no number plate',
    titleGu: 'મનપાની કચરા ગાડીની અડફેટે યુવકનું મોત: ગાડી પર નંબર પ્લેટ જ નહીં',
    excerpt: 'Pravinbhai Tadvi, who was returning after dropping off his mother, died in a collision with a Vadodara Municipal Corporation garbage van on Bill-Chapad Road.',
    excerptGu: 'વડોદરાના બિલ-ચાપડ રોડ પર મહાનગરપાલિકાની કચરા ગાડી સાથે ટક્કરમાં માતાને મૂકીને પરત ફરી રહેલા પ્રવીણભાઈ તડવીનું મોત નીપજ્યું.',
    points: [
      'The garbage van involved in the accident had no number plate.',
      'Some time ago, a child was also killed after being hit by a garbage van in Makarpura.',
      'The accident again raises questions about the safety and operation of the corporation’s garbage vans.'
    ],
    pointsGu: [
      'અકસ્માત સર્જનાર કચરા ગાડી પર નંબર પ્લેટ જ નહોતી',
      'થોડા સમય અગાઉ મકરપુરામાં પણ કચરા ગાડીની અડફેટે બાળકનું મોત થયું હતું',
      'મનપાની કચરા ગાડીઓની સુરક્ષા અને સંચાલન સામે ફરી સવાલો'
    ],
    tags: ['Vadodara', 'VMC', 'Road Safety'],
    isTrending: true
  },
  {
    code: 'Dfy1qDMIQNK',
    kind: 'reel',
    publishedAt: '2026-11-16T07:38:48.000Z',
    category: 'Crime',
    videoCategory: 'Vadodara Breaking',
    filterType: 'Bulletins',
    location: 'SSG Hospital',
    title: 'MD drugs seized from a Thar near SSG Hospital; is Vadodara’s drug network active again?',
    titleGu: 'SSG હોસ્પિટલ પાસે થારમાંથી MD ડ્રગ્સ ઝડપાયું: વડોદરામાં ફરી એક્ટિવ થયું ડ્રગ્સ નેટવર્ક?',
    excerpt: 'MD drugs were seized from a Thar vehicle near SSG Hospital in a joint operation by the LCB and police.',
    excerptGu: 'વડોદરાની SSG હોસ્પિટલ પાસે LCB અને પોલીસની સંયુક્ત કાર્યવાહીમાં એક થાર ગાડીમાંથી MD ડ્રગ્સ ઝડપાયું.',
    points: [
      'Preliminary details put the seizure at about 11 grams of MD drugs.',
      'Police are investigating every angle, including whether the accused was under the influence.',
      'The accused has been sent to jail.',
      'If you have any information about drugs, inform the police immediately.'
    ],
    pointsGu: [
      'આશરે 11 ગ્રામ MD ડ્રગ્સ ઝડપાયું હોવાની પ્રાથમિક વિગત',
      'આરોપી નશામાં હતો કે કેમ સહિતના તમામ પાસાઓ પર તપાસ',
      'હાલ આરોપી જેલ હવાલે',
      'ડ્રગ્સ અંગે કોઈ માહિતી હોય તો તરત પોલીસને જાણ કરો'
    ],
    tags: ['Vadodara Police', 'LCB', 'Drugs'],
    isBreaking: true,
    isTrending: true
  },
  {
    code: 'Dfy0jOXISUU',
    kind: 'reel',
    publishedAt: '2026-11-16T07:29:08.000Z',
    category: 'City',
    videoCategory: 'Vadodara News',
    filterType: 'Ground reports',
    location: 'Karelibaug',
    title: 'Jai Jalaram: devotees throng Karelibaug temple on Jalaram Bapa’s 227th birth anniversary',
    titleGu: 'જય જલારામ! જલારામ બાપાની 227મી જન્મજયંતિની ભક્તિભાવપૂર્વક ઉજવણી',
    excerpt: 'Devotees gathered from early morning for darshan at the Jalaram temple in Karelibaug, Vadodara, to mark the 227th birth anniversary of Sant Shiromani Jalaram Bapa.',
    excerptGu: 'વડોદરાના કારેલીબાગ સ્થિત જલારામ મંદિરે વહેલી સવારથી જ ભક્તો દર્શન માટે ઉમટી પડ્યા.',
    points: [
      'Devotees of all ages, from young children to the elderly, came for darshan.',
      'Gujarat government chief whip and Raopura MLA Balkrishna Shukla also offered prayers and sought blessings.',
      'Jalaram Bapa’s message of service, dedication and humanity is summed up in his motto: “Service is the highest duty.”'
    ],
    pointsGu: [
      'નાના બાળકોથી લઈને વડીલો સુધીના શ્રદ્ધાળુઓએ બાપાના દર્શન કરી ધન્યતા અનુભવી',
      'ગુજરાત સરકારના મુખ્ય દંડક અને રાવપુરાના ધારાસભ્ય બાળકૃષ્ણ શુક્લાએ પણ જલારામ બાપાના દર્શન કરી આશીર્વાદ મેળવ્યા',
      'સેવા, સમર્પણ અને માનવતાનો સંદેશ આપનાર જલારામ બાપાનો જીવનમંત્ર હતો, “સેવા એ જ પરમધર્મ”'
    ],
    tags: ['Vadodara', 'Jalaram Jayanti', 'Karelibaug'],
    isTrending: true
  },
  {
    code: 'Dfy0DHXoUy0',
    kind: 'reel',
    publishedAt: '2026-11-16T07:24:45.000Z',
    category: 'Crime',
    videoCategory: 'Vadodara Breaking',
    filterType: 'Bulletins',
    location: 'Vadodara',
    title: 'Habitual vehicle thief caught; three stolen two-wheelers recovered',
    titleGu: 'વડોદરામાં રીઢો વાહનચોર ઝડપાયો: ચોરીના 3 ટુ-વ્હીલર કબજે',
    excerpt: 'Acting on a tip-off, the City police surveillance team caught Bhupendra Rana, a habitual thief who stole two-wheelers from the Mangal Bazar, Bank Road and Varasiya areas.',
    excerptGu: 'વડોદરાના મંગળબજાર, બેન્ક રોડ અને વારસિયા વિસ્તારમાંથી ટુ-વ્હીલરની ચોરી કરનાર રીઢા વાહનચોર ભુપેન્દ્ર રાણાને સિટી પોલીસની સર્વેલન્સ ટીમે બાતમીના આધારે ઝડપી પાડ્યો.',
    points: [
      'Three stolen two-wheelers were recovered from the accused.',
      'Three cases at City police station and Varasiya police station have been solved.',
      'Always lock the handle when you park your vehicle.'
    ],
    pointsGu: [
      'આરોપી પાસેથી ચોરીના ત્રણ ટુ-વ્હીલર કબજે',
      'સિટી પોલીસ અને વારસિયા પોલીસ સ્ટેશનના ત્રણ ગુનાનો ભેદ ઉકેલાયો',
      'વાહન પાર્ક કરો ત્યારે હેન્ડલ લોક જરૂર લગાવો'
    ],
    tags: ['Vadodara Police', 'Vehicle Theft']
  },
  {
    code: 'DfxamxgoDQN',
    kind: 'reel',
    publishedAt: '2026-11-15T18:23:11.000Z',
    category: 'City',
    videoCategory: 'Vadodara Breaking',
    filterType: 'Bulletins',
    location: 'Makarpura railway station',
    title: 'Youth suffers severe electric shock after climbing goods train container at Makarpura station',
    titleGu: 'માલગાડીના કન્ટેનર પર ચઢેલા યુવકને લાગ્યો જોરદાર વીજ કરંટ',
    excerpt: 'A youth aged 18 to 20 suffered a severe electric shock after climbing onto a goods train container at Makarpura railway station in Vadodara.',
    excerptGu: 'વડોદરાના મકરપુરા રેલવે સ્ટેશન પર 18-20 વર્ષનો એક યુવક માલગાડીના કન્ટેનર પર ચઢી જતાં તેને જોરદાર વીજ કરંટ લાગ્યો.',
    points: [
      'The youth is reported to live near Maneja crossing.',
      'Why he climbed onto the container, whether to make a reel or for some other reason, will be known only after the police investigation.',
      'Never risk your life for a reel or a stunt. The high-voltage overhead wires above trains are deadly.'
    ],
    pointsGu: [
      'યુવક માણેજા ક્રોસિંગ નજીક રહેતો હોવાનું જાણવા મળ્યું છે',
      'યુવક કન્ટેનર પર કેમ ચઢ્યો હતો, રીલ બનાવવા કે અન્ય કોઈ કારણે, તેનો ખુલાસો પોલીસ તપાસ બાદ જ થશે',
      'રીલ કે સ્ટંટ માટે ક્યારેય જીવ જોખમમાં ન મૂકો. ટ્રેનના ઉપરના હાઈ વોલ્ટેજ વાયર જીવલેણ છે'
    ],
    tags: ['Makarpura', 'Railway Safety']
  },
  {
    code: 'DfhT-heIYT5',
    kind: 'reel',
    publishedAt: '2026-11-09T12:17:25.000Z',
    category: 'City',
    videoCategory: 'Vadodara News',
    filterType: 'Ground reports',
    location: 'Vadodara',
    title: '62 fire calls in 24 hours over Diwali; fire brigade on the run all night, no casualties',
    titleGu: 'દિવાળીમાં 24 કલાકમાં આગના 62 કોલ: ફાયર બ્રિગેડ રાતભર દોડતું રહ્યું',
    excerpt: 'Amid the Diwali fireworks, Vadodara saw many fires, but the alertness of the fire department averted any major disaster.',
    excerptGu: 'દિવાળીની આતશબાજી વચ્ચે વડોદરા શહેરમાં આગની અનેક ઘટનાઓ સામે આવી, પરંતુ ફાયર વિભાગની સતર્કતાથી કોઈ મોટી દુર્ઘટના ટળી.',
    points: [
      '62 fire calls in all in 24 hours.',
      '44 calls after 10 p.m. and 18 during the day.',
      'Most fires started when sparks from firecrackers fell on garbage.',
      'Not a single major call, and no casualties.',
      'In an emergency, 112 works, and the old numbers 100 and 101 are also active.'
    ],
    pointsGu: [
      '24 કલાકમાં આગના કુલ 62 કોલ',
      'રાત્રે 10 વાગ્યા બાદ 44 અને દિવસ દરમિયાન 18 કોલ',
      'મોટાભાગની આગ ફટાકડાની ચિનગારી કચરામાં પડતાં લાગી',
      'એક પણ મેજર કોલ નહીં, કોઈ જાનહાનિ નહીં',
      'ઈમરજન્સીમાં 112 સાથે જૂના 100 અને 101 નંબર પણ કાર્યરત છે'
    ],
    tags: ['Vadodara Fire Brigade', 'Diwali Safety'],
    isTrending: true
  },
  {
    code: 'DfNA4i2oANS',
    kind: 'reel',
    publishedAt: '2026-11-01T15:05:46.000Z',
    category: 'City',
    videoCategory: 'Vadodara News',
    filterType: 'Ground reports',
    location: 'Mangal Bazar',
    title: 'Last Sunday before Diwali: shoppers pack Mangal Bazar',
    titleGu: 'દિવાળી પહેલાનો છેલ્લો રવિવાર: મંગળ બજારમાં ખરીદદારોની ભારે ભીડ',
    excerpt: 'On the last Sunday before Diwali, Vadodara’s markets were full of shoppers, with heavy crowds in the Mangal Bazar area thanks to the Sunday holiday.',
    excerptGu: 'દિવાળી પહેલાના છેલ્લા રવિવારે વડોદરાના બજારોમાં ખરીદીનો માહોલ જામ્યો. રવિવારની રજાને પગલે મંગળ બજાર વિસ્તારમાં ખરીદદારોની ભારે ભીડ જોવા મળી.',
    points: [
      'Brisk buying of clothes and a range of Diwali goods.',
      'Residents came out to shop with their families.',
      'Shoppers were especially keen on children’s clothes.',
      'Traders are upbeat about Diwali business.'
    ],
    pointsGu: [
      'કપડાં અને દિવાળીની વિવિધ ચીજવસ્તુઓની ધૂમ ખરીદી',
      'પરિવાર સાથે ખરીદી કરવા પહોંચ્યા નાગરિકો',
      'બાળકોનાં કપડાંની ખરીદીમાં ગ્રાહકોનો ઉત્સાહ',
      'વેપારીઓમાં દિવાળીના વેપારને લઈને ઉત્સાહનો માહોલ'
    ],
    tags: ['Vadodara', 'Mangal Bazar', 'Diwali 2026'],
    isTrending: true
  },
  {
    code: 'DfM6Rl-IWkA',
    kind: 'reel',
    publishedAt: '2026-11-01T14:08:01.000Z',
    category: 'City',
    videoCategory: 'Vadodara News',
    filterType: 'Bulletins',
    location: 'Chhani canal',
    title: 'Bodies of a woman and an 8-month-old girl found in Chhani canal; police appeal for help to identify her',
    titleGu: 'છાણી કેનાલમાંથી મહિલા અને 8 મહિનાની બાળકીના શબ મળ્યા: ઓળખ માટે મદદ કરો',
    excerpt: 'The bodies of a woman and an eight-month-old baby girl were found in the Chhani canal in Vadodara. Fatehgunj police have begun efforts to identify the woman and investigate what happened.',
    excerptGu: 'વડોદરાની છાણી કેનાલમાંથી એક મહિલા અને 8 મહિનાની માસૂમ બાળકીના શબ મળતા ચકચાર મચી ગઈ. ફતેગંજ પોલીસે ઓળખ અને ઘટનાની તપાસ હાથ ધરી છે.',
    points: [
      'The two are suspected to be mother and daughter.',
      'Eyewitnesses claim they were still breathing when they were pulled out.',
      'It is alleged that the ambulance did not arrive in time.',
      'The name ‘Rashmika’ was found written on the woman’s hand.',
      'Fatehgunj police are working to identify her and are investigating the incident.',
      'If you have any information about the woman, please contact Fatehgunj police, and share this story to help identify her.',
      'If you or someone you know is under mental stress, you can talk to the Tele-MANAS helpline 14416 for free.'
    ],
    pointsGu: [
      'બંને માતા-પુત્રી હોવાની આશંકા',
      'બહાર કાઢ્યા ત્યારે શ્વાસ ચાલતા હોવાનો પ્રત્યક્ષદર્શીઓનો દાવો',
      'એમ્બ્યુલન્સ સમયસર ન આવી હોવાનો આક્ષેપ',
      'મહિલાના હાથ પર ‘રશ્મિકા’ નામ લખેલું મળ્યું',
      'ફતેગંજ પોલીસે ઓળખ અને ઘટનાની તપાસ હાથ ધરી છે',
      'આ મહિલા વિશે કોઈ માહિતી હોય તો ફતેગંજ પોલીસનો સંપર્ક કરો. ઓળખ થઈ શકે તે માટે આ સમાચાર શેર કરો',
      'જો તમે કે તમારા કોઈ પરિચિત માનસિક તણાવમાં હોય તો Tele-MANAS હેલ્પલાઈન 14416 પર મફત વાત કરી શકો છો'
    ],
    tags: ['Vadodara', 'Chhani Canal', 'Vadodara Police']
  },
  {
    code: 'DfMJnvCo5u_',
    kind: 'reel',
    publishedAt: '2026-11-01T07:02:52.000Z',
    category: 'City',
    videoCategory: 'Vadodara News',
    filterType: 'Ground reports',
    location: 'Bill Canal Road, Ward 12',
    title: 'Ward 12: streetlights finally come up on Bill Canal Road after Congress torch protest',
    titleGu: 'મશાલ યાત્રા બાદ વોર્ડ 12માં લાઈટો લાગી: બિલ કેનાલ રોડ પર સ્ટ્રીટલાઈટ શરૂ',
    excerpt: 'Bill Canal Road in Ward 12 had been dark for a long time. After a torch protest led by Ward 12 Congress president Rakesh Thakor, the administration coordinated with GEB and installed streetlights.',
    excerptGu: 'વડોદરાના વોર્ડ 12માં બિલ કેનાલ રોડ પર લાંબા સમયથી અંધારાની સમસ્યા હતી. વોર્ડ 12ના કોંગ્રેસ પ્રમુખ રાકેશ ઠાકોરની આગેવાનીમાં મશાલ સળગાવી વિરોધ નોંધાવાયો હતો. ત્યારબાદ તંત્રએ GEB સાથે સંકલન કરી સ્ટ્રીટલાઈટ લગાવી.',
    points: [
      'Bill Canal Road is lit up just before Diwali.',
      'Residents hope the lights will curb theft, chain snatching and anti-social elements.',
      'Congress workers burst crackers to celebrate once the lights came on.'
    ],
    pointsGu: [
      'દિવાળી પહેલા બિલ કેનાલ રોડને રોશનીની ભેટ',
      'ચોરી, ચેઈન સ્નેચિંગ અને અસામાજિક તત્વો પર અંકુશની આશા',
      'લાઈટો લાગતા કોંગ્રેસે ફટાકડા ફોડી ઉજવણી કરી'
    ],
    tags: ['Vadodara', 'Ward 12', 'Bill Canal Road', 'Streetlight'],
    isTrending: true
  },
  {
    code: 'DfMIGSbICDo',
    kind: 'reel',
    publishedAt: '2026-11-01T06:49:34.000Z',
    category: 'Business',
    videoCategory: 'Mandi Watch',
    filterType: 'Ground reports',
    location: 'Diwalipura',
    title: 'Firecrackers up to 30% costlier this Diwali, but crowds still throng Diwalipura market',
    titleGu: 'દિવાળી પહેલા ફટાકડાના ભાવ આસમાને: 20 થી 30% ભાવવધારો, છતાં ખરીદીનો ઉત્સાહ',
    excerpt: 'Vadodara’s Diwalipura firecracker market is packed with Diwali shoppers. With lower production in Sivakasi and costlier raw material, prices are up 20 to 30 per cent this year, yet fancy fireworks remain a big draw.',
    excerptGu: 'વડોદરાના દિવાળીપુરા ફટાકડા બજારમાં દિવાળીની ખરીદી માટે લોકોનો ભારે ઘસારો. શિવાકાશીમાં ઉત્પાદન ઘટતા અને કાચો માલ મોંઘો થતા આ વર્ષે ફટાકડામાં 20 થી 30 ટકા ભાવવધારો થયો છે. છતાં ફેન્સી આતશબાજીનું ભારે આકર્ષણ છે.',
    points: [
      'Lollipop pencils, Pizza Time and gun fountains.',
      'Sky shots and Babu shots from 2 to 7 inches.',
      'Shika running cars, dollar-poker wheels and laser show kothis.',
      'Safe 0.5-inch balloons for children.'
    ],
    pointsGu: [
      'લોલીપોપ પેન્સિલ, પિઝા ટાઈમ, ગન ફાઉન્ટેન',
      '2 થી 7 ઈંચના સ્કાય શોટ અને બાબુ શોટ',
      'શિકા રનિંગ કાર, ડોલર-પોકર વ્હીલ, લેઝર શો કોઠી',
      'બાળકો માટે 0.5 ઈંચના સુરક્ષિત ગુબ્બારા'
    ],
    tags: ['Vadodara', 'Diwali 2026', 'Firecrackers'],
    isTrending: true
  },
  {
    code: 'DfH01h6Iqk2',
    kind: 'reel',
    publishedAt: '2026-10-30T14:44:17.000Z',
    category: 'Politics',
    videoCategory: 'Vadodara News',
    filterType: 'Bulletins',
    location: 'VMC, Vadodara',
    title: 'VMC standing committee approves 12 of 13 development works',
    titleGu: 'VMCની સ્ટેન્ડિંગ કમિટીએ 13માંથી 12 કામોને આપી મંજૂરી',
    excerpt: 'Thirteen development works were placed before the Vadodara Municipal Corporation’s standing committee; 12 were approved and one was rejected.',
    excerptGu: 'વડોદરા મહાનગરપાલિકાની સ્ટેન્ડિંગ કમિટીની બેઠકમાં 13 વિકાસ કામો રજૂ થયા, જેમાંથી 12 મંજૂર અને 1 નામંજૂર.',
    points: [
      'Ward 9: a new water line from Samta police chowky to Saurabh Park.',
      'A new road near Pramukhswami Nagar on the Kalali 40-metre ring road.',
      'Shifting and repair of the old Sayajiganj tank line.',
      'RCC roads in the North Zone, and footpath, service track and parking work in the East Zone.',
      '85 Sakhi Mandal stalls at the Swadeshi fair at Akota Stadium.',
      'Sardar Jayanti: live telecast of the Ekta Parade on LED screens in 19 wards.',
      'Decorative lighting for Diwali and the Narsinhji festival.'
    ],
    pointsGu: [
      'વોર્ડ 9: સમતા પોલીસ ચોકીથી સૌરભ પાર્ક સુધી નવી પાણીની લાઇન',
      'કલાલી 40 મીટર રિંગ રોડ પર પ્રમુખસ્વામી નગર પાસે નવો રસ્તો',
      'જૂની સયાજીગંજ ટાંકીની લાઇન શિફ્ટ અને મરામત',
      'ઉત્તર ઝોન RCC રોડ, પૂર્વ ઝોનમાં ફૂટપાથ-સર્વિસ ટ્રેક-પાર્કિંગનું કામ',
      'અકોટા સ્ટેડિયમ સ્વદેશી મેળામાં સખી મંડળના 85 સ્ટોલ',
      'સરદાર જયંતિ: 19 વોર્ડમાં LED સ્ક્રીન પર એકતા પરેડનું લાઈવ પ્રસારણ',
      'દિવાળી અને નરસિંહજી ઉત્સવ માટે ડેકોરેટિવ લાઇટિંગ'
    ],
    tags: ['Vadodara', 'VMC', 'Development']
  },
  {
    code: 'DfFu683zg5P',
    kind: 'reel',
    publishedAt: '2026-10-29T19:14:07.000Z',
    category: 'City',
    videoCategory: 'Vadodara News',
    filterType: 'Bulletins',
    location: 'Narsinhji ni Pol, MG Road',
    title: 'Deaths of three family members on MG Road: police find three notes, family had debt of about ₹33 lakh',
    titleGu: 'નરસિંહજીની પોળમાં એક જ પરિવારના 3 સભ્યોના મોત: પોલીસને ત્રણ નોટ મળી, આશરે ₹33 લાખનું દેવું',
    excerpt: 'ACP G. B. Babhaniya gave details of the investigation into the deaths of a mother, son and daughter in Narsinhji ni Pol, near Dala Patel ni Pol on MG Road.',
    excerptGu: 'એમજી રોડ, દલા પટેલની પોળ પાસે આવેલી નરસિંહજીની પોળમાં માતા, પુત્ર અને પુત્રીના મોતના મામલે ACP જી. બી. બાભણીયાએ તપાસની વિગતો આપી છે.',
    points: [
      'Police have recovered three separate notes from the deceased.',
      'Preliminary investigation shows the family was under financial strain, with a debt of about ₹33 lakh.',
      'The mobile phones of the deceased have been sent to the FSL for examination.',
      'Further investigation by the police is under way.',
      TELE_MANAS
    ],
    pointsGu: [
      'પોલીસને મૃતકો પાસેથી ત્રણ અલગ-અલગ નોટ મળી આવી છે, જે કબજે કરવામાં આવી છે',
      'પ્રાથમિક તપાસમાં પરિવાર આર્થિક સંકડામણમાં હોવાનું અને અંદાજિત 33 લાખ રૂપિયાનું દેવું હોવાનું સામે આવ્યું છે',
      'મૃતકોના મોબાઈલ ફોન FSLમાં તપાસ માટે મોકલવામાં આવ્યા છે',
      'પોલીસ દ્વારા આગળની તપાસ ચાલી રહી છે',
      TELE_MANAS_GU
    ],
    tags: ['Vadodara', 'MG Road', 'Vadodara Police']
  },
  {
    code: 'DfFuIk4CI3I',
    kind: 'p',
    publishedAt: '2026-10-29T19:07:14.000Z',
    category: 'City',
    videoCategory: 'Vadodara News',
    filterType: 'Ground reports',
    location: 'Tandalja',
    title: 'Customer alleges fly found inside bread packet bought in Tandalja',
    titleGu: 'તાંદલજામાં બ્રેડના પેકેટમાં માખી નીકળ્યાનો ગ્રાહકનો આક્ષેપ',
    excerpt: 'A customer has alleged that a fly was seen inside a packet of Super Bakers bread bought from a shop in the Tandalja area.',
    excerptGu: 'તાંદલજા વિસ્તારની એક દુકાનમાંથી ગ્રાહકે ખરીદેલા Super Bakersના બ્રેડના પેકેટમાં માખી નજરે પડ્યાનો આક્ષેપ.',
    points: [
      'Location: Tandalja, Vadodara.',
      'Product: Super Bakers Atta Whole Wheat Bread.',
      'The complaint raises questions about food quality and hygiene.',
      'Check the packet, date and seal when buying food. Complaints can be filed through FSSAI’s “Food Safety Connect” app.'
    ],
    pointsGu: [
      'સ્થળ: તાંદલજા, વડોદરા',
      'પ્રોડક્ટ: Super Bakers – Atta Whole Wheat Bread',
      'ખાદ્ય ગુણવત્તા અને સ્વચ્છતા સામે ઊભા થયા સવાલો',
      'ખાદ્ય પદાર્થ ખરીદતી વખતે પેકેટ, તારીખ અને સીલ જરૂર ચકાસો. ફરિયાદ માટે FSSAIની “Food Safety Connect” એપનો ઉપયોગ કરી શકાય'
    ],
    tags: ['Vadodara', 'Tandalja', 'Food Safety']
  },
  {
    code: 'DfEbDkGIIw2',
    kind: 'reel',
    publishedAt: '2026-10-29T07:01:17.000Z',
    category: 'City',
    videoCategory: 'Vadodara News',
    filterType: 'Ground reports',
    location: 'Dandiya Bazaar',
    title: 'Dandiya Bazaar: questions over shop steps built on the footpath opposite Vadodara Gas Limited',
    titleGu: 'દાંડિયા બજારમાં ફૂટપાથ પર બાંધકામનો મામલો: વડોદરા ગેસ લિમિટેડ સામે દુકાનના પગથિયાં અંગે સવાલ',
    excerpt: 'Questions have been raised about the steps of a shop opposite Vadodara Gas Limited, which allegedly extend from the footpath onto the road.',
    excerptGu: 'વડોદરા ગેસ લિમિટેડ સામે દુકાનના પગથિયાં અંગે સવાલો ઊભા થયા છે; ફૂટપાથથી રોડ સુધી બાંધકામ થયાનો આક્ષેપ છે.',
    points: [
      'The construction allegedly extends from the footpath onto the road.',
      'There is a demand to check whether the shop has BU (building use) permission.',
      'Does the actual construction match the approved plan?',
      'The footpath near the adjacent bank is also said to be blocked.',
      'Questions have been raised about the work of the corporation’s town planning department.',
      'Will the ward officer and the encroachment branch inspect the site?',
      'In the video: what Municipal Commissioner Arun Mahesh Babu said.'
    ],
    pointsGu: [
      'ફૂટપાથથી રોડ સુધી બાંધકામ થયાનો આક્ષેપ',
      'દુકાનની BU પરમિશન છે કે નહીં? તપાસની માગ',
      'મંજૂર નકશો અને વાસ્તવિક બાંધકામ વચ્ચે મેળ છે કે નહીં?',
      'બાજુની બેંક પાસે પણ ફૂટપાથ રોકાયો હોવાનો દાવો',
      'મનપાના ટાઉન પ્લાનિંગ વિભાગની કામગીરી સામે સવાલો',
      'વોર્ડ ઓફિસર અને દબાણ શાખા સ્થળ તપાસ કરશે?',
      'વીડિયોમાં જુઓ મ્યુનિસિપલ કમિશનર અરુણ મહેશ બાબુએ શું કહ્યું'
    ],
    tags: ['Vadodara', 'VMC', 'Dandiya Bazaar'],
    isTrending: true
  },
  {
    code: 'DfEYyiqoeeR',
    kind: 'p',
    publishedAt: '2026-10-29T06:41:29.000Z',
    category: 'City',
    videoCategory: 'Vadodara District',
    filterType: 'Ground reports',
    location: 'Bhadarva, Savli',
    title: 'Savli: man, 55, dies after being caught between two fighting cows in Bhadarva village',
    titleGu: 'સાવલી: ભાદરવા ગામે બે લડતી ગાયોની અડફેટે આધેડનું કરુણ મોત',
    excerpt: 'Devisinh Manubhai Vaghela (Rana), 55, was caught in a fight between two cows on the outskirts of the village and died after brief treatment.',
    excerptGu: 'ગામની ભાગોળે બે ગાયો વચ્ચેની લડાઈ દરમિયાન 55 વર્ષીય દેવીસિંહ મનુભાઈ વાઘેલા (રણા) અડફેટે આવ્યા હતા. ટૂંકી સારવાર બાદ તેમનું મોત નીપજ્યું.',
    points: [
      'Location: Bhadarva, Savli taluka, Vadodara district.',
      'The cows gored him, causing serious injuries.',
      'His death has left the whole village in mourning.',
      'Keep a safe distance from animals that are fighting or agitated on the road.'
    ],
    pointsGu: [
      'સ્થળ: ભાદરવા, તા. સાવલી, જિ. વડોદરા',
      'ગાયોએ શિંગડે ભેરવીને તેમને ગંભીર ઈજાઓ પહોંચાડી હતી',
      'તેમના મોતના પગલે સમગ્ર ગામમાં શોકની લાગણી પ્રસરી ગઈ છે',
      'રસ્તા પર લડતા કે ભડકેલા પશુઓથી સલામત અંતર રાખો'
    ],
    tags: ['Savli', 'Vadodara District']
  },
  {
    code: 'DfEYoSdoNSG',
    kind: 'reel',
    publishedAt: '2026-10-29T06:40:05.000Z',
    category: 'Crime',
    videoCategory: 'Vadodara Breaking',
    filterType: 'Bulletins',
    location: 'Vadodara',
    title: 'Court rejects murder accused Chirag Pandya’s plea for transfer from Surat jail to Vadodara jail',
    titleGu: 'હત્યાના આરોપીને વડોદરા જેલમાં એન્ટ્રી નહીં: ચિરાગ પંડ્યાની ટ્રાન્સફર અરજી કોર્ટે ફગાવી',
    excerpt: 'The court turned down the plea of Chirag Pandya, who sought a transfer from Surat jail to Vadodara jail citing family visits and a threat to his life.',
    excerptGu: 'સુરતથી વડોદરા જેલમાં ટ્રાન્સફર માંગતા ચિરાગ પંડ્યાને કોર્ટનો ઝટકો; પરિવારની મુલાકાત અને જાનના જોખમની દલીલ સાથે કરેલી અરજી નામંજૂર.',
    points: [
      'The plea cited family visits and a threat to his life.',
      'A report cited earlier fights with prisoners and illegal possession of a mobile phone in Vadodara jail.',
      'The accused’s brother is also lodged in Vadodara jail, raising fears of misconduct.',
      'The court dismissed the plea after arguments by public prosecutor P. C. Patel.',
      'The court took a firm stand: no relief for those who spread unrest in jail.'
    ],
    pointsGu: [
      'પરિવારની મુલાકાત અને જાનના જોખમની દલીલ સાથે કરેલી અરજી નામંજૂર',
      'વડોદરા જેલમાં અગાઉ કેદીઓ સાથે મારામારી અને ગેરકાયદે મોબાઈલ રાખ્યાનો રિપોર્ટ',
      'આરોપીના ભાઈ પણ વડોદરા જેલમાં બંધ હોવાથી ગેરપ્રવૃત્તિની આશંકા',
      'સરકારી વકીલ પી.સી. પટેલની દલીલો બાદ કોર્ટે અરજી ફગાવી',
      'જેલમાં અશાંતિ ફેલાવનારને રાહત નહીં: કોર્ટનું કડક વલણ'
    ],
    tags: ['Vadodara', 'Vadodara Court']
  },
  {
    code: 'DfEX4R8IYRB',
    kind: 'reel',
    publishedAt: '2026-10-29T06:33:32.000Z',
    category: 'Crime',
    videoCategory: 'Vadodara Breaking',
    filterType: 'Bulletins',
    location: 'Navayard Road',
    title: 'Bogus doctor running a clinic without a degree caught on Navayard Road',
    titleGu: 'ડિગ્રી વગર દવાખાનું ચલાવતો બોગસ ડોક્ટર ઝડપાયો',
    excerpt: 'The SOG has caught Dinesh alias Bharuchi Don, who has passed only Class 10, running a clinic as a doctor since 2022.',
    excerptGu: 'માત્ર ધોરણ 10 પાસ દિનેશ ઉર્ફે ભરૂચી ડોનને SOGએ ઝડપી પાડ્યો; વર્ષ 2022થી ડોક્ટર બનીને ક્લિનિક ચલાવતો હતો.',
    points: [
      'The raid was carried out at Sainath Clinic in Shrinathpuram Apartment, Navayard Road.',
      'He was found giving allopathic medicines and injections to patients.',
      'He had been running the clinic as a doctor since 2022.',
      'Cough syrup, antibiotics, painkillers, injections and medical equipment were seized.',
      'Rubber stamps and identity cards he used as a doctor were also found.',
      'Goods worth ₹20,874 in all were seized.',
      'The action was taken in the presence of the medical officer of the Urban Primary Health Centre.',
      'Before taking treatment, check the doctor’s degree and registration.'
    ],
    pointsGu: [
      'નવાયાર્ડ રોડ, શ્રીનાથપુરમ એપાર્ટમેન્ટના સાંઈનાથ ક્લિનિકમાં દરોડો',
      'દર્દીઓને એલોપેથીક દવાઓ અને ઇન્જેક્શન આપતો હોવાનો ખુલાસો',
      'વર્ષ 2022થી ડોક્ટર બનીને ચલાવતો હતો ક્લિનિક',
      'કફ સિરપ, એન્ટિબાયોટિક, પેઇનકિલર, ઇન્જેક્શન અને મેડિકલ સાધનો કબજે',
      'ડોક્ટર તરીકે વપરાતા રબર સ્ટેમ્પ અને ઓળખપત્રો પણ મળ્યાં',
      'કુલ ₹20,874નો મુદ્દામાલ જપ્ત',
      'અર્બન પ્રાઇમરી હેલ્થ સેન્ટરના તબીબી અધિકારીની હાજરીમાં કાર્યવાહી',
      'સારવાર કરાવતા પહેલાં ડોક્ટરની ડિગ્રી અને રજિસ્ટ્રેશન જરૂર તપાસો'
    ],
    tags: ['Vadodara', 'Bogus Doctor', 'SOG'],
    isBreaking: true,
    isTrending: true
  },
  {
    code: 'DfEU0GLoApr',
    kind: 'reel',
    publishedAt: '2026-10-29T06:06:45.000Z',
    category: 'City',
    videoCategory: 'Vadodara Breaking',
    filterType: 'Ground reports',
    location: 'Savli',
    title: 'Savli school accused of holding Class 7 exam before the scheduled date',
    titleGu: 'સાવલીની સ્કૂલમાં પરીક્ષા પહેલાં જ લેવાઈ ગઈ પરીક્ષા!',
    excerpt: 'Gyanshakti Residential School of Excellence in Savli is accused of serious negligence for holding a Class 7 exam ahead of the date set by the government.',
    excerptGu: 'સાવલી સ્થિત જ્ઞાનશક્તિ રેસિડેન્શિયલ સ્કૂલ ઑફ એક્સેલન્સની ગંભીર બેદરકારીનો આક્ષેપ.',
    points: [
      'The Class 7 Social Science paper scheduled for 29 October was held before that date.',
      'More than about 200 students had already taken the exam.',
      'The school is accused of breaking the timetable set by the government.',
      'The institution is alleged to have held the exam on its own.',
      'Other students in the district will take the same paper on 29 October.',
      'The episode raises serious questions about exam secrecy and arrangements, and about who is responsible.'
    ],
    pointsGu: [
      'ધોરણ 7નું સામાજિક વિજ્ઞાનનું 29 ઓક્ટોબરનું પેપર નિર્ધારિત તારીખ પહેલાં જ લેવાયું',
      'અંદાજે 200થી વધુ વિદ્યાર્થીઓએ અગાઉથી જ આપી દીધી પરીક્ષા',
      'સરકારે નક્કી કરેલા સમયપત્રકના ભંગનો આક્ષેપ',
      'સંસ્થાએ પોતાની રીતે પરીક્ષા યોજી હોવાનો આક્ષેપ',
      'આ જ પેપર જિલ્લાના અન્ય વિદ્યાર્થીઓ 29 ઓક્ટોબરે આપશે',
      'પરીક્ષાની ગુપ્તતા અને વ્યવસ્થા સામે ગંભીર સવાલો, જવાબદાર કોણ?'
    ],
    tags: ['Savli', 'Education'],
    isTrending: true
  },
  {
    code: 'DfDSmGZoTgl',
    kind: 'reel',
    publishedAt: '2026-10-28T20:28:07.000Z',
    category: 'City',
    videoCategory: 'Vadodara News',
    filterType: 'Bulletins',
    location: 'MG Road',
    title: 'Three members of a family found dead on MG Road; police investigating',
    titleGu: 'એમજી રોડ પર એક જ પરિવારના 3 સભ્યોનાં મોત',
    excerpt: 'The deaths of a mother, son and daughter have left the area in grief. Preliminary investigation suggests a suspected suicide; the cause is still unclear.',
    excerptGu: 'માતા, પુત્ર અને પુત્રીનાં મોતથી વિસ્તારમાં શોકનો માહોલ છવાયો છે. પ્રાથમિક તપાસમાં આત્મહત્યાની આશંકા વ્યક્ત કરાઈ છે.',
    points: [
      'Location: Dala Patel ni Pol, Narsinhji ni Pol, MG Road.',
      'Two years ago, the head of the family died of a heart attack.',
      'After his father’s death, the son had returned from Canada.',
      'Police and senior officers reached the spot.',
      'The cause is still unclear and the police investigation is continuing.',
      TELE_MANAS
    ],
    pointsGu: [
      'સ્થળ: દલા પટેલની પોળ, નરસિંહજીની પોળ, એમજી રોડ',
      'બે વર્ષ પહેલાં ઘરના મોભીનું હૃદયરોગના હુમલાથી અવસાન થયું હતું',
      'પિતાના અવસાન બાદ પુત્ર કેનેડાથી પરત આવ્યો હતો',
      'પોલીસ અને ઉચ્ચ અધિકારીઓ ઘટના સ્થળે પહોંચ્યા',
      'ઘટનાનું કારણ હજુ અકબંધ, પોલીસ તપાસ ચાલુ',
      TELE_MANAS_GU
    ],
    tags: ['Vadodara', 'MG Road']
  },
  {
    code: 'DfB5WPmoQi7',
    kind: 'reel',
    publishedAt: '2026-10-28T07:28:16.000Z',
    category: 'Crime',
    videoCategory: 'Vadodara Breaking',
    filterType: 'Ground reports',
    location: 'National Highway 8',
    title: 'Bulldozer run over foreign liquor worth ₹1.74 crore seized by five Zone-3 police stations',
    titleGu: '₹1.74 કરોડના વિદેશી દારૂ પર ફરી વળ્યું બુલડોઝર',
    excerpt: 'Liquor worth crores seized by five police stations of Zone 3 was destroyed on an open plot near L&T Circuit House on National Highway 8.',
    excerptGu: 'ઝોન-3ના પાંચ પોલીસ સ્ટેશનનો કરોડોનો દારૂ નેશનલ હાઈવે-8 પર એલ એન્ડ ટી સર્કિટ હાઉસ નજીક ખુલ્લા પ્લોટમાં નાશ કરાયો.',
    points: [
      'The action took place on an open plot near L&T Circuit House on National Highway 8.',
      'A bulldozer was run over foreign liquor worth more than ₹1.74 crore.',
      'The stock had been seized by Manjalpur, Makarpura, Kapurai, Wadi and Panigate police stations.',
      'It was disposed of in the presence of police officers and the prohibition department.',
      'The action is part of enforcing the prohibition law.'
    ],
    pointsGu: [
      'નેશનલ હાઈવે-8 પર એલ એન્ડ ટી સર્કિટ હાઉસ નજીક ખુલ્લા પ્લોટમાં કાર્યવાહી',
      '₹1 કરોડ 74 લાખથી વધુના વિદેશી દારૂના જથ્થા પર ફેરવાયું બુલડોઝર',
      'માંજલપુર, મકરપુરા, કપુરાઈ, વાડી અને પાણીગેટ પોલીસ સ્ટેશનનો મુદ્દામાલ',
      'પોલીસ અધિકારીઓ અને નશાબંધી શાખાની હાજરીમાં નિકાલ',
      'દારૂબંધીના કાયદાના અમલના ભાગરૂપે પોલીસની મોટી કાર્યવાહી'
    ],
    tags: ['Vadodara Police', 'Prohibition'],
    isTrending: true
  },
  {
    code: 'DfB3r7CILKL',
    kind: 'reel',
    publishedAt: '2026-10-28T07:13:45.000Z',
    category: 'Crime',
    videoCategory: 'Vadodara Breaking',
    filterType: 'Bulletins',
    location: 'Tarsali bypass',
    title: 'Liquor cutting busted on Tarsali bypass: goods worth ₹30.75 lakh seized, three held',
    titleGu: 'તરસાલી બાયપાસ પર દારૂનું કટિંગ ઝડપાયું: ₹30.75 લાખનો મુદ્દામાલ કબજે, 3 આરોપીઓ ઝડપાયા',
    excerpt: 'Makarpura police caught liquor being shifted between cars in the parking area of Dwarkesh Highview Society.',
    excerptGu: 'મકરપુરા પોલીસની મોટી કાર્યવાહી: દ્વારકેશ હાઇવ્યુ સોસાયટીના પાર્કિંગમાં ચાલતું હતું દારૂનું કટિંગ.',
    points: [
      '1,855 units of foreign liquor and beer were seized from two cars.',
      'Seized: liquor and beer worth ₹5.50 lakh, two cars worth ₹23 lakh and five mobile phones worth ₹2.25 lakh.',
      'Several prohibition cases have been registered against the accused before.',
      'A case has been registered under the Prohibition Act and further investigation has begun.'
    ],
    pointsGu: [
      'બે કારમાંથી વિદેશી દારૂ અને બિયરના 1,855 નંગ જપ્ત',
      '₹5.50 લાખનો દારૂ-બિયર, ₹23 લાખની 2 કાર અને ₹2.25 લાખના 5 મોબાઇલ કબજે',
      'આરોપીઓ સામે અગાઉ પણ પ્રોહિબિશનના અનેક ગુના નોંધાયેલા',
      'પ્રોહિબિશન એક્ટ હેઠળ ગુનો નોંધી વધુ તપાસ શરૂ'
    ],
    tags: ['Makarpura', 'Prohibition'],
    isTrending: true
  },
  {
    code: 'DeO-1bAoUzb',
    kind: 'reel',
    publishedAt: '2026-10-08T12:54:57.000Z',
    category: 'Crime',
    videoCategory: 'Vadodara Breaking',
    filterType: 'Bulletins',
    location: 'Vadodara',
    title: 'Over 20 kg of silver seized from train in Vadodara; valuables worth ₹50.98 lakh confiscated',
    titleGu: 'ટ્રેનમાંથી ૨૦ કિલોથી વધુ ચાંદી ઝડપાઈ, ₹૫૦.૯૮ લાખનો મુદ્દામાલ જપ્ત',
    excerpt: 'During festive-season checking, Vadodara railway police found a large quantity of silver with a passenger from Rajkot travelling on the Santragachi–Porbandar Express.',
    excerptGu: 'તહેવારો નિમિત્તે વડોદરા રેલવે પોલીસના ચેકિંગ દરમિયાન સંતરાગાચી-પોરબંદર એક્સપ્રેસમાંથી રાજકોટના મુસાફર પાસેથી ચાંદીનો મોટો જથ્થો મળી આવ્યો.',
    points: [
      '72 slab-shaped silver pieces and ₹3.40 lakh in cash were taken into custody.',
      'The silver and cash together are valued at ₹50.98 lakh.',
      'The silver was being carried to Rajkot from Chhapa village near Raipur in Chhattisgarh, the inquiry revealed.',
      'Railway police have stepped up their investigation into the purchase bills and GST documents for the silver.'
    ],
    pointsGu: [
      'ચાંદીના ૭૨ ચોરસા દાગીના અને ₹૩.૪૦ લાખની રોકડ કબ્જે',
      'ચાંદી અને રોકડ મળીને કુલ ₹૫૦.૯૮ લાખનો મુદ્દામાલ જપ્ત',
      'છત્તીસગઢના રાયપુર પાસેના છપા ગામથી ચાંદી રાજકોટ લઈ જવાતી હોવાનો ખુલાસો',
      'ચાંદીના કાયદેસરના બિલો અને GST દસ્તાવેજો અંગે રેલવે પોલીસની તપાસ તેજ'
    ],
    tags: ['Vadodara', 'Railway Police', 'Silver Seizure'],
    isBreaking: true,
    isTrending: true
  },
  {
    code: 'DeO-mY3omNA',
    kind: 'reel',
    publishedAt: '2026-10-08T12:52:53.000Z',
    category: 'Crime',
    videoCategory: 'Vadodara Breaking',
    filterType: 'Bulletins',
    location: 'Gotri, Vadodara',
    title: 'Gotri: RSS office-bearer accused of attacking society member with a stick; video goes viral',
    titleGu: 'ગોત્રીમાં RSS હોદ્દેદારનો સોસાયટીના સભ્ય પર લાકડીથી હુમલાનો આક્ષેપ, વીડિયો વાયરલ',
    excerpt: 'The dispute broke out during a discussion about shifting electricity poles at Gangotri Tenament near Kunal Char Rasta in Gotri.',
    excerptGu: 'ગોત્રીના કુણાલ ચાર રસ્તા પાસેના ગંગોત્રી ટેનામેન્ટમાં વીજ થાંભલા ખસેડવા મુદ્દે ચર્ચા દરમિયાન વિવાદ થયો હતો.',
    points: [
      'RSS Prant Seva Pramukh Mansukh Jesadiya is alleged to have attacked society member Vishal Talsaniya with a stick.',
      'It is also alleged that he raised the stick at Talsaniya’s wife when she stepped in to protect him.',
      'The entire incident was recorded on a mobile phone and the video has gone viral on social media.',
      'A written application has been filed at Laxmipura police station demanding legal action.'
    ],
    pointsGu: [
      'RSSના પ્રાંત સેવા પ્રમુખ મનસુખ જેસડીયાએ સોસાયટીના સભ્ય વિશાલ તલસાણીયા પર લાકડીથી હુમલો કર્યાનો આક્ષેપ',
      'બચાવવા વચ્ચે પડેલા પત્ની પર પણ લાકડી ઉગામ્યાનો આક્ષેપ',
      'સમગ્ર ઘટના મોબાઈલમાં કેદ, વીડિયો સોશિયલ મીડિયા પર વાયરલ',
      'લક્ષ્મીપુરા પોલીસ મથકે લેખિત અરજી, કાયદેસર કાર્યવાહીની માંગ'
    ],
    tags: ['Vadodara', 'Gotri', 'Viral Video'],
    isTrending: true
  },
  {
    code: 'DeMGBKcIZ3t',
    kind: 'reel',
    publishedAt: '2026-10-07T10:00:00.000Z',
    category: 'City',
    videoCategory: 'Vadodara Breaking',
    filterType: 'Ground reports',
    location: 'Vadodara',
    title: 'Surprise police checking across Vadodara ahead of Navratri, from garba grounds to the railway station',
    titleGu: 'નવરાત્રી પહેલા પોલીસનું સરપ્રાઇઝ ચેકિંગ: ગરબા ગ્રાઉન્ડથી રેલવે સ્ટેશન સુધી સઘન તપાસ',
    excerpt: 'Vadodara police carried out intensive checks from the garba grounds to the railway station, with the SOG working alongside the bomb squad and the dog squad.',
    excerptGu: 'ગરબા ગ્રાઉન્ડથી રેલવે સ્ટેશન સુધી વડોદરા પોલીસે સઘન તપાસ હાથ ધરી. SOGએ બોમ્બ સ્ક્વોડ અને ડોગ સ્ક્વોડ સાથે મળીને ચેકિંગ કર્યું.',
    points: [
      'The premises, entry and exit points and parking areas of Vadodara Central railway station were checked.',
      'Security arrangements were reviewed at the United Way, Vibrant Navratri and Sara Foundation garba grounds.',
      'Police are keeping a close watch for any suspicious object or person.',
      'The advance planning is aimed at the safety of thousands of garba players; security in the city has been tightened so that no untoward incident takes place during Navratri.'
    ],
    pointsGu: [
      'વડોદરા સેન્ટ્રલ રેલવે સ્ટેશનના પરિસર, પ્રવેશ-નિર્ગમ સ્થળો અને પાર્કિંગમાં તપાસ',
      'યુનાઇટેડ-વે, વાયબ્રન્ટ નવરાત્રી અને સારા ફાઉન્ડેશનના ગ્રાઉન્ડ પર સુરક્ષા વ્યવસ્થાની સમીક્ષા',
      'શંકાસ્પદ વસ્તુ કે વ્યક્તિ પર પોલીસની બાજ નજર',
      'હજારો ખેલૈયાઓની સુરક્ષા માટે પોલીસનું આગોતરું આયોજન; નવરાત્રી દરમિયાન કોઈ અનિચ્છનીય બનાવ ન બને તે માટે શહેરમાં સુરક્ષા વધુ સઘન બનાવાઈ છે'
    ],
    tags: ['Vadodara', 'Navratri 2026', 'Vadodara Police', 'Garba'],
    isTrending: true
  },
  {
    code: 'DeL1PPaASxX',
    kind: 'p',
    publishedAt: '2026-10-07T07:33:22.000Z',
    category: 'Politics',
    videoCategory: 'Vadodara Politics',
    filterType: 'Bulletins',
    location: 'Vadodara',
    title: 'BJP holds grand celebration in Vadodara to mark PM Modi’s 25 years in public service',
    titleGu: 'વડાપ્રધાન મોદીની જાહેર સેવાના 25 વર્ષ: વડોદરામાં ભાજપની ભવ્ય ઉજવણી',
    excerpt: 'A Viksit Bharat Sankalp Sabha was held at Navlakhi ground, which the Prime Minister joined virtually and where he gave the slogan “We Will Do It”.',
    excerptGu: 'નવલખી મેદાન ખાતે વિકસિત ભારત સંકલ્પ સભા યોજાઈ, જેમાં વડાપ્રધાન વર્ચ્યુઅલી જોડાયા અને “We Will Do It”નો નારો આપ્યો.',
    points: [
      'The Viksit Bharat Sankalp Sabha was organised at Navlakhi ground in Vadodara.',
      'The Prime Minister joined the gathering virtually.',
      'After the meeting, a Seva Jyot Yatra was taken out up to Polo Ground.'
    ],
    pointsGu: [
      'વડોદરાના નવલખી મેદાન ખાતે વિકસિત ભારત સંકલ્પ સભા યોજાઈ',
      'વડાપ્રધાન સભામાં વર્ચ્યુઅલી જોડાયા',
      'સભા બાદ પોલો ગ્રાઉન્ડ સુધી સેવા જ્યોત યાત્રા નીકળી'
    ],
    tags: ['Vadodara', 'Narendra Modi', 'BJP Gujarat', 'Viksit Bharat']
  },
  {
    code: 'DeL06qqB7aY',
    kind: 'reel',
    publishedAt: '2026-10-07T07:30:33.000Z',
    category: 'Crime',
    videoCategory: 'Vadodara District',
    filterType: 'Ground reports',
    location: 'Karjan',
    title: 'Liquor worth ₹1.30 crore seized in Karjan and Valan destroyed under a bulldozer',
    titleGu: 'કરજણ-વલણમાં ઝડપાયેલા 1.30 કરોડના દારૂનો બુલડોઝર ફેરવી નાશ',
    excerpt: 'The stock of Indian-made foreign liquor seized within the limits of the Karjan and Valan police stations has been destroyed.',
    excerptGu: 'કરજણ અને વલણ પોલીસ મથકની હદમાંથી ઝડપાયેલા ભારતીય બનાવટના વિદેશી દારૂના જથ્થાનો નાશ કરવામાં આવ્યો.',
    points: [
      'A total of 43,427 bottles had been seized in 27 prohibition cases.',
      'The estimated value is ₹1,30,85,264.',
      'Following a court order, the bottles were destroyed on the open ground of the Modern factory at Karjan.',
      'The Karjan Prant Officer, the Deputy Superintendent of Police and other police and administrative officials were present.'
    ],
    pointsGu: [
      '27 પ્રોહિબિશનના ગુનાઓમાં કુલ 43,427 બોટલ ઝડપાઈ હતી',
      'અંદાજિત કિંમત રૂ. 1 કરોડ 30 લાખ 85 હજાર 264',
      'કોર્ટના હુકમ બાદ કરજણ ખાતે મોર્ડન ફેક્ટરીના ખુલ્લા મેદાનમાં બોટલોનો નાશ',
      'કરજણ પ્રાંત અધિકારી, નાયબ પોલીસ અધિક્ષક સહિતના પોલીસ અને વહીવટી અધિકારીઓ ઉપસ્થિત'
    ],
    tags: ['Vadodara', 'Karjan', 'Gujarat Police', 'Prohibition'],
    isTrending: true
  },
  {
    code: 'DeJfv8PiOY4',
    kind: 'p',
    publishedAt: '2026-10-06T09:47:07.000Z',
    category: 'Politics',
    videoCategory: 'Vadodara Politics',
    filterType: 'Explainers',
    location: 'Vadodara',
    title: 'Vadodara Nagar Prathmik Shikshan Samiti election announced: voting for 12 seats on 21 October',
    titleGu: 'નગર પ્રાથમિક શિક્ષણ સમિતિની ચૂંટણીનું બ્યુગલ વાગ્યું: 12 બેઠકો માટે 21 ઓક્ટોબરે મતદાન',
    excerpt: 'The official election programme has been declared. Voting for the 12 seats will be held on 21 October and the result will be announced the same day.',
    excerptGu: 'ચૂંટણીનો સત્તાવાર કાર્યક્રમ જાહેર થયો છે. 12 બેઠકો માટે 21 ઓક્ટોબરે મતદાન થશે અને એ જ દિવસે પરિણામ જાહેર થશે.',
    points: [
      'The new education committee will have 15 members in all: 12 elected and 3 nominated by the government.',
      'The BJP is deliberating on 36 names of probable candidates, with a mandate for 12 names likely on 6 October.',
      'Of the 12 seats, 8 are for the general category, 3 for members with matriculation or higher qualifications and 1 for SC/ST.',
      '6 October: last date for filing nomination forms.',
      '13 October: scrutiny of nomination papers.',
      '21 October: voting from 12 noon to 3 p.m., counting from 3:30 p.m.'
    ],
    pointsGu: [
      'નવી શિક્ષણ સમિતિમાં કુલ 15 સભ્યો: 12 ચૂંટાશે, 3 સરકાર દ્વારા નિયુક્ત',
      'ભાજપમાં સંભવિત ઉમેદવારોના 36 નામો પર મંથન, 6 ઓક્ટોબરે 12 નામો પર મેન્ડેટ અપાય તેવી શક્યતા',
      '12 બેઠકોમાં સામાન્ય વર્ગ માટે 8, મેટ્રિક/ઉચ્ચ લાયકાત માટે 3, SC/ST માટે 1 બેઠક',
      '6 ઓક્ટોબર: ઉમેદવારી ફોર્મ ભરવાની અંતિમ તારીખ',
      '13 ઓક્ટોબર: ઉમેદવારી પત્રોની ચકાસણી',
      '21 ઓક્ટોબર: બપોરે 12થી 3 મતદાન, 3:30 વાગ્યાથી મતગણતરી'
    ],
    tags: ['Vadodara', 'Education Committee', 'Election']
  }
];

function storyBody(lead, points) {
  return `<p>${lead}</p><ul>${points.map(p => `<li>${p}</li>`).join('')}</ul>`;
}

const SEED_VIDEOS = INSTAGRAM_STORIES.map((s, idx) => ({
  id: `ig-${s.code}`,
  title: s.title,
  titleGu: s.titleGu,
  description: s.excerpt,
  descriptionGu: s.excerptGu,
  category: s.videoCategory,
  filterType: s.filterType,
  videoSource: 'instagram',
  videoUrl: `https://www.instagram.com/${s.kind}/${s.code}/`,
  thumbnail: `assets/news/${s.code}.jpg`,
  duration: s.kind === 'reel' ? 'Reel' : 'Post',
  articleId: `art-ig-${s.code}`,
  isLive: false,
  isFeatured: !!s.isLead,
  createdAt: s.publishedAt
}));

const SEED_ARTICLES = INSTAGRAM_STORIES.map(s => ({
  id: `art-ig-${s.code}`,
  title: s.title,
  titleGu: s.titleGu,
  excerpt: s.excerpt,
  excerptGu: s.excerptGu,
  content: storyBody(s.excerpt, s.points),
  contentGu: storyBody(s.excerptGu, s.pointsGu),
  category: s.category,
  location: s.location,
  author: 'India News 18 Desk',
  authorRole: 'Vadodara newsroom',
  image: `assets/news/${s.code}.jpg`,
  imageCaption: 'From the India News 18 video bulletin.',
  imageCredit: 'India News 18',
  tags: s.tags,
  videoId: `ig-${s.code}`,
  isLead: !!s.isLead,
  isBreaking: !!s.isBreaking,
  isTrending: !!s.isTrending,
  views: 0,
  publishedAt: s.publishedAt
}));

const DEFAULT_VIDEOS = [
  ...SEED_VIDEOS,
  {
    id: 'vid-1',
    title: 'General body meeting: ward 7 water item on the floor, live from the hall',
    description: 'Our reporter is inside with a single camera. We stay on till the item is taken up, and read out your questions from the WhatsApp channel.',
    category: 'Corporator Speaks',
    filterType: 'Live',
    videoSource: 'youtube',
    videoUrl: 'https://www.youtube.com/embed/ScMzIvxBSi4',
    duration: '2:14:06',
    time: 'Live · 1,240 watching',
    views: 1240,
    isLive: true,
    isFeatured: false,
    createdAt: '2026-08-17T12:00:00.000Z'
  },
  {
    id: 'vid-2',
    title: 'Today in the city: road work, water cuts and the mandi rates',
    description: 'Tonight\'s bulletin: the ward 7 pump repair and what the contractor told us, the lane closure on the old bridge from Monday, today\'s mandi rates, and the district under-19 final shifting grounds.',
    category: 'Evening Bulletin',
    filterType: 'Bulletins',
    videoSource: 'youtube',
    videoUrl: 'https://www.youtube.com/embed/ScMzIvxBSi4',
    duration: '12:40',
    time: 'Today, 19:30',
    views: 9420,
    isLive: false,
    isFeatured: false,
    createdAt: '2026-08-17T10:30:00.000Z'
  },
  {
    id: 'vid-3',
    title: 'Walking the flooded lane behind the vegetable market',
    description: 'Ground report from the residential lanes near Bhaji market showing severe waterlogging and residents queuing at private tankers.',
    category: 'Ground Report',
    filterType: 'Ground reports',
    videoSource: 'instagram',
    videoUrl: 'https://www.instagram.com/reel/C3_sample_reel/',
    duration: '07:22',
    time: 'Today, 14:30',
    views: 6310,
    isLive: false,
    isFeatured: false,
    createdAt: '2026-08-17T09:00:00.000Z'
  },
  {
    id: 'vid-4',
    title: '‘The tender was cleared in March’ — ward 7 corporator answers',
    description: 'Exclusive interview with ward 7 corporator regarding pipeline repair delays and municipal budget allocations.',
    category: 'Corporator Speaks',
    filterType: 'Interviews',
    videoSource: 'youtube',
    videoUrl: 'https://www.youtube.com/embed/ysz5S6PUM-U',
    duration: '16:05',
    time: 'Yesterday',
    views: 8200,
    isLive: false,
    isFeatured: false,
    createdAt: '2026-08-16T15:00:00.000Z'
  },
  {
    id: 'vid-5',
    title: 'Onion and tomato rates, and what traders expect this week',
    description: 'Live coverage from the agricultural produce market committee (APMC) mandi with price breakdown.',
    category: 'Mandi Watch',
    filterType: 'Bulletins',
    videoSource: 'youtube',
    videoUrl: 'https://www.youtube.com/embed/L_LUpnjgPso',
    duration: '05:18',
    time: 'Today, 16:05',
    views: 4500,
    isLive: false,
    isFeatured: false,
    createdAt: '2026-08-17T08:00:00.000Z'
  },
  {
    id: 'vid-6',
    title: 'The school that runs three shifts in two rooms',
    description: 'Investigative piece on classroom shortages in the eastern municipal primary school.',
    category: 'Special Report',
    filterType: 'Explainers',
    videoSource: 'direct',
    videoUrl: '',
    duration: '11:47',
    time: '2 days ago',
    views: 5900,
    isLive: false,
    isFeatured: false,
    createdAt: '2026-08-15T10:00:00.000Z'
  },
  {
    id: 'vid-7',
    title: 'How to file a complaint with the municipal corporation',
    description: 'Step-by-step citizen explainer on reaching the ward desk and filing road/water grievances.',
    category: 'City Explainer',
    filterType: 'Explainers',
    videoSource: 'youtube',
    videoUrl: 'https://www.youtube.com/embed/VIDEO_ID',
    duration: '04:36',
    time: '2 days ago',
    views: 7800,
    isLive: false,
    isFeatured: false,
    createdAt: '2026-08-15T08:00:00.000Z'
  },
  {
    id: 'vid-8',
    title: 'District under-19 final: the two boys everyone is watching',
    description: 'Special sports profile of young talent gearing up for the district cricket championships.',
    category: 'Sports Desk',
    filterType: 'Interviews',
    videoSource: 'youtube',
    videoUrl: '',
    duration: '08:30',
    time: '3 days ago',
    views: 3100,
    isLive: false,
    isFeatured: false,
    createdAt: '2026-08-14T11:00:00.000Z'
  }
];

const DEFAULT_ARTICLES = SEED_ARTICLES;

const DEFAULT_TEAM = [
  { id: 'tm-1', name: 'Sneha Kulkarni', role: 'City Reporter', bio: 'Covers the municipal corporation, water and roads. Files most of the ward stories.' },
  { id: 'tm-2', name: 'Rahul Pawar', role: 'Editor & Anchor', bio: 'Started the channel in 2016. Reads the evening bulletin and handles corrections.' },
  { id: 'tm-3', name: 'Imran Shaikh', role: 'Camera & Video', bio: 'Shoots and cuts the ground reports. Runs the YouTube channel.' },
  { id: 'tm-4', name: 'Vaishali More', role: 'Rural Correspondent', bio: 'Covers 40 villages in the taluka — farming, schools and health centres.' }
];

const DEFAULT_TIPS = [
  {
    id: 'tip-1',
    name: 'Ganesh Patil',
    contact: '+91 94231 88990',
    subject: 'Sewage overflow on Market Link Road',
    message: 'Sewage line leaking directly in front of the primary health clinic for 2 days. Commuters slipping.',
    attachment: '',
    status: 'In Review',
    createdAt: '2026-08-17T08:15:00.000Z'
  },
  {
    id: 'tip-2',
    name: 'Anonymous Resident',
    contact: 'resident_w4@gmail.com',
    subject: 'Broken streetlight junction',
    message: 'Four streetlights dark at Shivaji Chowk. Multiple near-misses during evening rush hour.',
    attachment: '',
    status: 'New',
    createdAt: '2026-08-17T11:30:00.000Z'
  }
];

// Helper for local storage
function loadData(key, defaultVal) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : defaultVal;
  } catch (e) {
    console.error('Storage parse error for', key, e);
    return defaultVal;
  }
}

function saveData(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch (e) {
    console.error('Storage write error for', key, e);
  }
}

// Initialise defaults if empty
if (!localStorage.getItem(STORAGE_KEYS.ARTICLES)) saveData(STORAGE_KEYS.ARTICLES, DEFAULT_ARTICLES);
if (!localStorage.getItem(STORAGE_KEYS.VIDEOS)) saveData(STORAGE_KEYS.VIDEOS, DEFAULT_VIDEOS);
if (!localStorage.getItem(STORAGE_KEYS.TICKERS)) saveData(STORAGE_KEYS.TICKERS, DEFAULT_TICKERS);
if (!localStorage.getItem(STORAGE_KEYS.SETTINGS)) saveData(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS);
if (!localStorage.getItem(STORAGE_KEYS.TEAM)) saveData(STORAGE_KEYS.TEAM, DEFAULT_TEAM);
if (!localStorage.getItem(STORAGE_KEYS.TIPS)) saveData(STORAGE_KEYS.TIPS, DEFAULT_TIPS);

// Add newly shipped stories to data that is already saved in this browser
function mergeSeed(key, seedItems, exclusiveFlag) {
  const list = loadData(key, []);
  const fresh = seedItems.filter(s => !list.some(x => x.id === s.id));
  if (!fresh.length) return;
  if (fresh.some(s => s[exclusiveFlag])) list.forEach(x => { x[exclusiveFlag] = false; });
  saveData(key, [...fresh, ...list]);
}

if (Number(localStorage.getItem(STORAGE_KEYS.SEED) || 0) < SEED_VERSION) {
  mergeSeed(STORAGE_KEYS.ARTICLES, SEED_ARTICLES, 'isLead');
  mergeSeed(STORAGE_KEYS.VIDEOS, SEED_VIDEOS, 'isFeatured');
  localStorage.setItem(STORAGE_KEYS.SEED, String(SEED_VERSION));
}

export const NewsStore = {
  // Articles
  getArticles() {
    return loadData(STORAGE_KEYS.ARTICLES, DEFAULT_ARTICLES);
  },
  getArticle(id) {
    const list = this.getArticles();
    return list.find(a => a.id === id) || null;
  },
  saveArticle(article) {
    const list = this.getArticles();
    if (!article.id) {
      article.id = 'art-' + Date.now();
      article.publishedAt = article.publishedAt || new Date().toISOString();
      article.views = article.views || 0;
      list.unshift(article);
    } else {
      const idx = list.findIndex(a => a.id === article.id);
      if (idx >= 0) {
        article.updatedAt = new Date().toISOString();
        list[idx] = { ...list[idx], ...article };
      } else {
        list.unshift(article);
      }
    }
    // If marked lead, demote others
    if (article.isLead) {
      list.forEach(a => {
        if (a.id !== article.id) a.isLead = false;
      });
    }
    saveData(STORAGE_KEYS.ARTICLES, list);
    window.dispatchEvent(new CustomEvent('news_store_updated', { detail: { type: 'articles' } }));
    return article;
  },
  deleteArticle(id) {
    let list = this.getArticles();
    list = list.filter(a => a.id !== id);
    saveData(STORAGE_KEYS.ARTICLES, list);
    window.dispatchEvent(new CustomEvent('news_store_updated', { detail: { type: 'articles' } }));
    return true;
  },

  // Videos
  getVideos() {
    return loadData(STORAGE_KEYS.VIDEOS, DEFAULT_VIDEOS);
  },
  getVideo(id) {
    const list = this.getVideos();
    return list.find(v => v.id === id) || null;
  },
  saveVideo(video) {
    const list = this.getVideos();
    if (!video.id) {
      video.id = 'vid-' + Date.now();
      video.createdAt = new Date().toISOString();
      video.views = video.views || 0;
      list.unshift(video);
    } else {
      const idx = list.findIndex(v => v.id === video.id);
      if (idx >= 0) {
        list[idx] = { ...list[idx], ...video };
      } else {
        list.unshift(video);
      }
    }
    if (video.isFeatured) {
      list.forEach(v => {
        if (v.id !== video.id) v.isFeatured = false;
      });
    }
    saveData(STORAGE_KEYS.VIDEOS, list);
    window.dispatchEvent(new CustomEvent('news_store_updated', { detail: { type: 'videos' } }));
    return video;
  },
  deleteVideo(id) {
    let list = this.getVideos();
    list = list.filter(v => v.id !== id);
    saveData(STORAGE_KEYS.VIDEOS, list);
    window.dispatchEvent(new CustomEvent('news_store_updated', { detail: { type: 'videos' } }));
    return true;
  },

  // Tickers
  getTickers() {
    return loadData(STORAGE_KEYS.TICKERS, DEFAULT_TICKERS);
  },
  saveTicker(ticker) {
    const list = this.getTickers();
    if (!ticker.id) {
      ticker.id = 't-' + Date.now();
      ticker.active = ticker.active !== undefined ? ticker.active : true;
      list.push(ticker);
    } else {
      const idx = list.findIndex(t => t.id === ticker.id);
      if (idx >= 0) list[idx] = { ...list[idx], ...ticker };
      else list.push(ticker);
    }
    saveData(STORAGE_KEYS.TICKERS, list);
    window.dispatchEvent(new CustomEvent('news_store_updated', { detail: { type: 'tickers' } }));
    return ticker;
  },
  deleteTicker(id) {
    let list = this.getTickers();
    list = list.filter(t => t.id !== id);
    saveData(STORAGE_KEYS.TICKERS, list);
    window.dispatchEvent(new CustomEvent('news_store_updated', { detail: { type: 'tickers' } }));
    return true;
  },

  // Tips
  getTips() {
    return loadData(STORAGE_KEYS.TIPS, DEFAULT_TIPS);
  },
  addTip(tip) {
    const list = this.getTips();
    tip.id = 'tip-' + Date.now();
    tip.status = 'New';
    tip.createdAt = new Date().toISOString();
    list.unshift(tip);
    saveData(STORAGE_KEYS.TIPS, list);
    window.dispatchEvent(new CustomEvent('news_store_updated', { detail: { type: 'tips' } }));
    return tip;
  },
  updateTipStatus(id, status) {
    const list = this.getTips();
    const item = list.find(t => t.id === id);
    if (item) {
      item.status = status;
      saveData(STORAGE_KEYS.TIPS, list);
      window.dispatchEvent(new CustomEvent('news_store_updated', { detail: { type: 'tips' } }));
    }
    return item;
  },
  deleteTip(id) {
    let list = this.getTips();
    list = list.filter(t => t.id !== id);
    saveData(STORAGE_KEYS.TIPS, list);
    window.dispatchEvent(new CustomEvent('news_store_updated', { detail: { type: 'tips' } }));
    return true;
  },

  // Settings
  getSettings() {
    return loadData(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS);
  },
  saveSettings(settings) {
    const current = this.getSettings();
    const updated = { ...current, ...settings };
    saveData(STORAGE_KEYS.SETTINGS, updated);
    window.dispatchEvent(new CustomEvent('news_store_updated', { detail: { type: 'settings' } }));
    return updated;
  },

  // Team
  getTeam() {
    return loadData(STORAGE_KEYS.TEAM, DEFAULT_TEAM);
  },

  // Reset to initial factory data
  resetAll() {
    saveData(STORAGE_KEYS.ARTICLES, DEFAULT_ARTICLES);
    saveData(STORAGE_KEYS.VIDEOS, DEFAULT_VIDEOS);
    saveData(STORAGE_KEYS.TICKERS, DEFAULT_TICKERS);
    saveData(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS);
    saveData(STORAGE_KEYS.TEAM, DEFAULT_TEAM);
    saveData(STORAGE_KEYS.TIPS, DEFAULT_TIPS);
    window.dispatchEvent(new CustomEvent('news_store_updated', { detail: { type: 'all' } }));
  }
};
