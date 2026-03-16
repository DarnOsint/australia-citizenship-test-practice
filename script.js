/* ===================================================
   Australian Citizenship Test Practice — script.js
   50 official-style questions based on Our Common Bond
   =================================================== */

'use strict';

// ─── QUESTION BANK ───────────────────────────────────
const QUESTIONS = [
  {
    id: 1,
    topic: 'Australian Values',
    question: 'Which of the following best describes Australian democracy?',
    options: [
      'A system where the military governs in the interests of the people',
      'A system of government where citizens elect representatives to make decisions on their behalf',
      'A system where the monarch makes all governing decisions',
      'A system where only land-owners have the right to vote'
    ],
    answer: 1,
    explanation: 'Australia is a representative democracy. Citizens elect representatives — Members of Parliament — to make decisions and laws on their behalf at local, state, and federal levels.'
  },
  {
    id: 2,
    topic: 'National Symbols',
    question: 'What is the national day of Australia?',
    options: [
      '1 January',
      '8 March',
      '26 January',
      '25 April'
    ],
    answer: 2,
    explanation: 'Australia Day is celebrated on 26 January. It marks the date in 1788 when Captain Arthur Phillip raised the British flag at Sydney Cove, beginning European settlement. It is a day of national celebration and, for many First Nations Australians, a day of reflection.'
  },
  {
    id: 3,
    topic: 'Government Structure',
    question: 'Australia\'s system of government is best described as a:',
    options: [
      'Federal republic',
      'Military democracy',
      'Federal constitutional monarchy',
      'Unitary parliamentary republic'
    ],
    answer: 2,
    explanation: 'Australia is a federal constitutional monarchy. The British monarch (represented in Australia by the Governor-General) is the head of state, and the country operates under a federal system with a written Constitution.'
  },
  {
    id: 4,
    topic: 'Australian History',
    question: 'In what year did Australia become a federation?',
    options: [
      '1788',
      '1854',
      '1901',
      '1927'
    ],
    answer: 2,
    explanation: 'On 1 January 1901, the six Australian colonies federated to become the Commonwealth of Australia. This event united New South Wales, Victoria, Queensland, South Australia, Western Australia, and Tasmania under a single federal government.'
  },
  {
    id: 5,
    topic: 'First Nations Peoples',
    question: 'Who are the traditional custodians of the Australian land?',
    options: [
      'European settlers who arrived in 1788',
      'Aboriginal and Torres Strait Islander peoples',
      'The British Crown',
      'The Commonwealth Government'
    ],
    answer: 1,
    explanation: 'Aboriginal and Torres Strait Islander peoples are the first Australians and the traditional custodians of the land. They have the world\'s oldest continuous cultures, with histories spanning more than 65,000 years.'
  },
  {
    id: 6,
    topic: 'National Symbols',
    question: 'What are Australia\'s national colours?',
    options: [
      'Red and blue',
      'Blue and white',
      'Green and gold',
      'Yellow and black'
    ],
    answer: 2,
    explanation: 'Green and gold are Australia\'s national colours, officially proclaimed in 1984. These colours are proudly worn by Australian athletes and teams competing in international events.'
  },
  {
    id: 7,
    topic: 'National Symbols',
    question: 'What is Australia\'s national floral emblem?',
    options: [
      'Waratah',
      'Kangaroo Paw',
      'Golden Wattle',
      'Sturt\'s Desert Pea'
    ],
    answer: 2,
    explanation: 'The Golden Wattle (Acacia pycnantha) is Australia\'s national floral emblem, proclaimed in 1988. It flowers in spring with golden yellow blooms and is a symbol of unity and the spirit of Australia. National Wattle Day is celebrated on 1 September.'
  },
  {
    id: 8,
    topic: 'National Symbols',
    question: 'What is Australia\'s national anthem?',
    options: [
      'God Save the King',
      'Waltzing Matilda',
      'Land of Hope and Glory',
      'Advance Australia Fair'
    ],
    answer: 3,
    explanation: 'Advance Australia Fair is Australia\'s national anthem. It was composed by Peter Dodds McCormick and became the official national anthem on 19 April 1984, replacing God Save the Queen. The first verse was amended in 2021 to change "young and free" to "one and free" to acknowledge First Nations peoples.'
  },
  {
    id: 9,
    topic: 'Australian Flag',
    question: 'Which of the following stars appears on the Australian flag?',
    options: [
      'The North Star',
      'The Southern Cross',
      'The Morning Star',
      'The Star of Bethlehem'
    ],
    answer: 1,
    explanation: 'The Australian flag features the Southern Cross — a constellation of five white stars visible from the Southern Hemisphere. The flag also includes the Union Jack (top left) representing Australia\'s historical ties with Britain, and the Commonwealth Star (bottom left) representing the federation of the six states and territories.'
  },
  {
    id: 10,
    topic: 'Australian Flag',
    question: 'What does the Commonwealth Star on the Australian flag represent?',
    options: [
      'The six states only',
      'The six states and the territories of Australia',
      'The six original British colonies before federation',
      'The seven seas surrounding Australia'
    ],
    answer: 1,
    explanation: 'The Commonwealth Star (also called the Federation Star) is a seven-pointed star. Six points represent the six states of Australia, and the seventh point represents the Commonwealth territories. It appears below the Union Jack on the Australian flag.'
  },
  {
    id: 11,
    topic: 'Voting',
    question: 'Voting in Australian federal elections is:',
    options: [
      'Optional for all citizens',
      'Compulsory for all citizens aged 18 and over',
      'Compulsory for citizens aged 21 and over',
      'Only available to citizens born in Australia'
    ],
    answer: 1,
    explanation: 'Voting in Australian federal elections is compulsory for all Australian citizens aged 18 and over who are enrolled on the electoral roll. Australia introduced compulsory voting in federal elections in 1924. Failing to vote without a valid reason can result in a fine.'
  },
  {
    id: 12,
    topic: 'Voting',
    question: 'What type of voting system is used in Australian federal elections for the House of Representatives?',
    options: [
      'First-past-the-post voting',
      'Proportional representation',
      'Preferential (ranked choice) voting',
      'Block voting'
    ],
    answer: 2,
    explanation: 'Australia uses preferential (or ranked choice) voting for the House of Representatives. Voters number all candidates in order of preference. This system ensures that the winning candidate has genuine majority support, as preferences are redistributed until one candidate achieves more than 50% of the vote.'
  },
  {
    id: 13,
    topic: 'Government Structure',
    question: 'What are the two houses of the Commonwealth Parliament?',
    options: [
      'The Congress and the Senate',
      'The House of Representatives and the Senate',
      'The House of Commons and the House of Lords',
      'The Lower House and the Upper Council'
    ],
    answer: 1,
    explanation: 'The Commonwealth Parliament of Australia consists of two houses: the House of Representatives (lower house) and the Senate (upper house), plus the King (represented by the Governor-General). Together these three elements make up the Parliament of Australia.'
  },
  {
    id: 14,
    topic: 'Government Structure',
    question: 'How many senators does each Australian state elect to the Senate?',
    options: [
      '4',
      '8',
      '10',
      '12'
    ],
    answer: 3,
    explanation: 'Each of Australia\'s six states elects 12 senators to the Senate. The two mainland territories (the Australian Capital Territory and the Northern Territory) each elect 2 senators. This gives the Senate a total of 76 senators.'
  },
  {
    id: 15,
    topic: 'Government Structure',
    question: 'Who is the head of the Australian Government?',
    options: [
      'The Governor-General',
      'The Prime Minister',
      'The King of Australia',
      'The Chief Justice of the High Court'
    ],
    answer: 1,
    explanation: 'The Prime Minister is the head of the Australian Government (the executive). The Governor-General is the representative of the King (head of state) and performs a largely ceremonial and constitutional role. The Prime Minister leads the Cabinet and is the leader of the party or coalition that holds a majority in the House of Representatives.'
  },
  {
    id: 16,
    topic: 'Governor-General',
    question: 'What is the role of the Governor-General in Australia?',
    options: [
      'To make all laws for Australia',
      'To represent the King of Australia and perform constitutional duties',
      'To lead the Australian Army',
      'To govern the Australian Capital Territory'
    ],
    answer: 1,
    explanation: 'The Governor-General is the representative of the Australian monarch (the King) and performs constitutional and ceremonial duties. These include opening and closing Parliament, swearing in the Prime Minister and ministers, and signing bills into law (Royal Assent). The Governor-General acts on the advice of the Prime Minister in most matters.'
  },
  {
    id: 17,
    topic: 'Australian Constitution',
    question: 'What is the Australian Constitution?',
    options: [
      'A set of guidelines written by the Prime Minister each year',
      'The document that establishes the rules and principles for how Australia is governed',
      'The document that lists all Australian laws',
      'A treaty between Australia and the United Kingdom'
    ],
    answer: 1,
    explanation: 'The Australian Constitution is the foundational legal document that sets out the rules for how Australia is governed. It establishes the structure of the federal government, the roles of the Parliament, executive, and judiciary, and the division of powers between the Commonwealth and the states. It came into effect on 1 January 1901.'
  },
  {
    id: 18,
    topic: 'Australian Constitution',
    question: 'How can the Australian Constitution be changed?',
    options: [
      'By a vote of Parliament alone',
      'By a decision of the Governor-General',
      'By a referendum in which a majority of voters nationally and in a majority of states vote yes',
      'By the Prime Minister issuing a proclamation'
    ],
    answer: 2,
    explanation: 'The Australian Constitution can only be changed through a referendum. A proposed change must be approved by a "double majority" — a national majority of all voters AND a majority of voters in at least four of the six states. This is a deliberately high threshold to protect the Constitution from easy change.'
  },
  {
    id: 19,
    topic: 'Three Tiers of Government',
    question: 'Which of the following is NOT one of the three tiers of government in Australia?',
    options: [
      'Federal (Commonwealth) government',
      'State and territory governments',
      'Local government (councils)',
      'Judicial government'
    ],
    answer: 3,
    explanation: 'Australia has three tiers of government: federal (Commonwealth), state and territory, and local (councils and shires). The judiciary — the courts — is a separate arm of government that interprets and applies the law, but it is not classified as one of the three tiers of government in this context.'
  },
  {
    id: 20,
    topic: 'Three Tiers of Government',
    question: 'Which level of government is responsible for national defence and immigration?',
    options: [
      'Local councils',
      'State governments',
      'The Federal (Commonwealth) Government',
      'State and local governments jointly'
    ],
    answer: 2,
    explanation: 'The Federal (Commonwealth) Government is responsible for national matters including defence, immigration, foreign affairs, social security, and customs. State and territory governments handle matters such as education, hospitals, roads, and police. Local councils manage community services like rubbish collection, local roads, and parks.'
  },
  {
    id: 21,
    topic: 'Australian Values',
    question: 'Which of the following is a core Australian value that all citizens are expected to uphold?',
    options: [
      'Respect for the authority of religious institutions above secular law',
      'Commitment to the rule of law and parliamentary democracy',
      'Loyalty to the political party in power',
      'Deference to the wealthiest members of society'
    ],
    answer: 1,
    explanation: 'Commitment to the rule of law and parliamentary democracy is a core Australian value. Other key values include respect for the equal worth of all individuals, freedom of speech, freedom of religion, freedom of association, and a spirit of egalitarianism — giving everyone a fair go.'
  },
  {
    id: 22,
    topic: 'Australian Values',
    question: 'What does "freedom of religion" mean in Australia?',
    options: [
      'Australians must follow the religion of the majority',
      'Australians can practise any religion or no religion at all',
      'Only Christian religions are recognised by Australian law',
      'The government decides which religions are acceptable'
    ],
    answer: 1,
    explanation: 'Freedom of religion is a fundamental right in Australia. People are free to follow any religion or to follow no religion at all. The Australian Government does not dictate religious practice, and citizens are protected from religious discrimination. This right also includes the freedom to change one\'s religion.'
  },
  {
    id: 23,
    topic: 'Responsibilities',
    question: 'Which of the following is a responsibility of Australian citizens?',
    options: [
      'Carrying a national identity card at all times',
      'Serving on a jury if called upon to do so',
      'Attending a religious service each week',
      'Reporting all neighbours to local authorities'
    ],
    answer: 1,
    explanation: 'Serving on a jury if called upon is a responsibility of Australian citizens. Other key responsibilities include: enrolling to vote and voting in federal and state elections, obeying Australian laws, and defending Australia if needed. Jury duty is an important part of the justice system — ensuring ordinary citizens participate in legal decisions.'
  },
  {
    id: 24,
    topic: 'Rights',
    question: 'Which of the following is a right of Australian citizens?',
    options: [
      'The right to receive a guaranteed income from the government',
      'The right to enter and remain in Australia',
      'The right to own property in any part of the world',
      'The right to avoid paying taxes'
    ],
    answer: 1,
    explanation: 'Australian citizens have the right to enter and remain in Australia — a right that permanent residents do not have. Other rights of citizens include: the right to vote in federal and state elections, the right to apply for an Australian passport, the right to seek government help overseas, and the right to apply for government jobs requiring Australian citizenship.'
  },
  {
    id: 25,
    topic: 'Rights',
    question: 'In Australia, everyone is entitled to a:',
    options: [
      'Free university education',
      'Guaranteed job',
      'Fair trial',
      'House provided by the government'
    ],
    answer: 2,
    explanation: 'The right to a fair trial is a fundamental right in Australia. It means every person accused of a crime is presumed innocent until proven guilty, has the right to legal representation, and has the right to have their case heard by an impartial court or jury. This is a cornerstone of the rule of law in Australia.'
  },
  {
    id: 26,
    topic: 'Australian History',
    question: 'When did European settlement of Australia begin?',
    options: [
      '1606',
      '1770',
      '1788',
      '1810'
    ],
    answer: 2,
    explanation: 'European settlement of Australia began in 1788 when Captain Arthur Phillip led the First Fleet to Botany Bay and then Sydney Cove. He established the first British settlement (a penal colony) and raised the British flag on 26 January 1788 — the date commemorated as Australia Day. Aboriginal and Torres Strait Islander peoples had lived in Australia for over 65,000 years before this.'
  },
  {
    id: 27,
    topic: 'Australian History',
    question: 'The Eureka Stockade of 1854 is significant in Australian history because it:',
    options: [
      'Was the first major gold discovery in Australia',
      'Was a miners\' revolt that became a symbol of democracy and the right to fair treatment',
      'Was the first battle in which Australia participated independently',
      'Led directly to Australian federation in 1854'
    ],
    answer: 1,
    explanation: 'The Eureka Stockade (1854) took place on the Victorian goldfields at Ballarat. Miners protested against unfair licensing fees and lack of political representation. Although the rebellion was quickly suppressed, it became a powerful symbol of democracy, civil rights, and the Australian values of a fair go and standing up against injustice. Its flag remains a powerful symbol today.'
  },
  {
    id: 28,
    topic: 'Australian History',
    question: 'What was the "White Australia Policy"?',
    options: [
      'A policy encouraging European-style architecture in Australian cities',
      'A set of immigration policies that heavily restricted non-European migration to Australia',
      'A policy requiring all Australians to speak English',
      'A wartime policy of painting government buildings white for camouflage'
    ],
    answer: 1,
    explanation: 'The White Australia Policy refers to a series of policies from 1901 that effectively restricted non-European immigration to Australia. It began with the Immigration Restriction Act 1901 and was gradually dismantled after World War II, with full abolition completed under the Whitlam Government in 1973. Australia\'s immigration policy is now non-discriminatory, based on skill and family reunion.'
  },
  {
    id: 29,
    topic: 'Australian History',
    question: 'ANZAC Day (25 April) commemorates:',
    options: [
      'Australia\'s federation in 1901',
      'The Australian and New Zealand Army Corps landings at Gallipoli in 1915',
      'The end of World War II in the Pacific',
      'The birthday of the Governor-General'
    ],
    answer: 1,
    explanation: 'ANZAC Day (25 April) commemorates the landing of Australian and New Zealand Army Corps (ANZACs) at Gallipoli, Turkey, on 25 April 1915 during World War I. It is a day to remember all Australians who have served and died in wars and conflicts. Dawn services, marches, and moments of reflection are held across Australia and New Zealand.'
  },
  {
    id: 30,
    topic: 'First Nations Peoples',
    question: 'The 1967 Referendum in Australia was significant because it:',
    options: [
      'Gave women the right to vote',
      'Allowed Aboriginal and Torres Strait Islander peoples to be counted in the national census and allowed the Commonwealth to make laws for them',
      'Granted Australian independence from Britain',
      'Changed the national anthem to Advance Australia Fair'
    ],
    answer: 1,
    explanation: 'The 1967 Referendum was one of Australia\'s most successful referendums, with over 90% of voters saying yes. It removed two discriminatory clauses from the Constitution, allowing Aboriginal and Torres Strait Islander peoples to be counted in the national census (as part of the population) and allowing the Commonwealth Government to make laws specifically for them. It was a landmark moment in the recognition of First Nations Australians.'
  },
  {
    id: 31,
    topic: 'Australian Values',
    question: 'What does "the rule of law" mean in Australia?',
    options: [
      'The law only applies to people who are not powerful or wealthy',
      'Everyone, including government officials, must obey the law equally',
      'Courts can create new laws without consulting Parliament',
      'The police can make laws during emergencies'
    ],
    answer: 1,
    explanation: 'The rule of law means that everyone — individuals, businesses, and government — must obey the same laws. No person is above the law. This principle protects citizens from arbitrary use of power and ensures that laws are applied fairly and equally. Courts are independent of the government and apply the law impartially.'
  },
  {
    id: 32,
    topic: 'Australian Values',
    question: 'Which of the following best describes the concept of "egalitarianism" as an Australian value?',
    options: [
      'The belief that some people are naturally superior to others',
      'The belief in equal opportunity and that everyone deserves a fair go regardless of background',
      'The belief that the government should own all businesses equally',
      'The belief that wealth should be distributed equally among all citizens'
    ],
    answer: 1,
    explanation: 'Egalitarianism is a core Australian value — the idea that everyone deserves a fair go and that people should be judged on their merits rather than on their background, wealth, social class, or connections. It reflects a commitment to equal opportunity and rejecting snobbery and elitism. The phrase "a fair go" is a quintessentially Australian expression of this value.'
  },
  {
    id: 33,
    topic: 'Government Structure',
    question: 'Which branch of government is responsible for interpreting and applying Australian laws?',
    options: [
      'The Parliament (legislative branch)',
      'The Prime Minister and Cabinet (executive branch)',
      'The judiciary (courts)',
      'The Governor-General\'s office'
    ],
    answer: 2,
    explanation: 'Australia\'s government is divided into three branches: the legislature (Parliament — makes the laws), the executive (Prime Minister and Cabinet — implements the laws), and the judiciary (courts — interprets and applies the laws). The separation of powers is designed to prevent any one branch from having too much power.'
  },
  {
    id: 34,
    topic: 'Government Structure',
    question: 'The High Court of Australia is:',
    options: [
      'The highest court in the Australian legal system',
      'A court that only hears cases involving immigration',
      'A court that is part of the executive branch of government',
      'A court operated jointly by all six states'
    ],
    answer: 0,
    explanation: 'The High Court of Australia is the highest court in the Australian legal system. It is established by the Australian Constitution and has the final say on the interpretation of the Constitution and Australian federal law. It hears appeals from state and territory courts, and its decisions bind all other Australian courts.'
  },
  {
    id: 35,
    topic: 'State and Territory Governments',
    question: 'How many states make up the Commonwealth of Australia?',
    options: [
      '5',
      '6',
      '7',
      '8'
    ],
    answer: 1,
    explanation: 'Australia has six states: New South Wales, Victoria, Queensland, South Australia, Western Australia, and Tasmania. In addition, there are two self-governing mainland territories: the Australian Capital Territory (ACT) and the Northern Territory (NT). There are also other Commonwealth territories such as Christmas Island and the Cocos (Keeling) Islands.'
  },
  {
    id: 36,
    topic: 'State and Territory Governments',
    question: 'Which of the following is primarily a responsibility of state and territory governments?',
    options: [
      'National defence and foreign policy',
      'Immigration and border control',
      'Hospitals, schools, and roads',
      'Currency and monetary policy'
    ],
    answer: 2,
    explanation: 'State and territory governments are responsible for services that affect daily life, including hospitals and health services, schools and education, roads and public transport, police and emergency services, and land management. The Federal Government handles national matters like defence, immigration, foreign affairs, and social security.'
  },
  {
    id: 37,
    topic: 'Three Tiers of Government',
    question: 'Local councils in Australia are primarily responsible for:',
    options: [
      'Making immigration decisions',
      'Managing local services such as rubbish collection, local roads, parks, and planning',
      'Running state hospitals and schools',
      'Enforcing federal tax laws'
    ],
    answer: 1,
    explanation: 'Local councils (also called local governments or shires) are the third tier of government and manage community-level services. These include rubbish collection and recycling, local roads and footpaths, parks and sporting facilities, local planning and development applications, libraries, and community events. They are funded through rates paid by property owners.'
  },
  {
    id: 38,
    topic: 'Australian Values',
    question: 'Freedom of speech in Australia means:',
    options: [
      'People can say absolutely anything without any legal consequences',
      'People can express their views and opinions freely, within the limits of the law',
      'Only Australian citizens can speak publicly',
      'The government controls what media organisations can publish'
    ],
    answer: 1,
    explanation: 'Freedom of speech in Australia means people can express their views and opinions freely. However, this freedom is not absolute — there are legal limits such as laws against defamation, incitement to violence, and hate speech. A free press and freedom of expression are essential to Australian democracy, allowing citizens to criticise the government and participate in public debate.'
  },
  {
    id: 39,
    topic: 'Responsibilities',
    question: 'Which of the following is a responsibility shared by ALL people living in Australia (not just citizens)?',
    options: [
      'Enrolling to vote in federal elections',
      'Applying for an Australian passport',
      'Obeying Australian laws',
      'Serving on a jury'
    ],
    answer: 2,
    explanation: 'Obeying Australian laws is a responsibility of everyone living in Australia — citizens and non-citizens alike. Australian laws apply to all people on Australian soil. Voting, jury duty, and applying for a passport are specific responsibilities or rights of Australian citizens.'
  },
  {
    id: 40,
    topic: 'Responsibilities',
    question: 'When pledging the Pledge of Commitment to become an Australian citizen, what do applicants commit to?',
    options: [
      'Renouncing their original citizenship and never travelling overseas',
      'Sharing Australia\'s democratic beliefs, respecting its rights and liberties, and upholding its laws',
      'Paying a fee to the government each year',
      'Only speaking English in public'
    ],
    answer: 1,
    explanation: 'When becoming an Australian citizen, applicants make the Pledge of Commitment, in which they commit to sharing Australia\'s democratic beliefs, respecting the rights and liberties of others, and upholding and obeying the laws of Australia. The pledge is a formal commitment to Australian values and obligations. Australia permits dual citizenship, so applicants do not necessarily have to renounce other citizenships.'
  },
  {
    id: 41,
    topic: 'Australian History',
    question: 'In what year did women first gain the right to vote in federal elections in Australia?',
    options: [
      '1856',
      '1902',
      '1920',
      '1945'
    ],
    answer: 1,
    explanation: 'Australia was one of the first countries in the world to grant women the right to vote in federal elections. The Commonwealth Franchise Act 1902 gave most women (with some exclusions) the right to vote in federal elections. However, Aboriginal and Torres Strait Islander women (and men) were not fully granted the right to vote until the 1962 Commonwealth Electoral Act.'
  },
  {
    id: 42,
    topic: 'Australian History',
    question: 'What was the significance of the Mabo decision in 1992?',
    options: [
      'It established the right of states to override federal law',
      'It recognised that Aboriginal and Torres Strait Islander peoples had rights to their land before European settlement (native title)',
      'It established Australia as a republic',
      'It marked Australia\'s formal independence from Britain'
    ],
    answer: 1,
    explanation: 'The Mabo decision (Mabo v Queensland No. 2, 1992) was a landmark High Court ruling that recognised that Aboriginal and Torres Strait Islander peoples had rights to land before and since European settlement — known as "native title." It overturned the legal fiction of terra nullius (the idea that Australia was unoccupied before 1788) and led to the Native Title Act 1993.'
  },
  {
    id: 43,
    topic: 'First Nations Peoples',
    question: 'Which of the following statements about Aboriginal and Torres Strait Islander cultures is correct?',
    options: [
      'They have the world\'s oldest continuous living cultures',
      'Their cultures began approximately 5,000 years ago',
      'They arrived in Australia around the same time as European settlers',
      'Their cultures were largely created after European settlement'
    ],
    answer: 0,
    explanation: 'Aboriginal and Torres Strait Islander peoples are custodians of the world\'s oldest continuous living cultures. The evidence shows they have been in Australia for more than 65,000 years, making them one of the oldest civilisations on Earth. Their cultures, languages, and connections to Country predate any other culture in the world.'
  },
  {
    id: 44,
    topic: 'National Symbols',
    question: 'What does the Union Jack in the upper left of the Australian flag represent?',
    options: [
      'Australia\'s alliance with the United States',
      'Australia\'s historical ties with Britain',
      'The languages spoken in Australia',
      'The six states of Australia'
    ],
    answer: 1,
    explanation: 'The Union Jack (the flag of the United Kingdom) in the upper left corner (canton) of the Australian flag represents Australia\'s historical links with Britain. Australia was settled as a British colony and remains a constitutional monarchy with the British monarch as head of state, though Australia has a fully independent government and foreign policy.'
  },
  {
    id: 45,
    topic: 'Government Structure',
    question: 'How is the Prime Minister of Australia chosen?',
    options: [
      'By a direct public vote across the whole country',
      'By the Governor-General choosing whoever they prefer',
      'As the leader of the political party or coalition with a majority in the House of Representatives',
      'By a vote of the Senate'
    ],
    answer: 2,
    explanation: 'The Prime Minister is the leader of the political party or coalition that holds a majority of seats in the House of Representatives. Australians do not directly elect the Prime Minister — they vote for their local Member of Parliament (MP), and the party or coalition with a majority forms the government, with its leader becoming Prime Minister. The Governor-General formally appoints the Prime Minister.'
  },
  {
    id: 46,
    topic: 'Australian Values',
    question: 'What does "freedom of association" mean in Australia?',
    options: [
      'The right to form or join groups, clubs, unions, or political parties of one\'s own choice',
      'The right to associate only with people of the same background',
      'The freedom to travel anywhere in Australia',
      'The right to be associated with the government'
    ],
    answer: 0,
    explanation: 'Freedom of association is the right to form or join groups, organisations, clubs, trade unions, or political parties of your own choosing, without government interference. It also includes the right not to join or associate with a group. This freedom underpins civil society, democracy, and collective action in Australia.'
  },
  {
    id: 47,
    topic: 'Australian Values',
    question: 'Which of the following best describes Australia\'s approach to multiculturalism?',
    options: [
      'Australia requires all immigrants to abandon their cultural heritage',
      'Australia celebrates cultural diversity while expecting all residents to uphold shared Australian values and laws',
      'Australia only accepts immigrants from specific countries',
      'Australia requires all people to practice the same religion'
    ],
    answer: 1,
    explanation: 'Australia is a multicultural society that celebrates cultural diversity. People from all backgrounds are welcome to maintain their cultural traditions, languages, and identities. However, all people living in Australia are expected to uphold shared Australian values — such as respect for the law, democracy, and equal rights — and to treat others with dignity and respect, regardless of background.'
  },
  {
    id: 48,
    topic: 'Voting',
    question: 'What is the purpose of the secret ballot in Australian elections?',
    options: [
      'To speed up the voting process at polling stations',
      'To prevent people from knowing how others voted, protecting voters from pressure or intimidation',
      'To make it easier to count votes electronically',
      'To allow overseas Australians to vote by post'
    ],
    answer: 1,
    explanation: 'The secret ballot ensures that how a person votes is private and known only to themselves. This protects voters from intimidation, bribery, or coercion by employers, unions, family members, or political groups. Australia was a pioneer of the secret ballot — it was so widely adopted internationally that the secret ballot is sometimes called the "Australian Ballot."'
  },
  {
    id: 49,
    topic: 'Government Structure',
    question: 'What happens if no single political party wins a majority of seats in the House of Representatives after a federal election?',
    options: [
      'The election is held again until one party wins a majority',
      'The Governor-General selects the government',
      'The Senate decides which party should govern',
      'Parties may form a coalition or minority government to gain sufficient support'
    ],
    answer: 3,
    explanation: 'If no single party wins a majority (76 seats in a 151-seat House of Representatives), parties can negotiate to form a coalition or a minority government with the support of independents. The party that can demonstrate it has the confidence of the House (i.e., can avoid losing a no-confidence vote) forms the government. The Governor-General plays a role in ensuring a stable government is in place.'
  },
  {
    id: 50,
    topic: 'Responsibilities',
    question: 'Which of the following describes a responsibility that Australian citizens have that permanent residents do not?',
    options: [
      'Obeying Australian laws',
      'Paying income tax',
      'Enrolling on the electoral roll and voting in federal and state elections',
      'Respecting other people\'s rights and freedoms'
    ],
    answer: 2,
    explanation: 'Enrolling on the electoral roll and voting in federal and state elections is a responsibility unique to Australian citizens — it is both a right and an obligation. Permanent residents do not have the right or obligation to vote in federal or state elections (though they may vote in some local council elections depending on the state). All people in Australia, regardless of citizenship status, must obey the law, pay tax, and respect others\' rights.'
  }
];

