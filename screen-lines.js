// Original teaching examples based on plots, not dialogue transcripts.
// Film | choice (target/foil) | RU | reason | series | reconstruction | RU
// Focus sentence | RU | chunk to identify (in brackets) | transformation | RU | instruction
const screenLines = {};
for (const block of `
be
Титаник|Jack and Rose [are/is] on the ship.|Джек и Роза на корабле.|Два героя заменяются на they, поэтому ставим are.|Друзья|Monica is a chef.|Моника — шеф-повар.
Шерлок|Sherlock [is] in London.|Шерлок в Лондоне.|Найдите глагол, который связывает героя с местом.|[Is] Sherlock at home?|Шерлок дома?|Превратите Sherlock is at home в вопрос.

word-order
Гарри Поттер|Harry [catches the ball/the ball catches].|Гарри ловит мяч.|После подлежащего Harry поставьте действие, а потом предмет.|Уэнсдей|Wednesday plays the cello.|Уэнсдей играет на виолончели.
Друзья|Joey orders [a pizza].|Джоуи заказывает пиццу.|Выделите дополнение вместе с артиклем. Что заказывает Джоуи?|Rachel [reads a letter].|Рэйчел читает письмо.|Поставьте в правильном порядке a letter / reads.

pronouns
Король Лев|Simba looks for [his/him] father.|Симба ищет своего отца.|Перед father нужна форма принадлежности his.|Друзья|This apartment is hers.|Эта квартира принадлежит ей.
Шерлок|John gives [him] a clue.|Джон даёт ему подсказку.|Найдите местоимение со значением «ему».|The coat is [his].|Пальто принадлежит ему.|Замените Sherlock’s местоимением без существительного.

articles
Шрек|Shrek is [an/a] ogre.|Шрек — огр.|Ogre начинается с гласного звука.|Очень странные дела|The boys find a girl.|Мальчики находят девочку.
Гарри Поттер|Harry sees an owl. [The] owl has a letter.|Гарри видит сову. У совы письмо.|Выделите артикль при повторном упоминании совы.|Hagrid has two [boxes].|У Хагрида две коробки.|Поставьте box во множественное число.

present-simple
Человек-паук|Peter [lives/live] in New York.|Питер живёт в Нью-Йорке.|Peter заменяется на he. В утверждении нужен глагол с -s.|Шерлок|Watson writes a blog.|Ватсон ведёт блог.
Офис|Michael [works] in Scranton.|Майкл работает в Скрэнтоне.|Найдите действие с окончанием третьего лица.|Michael does not [work] on Mars.|Майкл не работает на Марсе.|Преобразуйте works в форму после does not.

frequency
День сурка|Phil [always wakes/wakes always] up at six.|Фил всегда просыпается в шесть.|В нейтральной фразе always стоит перед смысловым глаголом wakes.|Друзья|Joey is often hungry.|Джоуи часто голоден.
Шерлок|Sherlock [rarely] explains everything.|Шерлок редко объясняет всё.|Какое слово показывает низкую частоту?|John [is usually] patient.|Джон обычно терпелив.|Поставьте usually и is в нейтральном порядке.

present-continuous
Титаник|Look! The ship [is sinking/is sink].|Смотри! Корабль тонет.|В процессе сейчас участвуют is и форма sinking.|Очень странные дела|The boys are riding their bikes.|Мальчики едут на велосипедах.
Уэнсдей|Wednesday [is dancing] at the ball.|Уэнсдей танцует на балу.|Выделите обе части действия в процессе.|[Is] she dancing alone?|Она танцует одна?|Начните вопрос к фразе She is dancing alone.

questions
Рататуй|[Does/Do] Remy cook?|Реми готовит?|Remy — один герой. При обычном глаголе cook вопрос начинается с does.|Друзья|Where does Rachel work?|Где работает Рэйчел?
Шерлок|[Can] John see the clue?|Джон видит улику?|Найдите глагол, который повторится в коротком ответе.|Yes, he [can].|Да, видит.|Закончите ответ на Can John see it?

there-prepositions
Гарри Поттер|There [are/is] letters on the floor.|На полу лежат письма.|Letters — несколько писем, поэтому are.|Друзья|There is a sofa in the café.|В кафе есть диван.
Очень странные дела|There is a monster [in] the house.|В доме чудовище.|Какой предлог означает «внутри»?|There [are] two bikes outside.|На улице два велосипеда.|Замените один велосипед двумя и измените is.

can-imperatives
Холодное сердце|Elsa can [make/makes] snow.|Эльза может создавать снег.|После can оставляем начальную форму даже для she.|Доктор Кто|Do not open the door.|Не открывай дверь.
Мандалорец|[Keep] the child safe.|Береги ребёнка.|Каким глаголом начинается команда?|[Can] you help me?|Можешь мне помочь?|Превратите You can help me в вопрос.

this-that
История игрушек|[These/This] toys here are mine.|Эти игрушки здесь мои.|Here указывает на близость. Toys требует множественного числа.|Друзья|That is my sandwich over there.|Вон тот сэндвич мой.
Шерлок|[Those] buildings across the river are old.|Те здания за рекой старые.|Какое слово указывает на несколько далёких предметов?|[This] key here is yours.|Этот ключ у тебя под рукой — твой.|Замените these keys на один ключ рядом.

past-simple
Титаник|Jack [won/win] his ticket in a card game.|Джек выиграл билет в карты.|У win неправильная форма прошедшего времени won.|Друзья|Rachel left the wedding.|Рэйчел ушла со свадьбы.
Очень странные дела|Will [disappeared] one night.|Однажды ночью Уилл исчез.|Выделите глагол с окончанием прошедшего времени.|Did Will [disappear] at night?|Уилл исчез ночью?|Преобразуйте disappeared после did.

irregular-verbs
Назад в будущее|Marty [went/gone] back in time.|Марти отправился в прошлое.|Без вспомогательного глагола в Past Simple нужна вторая форма go.|Шерлок|John has written a new post.|Джон написал новый пост.
Друзья|Ross has [taken] a photo.|Росс сделал снимок.|Найдите третью форму take.|Ross [took] a photo yesterday.|Вчера Росс сделал снимок.|Перестройте фразу в Past Simple.

past-continuous
Титаник|The musicians [were playing/was playing] as the ship sank.|Музыканты играли, пока корабль тонул.|С musicians согласуется were. Playing показывает процесс.|Очень странные дела|Will was cycling home alone.|Уилл ехал домой один на велосипеде.
Шерлок|John [was reading] when the phone rang.|Джон читал, когда зазвонил телефон.|Выделите действие, которое уже шло к моменту звонка.|They [were reading] when the phone rang.|Они читали, когда зазвонил телефон.|Замените John на they, сохранив время.

future
Один дома|Kevin [is going to/going to] protect the house.|Кевин собирается защитить дом.|Перед going to нужен глагол be в форме is.|Друзья|I will help you move.|Я помогу тебе переехать.
Доктор Кто|We [are going to] travel through time.|Мы собираемся путешествовать во времени.|Выделите три слова, которые выражают намерение.|I [am going to] travel alone.|Я собираюсь путешествовать одна.|Замените we на I в конструкции be going to.

present-perfect
В поисках Немо|Marlin [has lost/have lost] his son.|Марлин потерял сына.|С одним героем используем has и третью форму lost.|Друзья|Have you ever been to London?|Ты когда-нибудь бывала в Лондоне?
Очень странные дела|The boys [have found] a new friend.|Мальчики нашли нового друга.|Выделите вспомогательный глагол и третью форму find.|Mike [has found] a new friend.|Майк нашёл нового друга.|Замените the boys на Mike в Present Perfect.

quantity
Рататуй|How [much/many] soup is left?|Сколько осталось супа?|Soup здесь обозначает общий объём, без подсчёта порций.|Друзья|How many sandwiches do we need?|Сколько сэндвичей нам нужно?
Гарри Поттер|There are [a few] candles on the table.|На столе несколько свечей.|Выделите два слова со значением «несколько».|There is [a little] milk left.|Осталось немного молока.|Замените a few формой с артиклем для неисчисляемого milk.

comparison
Шрек|Shrek is [taller/more taller] than Donkey.|Шрек выше Осла.|Для tall достаточно окончания -er.|Шерлок|This case is more complicated than mine.|Это дело сложнее моего.
Друзья|This sofa is [better] than the old one.|Этот диван лучше старого.|Найдите сравнительную форму good.|This is the [best] sofa here.|Это лучший диван здесь.|Поставьте good в превосходную степень.

modals
Марсианин|Mark [has to/have to] grow food.|Марку приходится выращивать еду.|В настоящем времени he требует has to.|Доктор Кто|You should stay inside the TARDIS.|Тебе стоит остаться внутри ТАРДИС.
Шерлок|We [could] ask the neighbours.|Мы могли бы спросить соседей.|Какой глагол вводит мягкое предложение?|John should [ask] the neighbours.|Джону стоит спросить соседей.|Преобразуйте asks после should.

zero-first
Назад в будущее|If Marty [changes/will change] the past, his future will change too.|Если Марти изменит прошлое, его будущее тоже изменится.|В обычном условии о будущем после if берём Present Simple.|Очень странные дела|If we hurry, we will catch him.|Если мы поторопимся, то догоним его.
Холодное сердце|If ice gets warm enough, it [melts].|Если лёд достаточно нагреть, он тает.|Какое слово выражает закономерный результат?|If it gets warm tomorrow, the snow [will melt].|Если завтра потеплеет, снег растает.|Выразите конкретный прогноз с will и melt.

too-enough
Алиса в Стране чудес|Alice is [too tall/tall too] to fit through the door.|Алиса слишком высокая, чтобы пройти в дверь.|В значении избытка too ставим перед прилагательным.|Друзья|The sofa is not small enough.|Диван недостаточно маленький.
Гарри Поттер|Harry is [old enough] to start school.|Гарри уже достаточно взрослый для школы.|Выделите сочетание прилагательного со словом «достаточно».|Harry has [enough time] to pack.|У Гарри достаточно времени, чтобы собраться.|Поставьте time и enough в нужном порядке.

perfect-simple
Назад в будущее|Marty [travelled/has travelled] to 1955 last night.|Вчера вечером Марти отправился в 1955 год.|Last night обозначает завершённый период, поэтому нужен Past Simple.|Доктор Кто|Have you ever seen another planet?|Ты когда-нибудь видел другую планету?
Друзья|Ross has [already] moved out.|Росс уже съехал.|Найдите наречие со значением «уже».|Ross [moved] out last week.|Росс съехал на прошлой неделе.|Замените has moved формой для last week.

perfect-continuous
Марсианин|Mark [has been growing/has been grow] potatoes for weeks.|Марк уже несколько недель выращивает картофель.|После has been для длительного процесса нужна форма на -ing.|Шерлок|John has been waiting outside for hours.|Джон уже несколько часов ждёт на улице.
Очень странные дела|Joyce [has been searching] for her son since Monday.|Джойс ищет сына с понедельника.|Выделите три слова, которые показывают продолжающийся поиск.|They [have been searching] since Monday.|Они ищут с понедельника.|Замените Joyce на they, сохранив время и глагол.

past-perfect
Один дома|The plane [had left/had leave] before Kate noticed the mistake.|Самолёт уже улетел, когда Кейт заметила ошибку.|После had ставится третья форма leave — left.|Шерлок|The suspect had vanished before dawn.|Подозреваемый исчез ещё до рассвета.
Титаник|By the time help arrived, the ship [had sunk].|К моменту прибытия помощи корабль уже затонул.|Выделите действие, которое произошло первым.|[Had] the ship sunk before help arrived?|Корабль затонул до прибытия помощи?|Перенесите вспомогательный глагол Past Perfect в начало вопроса.

conditionals
Матрица|If Neo [knew/would know] the truth, he would act differently.|Если бы Нео знал правду, он действовал бы иначе.|Для воображаемого настоящего в части с if используем прошедшую форму knew.|Друзья|If I had called, you would have known.|Если бы я позвонила, ты бы знал.
Гарри Поттер|If Harry [had missed] the train, he would have stayed in London.|Если бы Гарри опоздал на поезд, он бы остался в Лондоне.|Выделите условие в Past Perfect без подлежащего.|If Harry missed the train tomorrow, he [would stay] in London.|Если бы завтра Гарри опоздал на поезд, он бы остался в Лондоне.|Перенесите результат в воображаемое будущее с would и stay.

passive
Гарри Поттер|The letter [was delivered/was deliver] by an owl.|Письмо доставила сова.|В пассиве was показывает время, а delivered — третья форма.|Шерлок|The window was broken from outside.|Окно разбили снаружи.
Очень странные дела|The gate [was opened] in the lab.|В лаборатории открыли портал.|Выделите пассивную форму без названия места.|Two gates [were opened] in the lab.|В лаборатории открыли два портала.|Замените the gate на two gates и согласуйте пассив.

reported
В поисках Немо|Dory [told/said] Marlin that she could help.|Дори сказала Марлину, что может помочь.|Перед прямым указанием адресата без to используйте told.|Друзья|Rachel said she needed a break.|Рэйчел сказала, что ей нужна передышка.
Шерлок|John asked [where the key was].|Джон спросил, где находится ключ.|Выделите весь косвенный вопрос после asked.|John asked where the keys [were].|Джон спросил, где находятся ключи.|Замените the key на the keys, сохранив прошедшее время.

modals-deduction
Шестое чувство|Cole might [see/sees] things we cannot see.|Возможно, Коул видит то, что мы не видим.|После might не ставим окончание третьего лица.|Шерлок|The visitor must be a doctor.|Посетитель, должно быть, врач.
Очень странные дела|That noise [cannot be] the wind.|Этот шум точно не ветер.|Выделите два слова, исключающие версию.|It [might be] a monster.|Возможно, это чудовище.|Сделайте вывод менее уверенным с помощью might и be.

gerunds
Рататуй|Remy enjoys [cooking/to cook] for others.|Реми нравится готовить для других.|После enjoy нужен герундий.|Друзья|Joey hopes to get the part.|Джоуи надеется получить роль.
Уэнсдей|Wednesday stopped [playing] when the door opened.|Уэнсдей перестала играть, когда открылась дверь.|Найдите форму, показывающую, какое занятие прервалось.|She stopped [to listen] to the music.|Она остановилась, чтобы послушать музыку.|Покажите цель остановки с помощью listen.

phrasal-verbs
Назад в будущее|Doc turns [it on/on it].|Док включает устройство.|Когда дополнение к turn on выражено местоимением, поместите его между частями глагола.|Друзья|Monica looks after the baby.|Моника присматривает за малышом.
Шерлок|John [picks up] the phone.|Джон поднимает трубку.|Найдите обе части фразового глагола.|John picks [it up].|Джон поднимает её.|Замените the phone на it и переместите частицу.

indirect-questions
Гарри Поттер|Could you tell me [where the platform is/where is the platform]?|Подскажите, где платформа?|Внутри косвенного вопроса подлежащее the platform идёт перед is.|Шерлок|Do you know who called yesterday?|Ты знаешь, кто вчера звонил?
Друзья|I wonder [if Ross is home].|Интересно, дома ли Росс.|Выделите всю часть, начинающуюся со слова «ли».|Do you know [where Ross lives]?|Ты знаешь, где живёт Росс?|Встройте Where does Ross live в вопрос после Do you know.

narrative
Титаник|Rose was [standing/stood] outside when Jack appeared.|Роуз стояла снаружи, когда появился Джек.|Was standing описывает фон, а appeared — событие на этом фоне.|Очень странные дела|The lights flickered while Joyce was talking.|Свет замерцал, пока Джойс говорила.
Шерлок|The thief [had escaped] before John reached the house.|Вор успел сбежать до того, как Джон добрался до дома.|Выделите предысторию в Past Perfect.|The thief [was escaping] when John arrived.|Вор как раз убегал, когда Джон приехал.|Покажите незавершённый процесс через Past Continuous от escape.

past-perfect-continuous
Властелин колец|They had [been walking/been walk] for hours before they rested.|Они шли несколько часов, прежде чем отдохнули.|Had been требует формы walking для передачи длительности.|Шерлок|The detective had been working all night.|Детектив работал всю ночь до этого момента.
Марсианин|Mark [had been growing] food for months before the accident.|До аварии Марк выращивал еду несколько месяцев.|Выделите всю форму Past Perfect Continuous.|How long [had] Mark been growing food?|Как долго Марк к тому времени выращивал еду?|Начните вопрос после How long, сохранив время.

future-perfect
Назад в будущее|By midnight Marty will have [returned/return] home.|К полуночи Марти вернётся домой.|Will have требует третьей формы, если описан результат к сроку.|Доктор Кто|At midnight we will be travelling through space.|В полночь мы будем лететь сквозь космос.
Марсианин|By next spring Mark [will have grown] a new crop.|К следующей весне Марк вырастит новый урожай.|Выделите Future Perfect целиком.|This time tomorrow he [will be planting] potatoes.|Завтра в это время он будет сажать картофель.|Переключитесь на процесс с plant в Future Continuous.

future-perfect-continuous
Интерстеллар|By then we will have been [travelling/travel] for years.|К тому моменту мы будем путешествовать уже несколько лет.|Длительность к будущему моменту выражает цепочка will have been и форма на -ing.|Доктор Кто|By Friday we will have been flying for a week.|К пятнице исполнится неделя, как мы летим.
Шерлок|At dawn John [will have been waiting] for six hours.|На рассвете Джон будет ждать уже шесть часов.|Выделите все четыре слова длительной формы.|By midnight John [will have been working] for ten hours.|К полуночи Джон будет работать уже десять часов.|Замените wait на work и запишите всю форму Future Perfect Continuous.

mixed-conditionals
Матрица|If Neo had taken the other pill, he [would be/would been] unaware of the truth now.|Если бы Нео принял другую таблетку, он бы сейчас не знал правды.|Прошлая причина влияет на настоящее. После would нужна начальная форма be.|Друзья|If I had listened, we would be together now.|Если бы я послушала, мы были бы сейчас вместе.
Шерлок|If John were less curious, he [would have ignored] the message yesterday.|Если бы Джон был менее любопытным, он бы вчера проигнорировал сообщение.|Выделите три слова, обозначающие несостоявшийся результат в прошлом.|If John had ignored it, he [would be] safe now.|Если бы Джон проигнорировал это, он был бы сейчас в безопасности.|Выразите результат сейчас с would и be.

relative
Гарри Поттер|Hedwig, [who/that] brings Harry letters, is an owl.|Хедвиг, которая приносит Гарри письма, — сова.|В пояснении между запятыми that не употребляется. Who возможно для питомца с именем.|Шерлок|The man who called was a doctor.|Мужчина, который звонил, оказался врачом.
Друзья|The sofa [that Ross bought] is huge.|Диван, который купил Росс, огромный.|Выделите определительную часть вместе с that.|The sofa, [which] is huge, will not fit.|Диван, который очень большой, не поместится.|Вставьте относительное местоимение для предмета в пояснение между запятыми.

wish
Один дома|Kevin wishes his family [were/will be] here now.|Кевин хотел бы, чтобы его семья сейчас была здесь.|Для нереальной ситуации сейчас после wish подходит were.|Друзья|I wish I had told you sooner.|Жаль, что я не сказал тебе раньше.
Титаник|If only we [had seen] the iceberg sooner!|Если бы только мы раньше заметили айсберг!|Выделите форму сожаления о прошлом.|I wish I [knew] the answer now.|Жаль, что сейчас я не знаю ответа.|Перенесите сожаление в настоящее и измените know.

past-modals
Шерлок Холмс|He must have [left/leave] through the window.|Должно быть, он ушёл через окно.|Вывод о прошлом строится с have и третьей формой left.|Очень странные дела|We should have stayed together.|Нам следовало держаться вместе.
Друзья|Ross [might have forgotten] the date.|Возможно, Росс забыл о дате.|Найдите всю конструкцию неуверенной догадки о прошлом.|Ross [must have forgotten] the date.|Росс, должно быть, забыл о дате.|Усильте уверенность с помощью must и сохраните время.

used-to
Шрек|Shrek [used to live/used to lived] alone.|Шрек раньше жил один.|После used to ставим базовую форму live.|Друзья|We used to meet here every day.|Раньше мы встречались здесь каждый день.
Гарри Поттер|Harry [used to sleep] under the stairs.|Раньше Гарри спал под лестницей.|Выделите конструкцию прошлой привычки вместе с действием.|Did Harry [use to sleep] there?|Гарри раньше там спал?|Перенесите used to sleep в вопрос после did.

causative
Дьявол носит Prada|Miranda had the dresses [delivered/deliver].|По просьбе Миранды платья доставили.|Платья получили действие. После had и объекта ставим третью форму.|Друзья|Rachel had her hair cut yesterday.|Рэйчел вчера постригли.
Шерлок|John had [his watch] repaired.|Джон отдал часы в ремонт.|Выделите предмет между had и repaired вместе с притяжательным словом.|John is having his watch [repaired].|Джону сейчас чинят часы.|Поставьте repair в нужную форму после объекта.

inversion
Гарри Поттер|Never [had Harry seen/Harry had seen] such a hall.|Никогда прежде Гарри не видел такого зала.|Начальное never вызывает инверсию. Поставьте had перед Harry.|Шерлок|Rarely does Sherlock admit defeat.|Шерлок редко признаёт поражение.
Игра престолов|Only then [did they realise] the danger.|Только тогда они осознали опасность.|Выделите вспомогательный глагол, подлежащее и действие после Only then.|Never [did they expect] such a betrayal.|Они никогда не ожидали такого предательства.|Перестройте they expected после вынесенного Never.

cleft
Матрица|It was Neo [who/what] chose the pill.|Именно Нео выбрал таблетку.|В конструкции It was перед частью о человеке подходит who.|Шерлок|What we need is more evidence.|Нам нужны именно дополнительные улики.
Друзья|It was [Ross] who bought the sofa.|Именно Росс купил диван.|Найдите человека, на котором сделан акцент.|[What] Rachel needs is a holiday.|Что действительно нужно Рэйчел, так это отпуск.|Начните фразу с What или That, чтобы выделить нужную вещь.

advanced-passive
Гарри Поттер|The stone is believed [to have disappeared/to has disappeared].|Считается, что камень исчез.|После is believed используем перфектный инфинитив для более раннего события.|Шерлок|The suspect is thought to be abroad.|Считается, что подозреваемый за границей.
Очень странные дела|The lab is said [to have closed] last year.|Говорят, что лаборатория закрылась в прошлом году.|Найдите перфектный инфинитив после is said.|The lab is said [to be] empty now.|Говорят, что сейчас лаборатория пуста.|Покажите состояние в настоящем с инфинитивом be.

advanced-conditionals
Титаник|Had they [seen/saw] the iceberg earlier, they might have turned in time.|Увидь они айсберг раньше, возможно, успели бы повернуть.|Had перед подлежащим заменяет if с Past Perfect, поэтому нужна третья форма seen.|Шерлок|Should you need assistance, call Watson.|Если потребуется помощь, позвоните Ватсону.
Друзья|[Were I] in your position, I would apologise.|На твоём месте я бы извинился.|Выделите начало условной части с инверсией без if.|[Had I known] the truth, I would have called.|Знай я правду, я бы позвонила.|Сократите If I had known с помощью инверсии.

hedging
Прибытие|The symbols appear [to represent/represent] time.|Символы, по-видимому, обозначают время.|В значении «по-видимому» перед глаголом после appear нужен to-инфинитив.|Шерлок|The evidence may suggest another explanation.|Улики, возможно, указывают на другое объяснение.
Доктор Кто|The signal [seems to] come from Earth.|Сигнал, похоже, исходит с Земли.|Найдите два слова, смягчающие уверенность в выводе.|The signals [seem to] come from Earth.|Сигналы, похоже, исходят с Земли.|Согласуйте seems to с подлежащим во множественном числе.

participle
Властелин колец|Having [lost/lose] the ring, Gollum searched for it.|Потеряв кольцо, Голлум отправился на поиски.|После having нужна третья форма lost. Оба действия выполняет Голлум.|Шерлок|Reading the note, John noticed a stain.|Читая записку, Джон заметил пятно.
Гарри Поттер|[Written in green ink], the letter looked unusual.|Написанное зелёными чернилами письмо выглядело необычно.|Выделите весь начальный оборот, описывающий письмо.|[Having read] the letter, Harry smiled.|Прочитав письмо, Гарри улыбнулся.|Замените After he had read оборотом с having.

noun-phrases
Интерстеллар|A [two-year/two-years] journey requires careful planning.|Двухлетнее путешествие требует тщательной подготовки.|В составном определении перед существительным единица измерения остаётся в единственном числе.|Шерлок|The discovery of the letters changes everything.|Обнаружение писем меняет всё.
Друзья|The [owner] of the two apartments is away.|Владелец двух квартир в отъезде.|Выделите главное существительное, с которым согласуется is.|The owners of the apartment [are] away.|Владельцы квартиры в отъезде.|Согласуйте be в настоящем с owners.

linking
Марсианин|[Despite/Although] the danger, Mark keeps working.|Несмотря на опасность, Марк продолжает работать.|The danger — именная группа, поэтому перед ней ставится despite.|Очень странные дела|Although it was dark, they kept looking.|Хотя было темно, они продолжали поиски.
Шерлок|The lock was intact. [Therefore], the thief had a key.|Замок был цел. Следовательно, у вора был ключ.|Найдите слово, которое вводит вывод.|[Although] the door was locked, he got in.|Хотя дверь была заперта, он вошёл.|Выберите although или despite перед частью с подлежащим и глаголом.

subjunctive
Гарри Поттер|The headmaster insists that Harry [stay/to stay] inside.|Директор настаивает, чтобы Гарри оставался внутри.|После требования в формальном сослагательном наклонении ставим базовую форму stay.|Шерлок|It is essential that the evidence be preserved.|Крайне важно сохранить улики.
Корона|The minister recommended that the Queen [attend] the meeting.|Министр рекомендовал королеве присутствовать на встрече.|Найдите глагол в сослагательном наклонении после the Queen.|They insisted that he [be] present.|Они настояли на его присутствии.|Поставьте be в сослагательное наклонение без should.
`.trim().split('\n\n')) {
  const [id,first,second] = block.split('\n');
  screenLines[id] = [...first.split('|'),...second.split('|')];
}

