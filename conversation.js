// Each card teaches one sense. The English example disambiguates the translation.
const conversationSets = (() => {
  function collection(category, text) {
    const items = text.trim().split('\n').map(line => {
      const [word,translation,context] = line.split('|');
      return {word,translation,context,category};
    });
    usefulWords.push(...items);
    return {category,items};
  }
  return [
    collection('Фразовые глаголы', `
get up|вставать с постели|I get up at seven.
wake up|просыпаться|I wake up before my alarm.
go out|выходить куда-нибудь|Let's go out tonight.
come back|возвращаться к говорящему|Please come back tomorrow.
find out|выяснять|Let's find out what happened.
pick up|заезжать за кем-то|Can you pick up Sam at six?
give up|сдаваться|Don't give up now.
look for|искать|Let's look for your keys.
turn on|включать|Please turn on the light.
turn off|выключать|Did you turn off the oven?
go on|продолжаться|How long will this go on?
take off|взлетать|We take off at noon.
put on|надевать|Put on your coat.
come in|входить|Can I come in?
sit down|садиться|Please sit down here.
stand up|вставать со стула|Stand up and stretch.
grow up|взрослеть|Kids grow up so fast.
come over|заходить в гости|Want to come over after work?
go back|ехать обратно туда|I'd love to go back to Rome.
get out|выбираться наружу|How do we get out of here?
look after|присматривать за|Can you look after my dog?
run out of|исчерпать запас|We might run out of milk.
put off|откладывать на потом|Don't put off the decision.
work out|тренироваться|I work out twice a week.
figure out|разобраться в чём-то|I can't figure out this puzzle.
come up with|придумывать|We need to come up with a plan.
bring up|поднимать тему|Don't bring up money tonight.
look up|искать в справочнике|Let's look up the address.
look forward to|ждать с нетерпением|I look forward to seeing you.
get along with|ладить с|Do you get along with your boss?
get over|оправиться после|It took weeks to get over the flu.
get back|вернуться домой|What time did you get back last night?
turn down|отклонять предложение|Why did you turn down the job?
show up|появляться на встрече|He didn't show up for lunch.
call back|перезванивать|I'll call back later.
hang up|класть трубку|Don't hang up yet.
hold on|подождать на линии|Could you hold on a second?
hang out|проводить время вместе|We hang out after class.
catch up|наверстать упущенное|I need to catch up on my reading.
meet up|встретиться в условленном месте|Let's meet up at the station.
break down|выйти из строя|Did your car break down again?
break up|расставаться|Why did they break up?
make up|мириться|Let's make up before dinner.
fall out|поссориться|Did you fall out with your sister?
calm down|успокаиваться|Take a breath and calm down.
cheer up|взбодриться|A walk might help you cheer up.
let down|подводить кого-то|I don't want to let down my team.
count on|рассчитывать на|You can count on me.
open up|откровенно заговорить|It's hard to open up to strangers.
put up with|мириться с неудобством|I can't put up with this noise.
get in|садиться в машину|Get in the car.
get on|садиться в транспорт|Where do we get on the bus?
get off|выходить из транспорта|We get off at the next stop.
drop off|подвозить и высаживать|I'll drop off the kids at school.
set off|отправляться в путь|Let's set off at dawn.
check in|регистрироваться по прибытии|We can check in online.
check out|выписываться из отеля|We have to check out by ten.
take out|выносить|Please take out the rubbish.
come across|случайно обнаружить|Did you come across my notes?
run into|случайно встретить|I often run into her here.
slow down|снижать скорость|Slow down near the school.
speed up|ускоряться|Can we speed up a little?
pull over|съезжать на обочину|Please pull over here.
turn around|разворачиваться|We need to turn around.
head back|направляться обратно|Let's head back before dark.
move in|въезжать в новое жильё|When can we move in?
move out|съезжать из жилья|I have to move out by Friday.
stop by|заглянуть ненадолго|Can you stop by the office?
see off|провожать в дорогу|We came to see off our friends.
get away|вырваться на отдых|Let's get away for the weekend.
clean up|наводить чистоту|Let's clean up the kitchen.
tidy up|раскладывать вещи по местам|Please tidy up your room.
wash up|мыть посуду|I'll wash up after lunch.
throw away|выбрасывать|Don't throw away that box.
put away|убирать на место|Put away your toys.
take away|уносить|Could you take away these plates?
heat up|разогревать|Let's heat up the soup.
cool down|остывать|Let the tea cool down.
eat out|есть вне дома|We eat out on Fridays.
order in|заказывать еду домой|Let's order in tonight.
cut up|нарезать на кусочки|Cut up the apples.
fill up|наполнять доверху|Fill up the water bottle.
use up|израсходовать полностью|Don't use up all the butter.
stock up on|запасаться|Let's stock up on rice.
do up|застёгивать|Do up your jacket.
dress up|наряжаться|Do we need to dress up?
try on|примерять|Can I try on these jeans?
wear out|изнашиваться|Cheap shoes wear out quickly.
take back|возвращать покупку|Can I take back this dress?
sell out|полностью распродаваться|Tickets sell out fast.
pay back|возвращать долг|I'll pay back the loan soon.
save up|копить деньги|Let's save up for a trip.
cut back on|урезать расходы на|We need to cut back on travel costs.
add up|сходиться по смыслу|His story doesn't add up.
go up|повышаться в цене|Prices may go up again.
go down|снижаться в цене|Will rents ever go down?
pay off|окупаться|Your hard work will pay off.
shop around|сравнивать цены|It pays to shop around.
give away|раздавать бесплатно|We give away old books.
chip in|скидываться деньгами|Can everyone chip in for the gift?
sign up|записываться|How do I sign up for classes?
log in|входить в аккаунт|I can't log in today.
log out|выходить из аккаунта|Remember to log out.
back up|делать резервную копию|Back up your photos.
shut down|завершать работу системы|Shut down the computer.
plug in|подключать к розетке|Can you plug in the charger?
scroll down|прокручивать вниз|Scroll down to the map.
zoom in|приближать изображение|Zoom in on the sign.
cut off|обрывать связь|A storm can cut off our internet.
print out|распечатывать|I'll print out the tickets.
write down|записывать|Write down my number.
fill in|заполнять пропуски|Fill in the blanks.
fill out|заполнять анкету|Please fill out this form.
hand in|сдавать работу|Hand in your essay tomorrow.
hand out|раздавать материалы|Could you hand out the worksheets?
go over|повторять материал|Let's go over the rules.
read through|прочитывать целиком|Please read through the contract.
leave out|пропускать при перечислении|Don't leave out any details.
cross out|зачёркивать|Cross out the wrong answer.
look through|просматривать бегло|I'll look through the files.
set up|организовывать|Can you set up a meeting?
call off|отменять|We may call off the game.
carry on|продолжать дело|Carry on with your work.
carry out|выполнять задание|We'll carry out the checks.
take over|перенимать управление|Can you take over the project?
take on|брать на себя|Don't take on too much work.
turn up|прибавлять громкость|Turn up the music.
bring back|возвращать воспоминания|Old songs bring back memories.
sort out|улаживать проблему|Let's sort out the misunderstanding.
deal with|иметь дело с|How do you deal with stress?
keep up with|не отставать от|I can't keep up with you.
fall behind|отставать|I don't want to fall behind at school.
get through|дозвониться|I couldn't get through to the bank.
point out|обращать внимание на|Let me point out one detail.
speak up|говорить громче|Could you speak up a little?
get across|донести мысль|It's hard to get across my point.
talk over|обсудить перед решением|Let's talk over the options.
think over|обдумывать|I need to think over your offer.
bring along|брать с собой|Can I bring along a friend?
follow up|связаться повторно|I'll follow up by email.
come up|возникать в разговоре|Did my name come up?
end up|в итоге оказаться|How did we end up here?
turn out|оказаться в результате|Things may turn out fine.
come apart|разваливаться на части|These shoes might come apart.
go ahead|приступать с разрешения|Can I go ahead and book it?
hold back|сдерживать|I tried to hold back tears.
give in|уступить давлению|They won't give in easily.
stand out|выделяться|Bright colours stand out here.
fit in|вписываться в коллектив|It's hard to fit in at first.
look out|быть начеку|Look out for bikes!
look into|расследовать|We'll look into your complaint.
look out for|следить за появлением|Look out for the red sign.
look back on|вспоминать прошлое|I often look back on that summer.
look up to|равняться на|I look up to my brother.
look down on|смотреть свысока|Never look down on other people.
get by|сводить концы с концами|We get by on one salary.
get around|передвигаться по городу|We get around by bus.
get together|собираться компанией|We get together every Sunday.
get ahead|преуспевать|She works hard to get ahead.
get down to|приступать всерьёз|Let's get down to business.
go through|переживать трудный период|No one should go through this alone.
go off|звонить (о будильнике)|When does your alarm go off?
go away|уходить прочь|Please go away for a minute.
go with|сочетаться с|Does this tie go with my shirt?
go for|выбирать из вариантов|I'll go for the soup.
come along|идти за компанию|Would you like to come along?
come down with|заболевать|Did you come down with a cold?
come out|выходить в прокат|When does the film come out?
come from|быть родом из|Where do you come from?
come round|приходить в сознание|He'll come round soon.
take up|начинать новое увлечение|I want to take up painting.
take after|быть похожим на родного|I take after my dad.
take apart|разбирать на детали|Let's take apart the clock.
take in|усваивать информацию|That's a lot to take in.
take down|снимать со стены|Help me take down this picture.
put out|тушить огонь|Please put out the fire.
put together|собирать из частей|Can you put together this desk?
put down|класть на поверхность|Put down the knife.
put aside|откладывать про запас|I put aside money every month.
put through|соединять по телефону|Could you put me through to sales?
keep on|продолжать упорно|Keep on trying.
keep away from|держаться подальше от|Keep away from the edge.
keep out|не входить|Keep out of the building.
give back|отдавать обратно|Please give back my pen.
give out|переставать работать от износа|My knees might give out.
make out|с трудом различать|I can barely make out the sign.
make up for|компенсировать|I'll make up for lost time.
break in|проникать со взломом|Someone tried to break in.
break out|вспыхивать внезапно|A fire could break out.
break off|резко прерывать|They might break off negotiations.
pass out|терять сознание|I thought I might pass out.
pass away|уходить из жизни|When did his grandfather pass away?
pass on|передавать дальше|Please pass on the message.
lie down|прилечь|I need to lie down.
sleep in|спать дольше обычного|Can we sleep in tomorrow?
stay up|не ложиться допоздна|Don't stay up too late.
doze off|задремать|I sometimes doze off on the bus.
warm up|разминаться|Warm up before you run.
stretch out|вытягиваться во весь рост|I like to stretch out on the sofa.
settle down|остепениться|They want to settle down here.
bring out|выпускать новый продукт|They bring out a new model every year.
bring in|вводить новые правила|They plan to bring in a new law.
bring about|вызывать перемены|Small steps can bring about change.
set aside|выделять время|Set aside an hour to read.
set out|излагать по порядку|Please set out your reasons.
set back|задерживать продвижение|Rain may set back the project.
step in|вмешиваться|Someone needs to step in.
step down|уходить с должности|The director will step down in May.
turn into|превращаться в|Water can turn into ice.
turn to|обращаться за помощью|Who can I turn to?
cut down on|уменьшать количество|I should cut down on coffee.
cut out|исключать из рациона|I'm trying to cut out sweets.
cut in|перебивать собеседника|Sorry to cut in.
run away|убегать|Don't run away from me.
run after|бежать вслед за|I had to run after the bus.
run over|переехать машиной|Be careful not to run over the hose.
run through|быстро репетировать|Let's run through the scene.
walk away|уходить из ситуации|Sometimes it's best to walk away.
walk out|демонстративно уходить|Did she walk out of the meeting?
walk into|натолкнуться на препятствие|Be careful not to walk into that glass door.
ask out|приглашать на свидание|Will he ask her out?
call up|звонить кому-то|I'll call up a friend.
call for|требовать по ситуации|This calls for a celebration.
check on|проверять состояние|I'll check on the baby.
leave behind|оставлять позади|Don't leave behind any bags.
let in|впускать|Please let in the cat.
let out|выпускать наружу|Can you let out the dog?
show around|проводить экскурсию|I'll show you around the office.
show off|хвастаться|He likes to show off.
stick to|придерживаться|Let's stick to the plan.
hold up|задерживать в пути|Traffic might hold us up.
hold out|продержаться|How long can we hold out?
hold onto|крепко держаться за|Hold onto the rail.
clear up|проясняться (о погоде)|The sky should clear up soon.
blow out|задувать|Blow out the candles.
blow up|надувать|Let's blow up the balloons.
build up|постепенно накапливать|It takes time to build up trust.
draw up|составлять документ|We'll draw up a contract.
sum up|подводить итог|Could you sum up the main points?
wrap up|завершать встречу|Let's wrap up the meeting.
`),
    collection('Фразы для общения', `
How's it going?|Как дела?|Hey, Ben! How's it going?
How have you been?|Как ты поживаешь?|It's been ages! How have you been?
What's up?|Что нового?|Hey, Jess, what's up?
Long time no see!|Давно не виделись!|Hello, stranger! Long time no see!
Nice to meet you.|Приятно познакомиться.|I'm Max. Nice to meet you.
Good to see you.|Рад тебя видеть.|Good to see you again, Tom.
How was your day?|Как прошёл день?|You're home! How was your day?
What do you do?|Чем ты занимаешься по работе?|I'm a nurse. What do you do?
Where are you from?|Откуда ты?|I'm from Leeds. Where are you from?
What about you?|А ты?|I love jazz. What about you?
Not bad.|Неплохо.|Not bad for a Monday.
Pretty good.|Вполне хорошо.|Pretty good, thanks for asking.
Same as usual.|Как обычно.|Same as usual, just work and sleep.
So far, so good.|Пока всё хорошо.|Two weeks in the new job. So far, so good.
Can't complain.|Не жалуюсь.|A bit busy, but I can't complain.
I'm doing well.|У меня всё хорошо.|I'm doing well, thanks.
I've been busy.|У меня было много дел.|Sorry I haven't called. I've been busy.
It's been a while.|Давно не общались.|It's been a while since we last spoke.
How's work?|Как на работе?|How's work these days?
What's going on?|Что происходит?|Why is everyone outside? What's going on?
Thank you so much.|Большое спасибо.|Thank you so much for the lift.
I appreciate it.|Я это ценю.|You stayed late. I appreciate it.
You're welcome.|Пожалуйста, не за что.|You're welcome, happy to help.
My pleasure.|С удовольствием помог.|My pleasure, come back anytime.
No worries.|Не переживай.|No worries, we've got time.
Anytime.|Всегда пожалуйста.|Anytime! Just give me a call.
Excuse me.|Извините, можно обратиться?|Excuse me, is this seat free?
I'm sorry.|Прости.|I'm sorry I forgot your birthday.
My fault.|Моя вина.|My fault, I sent the wrong file.
That's all right.|Ничего страшного.|That's all right, accidents happen.
I see.|Понятно.|I see. So that's why you left.
I get it.|Я уловил смысл.|Oh, now I get it!
I don't get it.|Я не понимаю.|I don't get it. Can you explain?
What do you mean?|Что ты имеешь в виду?|What do you mean by soon?
Could you repeat that?|Повторите, пожалуйста.|Sorry, could you repeat that?
Could you speak more slowly?|Можете говорить помедленнее?|I'm learning English. Could you speak more slowly?
How do you spell it?|Как это пишется по буквам?|That's a new name. How do you spell it?
What does it mean?|Что это означает?|I hear that word a lot. What does it mean?
Did I get that right?|Я правильно понял?|We meet at six. Did I get that right?
Let me check.|Дай проверю.|Let me check my calendar.
I think so.|Думаю, да.|I think so, but I'll check.
I don't think so.|Думаю, нет.|Tonight? I don't think so.
I'm not sure.|Я не уверен.|I'm not sure we have enough time.
I have no idea.|Понятия не имею.|I have no idea where he is.
It depends.|Смотря как.|It depends on the weather.
As far as I know|насколько я знаю|As far as I know, it's free.
In my opinion|по моему мнению|In my opinion, we should wait.
If you ask me|если хочешь знать моё мнение|If you ask me, it's too expensive.
To be honest|если честно|To be honest, I'm tired.
I guess so.|Наверное, да.|I guess so. Let's try.
I agree.|Согласен.|I agree with you on that.
Exactly!|Именно!|Exactly! That's what I meant.
Absolutely!|Безусловно!|Absolutely! Count me in.
That makes sense.|Это логично.|That makes sense now.
Good point.|Хорошее замечание.|Good point. We need a backup plan.
You're right.|Ты прав.|You're right about the price.
I see your point.|Я понимаю твою точку зрения.|I see your point, but I'm worried.
I'm afraid I disagree.|Боюсь, я не согласен.|I'm afraid I disagree with that idea.
Not necessarily.|Не обязательно.|Not necessarily. There are other ways.
That's true.|Это правда.|That's true, we did promise.
Really?|Правда?|Really? I didn't know that.
Are you serious?|Ты серьёзно?|Are you serious about moving?
No way!|Да ладно!|No way! You won?
That's amazing!|Потрясающе!|That's amazing! How did you do it?
What a shame!|Как жаль!|What a shame! I wanted to go.
That's a relief.|Какое облегчение.|You're safe. That's a relief.
I'm glad to hear that.|Рад это слышать.|I'm glad to hear that you're better.
Sorry to hear that.|Жаль это слышать.|You lost your job? Sorry to hear that.
I can't believe it.|Не могу в это поверить.|I can't believe it. We're finally here!
Tell me more.|Расскажи подробнее.|Tell me more about your trip.
By the way|кстати|By the way, I saw Anna.
Anyway|в общем, возвращаясь к теме|Anyway, where were we?
Speaking of which|раз уж об этом заговорили|Speaking of which, how's your dog?
You know what?|Знаешь что?|You know what? Let's go.
Guess what!|Угадай что!|Guess what! I got the job.
The thing is|дело в том, что|The thing is, I'm broke.
What I mean is|я хочу сказать, что|What I mean is, we need help.
In other words|другими словами|In other words, we have to start again.
For example|например|For example, try taking the bus.
Let me think.|Дай подумать.|Let me think for a second.
Are you free tonight?|Ты свободен сегодня вечером?|Are you free tonight after work?
Do you feel like going out?|Хочешь куда-нибудь сходить?|Do you feel like going out for dinner?
Let's grab a coffee.|Давай выпьем кофе.|Let's grab a coffee before work.
Would you like to join us?|Хочешь к нам присоединиться?|We're going hiking. Would you like to join us?
Sounds good.|Звучит здорово.|Sounds good. See you there!
I'd love to.|С удовольствием.|I'd love to come along.
I'm in.|Я с вами.|I'm in. What time do we start?
Maybe next time.|Может, в следующий раз.|I can't today. Maybe next time.
I can't make it.|Не смогу прийти.|I can't make it on Friday.
Let's keep in touch.|Давай не терять связь.|Let's keep in touch after graduation.
What time works for you?|Какое время тебе подходит?|What time works for you tomorrow?
Does that work for you?|Тебе так удобно?|How about Monday? Does that work for you?
It's up to you.|Тебе решать.|Tea or coffee? It's up to you.
Either is fine.|Подойдёт любой из двух.|Monday or Tuesday? Either is fine.
I'm on my way.|Я уже в пути.|I'm on my way to the station.
I'm running late.|Я опаздываю.|I'm running late. Start without me.
I'll be right there.|Сейчас подойду.|Wait outside. I'll be right there.
Take your time.|Не торопись.|Take your time, I'm early.
See you soon!|До скорого!|See you soon, I hope!
Have a good one!|Хорошего дня!|Thanks for stopping by. Have a good one!
Can you help me?|Можешь мне помочь?|Can you help me with this bag?
Could you do me a favour?|Можешь оказать мне услугу?|Could you do me a favour and call Max?
Can I ask you something?|Можно тебя кое о чём спросить?|Can I ask you something personal?
Do you mind if I sit here?|Вы не против, если я здесь сяду?|Do you mind if I sit here for a bit?
Is it OK if I leave early?|Можно я уйду пораньше?|Is it OK if I leave early today?
Could I borrow this?|Можно временно это взять?|Could I borrow this for a minute?
Can I give you a hand?|Тебе помочь?|Can I give you a hand with dinner?
Let me know.|Дай знать.|Let me know when you're free.
Go ahead.|Давай, действуй.|Go ahead, I'm listening.
Help yourself.|Угощайся.|Help yourself to some cake.
Just a moment.|Одну минуту.|Just a moment, please.
Hang on a second.|Секундочку, подожди.|Hang on a second, I need my coat.
I'll be right back.|Я сейчас вернусь.|I'll be right back with your order.
Don't worry about it.|Не беспокойся об этом.|Don't worry about it. I'll handle it.
Never mind.|Не бери в голову.|Never mind, I found it.
Forget it.|Забудь об этом.|Forget it. It's not worth a fight.
Take it easy.|Расслабься.|Take it easy this weekend.
Be careful.|Будь осторожен.|Be careful on the stairs.
Watch out!|Берегись!|Watch out! There's a car!
After you.|Проходите первым.|After you, please.
Can you hear me?|Меня слышно?|Hello, can you hear me now?
You're breaking up.|У тебя прерывается звук.|You're breaking up. I'll call back.
I'll call you back.|Я тебе перезвоню.|I'll call you back in ten minutes.
Can I take a message?|Что-нибудь передать?|She's out. Can I take a message?
Who's calling?|Кто звонит?|May I ask who's calling?
You've got the wrong number.|Вы ошиблись номером.|Sorry, you've got the wrong number.
I'll text you.|Я тебе напишу сообщение.|I'll text you the address.
Keep me posted.|Держи меня в курсе.|Keep me posted on the trip.
Talk to you later.|Позже поговорим.|I'm at work. Talk to you later.
I have to go.|Мне пора.|It's late. I have to go.
How much is it?|Сколько это стоит?|How much is it with tax?
I'm just looking.|Я просто смотрю.|I'm just looking, thanks.
Can I try it on?|Можно это примерить?|Can I try it on before I buy it?
Do you have a smaller size?|Есть размер поменьше?|Do you have a smaller size in blue?
It fits perfectly.|Сидит идеально.|I love this coat. It fits perfectly.
I'll take it.|Я это беру.|It's just right. I'll take it.
Can I pay by card?|Можно оплатить картой?|Can I pay by card here?
Could I get a receipt?|Можно чек за покупку?|Could I get a receipt for this?
Can I return this?|Можно вернуть этот товар?|Can I return this without a receipt?
That's too expensive.|Это слишком дорого.|That's too expensive for me.
A table for two, please.|Столик на двоих, пожалуйста.|A table for two, please, by the window.
Can I see the menu?|Можно посмотреть меню?|Can I see the menu before we order?
What do you recommend?|Что посоветуете?|What do you recommend for lunch?
I'll have the same.|Мне то же самое.|That looks great. I'll have the same.
Could I have some water?|Можно мне воды?|Could I have some water, please?
Is it spicy?|Это острое?|I like curry. Is it spicy?
I'm allergic to nuts.|У меня аллергия на орехи.|I'm allergic to nuts. Is this safe for me?
That's all, thanks.|Это всё, спасибо.|Just a coffee. That's all, thanks.
Could we have the bill?|Принесите счёт, пожалуйста.|Could we have the bill when you're ready?
Let's split the bill.|Давай разделим счёт.|Let's split the bill three ways.
How do I get there?|Как мне туда добраться?|How do I get there from here?
Is it far from here?|Это далеко отсюда?|Is it far from here on foot?
Where's the nearest station?|Где ближайшая станция?|Excuse me, where's the nearest station?
I'm lost.|Я заблудился.|I think I'm lost. Can you help?
Which way should I go?|В какую сторону мне идти?|Which way should I go now?
Go straight ahead.|Идите прямо.|Go straight ahead for two blocks.
Turn left.|Поверните налево.|Turn left at the lights.
Turn right.|Поверните направо.|Turn right after the bridge.
How long does it take?|Сколько времени это занимает?|How long does it take by bus?
Where do I get off?|Где мне выходить?|Where do I get off for the museum?
I have a reservation.|У меня бронь.|I have a reservation under Smith.
I'd like to check in.|Я хочу зарегистрироваться.|I'd like to check in, please.
Is breakfast included?|Завтрак включён?|Is breakfast included in the price?
What time is checkout?|До какого часа нужно выехать?|What time is checkout tomorrow?
Could you show me on the map?|Покажете на карте?|Could you show me on the map where we are?
Is this seat taken?|Это место занято?|Sorry, is this seat taken?
What time does it leave?|Во сколько отправление?|What time does it leave on Sundays?
I'm here on holiday.|Я здесь в отпуске.|I'm here on holiday with friends.
Have a safe trip!|Счастливого пути!|Have a safe trip back home!
Enjoy your stay!|Приятного пребывания!|Enjoy your stay in London!
I'm working on it.|Я над этим работаю.|I'm working on it right now.
I'll take care of it.|Я этим займусь.|Leave it here. I'll take care of it.
Let's get started.|Давайте начнём.|Everyone's here. Let's get started.
What's the plan?|Какой план?|What's the plan for today?
When is it due?|Когда это нужно сдать?|When is it due exactly?
I'll get back to you.|Я вернусь к вам с ответом.|I'll get back to you tomorrow.
Can we reschedule?|Можем перенести встречу?|Can we reschedule for Thursday?
Let's take a break.|Давайте сделаем перерыв.|Let's take a break for lunch.
That's enough for today.|На сегодня хватит.|Great work. That's enough for today.
We're almost there.|Мы почти у цели.|One more step. We're almost there.
How are you feeling?|Как ты себя чувствуешь?|How are you feeling this morning?
I'm exhausted.|Я без сил.|I'm exhausted after that run.
I'm starving.|Я ужасно голоден.|Let's eat. I'm starving.
I'm full.|Я сыт.|No dessert, thanks. I'm full.
I feel better.|Мне лучше.|I feel better after a nap.
I miss you.|Я скучаю по тебе.|I miss you already.
I'm here for you.|Я рядом и готов поддержать.|I'm here for you if you need me.
It's not your fault.|Ты не виноват.|It's not your fault the train was late.
You can do it!|Ты справишься!|Keep going. You can do it!
I'm proud of you.|Я тобой горжусь.|You did it! I'm proud of you.
Good luck!|Удачи!|Good luck with your exam!
Fingers crossed!|Держу кулачки!|The results come tomorrow. Fingers crossed!
Well done!|Молодец!|Well done on your first race!
Congratulations!|Поздравляю!|Congratulations on your new job!
Have fun!|Повеселись!|Have fun at the party!
Take care.|Береги себя.|Take care and call me soon.
Get well soon!|Выздоравливай скорее!|Get well soon, we miss you!
All the best!|Всего наилучшего!|All the best in your new home!
Safe travels!|Удачной поездки!|Safe travels, send us a photo!
See you tomorrow.|До завтра.|See you tomorrow at nine.
`),
  ];
})();