// ─── STATE ────────────────────────────────────────────
const LETTERS = ['A', 'B', 'C', 'D'];
const TEST_SIZE = 20;
const PASS_SCORE = 15;

let testQuestions = [];
let currentQ = 0;
let score = 0;
let answered = false;

// ─── DOM REFS ─────────────────────────────────────────
const screens = {
  home:   document.getElementById('screen-home'),
  study:  document.getElementById('screen-study'),
  test:   document.getElementById('screen-test'),
  result: document.getElementById('screen-result')
};

// ─── SCREEN MANAGEMENT ───────────────────────────────
function showScreen(name) {
  Object.values(screens).forEach(s => s.classList.remove('active'));
  screens[name].classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ─── HOME SCREEN ──────────────────────────────────────
document.getElementById('btn-study').addEventListener('click', startStudyMode);
document.getElementById('btn-test').addEventListener('click', startTest);

// ─── STUDY MODE ───────────────────────────────────────
function startStudyMode() {
  renderStudyList();
  showScreen('study');
}

function renderStudyList() {
  const list = document.getElementById('study-list');
  list.innerHTML = '';
  document.getElementById('study-counter').textContent = `0 / ${QUESTIONS.length}`;

  QUESTIONS.forEach((q, idx) => {
    const item = document.createElement('div');
    item.className = 'study-item';
    item.setAttribute('data-idx', idx);

    const header = document.createElement('div');
    header.className = 'study-question-header';
    header.innerHTML = `
      <span class="study-q-num">Q${q.id}</span>
      <span class="study-q-text">${q.question}</span>
      <span class="study-expand-icon">▼</span>
    `;

    const optionsHTML = q.options.map((opt, i) => `
      <div class="study-option ${i === q.answer ? 'answer' : ''}">
        <span class="study-option-letter">${LETTERS[i]}</span>
        <span>${opt}</span>
      </div>
    `).join('');

    const panel = document.createElement('div');
    panel.className = 'study-answer-panel';
    panel.innerHTML = `
      <div class="study-options">${optionsHTML}</div>
      <div class="study-explanation">
        <strong>Explanation:</strong> ${q.explanation}
      </div>
    `;

    header.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      item.classList.toggle('open', !isOpen);
    });

    item.appendChild(header);
    item.appendChild(panel);
    list.appendChild(item);
  });
}

