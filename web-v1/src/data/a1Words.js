// A1 vocabulary. This file is plain data: no React, no logic.
//
// Fields
//   id       Unique, stable number. Progress is saved against it, so NEVER renumber
//            or reuse an id. To add a word, append it with the next free id.
//   ru       The word with a stress mark (a combining acute accent after the stressed
//            vowel). Words with "ё" are always stressed, so they carry no extra mark.
//            One-syllable words carry no mark either.
//   pron     Approximate pronunciation. CAPITAL letters = the stressed syllable.
//   en       English meaning.
//   pos      Part of speech (a label for display).
//   gender   Nouns only: 'm' | 'f' | 'n' | 'pl'.
//   example  A short sentence in Russian with its English translation.

export const a1Words = [
  // --- Greetings and basic phrases ---
  { id: 1, ru: 'приве́т', pron: 'pree-VYET', en: 'hi', pos: 'interjection', example: { ru: 'Приве́т, как дела́?', en: 'Hi, how are you?' } },
  { id: 2, ru: 'здра́вствуйте', pron: 'ZDRAST-vooy-tye', en: 'hello (formal)', pos: 'interjection', example: { ru: 'Здра́вствуйте, меня́ зову́т А́нна.', en: 'Hello, my name is Anna.' } },
  { id: 3, ru: 'спаси́бо', pron: 'spa-SEE-ba', en: 'thank you', pos: 'interjection', example: { ru: 'Большо́е спаси́бо!', en: 'Thank you very much!' } },
  { id: 4, ru: 'пожа́луйста', pron: 'pa-ZHAL-sta', en: 'please / you’re welcome', pos: 'interjection', example: { ru: 'Да́йте во́ду, пожа́луйста.', en: 'Please give me some water.' } },
  { id: 5, ru: 'да', pron: 'da', en: 'yes', pos: 'particle', example: { ru: 'Да, я студе́нт.', en: 'Yes, I am a student.' } },
  { id: 6, ru: 'нет', pron: 'nyet', en: 'no', pos: 'particle', example: { ru: 'Нет, спаси́бо.', en: 'No, thank you.' } },
  { id: 7, ru: 'извини́те', pron: 'eez-vee-NEE-tye', en: 'excuse me / sorry', pos: 'interjection', example: { ru: 'Извини́те, где метро́?', en: 'Excuse me, where is the metro?' } },
  { id: 8, ru: 'до свида́ния', pron: 'da svee-DA-nya', en: 'goodbye', pos: 'phrase', example: { ru: 'До свида́ния, до за́втра!', en: 'Goodbye, see you tomorrow!' } },
  { id: 9, ru: 'хорошо́', pron: 'kha-ra-SHO', en: 'good / well / OK', pos: 'adverb', example: { ru: 'Всё хорошо́.', en: 'Everything is fine.' } },
  { id: 10, ru: 'пло́хо', pron: 'PLO-kha', en: 'badly', pos: 'adverb', example: { ru: 'Я пло́хо говорю́ по-ру́сски.', en: 'I speak Russian badly.' } },

  // --- Pronouns ---
  { id: 11, ru: 'я', pron: 'ya', en: 'I', pos: 'pronoun', example: { ru: 'Я изуча́ю ру́сский язы́к.', en: 'I am studying Russian.' } },
  { id: 12, ru: 'ты', pron: 'ty', en: 'you (informal)', pos: 'pronoun', example: { ru: 'Ты говори́шь по-англи́йски?', en: 'Do you speak English?' } },
  { id: 13, ru: 'он', pron: 'on', en: 'he', pos: 'pronoun', example: { ru: 'Он живёт здесь.', en: 'He lives here.' } },
  { id: 14, ru: 'она́', pron: 'a-NA', en: 'she', pos: 'pronoun', example: { ru: 'Она́ врач.', en: 'She is a doctor.' } },
  { id: 15, ru: 'мы', pron: 'my', en: 'we', pos: 'pronoun', example: { ru: 'Мы живём в го́роде.', en: 'We live in a city.' } },
  { id: 16, ru: 'вы', pron: 'vy', en: 'you (formal / plural)', pos: 'pronoun', example: { ru: 'Вы говори́те по-ру́сски?', en: 'Do you speak Russian?' } },

  // --- People and family ---
  { id: 17, ru: 'ма́ма', pron: 'MA-ma', en: 'mom', pos: 'noun', gender: 'f', example: { ru: 'Моя́ ма́ма до́ма.', en: 'My mom is at home.' } },
  { id: 18, ru: 'па́па', pron: 'PA-pa', en: 'dad', pos: 'noun', gender: 'm', example: { ru: 'Мой па́па рабо́тает.', en: 'My dad is working.' } },
  { id: 19, ru: 'брат', pron: 'brat', en: 'brother', pos: 'noun', gender: 'm', example: { ru: 'У меня́ есть брат.', en: 'I have a brother.' } },
  { id: 20, ru: 'сестра́', pron: 'syes-TRA', en: 'sister', pos: 'noun', gender: 'f', example: { ru: 'Моя́ сестра́ студе́нтка.', en: 'My sister is a student.' } },
  { id: 21, ru: 'друг', pron: 'droog', en: 'friend', pos: 'noun', gender: 'm', example: { ru: 'Э́то мой друг Ива́н.', en: 'This is my friend Ivan.' } },
  { id: 22, ru: 'семья́', pron: 'syem-YA', en: 'family', pos: 'noun', gender: 'f', example: { ru: 'У меня́ больша́я семья́.', en: 'I have a big family.' } },
  { id: 23, ru: 'челове́к', pron: 'chee-la-VYEK', en: 'person', pos: 'noun', gender: 'm', example: { ru: 'Он хоро́ший челове́к.', en: 'He is a good person.' } },
  { id: 24, ru: 'ребёнок', pron: 'ree-BYO-nak', en: 'child', pos: 'noun', gender: 'm', example: { ru: 'Ребёнок спит.', en: 'The child is sleeping.' } },
  { id: 25, ru: 'мужчи́на', pron: 'moosh-CHEE-na', en: 'man', pos: 'noun', gender: 'm', example: { ru: 'Э́тот мужчи́на врач.', en: 'This man is a doctor.' } },
  { id: 26, ru: 'же́нщина', pron: 'ZHEN-shchee-na', en: 'woman', pos: 'noun', gender: 'f', example: { ru: 'Же́нщина идёт домо́й.', en: 'The woman is going home.' } },

  // --- Everyday nouns ---
  { id: 27, ru: 'дом', pron: 'dom', en: 'house / home', pos: 'noun', gender: 'm', example: { ru: 'Мой дом большо́й.', en: 'My house is big.' } },
  { id: 28, ru: 'вода́', pron: 'va-DA', en: 'water', pos: 'noun', gender: 'f', example: { ru: 'Вода́ холо́дная.', en: 'The water is cold.' } },
  { id: 29, ru: 'хлеб', pron: 'khlyep', en: 'bread', pos: 'noun', gender: 'm', example: { ru: 'Хлеб све́жий.', en: 'The bread is fresh.' } },
  { id: 30, ru: 'молоко́', pron: 'ma-la-KO', en: 'milk', pos: 'noun', gender: 'n', example: { ru: 'Я пью молоко́.', en: 'I drink milk.' } },
  { id: 31, ru: 'чай', pron: 'chai', en: 'tea', pos: 'noun', gender: 'm', example: { ru: 'Я люблю́ чай.', en: 'I like tea.' } },
  { id: 32, ru: 'ко́фе', pron: 'KO-fye', en: 'coffee', pos: 'noun', gender: 'm', example: { ru: 'Он пьёт ко́фе.', en: 'He drinks coffee.' } },
  { id: 33, ru: 'еда́', pron: 'ye-DA', en: 'food', pos: 'noun', gender: 'f', example: { ru: 'Еда́ вку́сная.', en: 'The food is tasty.' } },
  { id: 34, ru: 'кни́га', pron: 'KNEE-ga', en: 'book', pos: 'noun', gender: 'f', example: { ru: 'Э́то интере́сная кни́га.', en: 'This is an interesting book.' } },
  { id: 35, ru: 'стол', pron: 'stol', en: 'table', pos: 'noun', gender: 'm', example: { ru: 'Кни́га на столе́.', en: 'The book is on the table.' } },
  { id: 36, ru: 'стул', pron: 'stool', en: 'chair', pos: 'noun', gender: 'm', example: { ru: 'Э́то мой стул.', en: 'This is my chair.' } },
  { id: 37, ru: 'окно́', pron: 'ak-NO', en: 'window', pos: 'noun', gender: 'n', example: { ru: 'Окно́ откры́то.', en: 'The window is open.' } },
  { id: 38, ru: 'дверь', pron: 'dvyer', en: 'door', pos: 'noun', gender: 'f', example: { ru: 'Закро́йте дверь, пожа́луйста.', en: 'Please close the door.' } },
  { id: 39, ru: 'го́род', pron: 'GO-rat', en: 'city / town', pos: 'noun', gender: 'm', example: { ru: 'Москва́ — большо́й го́род.', en: 'Moscow is a big city.' } },
  { id: 40, ru: 'у́лица', pron: 'OO-lee-tsa', en: 'street', pos: 'noun', gender: 'f', example: { ru: 'Э́та у́лица дли́нная.', en: 'This street is long.' } },
  { id: 41, ru: 'шко́ла', pron: 'SHKO-la', en: 'school', pos: 'noun', gender: 'f', example: { ru: 'Де́ти в шко́ле.', en: 'The children are at school.' } },
  { id: 42, ru: 'рабо́та', pron: 'ra-BO-ta', en: 'work / job', pos: 'noun', gender: 'f', example: { ru: 'Моя́ рабо́та интере́сная.', en: 'My job is interesting.' } },
  { id: 43, ru: 'страна́', pron: 'stra-NA', en: 'country', pos: 'noun', gender: 'f', example: { ru: 'Росси́я — больша́я страна́.', en: 'Russia is a big country.' } },
  { id: 44, ru: 'день', pron: 'dyen', en: 'day', pos: 'noun', gender: 'm', example: { ru: 'До́брый день!', en: 'Good afternoon! (lit. Good day!)' } },
  { id: 45, ru: 'ночь', pron: 'noch', en: 'night', pos: 'noun', gender: 'f', example: { ru: 'Ночь тёмная.', en: 'The night is dark.' } },
  { id: 46, ru: 'у́тро', pron: 'OO-tra', en: 'morning', pos: 'noun', gender: 'n', example: { ru: 'До́брое у́тро!', en: 'Good morning!' } },
  { id: 47, ru: 'ве́чер', pron: 'VYE-chyer', en: 'evening', pos: 'noun', gender: 'm', example: { ru: 'До́брый ве́чер!', en: 'Good evening!' } },
  { id: 48, ru: 'вре́мя', pron: 'VRYE-mya', en: 'time', pos: 'noun', gender: 'n', example: { ru: 'У меня́ нет вре́мени.', en: 'I have no time.' } },
  { id: 49, ru: 'де́ньги', pron: 'DYEN-gee', en: 'money', pos: 'noun', gender: 'pl', example: { ru: 'Де́ньги в су́мке.', en: 'The money is in the bag.' } },
  { id: 50, ru: 'и́мя', pron: 'EE-mya', en: 'name', pos: 'noun', gender: 'n', example: { ru: 'Моё и́мя — А́нна.', en: 'My name is Anna.' } },

  // --- Verbs ---
  { id: 51, ru: 'быть', pron: 'byt', en: 'to be', pos: 'verb', example: { ru: 'За́втра я бу́ду до́ма.', en: 'Tomorrow I will be at home.' } },
  { id: 52, ru: 'жить', pron: 'zheet', en: 'to live', pos: 'verb', example: { ru: 'Я живу́ в Москве́.', en: 'I live in Moscow.' } },
  { id: 53, ru: 'рабо́тать', pron: 'ra-BO-tat', en: 'to work', pos: 'verb', example: { ru: 'Я рабо́таю в о́фисе.', en: 'I work in an office.' } },
  { id: 54, ru: 'говори́ть', pron: 'ga-va-REET', en: 'to speak / to say', pos: 'verb', example: { ru: 'Он говори́т по-ру́сски.', en: 'He speaks Russian.' } },
  { id: 55, ru: 'знать', pron: 'znat', en: 'to know', pos: 'verb', example: { ru: 'Я не зна́ю.', en: 'I don’t know.' } },
  { id: 56, ru: 'хоте́ть', pron: 'kha-TYET', en: 'to want', pos: 'verb', example: { ru: 'Я хочу́ пить.', en: 'I want to drink.' } },
  { id: 57, ru: 'люби́ть', pron: 'lyoo-BEET', en: 'to love / to like', pos: 'verb', example: { ru: 'Я люблю́ му́зыку.', en: 'I love music.' } },
  { id: 58, ru: 'чита́ть', pron: 'chee-TAT', en: 'to read', pos: 'verb', example: { ru: 'Я люблю́ чита́ть.', en: 'I like to read.' } },
  { id: 59, ru: 'писа́ть', pron: 'pee-SAT', en: 'to write', pos: 'verb', example: { ru: 'Он пи́шет письмо́.', en: 'He is writing a letter.' } },
  { id: 60, ru: 'идти́', pron: 'eet-TEE', en: 'to go (on foot)', pos: 'verb', example: { ru: 'Я иду́ в шко́лу.', en: 'I am going to school.' } },
  { id: 61, ru: 'есть', pron: 'yest', en: 'to eat', pos: 'verb', example: { ru: 'Я хочу́ есть.', en: 'I want to eat.' } },
  { id: 62, ru: 'пить', pron: 'peet', en: 'to drink', pos: 'verb', example: { ru: 'Я пью во́ду.', en: 'I drink water.' } },
  { id: 63, ru: 'спать', pron: 'spat', en: 'to sleep', pos: 'verb', example: { ru: 'Ребёнок хо́чет спать.', en: 'The child wants to sleep.' } },
  { id: 64, ru: 'ви́деть', pron: 'VEE-dyet', en: 'to see', pos: 'verb', example: { ru: 'Я ви́жу дом.', en: 'I see a house.' } },
  { id: 65, ru: 'понима́ть', pron: 'pa-nee-MAT', en: 'to understand', pos: 'verb', example: { ru: 'Я понима́ю по-ру́сски.', en: 'I understand Russian.' } },
  { id: 66, ru: 'де́лать', pron: 'DYE-lat', en: 'to do / to make', pos: 'verb', example: { ru: 'Что ты де́лаешь?', en: 'What are you doing?' } },

  // --- Adjectives ---
  { id: 67, ru: 'большо́й', pron: 'bal-SHOY', en: 'big', pos: 'adjective', example: { ru: 'Э́то большо́й стол.', en: 'This is a big table.' } },
  { id: 68, ru: 'ма́ленький', pron: 'MA-lyen-kee', en: 'small', pos: 'adjective', example: { ru: 'Э́то ма́ленький стул.', en: 'This is a small chair.' } },
  { id: 69, ru: 'хоро́ший', pron: 'kha-RO-shee', en: 'good', pos: 'adjective', example: { ru: 'Он хоро́ший друг.', en: 'He is a good friend.' } },
  { id: 70, ru: 'плохо́й', pron: 'pla-KHOY', en: 'bad', pos: 'adjective', example: { ru: 'Э́то плохо́й день.', en: 'This is a bad day.' } },
  { id: 71, ru: 'но́вый', pron: 'NO-vy', en: 'new', pos: 'adjective', example: { ru: 'У меня́ но́вый телефо́н.', en: 'I have a new phone.' } },
  { id: 72, ru: 'ста́рый', pron: 'STA-ry', en: 'old', pos: 'adjective', example: { ru: 'Э́то ста́рый дом.', en: 'This is an old house.' } },
  { id: 73, ru: 'краси́вый', pron: 'kra-SEE-vy', en: 'beautiful', pos: 'adjective', example: { ru: 'Э́то краси́вый го́род.', en: 'This is a beautiful city.' } },
  { id: 74, ru: 'вку́сный', pron: 'VKOOS-ny', en: 'tasty', pos: 'adjective', example: { ru: 'Суп о́чень вку́сный.', en: 'The soup is very tasty.' } },
  { id: 75, ru: 'холо́дный', pron: 'kha-LOD-ny', en: 'cold', pos: 'adjective', example: { ru: 'Чай холо́дный.', en: 'The tea is cold.' } },
  { id: 76, ru: 'горя́чий', pron: 'ga-RYA-chee', en: 'hot', pos: 'adjective', example: { ru: 'Ко́фе горя́чий.', en: 'The coffee is hot.' } },

  // --- Adverbs and time words ---
  { id: 77, ru: 'о́чень', pron: 'O-chyen', en: 'very', pos: 'adverb', example: { ru: 'Я о́чень рад.', en: 'I am very glad.' } },
  { id: 78, ru: 'здесь', pron: 'zdyes', en: 'here', pos: 'adverb', example: { ru: 'Мой дом здесь.', en: 'My house is here.' } },
  { id: 79, ru: 'там', pron: 'tam', en: 'there', pos: 'adverb', example: { ru: 'Кни́га там.', en: 'The book is there.' } },
  { id: 80, ru: 'сейча́с', pron: 'see-CHAS', en: 'now', pos: 'adverb', example: { ru: 'Я сейча́с до́ма.', en: 'I am at home now.' } },
  { id: 81, ru: 'сего́дня', pron: 'see-VOD-nya', en: 'today', pos: 'adverb', example: { ru: 'Сего́дня хо́лодно.', en: 'It is cold today.' } },
  { id: 82, ru: 'за́втра', pron: 'ZAF-tra', en: 'tomorrow', pos: 'adverb', example: { ru: 'За́втра я рабо́таю.', en: 'Tomorrow I work.' } },
  { id: 83, ru: 'вчера́', pron: 'fchee-RA', en: 'yesterday', pos: 'adverb', example: { ru: 'Вчера́ бы́ло хо́лодно.', en: 'Yesterday it was cold.' } },
  { id: 84, ru: 'всегда́', pron: 'fsyeg-DA', en: 'always', pos: 'adverb', example: { ru: 'Он всегда́ до́ма.', en: 'He is always at home.' } },
  { id: 85, ru: 'никогда́', pron: 'nee-kag-DA', en: 'never', pos: 'adverb', example: { ru: 'Я никогда́ не пью ко́фе.', en: 'I never drink coffee.' } },
  { id: 86, ru: 'то́же', pron: 'TO-zhe', en: 'also / too', pos: 'adverb', example: { ru: 'Я то́же студе́нт.', en: 'I am a student too.' } },

  // --- Connectors and question words ---
  { id: 87, ru: 'и', pron: 'ee', en: 'and', pos: 'conjunction', example: { ru: 'Чай и ко́фе.', en: 'Tea and coffee.' } },
  { id: 88, ru: 'но', pron: 'no', en: 'but', pos: 'conjunction', example: { ru: 'Я хочу́ спать, но рабо́таю.', en: 'I want to sleep, but I am working.' } },
  { id: 89, ru: 'и́ли', pron: 'EE-lee', en: 'or', pos: 'conjunction', example: { ru: 'Чай и́ли ко́фе?', en: 'Tea or coffee?' } },
  { id: 90, ru: 'где', pron: 'gdye', en: 'where', pos: 'question word', example: { ru: 'Где мой телефо́н?', en: 'Where is my phone?' } },
  { id: 91, ru: 'что', pron: 'shto', en: 'what', pos: 'question word', example: { ru: 'Что э́то?', en: 'What is this?' } },
  { id: 92, ru: 'кто', pron: 'kto', en: 'who', pos: 'question word', example: { ru: 'Кто э́то?', en: 'Who is this?' } },
  { id: 93, ru: 'как', pron: 'kak', en: 'how', pos: 'question word', example: { ru: 'Как де́ла?', en: 'How are things?' } },
  { id: 94, ru: 'почему́', pron: 'pa-chee-MOO', en: 'why', pos: 'question word', example: { ru: 'Почему́ ты не спишь?', en: 'Why aren’t you sleeping?' } },
  { id: 95, ru: 'когда́', pron: 'kag-DA', en: 'when', pos: 'question word', example: { ru: 'Когда́ ты рабо́таешь?', en: 'When do you work?' } },

  // --- Numbers ---
  { id: 96, ru: 'оди́н', pron: 'a-DEEN', en: 'one', pos: 'numeral', example: { ru: 'У меня́ оди́н брат.', en: 'I have one brother.' } },
  { id: 97, ru: 'два', pron: 'dva', en: 'two', pos: 'numeral', example: { ru: 'У меня́ два дру́га.', en: 'I have two friends.' } },
  { id: 98, ru: 'три', pron: 'tree', en: 'three', pos: 'numeral', example: { ru: 'На столе́ три кни́ги.', en: 'There are three books on the table.' } },
  { id: 99, ru: 'четы́ре', pron: 'chee-TY-rye', en: 'four', pos: 'numeral', example: { ru: 'Четы́ре дня.', en: 'Four days.' } },
  { id: 100, ru: 'пять', pron: 'pyat', en: 'five', pos: 'numeral', example: { ru: 'Пять мину́т.', en: 'Five minutes.' } },

  // --- Useful little words ---
  { id: 101, ru: 'мо́жно', pron: 'MOZH-na', en: 'it is allowed / may I', pos: 'adverb', example: { ru: 'Мо́жно войти́?', en: 'May I come in?' } },
  { id: 102, ru: 'ну́жно', pron: 'NOOZH-na', en: 'it is necessary / need to', pos: 'adverb', example: { ru: 'Мне ну́жно рабо́тать.', en: 'I need to work.' } },
  { id: 103, ru: 'вот', pron: 'vot', en: 'here is / there is', pos: 'particle', example: { ru: 'Вот мой телефо́н.', en: 'Here is my phone.' } },
  { id: 104, ru: 'э́то', pron: 'E-ta', en: 'this is / that is', pos: 'particle', example: { ru: 'Э́то мой дом.', en: 'This is my house.' } },
];
