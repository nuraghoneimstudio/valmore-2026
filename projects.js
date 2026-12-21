const categories = ['Events', 'Digital', 'Print', 'Workplace', 'Signage', 'Merchandise', 'Stickers', 'HR & Finance'];
const projects = [];
function project(id, title, category, art, summary, cover = 'photo', pieces = [], labels = '') {
  projects.push({id, title, category, files:art.length, art, summary, cover, pieces: pieces.length ? pieces : art.slice(0,1), labels:labels ? labels.split('|') : []});
}

project('iftar-2026','Ramadan Iftar 2026','Events',
 [46,48,49,55,47,57,42,43,44,50,51,52,53,54,45,56,58,59],
 'A walk through the Iftar venue, from the illuminated entrance and check-in desk to the stage, table settings and guest activities.',
 'photo',[], 'Entrance gate|Passage|Inside the passage|Registration desk|Ballroom|Main stage|Band backdrop|Table centrepiece I|Table centrepiece II|Photo booth|Pillar branding|Podium|Prayer wall|Puzzle wall|Chess installation|Freestanding screen|Group companies wall|Trophy');
project('group-magazine','Group magazine','Print',
 [244,245,246,247,248,249,250],
 'An opening feature on Valmore Holding and five company profiles. Each profile pairs industrial photography with a snapshot of the business.',
 'book',[244,245,250],'Opening page|Portfolio in pictures|Sprea Misr|AlexFert|NatEnergy|Kahraba|Nilewood');

project('booth','Exhibition booth','Events',[15,16,14,17,18,354,356,355,352,350,351,353,357],
 'From the entrance to the meeting lounge, the stand translates the Valmore mark into a space for visitors. Compare the design studies with the finished interior.',
 'photo',[15,354],'Design · Main entrance|Design · Side elevation|Design · Reception|Design · Lounge|Design · Blue map wall|On site · Entrance|On site · Exhibition floor|On site · Map wall|On site · Reception|On site · Lounge|On site · Group companies wall|On site · Screen|On site · Meeting area');
project('safety-spotter','Safety Spotter','Merchandise',
 [12,11,397,398,399,400],
 'A workplace safety board game concept with illustrated challenges, colour-coded cards, character pieces and a branded box.',
 'photo',[],'Board game concept|Challenge cards|Playing pieces|Box artwork|Card system|Board layout');
project('results','Financial results campaign','Digital',
 [155,169,138,140,139,141,154,168,156,170,157,171,174,176,182,179],
 'Social media layouts for Q1, Q2 and half-year results. These selected English and Arabic layouts show the design with financial copy omitted.',
 'stack',[138,155],'Q2 · English|Q2 · Arabic|Q1 · English|Q1 · Arabic|Q1 · English|Q1 · Arabic|Q2 · English|Q2 · Arabic|Q2 · English|Q2 · Arabic|Q2 · English|Q2 · Arabic|Half year · English|Half year · English|Half year · English|Half year · Arabic');
project('planner','2027 notebook & planner','Merchandise',
 [106,107,110,109,108,111,112,103,104,105],
 'A 2027 planner designed in 2026. The cover opens onto a year overview, goal-setting pages, meeting notes and an action tracker.',
 'book',[106,108,111],'Front cover|Back cover|Personal details|The year ahead|Goals & priorities|Action tracker|Meeting notes|Meeting notes variation|Ruled page I|Ruled page II');
project('office-film','New office launch film','Digital',
 [90],
 'A 24-second film introduces the new office through reception, shared spaces and the boardroom. It closes with “Investing Beyond Capital”.',
 'film',[], 'Step Into What’s Next');
project('iftar-2027','Iftar 2027 concept','Events',
 [64,72,73,74,75,60,71,78,61,62,63,65,66,67,68,69,70,76,77,79],
 'A proposal developed in December 2026 for Ramadan 2027. Twenty renders explore patterned screens, warm lighting and guest spaces.',
 'photo',[], 'Entrance gate|Passage A|Passage B|Passage C|Passage D|Welcome counter|Ballroom|Main stage|Entertainment stage I|Entertainment stage II|Entertainment stage III|Photo booth I|Photo booth II|Prayer wall|Group companies wall|Table centrepiece|Gifts table|Pillar branding|Podium|Trophy');