document.getElementById('study-back').addEventListener('click', () => showScreen('home'));

// ─── PRACTICE TEST ────────────────────────────────────
function startTest() {
  testQuestions = shuffle([...QUESTIONS]).slice(0, TEST_SIZE);
  currentQ = 0;
  score = 0;
  answered = false;
  showScreen('test');
  renderQuestion();
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function renderQuestion() {
  const q = testQuestions[currentQ];
  answered = false;

  // Progress
  const pct = (currentQ / TEST_SIZE) * 100;
  document.getElementById('progress-fill').style.width = pct + '%';
  document.getElementById('progress-label').textContent = `Question ${currentQ + 1} of ${TEST_SIZE}`;
  document.getElementById('test-score-live').textContent = `Score: ${score}`;

  // Question
  document.getElementById('q-number').textContent = `Q${currentQ + 1}`;
  document.getElementById('q-text').textContent = q.question;

  // Options
  const grid = document.getElementById('options-grid');
  grid.innerHTML = '';
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.innerHTML = `<span class="option-letter">${LETTERS[i]}</span><span>${opt}</span>`;
    btn.addEventListener('click', () => handleAnswer(i));
    grid.appendChild(btn);
  });

  // Hide feedback + next
  const fb = document.getElementById('feedback-box');
  const nextBtn = document.getElementById('btn-next');
  fb.className = 'feedback-box hidden';
  nextBtn.classList.add('hidden');

  const isLast = currentQ === TEST_SIZE - 1;
  nextBtn.textContent = isLast ? 'See Results →' : 'Next Question →';
}

