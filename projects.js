// One entry per project folder. Files include language versions and revisions.
// The public gallery contains curated, flattened previews only.
const categories = ['Events', 'Digital', 'Print', 'Workplace', 'Signage', 'Merchandise'];
const projects = [];
function project(id, title, category, files, art, summary, cover = 'photo', pieces = [], labels = '') {
  projects.push({id, title, category, files, art, summary, cover, pieces: pieces.length ? pieces : art.slice(0,1), labels:labels ? labels.split('|') : []});
}

project('iftar-2026','Ramadan Iftar 2026','Events',18,
 [46,48,49,55,47,57,42,43,44,50,51,52,53,54,45,56,58,59],
 'A walk through the Iftar venue, from the illuminated entrance and check-in desk to the stage, table settings and guest activities.',
 'photo',[], 'Entrance gate|Passage|Inside the passage|Registration desk|Ballroom|Main stage|Band backdrop|Table centrepiece I|Table centrepiece II|Photo booth|Pillar branding|Podium|Prayer wall|Puzzle wall|Chess installation|Freestanding screen|Group companies wall|Trophy');
project('group-magazine','Group magazine','Print',7,
 [244,245,246,247,248,249,250],
 'An opening feature on Valmore Holding and five company profiles. Each profile pairs industrial photography with a snapshot of the business.',
 'book',[244,245,250],'Opening page|Portfolio in pictures|Sprea Misr|AlexFert|NatEnergy|Kahraba|Nilewood');
project('glass-factory','Glass factory retouching','Workplace',6,
 [218,222,223,219,220,221],
 'Three treatments of the same production line explore how people change the scene. A second set focuses on reflections in stacked glass.',
 'photo',[],'Two operators|Production line|Single operator|Glass stacks|Edge detail|Factory floor');
project('booth','Exhibition booth','Events',6,
 [15,16,14,17,18,19],
 'The angles of the Valmore mark frame the booth entrance. Inside, a lounge faces the group companies wall and a map of Valmore’s markets.',
 'photo',[],'Main entrance|Side elevation|Reception detail|Lounge|Map wall in blue|Map wall in bronze');
project('safety-spotter','Safety Spotter','Merchandise',3,
 [12,11],
 'A workplace safety board game concept with illustrated challenges, colour-coded cards, character pieces and a branded box.',
 'photo',[],'Board game concept|Challenge cards');
project('results','Financial results campaign','Digital',83,
 [155,169,138,140,139,141,154,168,156,170,157,171,174,176,182,179],
 'The team developed 83 social media files across the Q1, Q2 and half-year results cycles. These selected English and Arabic layouts show the design with financial copy omitted.',
 'stack',[138,155],'Q2 · English|Q2 · Arabic|Q1 · English|Q1 · Arabic|Q1 · English|Q1 · Arabic|Q2 · English|Q2 · Arabic|Q2 · English|Q2 · Arabic|Q2 · English|Q2 · Arabic|Half year · English|Half year · English|Half year · English|Half year · Arabic');
project('planner','2027 notebook & planner','Merchandise',10,
 [106,107,110,109,108,111,112,103,104,105],
 'A 2027 planner designed in 2026. The cover opens onto a year overview, goal-setting pages, meeting notes and an action tracker.',
 'book',[106,108,111],'Front cover|Back cover|Personal details|The year ahead|Goals & priorities|Action tracker|Meeting notes|Meeting notes variation|Ruled page I|Ruled page II');
project('office-film','New office launch film','Digital',1,
 [90],
 'A 24-second film introduces the new office through reception, shared spaces and the boardroom. It closes with “Investing Beyond Capital”.',
 'film',[], 'Step Into What’s Next');
project('iftar-2027','Iftar 2027 concept','Events',20,
 [64,72,73,74,75,60,71,78,61,62,63,65,66,67,68,69,70,76,77,79],
 'A proposal developed in December 2026 for Ramadan 2027. Twenty renders explore patterned screens, warm lighting and guest spaces.',
 'photo',[], 'Entrance gate|Passage A|Passage B|Passage C|Passage D|Welcome counter|Ballroom|Main stage|Entertainment stage I|Entertainment stage II|Entertainment stage III|Photo booth I|Photo booth II|Prayer wall|Group companies wall|Table centrepiece|Gifts table|Pillar branding|Podium|Trophy');
project('executive-art','Executive office prints','Workplace',6,
 [24,22,23,25,20,21],
 'An industrial photography series for the executive office, moving from portraits of people at work to wide views of production facilities.',
 'photo',[], 'Production line|Glass inspection|Field work|Aerial view|Portrait in colour|Portrait in monochrome');
project('banners','Roll-up banners','Signage',7,
 [253,254,256,258,257,255,259],
 'Freestanding banners introduce the investment portfolio, the Wellness in Action programme and a leadership campaign.',
 'pair',[253,254], 'Group overview|Investment sectors|Healthy Progress Huddle|Huddle artwork|Wellness display|Vaccination artwork|Leadership campaign');
project('wellness','Wellness in Action','Digital',1,[231],
 'The presentation cover for a session on the connection between mental health and workplace wellbeing.',
 'photo',[],'Presentation cover');
project('welcome','Office welcome cards','Workplace',5,[226,227,228,229,230],
 'Route illustrations and personal welcome notes introduce the move to the new office.',
 'cards',[226,229],'Route in colour|Route in white|Destination illustration|Welcome note in black|Welcome note in silver');