project('executive-art','Executive office prints','Workplace',
 [24,22,23,25,20,21],
 'An industrial photography series for the executive office, moving from portraits of people at work to wide views of production facilities.',
 'photo',[], 'Production line|Glass inspection|Field work|Aerial view|Portrait in colour|Portrait in monochrome');
project('banners','Roll-up banners','Signage',
 [253,254,256,258,257,255,259],
 'Freestanding banners introduce the investment portfolio, the Wellness in Action programme and a leadership campaign.',
 'pair',[253,254], 'Group overview|Investment sectors|Healthy Progress Huddle|Huddle artwork|Wellness display|Vaccination artwork|Leadership campaign');
project('wellness','Wellness in Action','Digital',[231],
 'The presentation cover for a session on the connection between mental health and workplace wellbeing.',
 'photo',[],'Presentation cover');
project('welcome','Office welcome cards','Workplace',[226,227,228,229,230],
 'Route illustrations and personal welcome notes introduce the move to the new office.',
 'cards',[226,229],'Route in colour|Route in white|Destination illustration|Welcome note in black|Welcome note in silver');
project('prayer-art','Prayer room prints','Workplace',[116,115,117,118],
 'Four framed architectural prints for the prayer room explore mosque silhouettes in different light.',
 'pair',[116,118],'Tower and dome|Minaret|Sunset|Domes');
project('coasters','Branded coasters','Merchandise',[26,27,28],
 'Three square coasters use the folded corner, the full wordmark and the standalone V.',
 'squares',[26,27,28], 'Folded corner|Wordmark|Monogram');
project('employee-email','Employee EDMs','Digital',[300,304,301,302,303,306,307],
 'From an awards announcement to guidance on using the new office, each email pairs a clear headline with practical next steps. Zoom in and scroll to read.',
 'pair',[300,304,307],'Awards announcement|Room booking|Meeting spaces|Secure printing|Shared spaces|Visitor meetings|Wellness campaign');
project('summer','Ice Cream Day','Signage',[41],
 'A summer event roll-up turns the Valmore V into a cone for a scoop of berry ice cream.',
 'single',[], 'Event roll-up');
project('garage','Garage wayfinding','Signage',[37,38,39,40],
 'Directional signs use large numerals and arrows to guide drivers through the garage. The studies compare light, dark and acrylic finishes.',
 'photo');
project('footprint','Global footprint map','Print',[91],
 'A map of Valmore’s offices and markets, designed for a dark background and large-scale display.',
 'photo');
project('eid','Eid Al-Fitr greetings','Print',[29,30,32],
 'The geometric cover opens onto Arabic and bilingual greetings for Eid Al-Fitr.',
 'cards',[29,32], 'Card cover|Arabic greeting|Bilingual greeting');
project('masarat','Masarat Energy launch EDMs','Digital',[312,313,310,311],
 'The name change explained to employees and external partners in English and Arabic.',
 'pair',[312,313],'External · English|External · Arabic|Internal · English|Internal · Brand toolkit');
project('safety','Safety signage','Signage',[120,121,122,123,124,125,126,127],
 'Site signs use colour and pictograms to separate mandatory actions, warnings, restrictions and emergency information.',
 'trio',[120,121,124]);
project('perfume','Perfume packaging','Merchandise',[251],
 'A folding carton layout places the white wordmark across a black panel, with the fold and cut lines shown.',
 'artwork',[], 'Carton dieline');
project('business','Business card design & personalisation','Print',[5,6],
 'CMC adapted the layout for individual names and titles in English and Arabic. These samples omit contact details and QR codes.',
 'cards',[5,6], 'English template|Arabic template');
project('visitors','Visitor passes','Workplace',[225,224],
 'A two-sided pass distinguishes visitors with a clear label beneath the diagonal graphic.',
 'pair',[224,225], 'Visitor side|Brand side');
project('birthday','Birthday greetings','Print',[9,10],
 'Two illustrated birthday cards, one in monochrome and one with touches of Valmore navy.',
 'cards',[9,10], 'Monochrome|Navy accents');
project('parking','Reserved parking signs','Signage',[114,113],
 'A coordinated pair of parking signs for visitors and the chairman.',
 'pair',[113,114], 'Visitors|Chairman');