// Short excerpts with links to the transcript or attributed quotation.
// Russian translations and explanations are original.
const originalQuotes = {
  quantity:['Дьявол носит Prada','The_Devil_Wears_Prada_%28film%29','…[how many] legends have walked these halls.','…сколько легенд ходило по этим коридорам.','Людей можно пересчитать, поэтому перед legends стоит how many.'],
  'perfect-continuous':['Друзья · сезон 2','Friends_%28season_2%29',"I[’ve been doing] it since the 9th Grade…",'Я занимаюсь этим с девятого класса…','Действие продолжается до сих пор. Since указывает, когда оно началось.'],
  'past-perfect':['Дьявол носит Prada','The_Devil_Wears_Prada_%28film%29','…before today you [had never heard] of me?','…до сегодняшнего дня ты обо мне ни разу не слышала?','Had never heard описывает период до того момента, когда героиня узнала о Миранде.'],
  conditionals:['Касабланка','Casablanca',"I wouldn't have come if I[’d known] that you were here.",'Я бы не приехала, если бы знала, что ты здесь.','Здесь ’d перед known означает had. Условие в прошлом уже не изменить.'],
  reported:['Друзья · сезон 2','Friends_%28season_2%29','You [told me] it was a nubbin!','Ты сказал мне, что это бугорок!','После told сразу называем собеседника. С глаголом said понадобилось бы to me.'],
  'modals-deduction':['Начало','Inception','He [must be flying] privately.','Должно быть, он летит на частном самолёте.','Герой делает уверенное предположение о том, что происходит сейчас. Отсюда must + be + глагол с -ing.'],
  'phrasal-verbs':['Друзья · сезон 5','Friends_%28season_5%29',"Okay, I'll [give them back].",'Ладно, я их верну.','В сочетании give back местоимение them ставится между глаголом и частицей.'],
  narrative:['Назад в будущее','Back_to_the_Future','You [were standing] on your toilet, and you were hanging a clock…','Вы стояли на унитазе и вешали часы…','Две формы Past Continuous рисуют фон истории. Оба действия происходили одновременно.'],
  'past-perfect-continuous':['Тёмный рыцарь','The_Dark_Knight_%28film%29','The bandit [had been throwing] them away.','Бандит всё это время их выбрасывал.','Сначала бандит раз за разом выбрасывал камни. Лишь позже рассказчик это обнаружил.'],
  cleft:['Гарри Поттер и Тайная комната','Harry_Potter_and_the_Chamber_of_Secrets_%28film%29','[It is] not our abilities [that] show us what we truly are. It is our choices.','Нас определяют не наши способности, а наш выбор.','Рамка It is … that выделяет то, что Дамблдор отвергает. Во второй фразе он подчёркивает главное — our choices.'],
  hedging:['Шоу Трумана','The_Truman_Show',"I [think] I'd like a little company.",'Думаю, я бы хотел немного побыть в компании.','I think и I’d like вместе смягчают просьбу. Сравните с прямым I want some company.'],
  linking:['Дьявол носит Prada','The_Devil_Wears_Prada_%28film%29','…no one is flying out [because of] the weather.','…из-за погоды никто не вылетает.','После because of можно назвать причину существительным. После because нужна целая мысль, например because it’s snowing.'],
  'too-enough':['Друзья · сезон 5','Friends_%28season_5%29','I have [enough stuff] for one more sandwich.','Мне хватит продуктов ещё на один сэндвич.','Перед существительным ставим enough. С прилагательным порядок обратный, как в big enough.'],
  'indirect-questions':['Тёмный рыцарь','The_Dark_Knight_%28film%29','Do you know [where Harvey is]?','Вы знаете, где Харви?','Вопрос уже начался с Do you know. Дальше идёт обычный порядок слов — Harvey is. Сравните с прямым вопросом Where is Harvey?'],
  be:['Секретные материалы','X-Files','The truth [is] out there.','Истина где-то рядом.','Единственное число truth требует is.'],
  'word-order':['Шестое чувство','The_Sixth_Sense','I [see] dead people.','Я вижу мёртвых людей.','Сначала I, затем действие see и его объект dead people.'],
  pronouns:['Tears of Steel','03:55','You love [her].','Ты любишь её.','После love нужна объектная форма her, а не she.'],
  articles:['Аббатство Даунтон','Downton_Abbey','What is [a] weekend?','Что такое выходной?','Weekend — исчисляемое слово. Здесь спрашивают о понятии в целом.'],
  'present-simple':['Звёздные войны · Эпизод I','Star_Wars%3A_Episode_I_The_Phantom_Menace','I [have] a bad feeling about this.','У меня плохое предчувствие.','Have здесь описывает состояние. С I окончание -s не нужно.'],
  frequency:['Властелин колец · Возвращение короля','The_Lord_of_the_Rings%3A_The_Return_of_the_King',"She's [always] hungry, she [always] needs to feed.",'Она всегда голодна, ей всегда нужно есть.','Сравните два места для always. После is в сокращении she’s, но перед смысловым глаголом needs.'],
  'present-continuous':['Игра престолов · сезон 5','Game_of_Thrones/Season_5','Winter [is coming].','Зима близко.','Is coming рисует приближение зимы как процесс.'],
  questions:['Tears of Steel','06:05','Why [does] he do this?','Почему он это делает?','Does стоит перед he. Второй глагол do сохраняет начальную форму.'],
  'there-prepositions':['Матрица','The_Matrix_%28film%29','…[there is] no spoon.','…ложки нет.','There is вводит предмет, а no отрицает его наличие.'],
  'can-imperatives':['Первый мститель','Captain_America%3A_The_First_Avenger','I [can do] this all day.','Я могу делать это весь день.','После can идёт do без to.'],
  'this-that':['Tears of Steel','03:43',"[That]’s nice.",'Как мило.','That может отсылать к тому, что только что сказал собеседник.'],
  'past-simple':['Друзья · сезон 3','Friends_%28season_3%29','We [were] on a break.','У нас был перерыв в отношениях.','Were — форма be для we в прошлом.'],
  'irregular-verbs':['Tears of Steel','06:23','You [broke] my heart.','Ты разбила мне сердце.','Break → broke → broken. Здесь используется вторая форма.'],
  'past-continuous':['Друзья · сезон 1','Friends_%28season_1%29','…I [was playing] football with my kid.','…я играл в футбол со своим ребёнком.','Was playing показывает действие в процессе внутри рассказа о сне.'],
  future:['Касабланка','Paris',"We[’ll] always have Paris.",'У нас всегда будет Париж.','Сокращение ’ll означает will. Затем идёт наречие always и глагол have.'],
  'present-perfect':['Компьютерщики','The_IT_Crowd','[Have] you [tried] turning it off and on again?','Вы пробовали выключить и снова включить устройство?','Have перед подлежащим и третья форма tried после него спрашивают о попытке к настоящему моменту.'],
  comparison:['Челюсти','Jaws_%28film%29',"You're gonna need a [bigger] boat.",'Вам понадобится лодка побольше.','У big удваивается g перед -er. Gonna — разговорное going to.'],
  modals:['Tears of Steel','08:26','Captain! We [have to] abort!','Капитан! Нужно прервать операцию!','Have to передаёт необходимость, вызванную обстоятельствами.'],
  'zero-first':['Матрица','The_Matrix_%28film%29','…it [will find] you if you want it to.','…она найдёт тебя, если ты этого хочешь.','В результате стоит will, а после if — настоящее want.'],
  'perfect-simple':['Принцесса-невеста','The_Princess_Bride_%28film%29','…I [have been] Roberts ever since.','…с тех пор я и есть Робертс.','Ever since связывает начало ситуации с моментом речи.'],
  passive:['Матрица','The_Matrix_%28film%29','…no one can [be told] what The Matrix is.','…никому нельзя объяснить, что такое Матрица.','После модального can пассив строится из be и третьей формы told.'],
  gerunds:['Компьютерщики','The_IT_Crowd','Have you tried [turning] it off and on again?','Вы пробовали выключить и снова включить устройство?','Try doing предлагает проверить способ решения проблемы.'],
  'future-perfect':['Вокруг света за 80 дней · 2004','Around_the_World_in_80_Days_%282004_film%29','…he [will have circled] the globe and returned to England in a fortnight!','…через две недели он уже обогнёт земной шар и вернётся в Англию!','Один вспомогательный оборот will have относится и к circled, и к returned.'],
  relative:['Во все тяжкие · сезон 4','Breaking_Bad_%28season_4%29','I am the one [who knocks].','Я тот, кто стучит.','Who вводит описание слова one и выступает подлежащим при knocks.'],
  wish:['Властелин колец · Братство кольца','The_Lord_of_the_Rings%3A_The_Fellowship_of_the_Ring','I wish the Ring [had never come] to me.','Лучше бы Кольцо никогда ко мне не попадало.','Фродо жалеет о прошлом. После wish он использует Past Perfect.'],
  'past-modals':['Звёздные войны · Эпизод III','Star_Wars%3A_Episode_III_Revenge_of_the_Sith','I [should have known] the Jedi were plotting to take over!','Я должен был догадаться, что джедаи замышляют захват власти!','Should have и третья форма known выражают упрёк самому себе.'],
  'used-to':['Капитан Крюк','Hook_%28film%29','You [used to call] me "Tink."','Ты раньше называл меня Динь.','Used to call описывает привычку, которую герой оставил в прошлом.'],
  'advanced-conditionals':['Звёздный путь · Вояджер','Star_Trek%3A_Voyager','[Had I encountered] him while I was a Borg…','Если бы я встретила его, когда была боргом…','Had I encountered заменяет If I had encountered.'],
};

