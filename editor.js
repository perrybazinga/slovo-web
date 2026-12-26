// The bracketed alternatives are an intentional error and its correction.
const edits = {
  be: [
    'The keys [is|are] on the desk.',
    'Ключи на столе.',
    'Keys во множественном числе, поэтому are.',
  ],
  'word-order': [
    'I [like very much this film|like this film very much].',
    'Мне очень нравится этот фильм.',
    'Сначала поставьте дополнение this film сразу за like, затем very much.',
  ],
  pronouns: [
    'The dog lost [it’s|its] collar.',
    'Собака потеряла ошейник.',
    'Its означает принадлежность. It’s — сокращение от it is или it has.',
  ],
  articles: [
    'We waited for [a|an] hour.',
    'Мы ждали час.',
    'В hour первая буква не произносится. Перед гласным звуком нужно an.',
  ],
  'present-simple': [
    'My sister [work|works] nights.',
    'Моя сестра работает по ночам.',
    'В настоящем времени с she добавляем -s.',
  ],
  frequency: [
    'He [doesn’t never|never] misses a train.',
    'Он никогда не опаздывает на поезд.',
    'Never уже выражает отрицание. Оставляем смысловой глагол с -s.',
  ],
  'present-continuous': [
    'Look! The boat [is sink|is sinking].',
    'Смотри! Лодка тонет.',
    'Процесс сейчас требует формы be и окончания -ing.',
  ],
  questions: [
    'Does he [knows|know] the password?',
    'Он знает пароль?',
    'Окончание третьего лица уже есть в does.',
  ],
  'there-prepositions': [
    'There [is|are] two exits.',
    'Здесь два выхода.',
    'В стандартной письменной речи перед two exits используем are.',
  ],
  'can-imperatives': [
    'Can you [to drive|drive] us home?',
    'Можешь отвезти нас домой?',
    'После can идёт глагол без to.',
  ],
  'past-simple': [
    'Did you [saw|see] the flash?',
    'Ты видел вспышку?',
    'Прошедшее время уже показывает did.',
  ],
  'irregular-verbs': [
    'The plane has [flew|flown] away.',
    'Самолёт улетел.',
    'Fly → flew → flown. После has нужна третья форма.',
  ],
  'past-continuous': [
    'We [was|were] hiding behind the car.',
    'Мы прятались за машиной.',
    'Для we в прошлом используем were.',
  ],
  future: [
    'I [going to|am going to] call a taxi.',
    'Я собираюсь вызвать такси.',
    'Перед going to нужен глагол be в форме am.',
  ],
  'present-perfect': [
    'She has already [wrote|written] the ending.',
    'Она уже написала концовку.',
    'После has нужна третья форма write.',
  ],
  quantity: [
    'How [many|much] luggage did you bring?',
    'Сколько багажа вы привезли?',
    'Luggage — неисчисляемое слово. Для отдельных сумок подойдёт how many bags.',
  ],
  comparison: [
    'This road is [more safer|safer].',
    'Эта дорога безопаснее.',
    'Для safe достаточно окончания -r.',
  ],
  modals: [
    'You should [to leave|leave] now.',
    'Тебе стоит уйти сейчас.',
    'После should не ставим to.',
  ],
  'zero-first': [
    'If he [come|comes] tonight, I’ll tell him.',
    'Если он придёт сегодня вечером, я ему скажу.',
    'В условии о будущем ставим Present Simple. С he нужно comes.',
  ],
  'perfect-simple': [
    'We [have met|met] yesterday.',
    'Мы встретились вчера.',
    'Yesterday называет завершённый период, поэтому Past Simple.',
  ],
  'perfect-continuous': [
    'It has been [rain|raining] since noon.',
    'Дождь идёт с полудня.',
    'Для продолжающегося процесса после has been нужна форма с -ing.',
  ],
  'past-perfect': [
    'The thief had [took|taken] the jewels before we arrived.',
    'Вор забрал драгоценности до нашего приезда.',
    'Had + третья форма take показывает более раннее действие.',
  ],
  conditionals: [
    'If I had known, I would [have came|have come] earlier.',
    'Если бы я знала, я бы пришла раньше.',
    'После would have нужна третья форма come.',
  ],
  passive: [
    'The scene was [shoot|shot] in Rome.',
    'Сцену сняли в Риме.',
    'В пассиве после was нужна третья форма shoot.',
  ],
  reported: [
    'He told [to me|me] that the room was empty.',
    'Он сказал мне, что комната пуста.',
    'Tell соединяется с адресатом напрямую. Сравните с said to me.',
  ],
  'modals-deduction': [
    'She might [to be|be] asleep.',
    'Возможно, она спит.',
    'После might используйте be без to.',
  ],
  gerunds: [
    'He avoided [to answer|answering] the question.',
    'Он уклонился от ответа на вопрос.',
    'После avoid используем форму с -ing.',
  ],
  'phrasal-verbs': [
    'Turn [off it|it off] before you leave.',
    'Выключи это перед уходом.',
    'В turn off местоимение it ставим между глаголом и частицей.',
  ],
  narrative: [
    'I was [drive|driving] home when the phone rang.',
    'Я ехала домой, когда зазвонил телефон.',
    'Долгое фоновое действие — was driving. Короткое событие — rang.',
  ],
  'past-perfect-continuous': [
    'They had [be|been] walking for hours before they saw a light.',
    'Они шли несколько часов, прежде чем увидели свет.',
    'Длительность до события в прошлом передаёт had been + глагол с -ing.',
  ],
  'future-perfect': [
    'By Friday we will have [finish|finished] filming.',
    'К пятнице мы закончим съёмки.',
    'После will have нужна третья форма для результата к сроку.',
  ],
  'future-perfect-continuous': [
    'By midnight we will have been [wait|waiting] for six hours.',
    'К полуночи мы будем ждать уже шесть часов.',
    'После will have been для длительного процесса ставим waiting.',
  ],
  'mixed-conditionals': [
    'If I had taken that job, I would [am|be] in Paris now.',
    'Если бы я тогда согласилась на работу, сейчас я была бы в Париже.',
    'Прошлое решение влияет на настоящее. Для результата сейчас нужен would + be.',
  ],
  relative: [
    'The woman [which|who] called is my agent.',
    'Женщина, которая звонила, — мой агент.',
    'Для человека используйте who или в этом случае that.',
  ],
  wish: [
    'I wish I had [chose|chosen] a different route.',
    'Жаль, что я выбрала другой маршрут.',
    'Сожаление о прошлом выражаем через had и третью форму choose.',
  ],
  'past-modals': [
    'We should [of|have] warned her.',
    'Нам следовало её предупредить.',
    'В речи should’ve звучит похоже на should of, но полная форма — should have.',
  ],
  'used-to': [
    'I used to [lived|live] above a cinema.',
    'Раньше я жила над кинотеатром.',
    'После used to ставим базовую форму глагола.',
  ],
  inversion: [
    'Never [I have|have I] seen such a storm.',
    'Никогда я не видела такой бури.',
    'После начального never вспомогательный глагол идёт перед подлежащим.',
  ],
  cleft: [
    'What I [need it|need] is a witness.',
    'Мне нужен именно свидетель.',
    'What уже занимает место дополнения к need, поэтому it лишнее.',
  ],
  'advanced-passive': [
    'The ship is believed [to have sank|to have sunk] in May.',
    'Считается, что корабль затонул в мае.',
    'Событие предшествует оценке. В перфектном инфинитиве нужна третья форма sink.',
  ],
  'advanced-conditionals': [
    'Had [I knew|I known] the truth, I would have stayed.',
    'Знай я правду, я бы осталась.',
    'При инверсии if I had known превращается в had I known.',
  ],
  hedging: [
    'The results appear [suggest|to suggest] a link.',
    'Результаты, по-видимому, указывают на связь.',
    'Для осторожной оценки после appear ставим инфинитив с to.',
  ],
  participle: [
    'Having [saw|seen] the footage, she changed her mind.',
    'Посмотрев запись, она передумала.',
    'После having нужна третья форма. Оба действия совершила она.',
  ],
  'noun-phrases': [
    'It was a [three-hours|three-hour] rehearsal.',
    'Это была трёхчасовая репетиция.',
    'В составном определении с числом единица измерения остаётся в единственном числе.',
  ],
  linking: [
    '[Despite of|Despite] the delay, we made it.',
    'Несмотря на задержку, мы успели.',
    'Перед существительным используйте despite или in spite of.',
  ],
  'this-that': [
    '[That|Those] lights over there are blue.',
    'Вон те огни голубые.',
    'Указательное слово согласуется с lights.',
  ],
  'too-enough': [
    'The door isn’t [enough wide|wide enough].',
    'Дверь недостаточно широкая.',
    'Enough идёт после прилагательного.',
  ],
  'indirect-questions': [
    'Do you know [where does Ben live|where Ben lives]?',
    'Ты знаешь, где живёт Бен?',
    'Внутри косвенного вопроса сохраняется прямой порядок слов.',
  ],
  causative: [
    'He had his watch [repair|repaired].',
    'Ему починили часы.',
    'Часы были объектом ремонта. Нужна третья форма.',
  ],
  subjunctive: [
    'They insist that he [to sign|sign] today.',
    'Они требуют, чтобы он подписал сегодня.',
    'После требования в этой конструкции используйте базовую форму без to.',
  ],
};
function editingTask(l) {
  const [s, ru, why] = edits[l.id],
    [, bad, good] = s.match(/\[([^|]+)\|([^\]]+)\]/);
  const line = (v) => s.replace(/\[.*\]/, v);
  return {
    type: 'Редактор · найдите верный вариант',
    prompt: ru,
    options: [line(bad), line(good)],
    answer: line(good),
    note: why,
  };
}
