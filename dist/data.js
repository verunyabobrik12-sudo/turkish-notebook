'use strict';
window.COURSE = {
  version: 1,
  source: 'https://www.de-fa.ru/ders1.htm',
  sections: [
    ['start','Начать урок','Знакомство с темой'],
    ['dialogues','Слушать диалоги','8 разговоров'],
    ['sounds','Звуки и буквы','Алфавит и произношение'],
    ['grammar','Грамматика','Таблицы и примеры'],
    ['practice','Практика','6 разных заданий'],
    ['dictionary','Словарь урока','Фразы и слова'],
    ['notes','Мои заметки','Записать и сохранить']
  ],
  dialogues: [
    {id:1,title:'Merhaba!',subtitle:'Знакомимся на «Вы»',art:'greeting',note:'Murat и Gamze представляются. Sizin adınız ne? — вопрос на «Вы». После знакомства говорят Memnun oldum, а в ответ — Ben de memnun oldum.',lines:[['Murat','Merhaba!'],['Gamze','Merhaba!'],['Murat','Benim adım Murat, sizin adınız ne?'],['Gamze','(Benim adım) Gamze.'],['Murat','Memnun oldum.'],['Gamze','Ben de memnun oldum.']]},
    {id:2,title:'Günaydın!',subtitle:'Утром на занятии',note:'Учитель и Tony здороваются утром. Senin adın ne? — вопрос на «ты». Местоимения benim и senin можно опускать, когда смысл понятен.',lines:[['Öğretmen','Günaydın!'],['Tony','Günaydın!'],['Öğretmen','Senin adın ne?'],['Tony','Benim adım Tony.'],['Öğretmen','Memnun oldum.'],['Tony','Ben de memnun oldum.']]},
    {id:3,title:'İyi günler!',subtitle:'Дневное приветствие',note:'İyi günler можно сказать и при встрече днём, и при прощании. Вечером используется İyi akşamlar.',lines:[['Öğretmen','İyi günler!'],['Olga','İyi günler!'],['Öğretmen','Senin adın ne?'],['Olga','Benim adım Olga.'],['Öğretmen','Memnun oldum.'],['Olga','Ben de memnun oldum.']]},
    {id:4,title:'Nasılsınız?',subtitle:'Вежливо спрашиваем о делах',art:'greeting',note:'Bey и Hanım ставятся после имени: Murat Bey, Gamze Hanım. Nasılsınız? — вежливая форма или обращение к нескольким людям. İyiyim — «у меня всё хорошо».',lines:[['Murat','Aaa, Gamze Hanım merhaba.'],['Gamze','Merhaba Murat Bey.'],['Murat','Nasılsınız?'],['Gamze','İyiyim, teşekkür ederim. Siz nasılsınız?'],['Murat','Teşekkürler, ben de iyiyim.']]},
    {id:5,title:'Ne var ne yok?',subtitle:'Разговор знакомых',art:'gym',note:'Ne var ne yok? — разговорное «Что нового?». İyilik, sağlık — устойчивый ответ «всё хорошо, жив-здоров». Sağ ol — дружеское «спасибо».',lines:[['Emre','Merhaba!'],['Aykut','Merhaba!'],['Emre','Ne var, ne yok?'],['Aykut','İyilik, sağlık. Sende ne var, ne yok?'],['Emre','Sağ ol, ben de iyiyim.']]},
    {id:6,title:'Ne haber?',subtitle:'Короткая встреча у автобуса',art:'bus',note:'Senden ne haber? — «А у тебя что нового?». Eh işte — «так себе / да так», fena değilim — «я неплохо». Уходящий говорит Hoşça kal, остающийся — Güle güle.',lines:[['Ayla','Ne haber?'],['Sinem','İyilik, senden ne haber?'],['Ayla','Eh işte, fena değilim. Hoşça kal.'],['Sinem','Güle güle.']]},
    {id:7,title:'Telefonda',subtitle:'Дочь звонит маме',art:'phone',note:'Anne — мама, kız — дочь / девочка. В этом разговоре встречаются anneciğim — «мамочка», kızım — «дочка моя», babam — «мой папа», baban — «твой папа».',lines:[['Kız','Alo, merhaba anne, nasılsın, iyi misin?'],['Anne','İyiyim kızım, sen nasılsın?'],['Kız','Ben de çok iyiyim anneciğim. Babam nasıl?'],['Anne','Baban da çok iyi kızım.'],['Kız','Görüşürüz anne, hoşça kal.'],['Anne','Görüşürüz kızım, iyi günler.']]},
    {id:8,title:'Tanışalım',subtitle:'Собери разговор сам',art:'meeting',note:'Сначала послушай запись. Затем в практике расставь реплики знакомства по порядку. Сохранившееся задание из учебника доступно ниже.',lines:null}
  ],
  vocabulary: [
    ['Merhaba!','Здравствуйте! / Привет!','Приветствия'],['Günaydın!','Доброе утро!','Приветствия'],['İyi günler!','Добрый день! / Хорошего дня!','Приветствия'],['İyi akşamlar!','Добрый вечер! / Хорошего вечера!','Приветствия'],['İyi geceler!','Спокойной ночи!','Приветствия'],
    ['Senin adın ne?','Как тебя зовут?','Знакомство'],['Sizin adınız ne?','Как Вас зовут?','Знакомство'],['Benim adım Veronika.','Меня зовут Вероника.','Знакомство'],['Memnun oldum.','Приятно познакомиться.','Знакомство'],['Ben de memnun oldum.','Мне тоже приятно познакомиться.','Знакомство'],['Bey','Господин; после мужского имени','Знакомство'],['Hanım','Госпожа; после женского имени','Знакомство'],
    ['Nasılsın?','Как ты? / Как у тебя дела?','Как дела'],['Nasılsınız?','Как Вы? / Как у Вас дела?','Как дела'],['İyiyim.','У меня всё хорошо.','Как дела'],['Ben de iyiyim.','У меня тоже всё хорошо.','Как дела'],['Ne var ne yok?','Что нового? / Как жизнь?','Как дела'],['Ne haber?','Что нового?','Как дела'],['Senden ne haber?','А у тебя что нового?','Как дела'],['İyilik, sağlık.','Всё хорошо, жив-здоров / жива-здорова.','Как дела'],['Eh işte.','Да так. / Так себе.','Как дела'],['Fena değilim.','Я неплохо.','Как дела'],['İyi misin?','Ты в порядке?','Как дела'],
    ['Teşekkür ederim.','Спасибо.','Вежливость'],['Teşekkürler!','Спасибо!','Вежливость'],['Sağ ol.','Спасибо тебе.','Вежливость'],['Sağ olun.','Спасибо Вам.','Вежливость'],['Rica ederim.','Пожалуйста; ответ на благодарность.','Вежливость'],['Lütfen.','Пожалуйста; при просьбе.','Вежливость'],['Affedersiniz.','Извините; вежливое обращение.','Вежливость'],['Özür dilerim.','Прошу прощения за свой поступок.','Вежливость'],
    ['Hoşça kal!','До свидания! Говорит уходящий, на «ты».','Прощание'],['Hoşça kalın!','До свидания! Говорит уходящий, на «Вы».','Прощание'],['Güle güle!','До свидания! Говорит остающийся.','Прощание'],['Görüşürüz!','Увидимся!','Прощание'],['Yarın görüşürüz!','До завтра!','Прощание'],
    ['anne','Мама','Люди'],['baba','Папа','Люди'],['kız','Девочка / дочь','Люди'],['öğretmen','Учитель / учительница','Люди'],['öğrenci','Ученик / студент','Люди'],['doktor','Врач','Люди'],['avukat','Адвокат','Люди'],['şoför','Водитель','Люди'],['yazar','Писатель','Люди'],
    ['kalem','Ручка / карандаш','Предметы'],['masa','Стол','Предметы'],['silgi','Ластик','Предметы'],['halı','Ковёр','Предметы'],['gözlük','Очки','Предметы'],['saat','Часы / час','Предметы'],['gül','Роза','Предметы'],['yıldız','Звезда','Предметы'],['soru','Вопрос','Предметы'],
    ['iyi','Хороший','Признаки'],['kötü','Плохой','Признаки'],['büyük','Большой','Признаки'],['küçük','Маленький','Признаки'],['tatlı','Сладкий / милый','Признаки'],['ünlü','Известный / знаменитый','Признаки'],['çok','Очень / много','Признаки'],
    ['bu','Это; рядом со мной','Местоимения'],['şu','То / вот то; привлекаю внимание к предмету','Местоимения'],['o','То / он / она / оно','Местоимения'],['kim','Кто','Местоимения'],['ne','Что','Местоимения'],['ben','Я','Местоимения'],['sen','Ты','Местоимения'],['biz','Мы','Местоимения'],['siz','Вы','Местоимения'],['onlar','Они','Местоимения']
  ],
  objects:[['kalem','Ручка','kalemler',0],['masa','Стол','masalar',1],['silgi','Ластик','silgiler',2],['halı','Ковёр','halılar',3],['gözlük','Очки','gözlükler',4],['saat','Часы','saatler',5]],
  practice:[
    {id:'listen',name:'Услышать смысл',description:'4 вопроса к настоящим записям.',kind:'choice',questions:[
      {id:'l1',prompt:'Послушай первый диалог. Как Murat спрашивает имя — на «ты» или на «Вы»?',audio:1,choices:['На «ты»','На «Вы»'],answer:1,explain:'Слышно Sizin adınız ne? — «Как Вас зовут?».'},
      {id:'l2',prompt:'В какое время суток здороваются во втором диалоге?',audio:2,choices:['Утром','Днём','Вечером'],answer:0,explain:'Günaydın — «Доброе утро».'},
      {id:'l3',prompt:'Какое приветствие звучит в третьем диалоге?',audio:3,choices:['İyi geceler!','İyi günler!','Günaydın!'],answer:1,explain:'Учитель и Olga говорят İyi günler.'},
      {id:'l4',prompt:'Послушай разговор у автобуса. Как прощается Sinem, которая остаётся?',audio:6,choices:['Hoşça kal.','Güle güle.','Memnun oldum.'],answer:1,explain:'Остающийся желает уходящему: Güle güle.'}
    ]},
    {id:'reply',name:'Ответить в разговоре',description:'5 ситуаций, один короткий ответ.',kind:'input',questions:[
      {id:'r1',prompt:'Тебе сказали «Memnun oldum». Ответь, что тебе тоже приятно.',answers:['Ben de memnun oldum','Ben de','Ben de çok memnun oldum'],explain:'Ben de memnun oldum. Короткий ответ Ben de тоже подходит.'},
      {id:'r2',prompt:'Знакомый уходит, а ты остаёшься. Попрощайся.',answers:['Güle güle','Görüşürüz','İyi günler','İyi akşamlar'],explain:'Güle güle — специальное пожелание уходящему. Görüşürüz, İyi günler и İyi akşamlar тоже подходят для прощания.'},
      {id:'r3',prompt:'Как тебя зовут? Представься полной фразой с Benim.',answers:['Benim adım Veronika','Benim adım Veronica'],explain:'Benim adım Veronika.'},
      {id:'r4',prompt:'Вежливо спроси: «Как Вы?».',answers:['Nasılsınız','Siz nasılsınız'],explain:'Nasılsınız? или Siz nasılsınız?'},
      {id:'r5',prompt:'Полная благодарность из двух слов.',answers:['Teşekkür ederim'],explain:'Teşekkür ederim. Обрати внимание на i в ederim.'}
    ]},
    {id:'order',name:'Собрать знакомство',description:'Расположи 6 реплик по записи.',kind:'order',audio:8,items:[
      ['Fırat','Merhaba!'],['Dilek','Merhaba!'],['Fırat','Benim adım Fırat. Sizin adınız ne?'],['Dilek','Benim adım Dilek.'],['Fırat','Memnun oldum.'],['Dilek','Ben de.']
    ]},
    {id:'plural',name:'Предметы вокруг',description:'6 иллюстраций и формы множественного числа.',kind:'input',questions:[
      {id:'p1',prompt:'Ручек несколько. Напиши множественное число слова kalem.',object:0,answers:['kalemler'],explain:'kalem → kalemler: последняя гласная e, поэтому -ler.'},
      {id:'p2',prompt:'Столов несколько. Образуй множественное число: masa.',object:1,answers:['masalar'],explain:'masa → masalar: после a выбираем -lar.'},
      {id:'p3',prompt:'Ластиков несколько. Образуй множественное число: silgi.',object:2,answers:['silgiler'],explain:'silgi → silgiler: после i выбираем -ler.'},
      {id:'p4',prompt:'Ковров несколько. Образуй множественное число: halı.',object:3,answers:['halılar'],explain:'halı → halılar: ı без точки относится к задним гласным, поэтому -lar.'},
      {id:'p5',prompt:'Несколько пар очков. Образуй множественное число: gözlük.',object:4,answers:['gözlükler'],explain:'gözlük → gözlükler: после ü выбираем -ler.'},
      {id:'p6',prompt:'Несколько часов. Образуй множественное число: saat.',object:5,answers:['saatler'],explain:'saatler — исключение: слово saat получает -ler.'}
    ]},
    {id:'vowels',name:'Различить гласные',description:'Распредели 8 букв по двум группам.',kind:'sort'},
    {id:'suffix',name:'Сказать о себе и других',description:'6 коротких фраз с личными окончаниями.',kind:'input',questions:[
      {id:'s1',prompt:'Ben … — Я учительница. Впиши форму слова öğretmen.',answers:['öğretmenim'],explain:'Ben öğretmenim. После последней e — окончание -im.'},
      {id:'s2',prompt:'Sen … — Ты врач. Впиши форму слова doktor.',answers:['doktorsun'],explain:'Sen doktorsun. После o — -sun.'},
      {id:'s3',prompt:'Biz … — Мы адвокаты. Впиши форму слова avukat.',answers:['avukatız'],explain:'Biz avukatız. После a — -ız.'},
      {id:'s4',prompt:'Siz … — Вы учителя. Впиши форму слова öğretmen.',answers:['öğretmensiniz'],explain:'Siz öğretmensiniz. После e — -siniz.'},
      {id:'s5',prompt:'Ben … — Я знаменита. Впиши форму слова ünlü.',answers:['ünlüyüm'],explain:'Ben ünlüyüm. Основа оканчивается гласной, поэтому перед -üm добавляем y.'},
      {id:'s6',prompt:'Onlar … — Они врачи. Впиши форму слова doktor.',answers:['doktorlar','doktor'],explain:'Onlar doktorlar. При явно названном onlar возможна и форма без -lar: Onlar doktor.'}
    ]}
  ]
};