function handleAnswer(selectedIdx) {
  if (answered) return;
  answered = true;

  const q = testQuestions[currentQ];
  const correct = selectedIdx === q.answer;
  if (correct) score++;

  // Style options
  const btns = document.querySelectorAll('.option-btn');
  btns.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.answer) btn.classList.add('correct');
    if (i === selectedIdx && !correct) btn.classList.add('incorrect');
  });
  if (selectedIdx !== q.answer) {
    btns[selectedIdx].classList.add('incorrect');
  }

  // Feedback
  const fb = document.getElementById('feedback-box');
  fb.className = `feedback-box ${correct ? 'is-correct' : 'is-incorrect'}`;
  document.getElementById('feedback-icon').textContent = correct ? '✅' : '❌';
  document.getElementById('feedback-verdict').textContent = correct ? 'Correct!' : `Incorrect — the correct answer is ${LETTERS[q.answer]}.`;
  document.getElementById('feedback-explanation').textContent = q.explanation;

  // Update live score display
  document.getElementById('test-score-live').textContent = `Score: ${score}`;

  // Show next button
  document.getElementById('btn-next').classList.remove('hidden');
}

document.getElementById('btn-next').addEventListener('click', () => {
  if (!answered) return;
  currentQ++;
  if (currentQ >= TEST_SIZE) {
    showResults();
  } else {
    renderQuestion();
    // Update progress fill at end of last question
    document.getElementById('progress-fill').style.width = (currentQ / TEST_SIZE * 100) + '%';
  }
});