project('access','Employee access cards','Workplace',[4],
 'CMC refined employee portraits and prepared individual access cards. The reverse shows the design without exposing employee data.',
 'single',[], 'Back design');
project('guide','Masarat Energy guide','Print',Array.from({length:11},(_,i)=>320+i),
 'The complete stakeholder guide covers the rebrand, employee questions and bilingual responses for external enquiries.',
 'photo',[], 'Cover|Internal narrative|Introduction|Employee Q&A · 1|Employee Q&A · 2|Stakeholder Q&A · 1|Stakeholder Q&A · 2|Stakeholder Q&A · 3|Stakeholder Q&A · 4|Media enquiries|Suggested response');
project('key-tags','Floor key tags','Merchandise',[82,84,86,88],
 'Four colour-coded floor identifiers, each paired with a branded reverse. The previews show both sides together.',
 'keys',[82,84,86,88], 'First floor|Second floor|Third floor|Ground floor');
project('envelopes','Corporate envelopes','Print',['envelopes'],
 'The A4 and US envelopes share a silver folded ribbon. Its proportions adapt to the portrait and landscape formats.',
 'photo',[],'A4 and US · Finished fronts');

project('room-signs','Office door signs','Signage',[132,133],
 'The room-identification system pairs simple white type with dark square panels. The preview shows the phone booth and focus room.',
 'pair',[132,133], 'Phone booth|Focus room');
project('mawlid','Mawlid greetings','Print',[97,98,100],
 'A navy cover and a subtle geometric pattern carry the bilingual and Arabic Mawlid greetings.',
 'cards',[97,98], 'Card cover|Bilingual greeting|Arabic greeting');
project('wifi','Guest Wi-Fi stickers','Stickers',[232,233,234],
 'Two sticker designs for a countertop display, shown here without the connection details.',
 'cards',[233,234], 'Display frame|Black sticker · Details withheld|White sticker · Details withheld');
project('recycling','Recycling station','Workplace',[252],
 'A black metal sorting unit with three separate openings and a compact footprint for the office.',
 'artwork',[], 'Station visualisation');
project('new-year','New Year greetings','Print',[101,102],
 'English and Arabic greetings paired with the same silver fold on a black cover.',
 'photo',[],'English|Arabic');
project('qibla','Qibla floor sticker','Stickers',[119],
 'A circular floor marker pairs a directional arrow with a simple line illustration for the prayer room.',
 'photo');
project('a5-cover','A5 card sleeve','Print',[0],
 'A dark folded sleeve for an A5 card, with a window and a thumb notch for easy removal.',
 'artwork',[], 'Sleeve dieline');

project('forms','HR & finance templates','HR & Finance',[344,346,345,342,340,343],
 'Branded forms for purchase approvals, vacation requests and business cards, alongside the quality procedure template.',
 'pair',[344,345,342],'Inter-office memo|Purchase request · English|Purchase request · Arabic|Vacation form|Business card request|Quality management procedure');
project('samples','Material sample stickers','Stickers',Array.from({length:13},(_,i)=>370+i),
 'A numbered set of A6 labels identifies material samples and gives the client a place to sign off each selection.',
 'pair',[370,371,372],Array.from({length:13},(_,i)=>'Sample '+(i+1)).join('|'));
project('occasions','Women’s Day & Mother’s Day','Print',[392,393,395,394,391,396,390],
 'Standing card mockups explore floral typography and the Valmore monogram across two occasions.',
 'photo',[],'Women’s Day · Navy|Navy reverse|Women’s Day · Floral|Floral reverse|Mother’s Day · White|Mother’s Day · Black|Black reverse');
project('glass-factory','Glass factory retouching','Workplace',
 [218,222,223,219,220,221],
 'Three treatments of the same production line explore how people change the scene. A second set focuses on reflections in stacked glass.',
 'photo',[],'Two operators|Production line|Single operator|Glass stacks|Edge detail|Factory floor');
const firstProjects=['booth','employee-email','iftar-2026','group-magazine','safety-spotter','forms','guide','results','planner'];
const priority=p=>firstProjects.includes(p.id)?firstProjects.indexOf(p.id):firstProjects.length;
projects.sort((a,b)=>priority(a)-priority(b));
