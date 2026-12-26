// Each block contains a lesson header, four contextual expressions, an ordered
// conversation or narrative, then comprehension checks with explanations.
const syllabus = (() => {
  const texts = `
A1|cafe|Завтрак в кафе|4|Закажите завтрак и попросите счёт.|Начните с Can I have…? Добавьте please в конце просьбы. В кафе for here значит «здесь», а to go — «с собой».
Can I have a [coffee], please?|кофе
Two slices of [toast], please.|тост
Is this [to go]?|с собой
Can we have the [bill]?|счёт
What would you like for breakfast?|A coffee and some toast, please.|For here or to go?|To go, please. My train leaves soon.
+The customer wants a drink.|Заказали кофе.
-The customer will eat in the café.|To go означает «с собой».

A1|family|Семейный альбом|0|Опишите семью по фотографии.|Для одного человека рядом скажите This is my… Для нескольких используйте These are my… Словом cousin можно назвать и двоюродного брата, и двоюродную сестру.
My [parents] live in Bath.|родители
This is my [sister] Anna.|сестра
My [uncle] is my dad’s brother.|дядя
My aunt has a son. He is my [cousin].|двоюродный брат
Who is the girl in the photo?|That’s my sister Anna.|And who is the man next to Anna?|Our uncle Tom. He lives in Bath.
-Tom is Anna’s father.|Том — дядя Анны.
+Anna is in the photo.|Собеседник узнаёт на снимке сестру.

A1|home|Моя квартира|0|Расскажите, где лежат вещи.|Начните с названия вещи. После is или are укажите место. On означает «на поверхности», а under — «под».
The keys are on the [shelf].|полка
My cat is [under] the bed.|под
The lamp is [next to] the sofa.|рядом с
The table is in the [kitchen].|кухня
Where are my keys?|Look on the shelf in the kitchen.|I can see the shelf, but the keys aren’t there.|Oh, here they are, under the table!
+They check the kitchen shelf.|Сначала проверяют полку на кухне.
+The keys are under the table.|Последняя реплика сообщает, где нашли ключи.

A1|day|Мой обычный день|4|Назовите время и опишите распорядок дня.|Для привычек используйте Present Simple. Перед точным временем ставьте at, а перед частью дня — in the morning или in the evening.
I [wake up] at seven.|просыпаться
I have [breakfast] at eight.|завтрак
I catch the [bus] at nine.|автобус
I [go to bed] at ten.|ложиться спать
I wake up at seven on weekdays.|At eight I have breakfast with Mum.|After breakfast I take the bus to school.|In the evening I do my homework.
-School starts at seven.|В семь рассказчик просыпается.
-The speaker walks to school.|До школы едут на автобусе.

A2|rail|На вокзале|3|Купите билет и найдите платформу.|В Британии single — билет в одну сторону, return — туда и обратно. Чтобы узнать путь отправления, спросите Which platform does it leave from?
A [single] to Oxford, please.|билет в одну сторону
I need a [return] to York.|билет туда и обратно
Our train leaves from [platform] six.|платформа
We need to [change] at Leeds.|делать пересадку
Can I get a ticket to York, please?|Single or return?|A return, please. Do I need to change?|No, it’s a direct train from platform six.
+The passenger will travel back.|Пассажир выбирает return.
-The passenger needs to change trains.|Direct train — прямой поезд.

A2|shop|Возврат покупки|2|Обменяйте вещь и объясните причину.|Для вежливой просьбы подойдёт Could I…? Если вещь мала, скажите too small. Если хотите вернуть деньги, попросите a refund.
Keep your [receipt] after you pay.|чек
This shirt is [too small] for me.|слишком маленькая
Could I [exchange] these jeans?|обменять
Can I get a [refund] instead?|возврат денег
Could I exchange this shirt? It’s too small.|I’m sorry, we have no larger sizes left.|In that case, could I get a refund?|Of course. May I see your receipt?
-The customer wants a smaller size.|Рубашка уже мала.
+The assistant asks for proof of purchase.|Продавец просит чек.

A2|hotel|Заселение в отель|3|Подтвердите бронь и уточните условия.|I have a reservation under… позволяет назвать фамилию в брони. Если хотите узнать, входит ли услуга в цену, спросите Is it included?
I have a [reservation] under Bell.|бронь
Can I [check in] early?|заселиться
Is breakfast [included] in the price?|включён
Could I have another [key] for my room?|ключ
I have a reservation under Bell.|Welcome, Ms Bell. Here’s your room key.|Thanks. Is breakfast included in my booking?|Yes, it’s served from seven until ten.
+Breakfast is part of the price.|На вопрос об оплате завтрака сотрудник отвечает утвердительно.
+Guests can have breakfast at nine.|Девять попадает в промежуток с семи до десяти.

A2|invite|Планы на выходные|5|Пригласите подругу и предложите другое время.|После Would you like ставьте to и глагол. После How about используйте существительное или глагол с окончанием -ing.
Are you [free] on Saturday?|свободна
Would you like to [join us]?|присоединиться к нам
I’m [busy] until five.|занята
How about [tomorrow] evening?|завтра
Are you free for a film on Saturday afternoon?|I’m busy then. How about Sunday morning instead?|Sunday works. Shall we meet outside the cinema at ten?|Perfect. See you there at ten!
-They agree to meet on Saturday.|В субботу собеседница занята.
+They plan to meet outside the cinema.|Они договариваются встретиться у кинотеатра.

A2|cook|Готовим вместе|4|Прочитайте рецепт и объясните последовательность.|В инструкции глагол часто стоит первым. First, then и finally показывают очерёдность. Before означает «до», after — «после».
First, [chop] the onions.|нарезать
Please [add] a little salt.|добавить
Use a spoon to [stir] the soup.|помешать
We can [serve] lunch now.|подавать
First, chop two onions.|Then fry the chopped onions in oil.|Once they’re soft, add the tomatoes.|Finally, serve the sauce with pasta.
-The tomatoes go in first.|Начинают с лука.
-The sauce is served with rice.|Соус подают с пастой.

B1|lost|Пропавший багаж|3|Опишите пропажу и договоритесь о доставке.|В Present Perfect можно сообщить о проблеме, которая важна сейчас. Для конкретного события в прошлом добавьте время и используйте Past Simple.
My suitcase hasn’t [arrived] yet.|прибыл
There’s a green [tag] on the handle.|бирка
I’d like to [report] a missing bag.|заявить о
Could you [deliver] it to my hotel?|доставить
I’d like to report a missing suitcase.|Can you describe the missing case?|It’s blue with a green tag on the handle.|I’ve found a match. We can deliver it tomorrow.
+The suitcase has a coloured label.|На ручке зелёная бирка.
-Delivery is available today.|Доставку предлагают на завтра.

B1|flat|В поисках квартиры|0|Уточните расходы перед арендой.|Rent — регулярная плата за жильё. Deposit обычно вносят при заселении. Спросите What does the rent cover? перед тем, как сравнивать цены.
What’s the monthly [rent]?|арендная плата
They ask for a [deposit] of £500.|залог
Are the [bills] included?|счета за услуги
Can we arrange a [viewing]?|просмотр квартиры
How much is the rent for this flat?|It’s nine hundred pounds a month, including water.|Does that price cover electricity too?|No, you pay for electricity separately.
-Electricity is included in the rent.|Электричество оплачивают отдельно.
+Water is included.|Including water означает, что вода входит в цену.

B1|friend|Ссора с другом|0|Извинитесь и предложите помириться.|После apologise for и sorry for используйте существительное или форму на -ing. Чтобы взять ответственность на себя, скажите It was my fault.
I’m [sorry for] cancelling our plans.|прости за
It was my [fault].|вина
I didn’t [mean to] hurt you.|намереваться
I hope we can [make up].|помириться
I’m sorry for missing your birthday dinner.|I was upset because you didn’t call.|You’re right. I should have called. Can I make it up to you over lunch?|All right. Let’s meet for lunch tomorrow.
+The speaker missed a celebration.|Разговор начинается с извинения за пропущенный день рождения.
+They agree to meet again.|Друзья решили пообедать вместе.

B1|hike|Маршрут в горах|1|Согласуйте маршрут и запасной план.|В реальном условии о будущем после if используйте Present Simple. В основной части will показывает, что вы сделаете при этом условии.
Let’s follow the marked [trail].|тропа
We’ll reach the [summit] by noon.|вершина
If it rains, we’ll [turn back].|повернуть назад
Pack a [spare] pair of socks.|запасной
Which trail should we take to the summit?|The short one, unless the fog gets worse.|And if the fog gets worse on the way?|We’ll turn back and wait at the lodge.
-They plan to take the longer trail.|Предпочитают короткий путь.
-They will keep climbing in thick fog.|При ухудшении видимости вернутся.

B1|reviews|Отзывы о ресторанах|4|Порекомендуйте место и обоснуйте оценку.|После recommend удобно использовать глагол с -ing. В конструкции worth trying слово worth описывает, стоит ли что-то попробовать.
The service was [slow] at lunchtime.|медленный
The soup was [worth] trying.|стоящий
I’d [recommend] booking ahead.|рекомендовать
The portions were [generous].|щедрые
Have you tried the café near the theatre?|Yes, the portions were generous, but service was slow.|Would you recommend it before a show, then?|Only if you have plenty of time.
+The café serves large portions.|Generous portions — большие порции.
-The café is ideal if you’re in a hurry.|Из-за медленного обслуживания нужен запас времени.
`;
  const advanced = `
B2|negotiation|Переговоры о цене|3|Обменяйте уступку на выгодное условие.|Provided that задаёт обязательное условие. А выражение in return показывает, чего вы ожидаете взамен своей уступки.
Can you offer a [discount] for a larger order?|скидка
We’re willing to [compromise] on delivery dates.|идти на компромисс
We can agree [provided that] you pay upfront.|при условии что
What would you like [in return]?|взамен
Could you bring the price down by ten per cent?|We could offer five, provided that you double the order.|Doubling it is out of the question. Would early payment help?|In that case, we could offer three per cent instead.
-The buyer accepts twice the original quantity.|Out of the question означает, что вариант исключён.
+The final offer depends on paying early.|Последнее предложение сделано в ответ на вопрос о досрочной оплате.

B2|news|Проверяем новости|0|Отделите утверждение от подтверждённого факта.|A source claims that… передаёт чужие слова. Независимую проверку обозначает verify. Формулировка has yet to be verified означает, что подтверждения пока нет.
An anonymous [source] contacted the paper.|источник
We can’t [verify] the footage.|проверить подлинность
There’s no [evidence] to support the claim.|доказательства
The headline is [misleading].|вводящий в заблуждение
Why did the paper remove the video?|The caption claimed it showed yesterday’s protest.|Was the footage fake, then?|No. The footage was real, but it was filmed three years ago.
+The description gave the wrong impression.|Подпись связывала старое видео со вчерашними событиями.
-The video itself was fabricated.|Само видео подлинное, перепутана дата.

B2|feedback|Обратная связь|0|Сформулируйте критику и договоритесь о правках.|Чтобы смягчить совет, начните с You might want to… Затем предложите конкретное изменение и объясните его пользу.
Your opening really [stands out].|выделяется
Could you [cut down on] technical terms?|сократить количество
A diagram would [clarify] the process.|прояснить
I’ll [revise] the final section.|переработать
What did you think of my presentation?|The opening was strong, but the last slide felt crowded.|Should I remove the chart from that slide?|Keep the chart. I’d cut the text down to two lines.
-The introduction needs to be rewritten.|Начало хвалят.
-The reviewer recommends deleting the chart.|Советуют сохранить график и сократить текст.

B2|green|Экологичные решения|1|Сравните пользу и издержки двух вариантов.|В конструкции outweigh the benefits именно подлежащее перевешивает выгоды. Проверяйте порядок слов, чтобы понять, что автор считает важнее.
We aim to reduce carbon [emissions].|выбросы
A [reusable] cup can last for years.|многоразовый
The benefits [outweigh] the costs.|перевешивают
There’s a [trade-off] between speed and efficiency.|компромисс между преимуществами
Why haven’t we switched to reusable cups yet?|The upfront cost is higher than we expected.|But wouldn’t we save money over time?|Yes, provided customers keep returning them.
+The initial expense was underestimated.|Первоначальные затраты оказались выше ожидаемых.
+Savings depend on customer behaviour.|Экономия возможна, если клиенты возвращают чашки.

B2|mystery|Детектив и алиби|5|Оцените вероятность событий в прошлом.|Must have + третья форма показывает уверенный вывод о прошлом. Might have оставляет возможность. Can’t have исключает версию.
The witness had a convincing [alibi].|алиби
We found a [clue] near the window.|улика
Someone [must have] opened the safe from inside.|должно быть
The guard [might have] missed the signal.|возможно
Could the gardener have opened the safe at nine?|He was on a live video call with me from eight until ten.|Then who else had a key to the safe?|The manager did, but that alone proves nothing.
-The manager is definitely guilty.|Наличие ключа само по себе ничего не доказывает.
+The gardener was on a call at nine.|Девять попадает в промежуток между восемью и десятью.

B2|career|Собеседование|3|Опишите результат работы и свою роль в нём.|Стройте пример от задачи к действию и результату. By + число показывает величину изменения, а to + число — конечное значение.
I took [responsibility] for the launch.|ответственность
We managed to [streamline] the process.|упростить
My team [cut] waiting times by half.|сократила
The project was delivered [ahead of schedule].|раньше срока
Can you give an example of a process you improved?|Our customers used to wait ten days for a reply.|How did you tackle that delay?|I introduced templates, which cut the wait by three days.
+The original response time was ten days.|Used to описывает прежний срок.
-The new response time was three days.|By three days означает сокращение на три дня. Осталось семь.

C1|research|Выводы исследования|0|Оцените силу доказательств и границы вывода.|Suggests звучит осторожнее, чем demonstrates. Выражение cannot rule out оставляет альтернативное объяснение в силе даже при убедительной связи.
The [sample] consisted entirely of volunteers.|выборка
Self-selection may introduce [bias].|систематическое искажение
The study found a [correlation] between sleep and recall.|корреляция
We cannot [rule out] an alternative explanation.|исключать
Does the study establish that the app improves recall?|Users did perform better, but they volunteered for the trial.|Could their motivation account for the difference?|Precisely. We cannot rule out self-selection bias.
+The users achieved higher scores.|Did perform better усиливает утверждение о результате.
-The researchers established a causal link.|Самоотбор участников остаётся возможным объяснением.

C1|diplomacy|Дипломатичное несогласие|3|Распознайте вежливое возражение за словами согласия.|I take your point признаёт аргумент собеседника. Если дальше звучит that said, основная позиция автора часто выражена именно после этого поворота.
I [take your point] about staffing.|понимаю вашу мысль
I have serious [reservations] about the timeline.|сомнения
The proposal has [merit] in principle.|достоинство
I’m [reluctant] to commit without further details.|не склонен
Can we take your support for the merger for granted?|I see the strategic merit, but the figures give me pause.|Would an independent audit address your reservations?|It would help, though I’d still want a vote on the final terms.
-The speaker has endorsed the merger unconditionally.|Оговорки о цифрах и голосовании исключают безусловную поддержку.
+An audit alone would not satisfy the speaker.|После аудита всё равно нужно голосование.

C1|criticism|Подтекст в кино|5|Отделите замысел режиссёра от интерпретации критика.|Arguably предлагает спорное прочтение. То, что сцена lends itself to a reading, означает возможность такой трактовки, без утверждения об авторском замысле.
The silence adds [ambiguity] to the scene.|неоднозначность
The lighting [undermines] the narrator’s optimism.|подрывает
The ending is [arguably] the film’s greatest strength.|пожалуй
The scene invites a different [reading].|интерпретация
Did the director intend the empty chair as a symbol of grief?|That’s a plausible reading, though she’s never confirmed it.|Why do you favour that interpretation?|The chair reappears whenever the family avoids mentioning the loss.
+The interpretation rests on a recurring detail.|Критик замечает повторение одной детали.
+The director’s intention remains unconfirmed.|Режиссёр эту трактовку не подтверждала.

C1|policy|Общественная политика|1|Разберите непредвиденные последствия реформы.|Distinguish between X and Y призывает разделить два явления. At the expense of указывает, кто несёт потери ради выгоды другой стороны.
The council introduced a new [incentive].|стимул
The scheme had [unintended] consequences.|непредвиденные
Savings came [at the expense of] rural services.|в ущерб
The review questioned the policy’s [rationale].|обоснование
Did the subsidy make public transport more accessible?|Ridership rose overall, yet several rural routes were cut.|So the headline figure masks a regional disparity?|Exactly. The gains were concentrated in cities.
-Access improved uniformly across regions.|Рост сосредоточен в городах.
-Total passenger numbers fell.|Ridership rose overall означает общий рост пассажиропотока.

C1|conflict|Посредничество в споре|0|Выявите, что стороны готовы уступить и что остаётся спорным.|Without prejudice to в деловой речи сохраняет право или позицию. В выражении subject to approval согласие зависит от будущего одобрения.
We need an impartial [mediator].|посредник
Both parties made [concessions].|уступки
The deal is [subject to] board approval.|зависит от
Talks have reached an [impasse].|тупик
Have the parties resolved the dispute over ownership?|They’ve agreed to share the premises on an interim basis.|Does that mean either side has withdrawn its claim?|No. The arrangement leaves both claims intact.
+The arrangement is temporary.|On an interim basis — на временной основе.
-Ownership has been settled.|Обе стороны сохраняют свои притязания.

C1|ethics|Этика технологий|5|Сопоставьте заявленные гарантии с реальными ограничениями.|Insofar as ограничивает применимость утверждения. Even if вводит условие, которое само по себе не меняет вывода.
The system lacks [transparency].|прозрачность
We need independent [oversight].|надзор
Users can [opt out] of data collection.|отказаться от участия
This raises questions of [accountability].|подотчётность
Does publishing the code make the system accountable?|It improves transparency, but few users can audit it themselves.|Would an external review bridge that gap?|Only insofar as reviewers can compel the company to act.
-Publishing the code guarantees accountability.|Открытость кода не гарантирует подотчётность.
+The reviewer’s authority matters.|Важна возможность обязать компанию принять меры.
`;
  const levels = ['A1', 'A2', 'B1', 'B2', 'C1'];
  const activities = {};
  const placement = { meeting: 'A1', winter: 'A1', film: 'A2', work: 'B1' };
  for (const l of thematicLessons) l.level = placement[l.id];
  for (const [index, block] of (texts + '\n' + advanced)
    .trim()
    .split(/\n\s*\n/)
    .entries()) {
    const [header, ...lines] = block.split('\n');
    const [level, id, title, stamp, description, intro] = header.split('|');
    const words = lines.slice(0, 4).map((row) => {
      const [sentence, ru] = row.split('|');
      const [, en] = sentence.match(/\[(.+?)\]/);
      return [en, ru, sentence.replace(/[\[\]]/g, '')];
    });
    const dialog = lines[4].split('|');
    const facts = lines.slice(5).map((row) => {
      const [statement, hint] = row.slice(1).split('|');
      return [statement, row.startsWith('+'), hint];
    });
    const bank = words.map((w) => w[0]),
      gaps = lines
        .slice(0, 4)
        .map((row) => row.split('|')[0].replace(/\[.+?\]/, '___'));
    const pattern = index % 4;
    const order = [0, 1, 2, 3];
    // Stable shuffles keep drafts usable on reload.
    let seed = Array.from(id).reduce(
      (n, c) => (n * 31 + c.charCodeAt(0)) >>> 0,
      17,
    );
    function shuffled() {
      const arr = order.slice();
      for (let j = 3; j > 0; j--) {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        const k = Math.floor((seed / 4294967296) * (j + 1));
        [arr[k], arr[j]] = [arr[j], arr[k]];
      }
      if (arr.every((v, j) => v === j)) arr.reverse();
      return arr;
    }
    const positions = shuffled(),
      choices = shuffled();
    const listen = pattern === 1 || pattern === 3,
      tiles = pattern >= 2,
      dictation = index % 3 === 0;
    const writing = shuffled().map((j) => [
      dictation ? '___' : gaps[j] + ' (' + words[j][1] + ')',
      bank[j].toLowerCase(),
      words[j][2],
    ]);
    activities[id] = {
      groups: words.map((w) => w[1]),
      sort: positions.map((j) => [bank[j], j]),
      dialog,
      recording: dialog.join(' '),
      facts,
      bank,
      gaps,
      writing,
      choices,
      dialogOrder: shuffled(),
      listen,
      tiles,
      dictation,
      reply: index % 3 === 1,
      names: [
        'Разбор',
        listen ? 'Аудиопары' : 'Пары',
        index % 3 === 1 ? 'Реплики' : 'Порядок',
        tiles ? 'Банк слов' : 'Пропуски',
        'На слух',
        dictation ? 'Диктант' : 'Письмо',
      ],
    };
    const topic = positions[0];
    thematicLessons.push({
      id,
      title,
      stamp: Number(stamp),
      level,
      tag: ['ПРАКТИКА', 'ОБЩЕНИЕ', 'ЛЕКСИКА', 'В КОНТЕКСТЕ'][pattern],
      description,
      intro,
      words,
      question: 'Как по-английски «' + words[topic][1] + '»?',
      options: choices.map((j) => bank[j]),
      answer: choices.indexOf(topic),
      feedback: words[topic][2],
    });
  }
  thematicLessons.sort(
    (a, b) => levels.indexOf(a.level) - levels.indexOf(b.level),
  );
  return { levels, activities };
})();