document.getElementById('test-quit').addEventListener('click', () => showScreen('home'));

// ─── RESULTS SCREEN ───────────────────────────────────
function showResults() {
  const passed = score >= PASS_SCORE;
  const pct = Math.round((score / TEST_SIZE) * 100);
  const wrong = TEST_SIZE - score;

  const card = document.querySelector('.result-card');
  card.className = `card result-card ${passed ? 'pass' : 'fail'}`;

  document.getElementById('result-badge').textContent = passed ? '🎉' : '📚';
  document.getElementById('result-title').textContent = passed ? 'Congratulations — You Passed!' : 'Not Quite — Keep Studying!';
  document.getElementById('result-score-big').textContent = score;

  document.getElementById('result-breakdown').innerHTML = `
    <div class="breakdown-item correct-count"><span>${score}</span>Correct</div>
    <div class="breakdown-item incorrect-count"><span>${wrong}</span>Incorrect</div>
    <div class="breakdown-item pass-pct"><span>${pct}%</span>Score</div>
  `;

  document.getElementById('result-message').textContent = passed
    ? `Excellent work! You scored ${score} out of ${TEST_SIZE} (${pct}%) — well above the 75% passing threshold. You\'re on track for the real citizenship test. Keep reviewing with Study Mode to make sure you remember everything.`
    : `You scored ${score} out of ${TEST_SIZE} (${pct}%). You need at least ${PASS_SCORE}/20 (75%) to pass the real test. Review the areas you found difficult using Study Mode, then try again — you can do it!`;

  showScreen('result');
}

document.getElementById('btn-retry').addEventListener('click', startTest);
document.getElementById('btn-home').addEventListener('click', () => showScreen('home'));