// Public clip pages publish the MP4 as og:video. Times are relative to each clip.
const screenClips = {
  'quantity': ["the-devil-wears-prada-2006/my-name-andy-sachs/", 99, 114],
  'perfect-continuous': ["a-fireman-christmas-2024/ive-been-doing-this-for-quite-some-time/"],
  'past-perfect': ["the-devil-wears-prada-2006/who-are-you-s1121/", 34, 48],
  'conditionals': ["casablanca-1942/i-have-talk-you-s2/", 11, 26],
  'reported': ["ghost-town-2023/he-told-he-a-professional-photographer/"],
  'modals-deduction': ["chip-n-dale-rescue-rangers-2022/gadget-zipper-i-must-be-dreaming/"],
  'phrasal-verbs': ["friends-1994/wow-sandwich-smells-good/", 8, 20],
  'narrative': ["back-the-future-1985/then-tell-future-boy/", 28, 43],
  'past-perfect-continuous': ["the-dark-knight-2008/the-bandit-been-throwing-them-away/"],
  'cleft': ["harry-potter-the-chamber-of-secrets-2002/it-not-our-abilities-show-what-truly-are-s1/"],
  'hedging': ["the-old-way-2023/good-s129/"],
  'linking': ["the-devil-wears-prada-2006/hello-miranda-hi/", 9, 24],
  'too-enough': ["the-perfect-christmas-present-2017/that-not-enough-time-man/"],
  'indirect-questions': ["the-dark-knight-2008/good-evening-ladies-and-gentlemen-we-are-tonights-entertainment-i-only-have-one-question-where-is-s1/", 21, 36],
  'be': ["the-x-files-1993/mulder-the-truth-is-out-therebut-so-are-lies/"],
  'word-order': ["the-sixth-sense-1999/in-dreams/", 0, 12],
  'articles': ["up-the-junction-1968/would-like-a-cup-of-tea-what/", 0, 10],
  'present-simple': ["star-wars-episode-v-the-empire-strikes-back-1980/i-dont-know-i-have-a-bad-feeling-about-this/"],
  'frequency': ["the-lord-of-the-rings-the-return-of-the-king-2003/shes-always-hungry/", 0, 14],
  'present-continuous': ["game-of-thrones-2011/winter-coming-s1/"],
  'there-prepositions': ["the-matrix-1999/do-not-try-bend-the-spoon-s1/", 9, 22],
  'can-imperatives': ["captain-america-the-first-avenger-2011/i-can-do-this-all-day/"],
  'past-simple': ["friends-1994/we-on-a-break-s7/"],
  'past-continuous': ["friends-1994/i-am-really-an-idiot/", 0, 11],
  'future': ["casablanca-1942/last-night-said-a-great-many-things-s1/", 34, 50],
  'present-perfect': ["the-it-crowd-20062013/have-tried-turning-off-on-again-no-havent-tried-that/"],
  'comparison': ["jaws-1975/youre-gonna-need-a-bigger-boat/"],
  'zero-first': ["the-matrix-1999/and-it-will-find-you-if-you-want-it-to/"],
  'perfect-simple': ["home-movie-the-princess-bride-2020/once-the-crew-believed-he-left-the-ship/"],
  'passive': ["the-matrix-1999/unfortunately-no-one-can-be-told-what-the-matrix-is-s1/"],
  'gerunds': ["the-it-crowd-20062013/have-tried-turning-off-on-again/"],
  'future-perfect': ["around-the-world-in-80-days-2004/twenty-six-minutes-ago-a-ship-left-dover-for-paris/", 10, 23],
  'relative': ["breaking-bad-2008/who-are-talking-right-now/", 32, 46],
  'wish': ["the-lord-of-the-rings-the-fellowship-of-the-ring-2001/i-wish-the-ring-had-never-come-to-me/"],
  'past-modals': ["star-wars-episode-iii-revenge-of-the-sith-2005/i-have-failed-anakin/", 1, 15],
  'used-to': ["all-my-friends-hate-me-2022/skippy-what-used-to-call-me-right/"],
  'advanced-conditionals': ["an-american-in-austen-2024/had-i-known-had-intentions-a-stroll/"],
  'future-perfect-continuous': ["getting-away-with-murder-s-2021/they-say-e-the-wanted-man-will-have-been-living-peaceably/"],
  'mixed-conditionals': ["that-dirty-black-bag-2022/if-hadnt-been-you-s2/"],
  'causative': ["my-fair-lady-1964/you-dont-remember-me-s8/", 10, 26],
  'inversion': ["hellboy-2019/never-have-i-seen-a-creature-quite-like-you/"],
  'advanced-passive': ["the-girl-in-the-spiders-web-2018/she-believed-be-armed-highly-dangerous/"],
  'participle': ["the-bakers-son-2021/having-spent-just-a-little-bit-of-time-with-you/"],
  'noun-phrases': ["star-trek-1966/these-are-the-voyages-of-the-starship-enterprise/", 0, 17],
  'subjunctive': ["she-hulk-attorney-at-law-2022/and-sorcerer-supreme-i-insist-that-he-not-be-punished-my-actions/"],
};
// Use the wording of this particular performance, keeping alternate readings below.
const clipReadings = {
  'future-perfect-continuous':['Getting Away with Murder(s) · 2021','…the wanted man [will have been living] peaceably in this country for many years.','…к тому моменту разыскиваемый уже много лет будет спокойно жить в этой стране.','Мысленно перенеситесь в будущую точку и оглянитесь назад. For many years показывает, сколько к тому времени продлится жизнь в стране.'],
  'mixed-conditionals':['Та грязная чёрная сумка','If it [hadn’t been] for you, I[’d be sitting] on my boat…','Если бы не ты, я бы сейчас сидел на своей лодке…','Hadn’t been отсылает к прошлому, а I’d be sitting описывает воображаемую картину сейчас. Здесь ’d означает would.'],
  causative:['Моя прекрасная леди','Why don’t you [have your hair cut]?','Почему бы вам не постричься?','Кто держит ножницы? Парикмахер. Между have и третьей формой cut стоит то, с чем он работает, — your hair.'],
  inversion:['Хеллбой · 2019','[Never have I seen] a creature quite like you.','Никогда прежде мне не встречалось такое существо, как ты.','Обычный порядок — I have never seen. Когда Never выносят в начало для усиления, have встаёт перед I.'],
  'advanced-passive':['Девушка, которая застряла в паутине','She [is believed to be] armed and highly dangerous.','Считается, что она вооружена и крайне опасна.','Кто так считает, не указано. Сравните с People believe she is armed. Инфинитив to be описывает её состояние в момент сообщения.'],
  participle:['Сын пекаря','[Having spent] just a little bit of time with you, I have a feeling that I would like them very much.','Проведя с вами совсем немного времени, я чувствую, что они бы мне очень понравились.','Сначала мы провели время вместе, затем у меня сложилось впечатление. У оборота и основной части один герой — I.'],
  'noun-phrases':['Звёздный путь · 1966','Its [five-year mission] — to explore strange new worlds…','Его пятилетняя миссия — исследовать удивительные новые миры…','Главное слово — mission. Срок можно назвать five years, но перед существительным это одно определение с дефисом и без окончания -s.'],
  subjunctive:['Женщина-Халк · Адвокат','…I insist that he [not be punished] for my actions.','…я настаиваю, чтобы его не наказывали за мои поступки.','После требования insist that употребляем базовую форму be даже с he. Для отрицания ставим not прямо перед be.'],
  'perfect-continuous':['A Fireman’s Christmas · 2024','I[’ve been doing] this for quite some time.','Я занимаюсь этим уже довольно давно.','Дело началось раньше и продолжается сейчас. For quite some time указывает длительность.'],
  'past-perfect':['Дьявол носит Prada','Before today you[’d never heard] of me?','До сегодняшнего дня ты ни разу обо мне не слышала?','Здесь ’d означает had. Уточнение before today задаёт границу в прошлом.'],
  reported:['Ghost Town · 2023','He [told me he was] a professional photographer.','Он сказал мне, что он профессиональный фотограф.','После told называем слушателя — me. Прямая речь I am… превращается в he was… при пересказе в прошлом.'],
  'modals-deduction':['Чип и Дейл спешат на помощь · 2022','I [must be dreaming].','Наверное, мне это снится.','Герой пытается объяснить то, что видит прямо сейчас. Must выражает уверенную догадку, be dreaming — процесс.'],
  hedging:['Старый способ','I [think I’d like] that.','Думаю, мне бы это понравилось.','Сравните с I want that. Вводное I think и условное would делают ответ мягче.'],
  'too-enough':['Идеальный рождественский подарок','That is not [enough time], man.','Этого времени мало, дружище.','Enough ставим перед существительным time. С прилагательным порядок обратный — long enough.'],
  'indirect-questions':['Тёмный рыцарь','You know [where Harvey is]?','Знаете, где Харви?','В разговоре можно услышать You know…? без начального Do. Во вложенном вопросе сначала идёт Harvey, затем is. Сравните с Where is Harvey?'],
  articles:['Up the Junction · 1968','Would you like [a] cup of tea?','Хотите чашку чая?','Артикль a относится к одной чашке — cup. Само слово tea здесь обозначает напиток без указания количества.'],
  'present-simple':['Звёздные войны · Эпизод V','I [have] a bad feeling about this.','У меня плохое предчувствие.','Have обозначает состояние. С I окончание -s не нужно.'],
  'perfect-simple':['Home Movie: The Princess Bride · 2020','…I[’ve been] Roberts ever since.','…с тех пор я и есть Робертс.','Ever since связывает начало ситуации с моментом речи.'],
  'used-to':['Все мои друзья ненавидят меня','Skippy is what you [used to call] me, right?','Ты ведь раньше называл меня Скиппи, да?','Used to + начальная форма call передаёт прошлую привычку. Сейчас прозвище уже не в ходу.'],
  'advanced-conditionals':['An American in Austen · 2024','[Had I known] you had intentions for a stroll, I would have made certain to accompany you.','Если бы я знал, что вы собираетесь на прогулку, я бы непременно составил вам компанию.','Had I known означает If I had known. Результат несостоявшейся прогулки выражен через would have made.']
};
const screenQuotes = {...originalQuotes};
for (const [id,[title,line,ru,note]] of Object.entries(clipReadings)) {
  screenQuotes[id] = [title,screenClips[id][0],line,ru,note];
}
function quoteMarkup(id) {
  const [title,path,line,ru,note] = screenQuotes[id];
  const clip = screenClips[id];
  const href = clip ? 'https://clip.cafe/'+clip[0] : 'https://studio.blender.org/projects/tears-of-steel/';
  const en = line.replace(/[\[\]]/g,'');
  const alt = clipReadings[id] && originalQuotes[id];
  return `<figure class="screen-quote">
    <figcaption>КИНОЗАЛ · ${escapeHTML(title)} ${clip?'':path}</figcaption>
    <div class="scene-tools">
      <button data-scene="play" data-key="${id}" aria-expanded="false">▶ Смотреть отрывок</button>
      <button data-scene="hide" aria-pressed="false">Скрыть текст</button>
    </div>
    <div class="scene-stage" hidden></div>
    <div class="scene-reading">
      <blockquote lang="en">${escapeHTML(line).replace(/\[(.*?)\]/g,'<mark>$1</mark>')} ${studio.sound(en)} ${studio.sound(en,true)}</blockquote>
      <p>${escapeHTML(ru)}</p><p>${escapeHTML(note)}</p>
      <button class="secondary" data-lab="quote" data-id="${id}">${words.some(w=>w.word===en)?'✓ В словаре':'＋ В словарь'}</button>
      ${alt && alt[2]!==line?`<details><summary>Ещё один пример · ${escapeHTML(alt[0])}</summary>
        <p lang="en">${escapeHTML(alt[2].replace(/[\[\]]/g,''))}</p><p>${escapeHTML(alt[3])}</p>
        <a target="_blank" rel="noopener" href="https://en.wikiquote.org/wiki/${alt[1]}">Wikiquote ↗</a></details>`:''}
    </div>
    <a target="_blank" rel="noopener" href="${href}">${clip?'Сцена на Clip.Cafe':'Фрагмент · (CC) Blender Foundation'} ↗</a>
    ${clip?'':'<a href="https://mango.blender.org/sharing/" target="_blank" rel="noopener">mango.blender.org</a> · <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener">CC BY 3.0</a>'}
  </figure>`;
}
document.addEventListener('click',event=>{
  const button=event.target.closest('[data-scene]');
  if(!button) return;
  const figure=button.closest('.screen-quote');
  const stage=figure.querySelector('.scene-stage');
  const reading=figure.querySelector('.scene-reading');
  if(button.dataset.scene==='hide'){
    reading.hidden=!reading.hidden;
    button.setAttribute('aria-pressed',String(reading.hidden));
    button.textContent=reading.hidden?'Показать текст':'Скрыть текст';
    return;
  }
  const id=button.dataset.key;
  const quote=screenQuotes[id];
  const clip=screenClips[id];
  const start=clip?.[1] || 0;
  const end=clip?.[2] || Infinity;
  const url=clip ? 'https://clip.cafe/videos/'+clip[0].split('/')[1]+'.mp4'
    : `assets/grammar/${id}.mp4`;
  const existing=stage.querySelector('video');
  stage.hidden=!stage.hidden;
  button.textContent=stage.hidden?'▶ Смотреть отрывок':'Закрыть отрывок';
  button.setAttribute('aria-expanded',String(!stage.hidden));
  if(existing){
    existing.pause();
    existing.removeAttribute('src');
    existing.load();
    stage.replaceChildren();
    return;
  }
  window.speechSynthesis?.cancel();
  stage.innerHTML=`<video controls playsinline aria-label="${escapeHTML(quote[0])}"></video>
    <div class="scene-tools"><button data-replay>↺ Повторить</button>
    <button data-scene-slow aria-pressed="false">0,75×</button>
    <button data-loop aria-pressed="false">По кругу</button></div>
    <p role="status">Загружаем сцену…</p>`;
  const video=stage.querySelector('video');
  const status=stage.querySelector('[role=status]');
  let loop=false;
  const failed=()=>status.textContent='Не удалось загрузить сцену. Проверьте подключение или откройте источник по ссылке ниже.';
  function play(){
    video.play().catch(e=>{
      if(e.name==='NotAllowedError') status.textContent='Нажмите ▶ в плеере.';
      else if(e.name!=='AbortError') failed();
    });
  }
  function replay(){
    if(video.error) video.load();
    video.currentTime=start;
    play();
  }
  function finish(){
    if(loop) replay();
    else video.pause();
  }
  video.onplaying=()=>status.textContent='';
  video.onerror=failed;
  video.ontimeupdate=()=>{if(!video.paused && video.currentTime>=end) finish()};
  video.onended=()=>{if(loop) replay()};
  video.onplay=()=>{if(video.currentTime>=end) video.currentTime=start};
  stage.querySelector('[data-replay]').onclick=replay;
  stage.querySelector('[data-loop]').onclick=e=>{
    loop=!loop;
    e.currentTarget.setAttribute('aria-pressed',String(loop));
  };
  stage.querySelector('[data-scene-slow]').onclick=e=>{
    video.playbackRate=video.playbackRate===1 ? .75 : 1;
    e.currentTarget.setAttribute('aria-pressed',String(video.playbackRate!==1));
  };
  video.src=url+'#t='+start;
  play();
});