project('prayer-art','Prayer room prints','Workplace',4,[116,115,117,118],
 'Four framed architectural prints for the prayer room explore mosque silhouettes in different light.',
 'pair',[116,118],'Tower and dome|Minaret|Sunset|Domes');
project('coasters','Branded coasters','Merchandise',3,[26,27,28],
 'Three square coasters use the folded corner, the full wordmark and the standalone V.',
 'squares',[26,27,28], 'Folded corner|Wordmark|Monogram');
project('employee-email','Employee email campaigns','Digital',9,[235,236,243],
 'Selected email headers from the awards announcement, office move and employee wellness campaigns.',
 'stack',[243,235],'Awards announcement|Office move|Wellness campaign');
project('summer','Ice Cream Day','Signage',1,[41],
 'A summer event roll-up turns the Valmore V into a cone for a scoop of berry ice cream.',
 'single',[], 'Event roll-up');
project('garage','Garage wayfinding','Signage',4,[37,38,39,40],
 'Directional signs use large numerals and arrows to guide drivers through the garage. The studies compare light, dark and acrylic finishes.',
 'photo');
project('footprint','Global footprint map','Print',1,[91],
 'A map of Valmore’s offices and markets, designed for a dark background and large-scale display.',
 'photo');
project('eid','Eid Al-Fitr greetings','Print',4,[29,30,32],
 'The geometric cover opens onto Arabic and bilingual greetings for Eid Al-Fitr.',
 'cards',[29,32], 'Card cover|Arabic greeting|Bilingual greeting');
project('masarat','Masarat Energy launch','Digital',5,[92,93,95,96],
 'English and Arabic email headers carry the Masarat Energy identity across the name-change announcement.',
 'stack',[95,96], 'Name change|Brand introduction|English header|Arabic header');
project('safety','Safety signage','Signage',8,[120,121,122,123,124,125,126,127],
 'Site signs use colour and pictograms to separate mandatory actions, warnings, restrictions and emergency information.',
 'trio',[120,121,124]);
project('perfume','Perfume packaging','Merchandise',1,[251],
 'A folding carton layout places the white wordmark across a black panel, with the fold and cut lines shown.',
 'artwork',[], 'Carton dieline');
project('business','Business cards','Print',4,[5,6],
 'English and Arabic card templates mirror the black corner detail. These public mockups omit personal details and QR codes.',
 'cards',[5,6], 'English template|Arabic template');
project('visitors','Visitor passes','Workplace',2,[225,224],
 'A two-sided pass distinguishes visitors with a clear label beneath the diagonal graphic.',
 'pair',[224,225], 'Visitor side|Brand side');
project('birthday','Birthday greetings','Print',2,[9,10],
 'Two illustrated birthday cards, one in monochrome and one with touches of Valmore navy.',
 'cards',[9,10], 'Monochrome|Navy accents');
project('parking','Reserved parking signs','Signage',2,[114,113],
 'A coordinated pair of parking signs for visitors and the chairman.',
 'pair',[113,114], 'Visitors|Chairman');
project('access','Employee access cards','Workplace',4,[4],
 'The reverse of the employee pass carries the folded-corner graphic and the Valmore Holding signature.',
 'single',[], 'Back design');
project('guide','Masarat Energy guide','Print',1,[81],
 'A bilingual brand lockup on a warm neutral cover for the Masarat Energy stakeholder guide.',
 'photo',[], 'Guide cover');
project('key-tags','Floor key tags','Merchandise',8,[82,84,86,88],
 'Four colour-coded floor identifiers, each paired with a branded reverse. The previews show both sides together.',
 'keys',[82,84,86,88], 'First floor|Second floor|Third floor|Ground floor');
project('envelopes','Corporate envelopes','Print',3,[34,35,36],
 'Artwork for an A4 envelope and a smaller correspondence envelope, including the liner and flap details.',
 'cards',[34,36], 'A4 envelope|Liner|Correspondence envelope');
project('onboarding','Employee onboarding','Digital',1,[33],
 'The opening slide of the 2026 onboarding pack uses a monochrome wave beneath the Valmore wordmark.',
 'photo',[], 'Presentation cover');
project('room-signs','Office door signs','Signage',6,[132,133],
 'The room-identification system pairs simple white type with dark square panels. The preview shows the phone booth and focus room.',
 'pair',[132,133], 'Phone booth|Focus room');
project('mawlid','Mawlid greetings','Print',4,[97,98,100],
 'A navy cover and a subtle geometric pattern carry the bilingual and Arabic Mawlid greetings.',
 'cards',[97,98], 'Card cover|Bilingual greeting|Arabic greeting');
project('wifi','Guest Wi-Fi cards','Workplace',3,[232,233,234],
 'A countertop frame with two card options, shown here without the connection details.',
 'cards',[232,234], 'Display frame|Black card detail|White card detail');
project('recycling','Recycling station','Workplace',1,[252],
 'A black metal sorting unit with three separate openings and a compact footprint for the office.',
 'artwork',[], 'Station visualisation');
project('new-year','New Year greetings','Print',2,[101],
 'The New Year card pairs a silver fold with a dark ground. The cover is shared across both language versions.',
 'single',[], 'Card cover');
project('qibla','Qibla marker','Signage',1,[119],
 'A circular floor marker pairs a directional arrow with a simple line illustration for the prayer room.',
 'photo');
project('a5-cover','A5 card sleeve','Print',1,[0],
 'A dark folded sleeve for an A5 card, with a window and a thumb notch for easy removal.',
 'artwork',[], 'Sleeve dieline');
