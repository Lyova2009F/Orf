import { WordEntry } from '../types/orthography';

// Полный банк слов и заданий 9–15 из файла ФИПИ (без повторений, все ответы сверены с ключами).
const FIPI_PART_0: WordEntry[] = [
  {
    "id": "fipi9-001",
    "wordWithGap": "сп_шите",
    "fullWord": "спишите",
    "parenthetical": "слово в тетрадь",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "пишет",
    "rule": "Безударная проверяемая гласная в корне: пи́шет (не путать с «спеши́ть» — торопиться)."
  },
  {
    "id": "fipi9-002",
    "wordWithGap": "гиги_нический",
    "fullWord": "гигиенический",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "гигиена",
    "rule": "Безударная проверяемая гласная в корне: гигие́на."
  },
  {
    "id": "fipi9-003",
    "wordWithGap": "д_станционный",
    "fullWord": "дистанционный",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "subTopic": "dictionary",
    "rule": "Словарное слово (лат. distantia). Безударная гласная И запоминается."
  },
  {
    "id": "fipi9-004",
    "wordWithGap": "ст_рожил",
    "fullWord": "старожил",
    "parenthetical": "московский",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "старый",
    "rule": "Сложное слово «старожил» (давно живущий на одном месте): проверяется словом «ста́рый» (не путать с «сторожи́л» от «сто́рож»)."
  },
  {
    "id": "fipi9-005",
    "wordWithGap": "обозн_чение",
    "fullWord": "обозначение",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "значить",
    "rule": "Безударная проверяемая гласная в корне: зна́чить, знак."
  },
  {
    "id": "fipi9-006",
    "wordWithGap": "обог_щение",
    "fullWord": "обогащение",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "subTopic": "dictionary",
    "rule": "Непроверяемая гласная А в корне -богат- (словарное слово «бога́тый»)."
  },
  {
    "id": "fipi9-007",
    "wordWithGap": "преобр_зить",
    "fullWord": "преобразить",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "образ",
    "rule": "Безударная проверяемая гласная в корне: о́браз."
  },
  {
    "id": "fipi9-008",
    "wordWithGap": "ур_внение",
    "fullWord": "уравнение",
    "parenthetical": "с двумя неизвестными",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -РАВН-/-РОВН-: корень -равн- пишется со значением «равный, одинаковый»; в математическом термине «уравнение» пишется А."
  },
  {
    "id": "fipi9-009",
    "wordWithGap": "укр_щать",
    "fullWord": "укрощать",
    "parenthetical": "зверя",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "кроткий",
    "rule": "Безударная проверяемая гласная в корне: кро́ткий."
  },
  {
    "id": "fipi9-010",
    "wordWithGap": "оч_щение",
    "fullWord": "очищение",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "чистый",
    "rule": "Безударная проверяемая гласная в корне: чи́стый."
  },
  {
    "id": "fipi9-011",
    "wordWithGap": "обв_нить",
    "fullWord": "обвинить",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "повинный",
    "rule": "Безударная проверяемая гласная в корне: пови́нный, неви́нный."
  },
  {
    "id": "fipi9-012",
    "wordWithGap": "м_нимальный",
    "fullWord": "минимальный",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "минимум",
    "rule": "Безударная проверяемая гласная в корне: ми́нимум."
  },
  {
    "id": "fipi9-013",
    "wordWithGap": "в_рсистый",
    "fullWord": "ворсистый",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "ворс",
    "rule": "Безударная проверяемая гласная в корне: ворс."
  },
  {
    "id": "fipi9-014",
    "wordWithGap": "г_ревать",
    "fullWord": "горевать",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "горе",
    "rule": "Безударная проверяемая гласная в корне: го́ре."
  },
  {
    "id": "fipi9-015",
    "wordWithGap": "ф_рмализм",
    "fullWord": "формализм",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "форма",
    "rule": "Безударная проверяемая гласная в корне: фо́рма."
  },
  {
    "id": "fipi9-016",
    "wordWithGap": "тр_нироваться",
    "fullWord": "тренироваться",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "тренер",
    "rule": "Безударная проверяемая гласная в корне: тре́нер (или словарное «трениро́вка»)."
  },
  {
    "id": "fipi9-017",
    "wordWithGap": "зан_мательный",
    "fullWord": "занимательный",
    "parenthetical": "рассказ",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование гласных в корне -НИМ-/-НЯ-: перед суффиксом -А- (исторически) / в сочетаниях -ИМ-/-ИН- пишется И."
  },
  {
    "id": "fipi9-018",
    "wordWithGap": "перекл_каться",
    "fullWord": "перекликаться",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "клич",
    "rule": "Безударная проверяемая гласная в корне: клич, перекли́чка."
  },
  {
    "id": "fipi9-019",
    "wordWithGap": "д_рижёр",
    "fullWord": "дирижёр",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "subTopic": "dictionary",
    "rule": "Словарное слово (фр. diriger). Безударная гласная И запоминается."
  },
  {
    "id": "fipi9-020",
    "wordWithGap": "с_рень",
    "fullWord": "сирень",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "subTopic": "dictionary",
    "rule": "Словарное слово. Безударная гласная И запоминается."
  },
  {
    "id": "fipi9-021",
    "wordWithGap": "заж_гательный",
    "fullWord": "зажигательный",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -ЖИГ-/-ЖЕГ-: перед суффиксом -А- пишется буква И."
  },
  {
    "id": "fipi9-022",
    "wordWithGap": "р_мантизм",
    "fullWord": "романтизм",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "романтика",
    "rule": "Безударная проверяемая гласная в корне: рома́нтика, рома́н."
  },
  {
    "id": "fipi9-023",
    "wordWithGap": "ск_сить",
    "fullWord": "скосить",
    "parenthetical": "траву",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "косит",
    "rule": "Безударная проверяемая гласная в корне: ко́сит, ко́сы."
  },
  {
    "id": "fipi9-024",
    "wordWithGap": "разг_дать",
    "fullWord": "разгадать",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "загадка",
    "rule": "Безударная проверяемая гласная в корне: зага́дка, отга́дка."
  },
  {
    "id": "fipi9-025",
    "wordWithGap": "лег_ндарный",
    "fullWord": "легендарный",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "легенда",
    "rule": "Безударная проверяемая гласная в корне: леге́нда."
  },
  {
    "id": "fipi9-026",
    "wordWithGap": "изм_рение",
    "fullWord": "измерение",
    "parenthetical": "скорости",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "мера",
    "rule": "Безударная проверяемая гласная в корне: ме́ра, изме́рить."
  },
  {
    "id": "fipi9-027",
    "wordWithGap": "забл_стеть",
    "fullWord": "заблестеть",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -БЛЕСТ-/-БЛИСТ-: без суффикса -А- после корня пишется Е."
  },
  {
    "id": "fipi9-028",
    "wordWithGap": "изд_вать",
    "fullWord": "издавать",
    "parenthetical": "звук",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "издать",
    "rule": "Безударная проверяемая гласная в корне: изда́ть."
  },
  {
    "id": "fipi9-029",
    "wordWithGap": "п_стух",
    "fullWord": "пастух",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "пас",
    "rule": "Безударная проверяемая гласная в корне: пас, па́стбище."
  },
  {
    "id": "fipi9-030",
    "wordWithGap": "мот_вировать",
    "fullWord": "мотивировать",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "мотив",
    "rule": "Безударная проверяемая гласная в корне: моти́в."
  },
  {
    "id": "fipi9-031",
    "wordWithGap": "тр_вожиться",
    "fullWord": "тревожиться",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "subTopic": "dictionary",
    "rule": "Словарное слово. Безударная гласная Е запоминается."
  },
  {
    "id": "fipi9-032",
    "wordWithGap": "ул_чить",
    "fullWord": "уличить",
    "parenthetical": "во лжи",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "улика",
    "rule": "Безударная проверяемая гласная в корне: ули́ка (не путать с «лечи́ть»)."
  },
  {
    "id": "fipi9-033",
    "wordWithGap": "выт_рать",
    "fullWord": "вытирать",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -ТИР-/-ТЕР-: перед суффиксом -А- пишется буква И."
  },
  {
    "id": "fipi9-034",
    "wordWithGap": "соб_рательство",
    "fullWord": "собирательство",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -БИР-/-БЕР-: перед суффиксом -А- пишется буква И."
  },
  {
    "id": "fipi9-035",
    "wordWithGap": "нап_дение",
    "fullWord": "нападение",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "напасть",
    "rule": "Безударная проверяемая гласная в корне: напа́сть."
  },
  {
    "id": "fipi9-036",
    "wordWithGap": "осл_бев",
    "fullWord": "ослабев",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "слабый",
    "rule": "Безударная проверяемая гласная в корне: сла́бый."
  },
  {
    "id": "fipi9-037",
    "wordWithGap": "б_снописец",
    "fullWord": "баснописец",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "басня",
    "rule": "Безударная проверяемая гласная в корне: ба́сня."
  },
  {
    "id": "fipi9-038",
    "wordWithGap": "сбал_нсированный",
    "fullWord": "сбалансированный",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "баланс",
    "rule": "Безударная проверяемая гласная в корне: бала́нс."
  },
  {
    "id": "fipi9-039",
    "wordWithGap": "пол_житься",
    "fullWord": "положиться",
    "parenthetical": "на друга",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -ЛАГ-/-ЛОЖ-: перед Ж пишется О."
  },
  {
    "id": "fipi9-040",
    "wordWithGap": "выск_чить",
    "fullWord": "выскочить",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -СКАК-/-СКОЧ-: перед Ч в безударном корне пишется О."
  },
  {
    "id": "fipi9-041",
    "wordWithGap": "отв_рить",
    "fullWord": "отварить",
    "parenthetical": "картофель",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "варит",
    "rule": "Безударная проверяемая гласная в корне: ва́рит (не путать с «отвори́ть» — открыть)."
  },
  {
    "id": "fipi9-042",
    "wordWithGap": "м_стерство",
    "fullWord": "мастерство",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "мастер",
    "rule": "Безударная проверяемая гласная в корне: ма́стер."
  },
  {
    "id": "fipi9-043",
    "wordWithGap": "рит_рический",
    "fullWord": "риторический",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "риторика",
    "rule": "Безударная проверяемая гласная в корне: рито́рика."
  },
  {
    "id": "fipi9-044",
    "wordWithGap": "зерк_ло",
    "fullWord": "зеркало",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "зеркальный",
    "rule": "Безударная проверяемая гласная в корне: зерка́льный."
  },
  {
    "id": "fipi9-045",
    "wordWithGap": "пл_кучая",
    "fullWord": "плакучая",
    "parenthetical": "ива",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "плачет",
    "rule": "Безударная проверяемая гласная в корне: пла́чет."
  },
  {
    "id": "fipi9-046",
    "wordWithGap": "прогр_ммировать",
    "fullWord": "программировать",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "программа",
    "rule": "Безударная проверяемая гласная в корне: програ́мма."
  },
  {
    "id": "fipi9-047",
    "wordWithGap": "ч_твёртый",
    "fullWord": "четвёртый",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "четверть",
    "rule": "Безударная проверяемая гласная в корне: че́тверть."
  },
  {
    "id": "fipi9-048",
    "wordWithGap": "в_теран",
    "fullWord": "ветеран",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "subTopic": "dictionary",
    "rule": "Словарное слово (лат. veteranus). Первая гласная Е запоминается."
  },
  {
    "id": "fipi9-049",
    "wordWithGap": "эфф_ктивный",
    "fullWord": "эффективный",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "эффект",
    "rule": "Безударная проверяемая гласная в корне: эффе́кт."
  },
  {
    "id": "fipi9-050",
    "wordWithGap": "вост_ргаться",
    "fullWord": "восторгаться",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "восторг",
    "rule": "Безударная проверяемая гласная в корне: восто́рг."
  },
  {
    "id": "fipi9-051",
    "wordWithGap": "выр_стал",
    "fullWord": "вырастал",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -РАСТ-/-РАЩ-/-РОС-: перед СТ пишется буква А."
  },
  {
    "id": "fipi9-052",
    "wordWithGap": "предст_вительный",
    "fullWord": "представительный",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "представить",
    "rule": "Безударная проверяемая гласная в корне: предста́вить."
  },
  {
    "id": "fipi9-053",
    "wordWithGap": "выл_женный",
    "fullWord": "выложенный",
    "parenthetical": "в Интернет",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -ЛАГ-/-ЛОЖ-: перед Ж пишется буква О."
  },
  {
    "id": "fipi9-054",
    "wordWithGap": "изд_лека",
    "fullWord": "издалека",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "даль",
    "rule": "Безударная проверяемая гласная в корне: даль, да́льний."
  },
  {
    "id": "fipi9-055",
    "wordWithGap": "симп_тичный",
    "fullWord": "симпатичный",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "симпатия",
    "rule": "Безударная проверяемая гласная в корне: симпа́тия."
  },
  {
    "id": "fipi9-056",
    "wordWithGap": "тр_фарет",
    "fullWord": "трафарет",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "subTopic": "dictionary",
    "rule": "Словарное слово (итал. traforetto). Безударная гласная А запоминается."
  },
  {
    "id": "fipi9-057",
    "wordWithGap": "ди_лог",
    "fullWord": "диалог",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "subTopic": "dictionary",
    "rule": "Словарное слово (греч. dialogos). Гласная А запоминается."
  },
  {
    "id": "fipi9-058",
    "wordWithGap": "нак_лился",
    "fullWord": "накалился",
    "parenthetical": "металл",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "накал",
    "rule": "Безударная проверяемая гласная в корне: нака́л, нака́ливать."
  },
  {
    "id": "fipi9-059",
    "wordWithGap": "нап_вать",
    "fullWord": "напевать",
    "parenthetical": "мелодию",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "петь",
    "rule": "Безударная проверяемая гласная в корне: петь, напе́в (не путать с «напива́ться» от «пить»)."
  },
  {
    "id": "fipi9-060",
    "wordWithGap": "приск_кал",
    "fullWord": "прискакал",
    "parenthetical": "заяц",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -СКАК-/-СКОЧ-: перед К в безударной позиции пишется буква А."
  },
  {
    "id": "fipi9-061",
    "wordWithGap": "приск_кать",
    "fullWord": "прискакать",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -СКАК-/-СКОЧ-: перед К в безударной позиции пишется буква А."
  },
  {
    "id": "fipi9-062",
    "wordWithGap": "успок_ительное",
    "fullWord": "успокоительное",
    "parenthetical": "средство",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "успокоить",
    "rule": "Безударная проверяемая гласная в корне: успоко́ить, поко́й."
  },
  {
    "id": "fipi9-063",
    "wordWithGap": "оп_реться",
    "fullWord": "опереться",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -ПИР-/-ПЕР-: без суффикса -А- после корня пишется буква Е."
  },
  {
    "id": "fipi9-064",
    "wordWithGap": "в_лосипед",
    "fullWord": "велосипед",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "subTopic": "dictionary",
    "rule": "Словарное слово. Безударная гласная Е запоминается."
  },
  {
    "id": "fipi9-065",
    "wordWithGap": "осв_тить",
    "fullWord": "осветить",
    "parenthetical": "фонарём",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "свет",
    "rule": "Безударная проверяемая гласная в корне: свет (не путать с «освяти́ть» от «свя́тость»)."
  },
  {
    "id": "fipi9-066",
    "wordWithGap": "задр_жать",
    "fullWord": "задрожать",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "дрожь",
    "rule": "Безударная проверяемая гласная в корне: дрожь."
  },
  {
    "id": "fipi9-067",
    "wordWithGap": "эв_люция",
    "fullWord": "эволюция",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "subTopic": "dictionary",
    "rule": "Словарное слово (лат. evolutio). Безударная гласная О запоминается."
  },
  {
    "id": "fipi9-068",
    "wordWithGap": "ср_внить",
    "fullWord": "сравнить",
    "parenthetical": "два предмета",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -РАВН-/-РОВН-: слово «сравнить» (сопоставить, сделать равными) пишется с буквой А."
  },
  {
    "id": "fipi9-069",
    "wordWithGap": "ун_жение",
    "fullWord": "унижение",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "низкий",
    "rule": "Безударная проверяемая гласная в корне: ни́зкий, уни́зить."
  },
  {
    "id": "fipi9-070",
    "wordWithGap": "поб_дитель",
    "fullWord": "победитель",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "победа",
    "rule": "Безударная проверяемая гласная в корне: побе́да."
  },
  {
    "id": "fipi9-071",
    "wordWithGap": "ц_клон",
    "fullWord": "циклон",
    "options": [
      "и",
      "ы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "После Ц в корне в словах иноязычного происхождения пишется буква И (кроме слов-исключений «цыган, цыплёнок, на цыпочках, цыц»)."
  },
  {
    "id": "fipi9-072",
    "wordWithGap": "аукц_он",
    "fullWord": "аукцион",
    "options": [
      "и",
      "ы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "В существительных на -ЦИЯ / -ЦИОН (и производных) после Ц пишется буква И."
  },
  {
    "id": "fipi9-073",
    "wordWithGap": "ц_рковой",
    "fullWord": "цирковой",
    "parenthetical": "артист",
    "options": [
      "и",
      "ы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "После Ц в корне слова пишется буква И (кроме исключений на цы-)."
  },
  {
    "id": "fipi9-074",
    "wordWithGap": "забл_стели",
    "fullWord": "заблестели",
    "parenthetical": "глаза",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -БЛЕСТ-/-БЛИСТ-: без суффикса -А- после корня пишется Е."
  },
  {
    "id": "fipi9-075",
    "wordWithGap": "сл_пить",
    "fullWord": "слепить",
    "parenthetical": "снеговика",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "лепка",
    "rule": "Безударная проверяемая гласная в корне: ле́пка, ле́пит (не путать с «слипа́ться» от «ли́пнуть»)."
  },
  {
    "id": "fipi9-076",
    "wordWithGap": "подр_жать",
    "fullWord": "подражать",
    "parenthetical": "писателю",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "subTopic": "dictionary",
    "rule": "Словарное слово. Безударная гласная А в корне -подраж- запоминается."
  },
  {
    "id": "fipi9-077",
    "wordWithGap": "прил_жить",
    "fullWord": "приложить",
    "parenthetical": "усилия",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -ЛАГ-/-ЛОЖ-: перед Ж пишется буква О."
  },
  {
    "id": "fipi9-078",
    "wordWithGap": "апл_дисменты",
    "fullWord": "аплодисменты",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "subTopic": "dictionary",
    "rule": "Словарное слово (фр. applaudissements). Первая безударная О запоминается."
  },
  {
    "id": "fipi9-079",
    "wordWithGap": "заг_реться",
    "fullWord": "загореться",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -ГАР-/-ГОР-: в безударной позиции пишется буква О."
  },
  {
    "id": "fipi9-080",
    "wordWithGap": "эк_логический",
    "fullWord": "экологический",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "эколог",
    "rule": "Безударная проверяемая гласная в корне: эко́лог."
  },
  {
    "id": "fipi9-081",
    "wordWithGap": "зам_чательный",
    "fullWord": "замечательный",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "заметить",
    "rule": "Безударная проверяемая гласная в корне: заме́тить."
  },
  {
    "id": "fipi9-082",
    "wordWithGap": "зап_реться",
    "fullWord": "запереться",
    "parenthetical": "в комнате",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -ПИР-/-ПЕР-: без суффикса -А- после корня пишется буква Е."
  },
  {
    "id": "fipi9-083",
    "wordWithGap": "по_виться",
    "fullWord": "появиться",
    "options": [
      "я",
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "явка",
    "rule": "Безударная проверяемая гласная в корне: я́вка, я́вь."
  },
  {
    "id": "fipi9-084",
    "wordWithGap": "землетр_сение",
    "fullWord": "землетрясение",
    "options": [
      "я",
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "тряска",
    "rule": "Безударная проверяемая гласная в корне: тря́ска, трясёт."
  },
  {
    "id": "fipi9-085",
    "wordWithGap": "пл_сать",
    "fullWord": "плясать",
    "options": [
      "я",
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "пляска",
    "rule": "Безударная проверяемая гласная в корне: пля́ска, пля́шет."
  },
  {
    "id": "fipi9-086",
    "wordWithGap": "симв_лизировать",
    "fullWord": "символизировать",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "символ",
    "rule": "Безударная проверяемая гласная в корне: си́мвол."
  },
  {
    "id": "fipi9-087",
    "wordWithGap": "отн_шение",
    "fullWord": "отношение",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "относится",
    "rule": "Безударная проверяемая гласная в корне: отно́сится."
  },
  {
    "id": "fipi9-088",
    "wordWithGap": "д_лина",
    "fullWord": "долина",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "дол",
    "rule": "Безударная проверяемая гласная в корне: дол (равнина), до́лы (не путать с «даль»)."
  },
  {
    "id": "fipi9-089",
    "wordWithGap": "к_ртонная",
    "fullWord": "картонная",
    "parenthetical": "коробка",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "subTopic": "dictionary",
    "rule": "Словарное слово (фр. carton). Безударная гласная А запоминается."
  },
  {
    "id": "fipi9-090",
    "wordWithGap": "предпол_гать",
    "fullWord": "предполагать",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -ЛАГ-/-ЛОЖ-: перед Г (и перед суффиксом -А-) пишется А."
  },
  {
    "id": "fipi9-091",
    "wordWithGap": "пров_нциальный",
    "fullWord": "провинциальный",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "провинция",
    "rule": "Безударная проверяемая гласная в корне: прови́нция."
  },
  {
    "id": "fipi9-092",
    "wordWithGap": "прис_гать",
    "fullWord": "присягать",
    "parenthetical": "Родине",
    "options": [
      "я",
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "присяга",
    "rule": "Безударная проверяемая гласная в корне: прися́га."
  },
  {
    "id": "fipi9-093",
    "wordWithGap": "раст_рать",
    "fullWord": "растирать",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -ТИР-/-ТЕР-: перед суффиксом -А- пишется буква И."
  },
  {
    "id": "fipi9-094",
    "wordWithGap": "с_мфония",
    "fullWord": "симфония",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "subTopic": "dictionary",
    "rule": "Словарное слово (греч. symphonia). Первая гласная И запоминается."
  },
  {
    "id": "fipi9-095",
    "wordWithGap": "перем_ститься",
    "fullWord": "переместиться",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "место",
    "rule": "Безударная проверяемая гласная в корне: ме́сто."
  },
  {
    "id": "fipi9-096",
    "wordWithGap": "интелл_ктуальный",
    "fullWord": "интеллектуальный",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "интеллект",
    "rule": "Безударная проверяемая гласная в корне: интелле́кт."
  },
  {
    "id": "fipi9-097",
    "wordWithGap": "сокр_щать",
    "fullWord": "сокращать",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "краткий",
    "rule": "Безударная проверяемая гласная в корне: кра́ткий."
  },
  {
    "id": "fipi9-098",
    "wordWithGap": "зак_зать",
    "fullWord": "заказать",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "заказ",
    "rule": "Безударная проверяемая гласная в корне: зака́з."
  },
  {
    "id": "fipi9-099",
    "wordWithGap": "осч_стливить",
    "fullWord": "осчастливить",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "счастье",
    "rule": "Безударная проверяемая гласная в корне: сча́стье."
  },
  {
    "id": "fipi9-100",
    "wordWithGap": "акад_мический",
    "fullWord": "академический",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "академия",
    "rule": "Безударная проверяемая гласная в корне: акаде́мия."
  },
  {
    "id": "fipi9-101",
    "wordWithGap": "губ_рнатор",
    "fullWord": "губернатор",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "subTopic": "dictionary",
    "rule": "Словарное слово (лат. gubernator). Безударная гласная Е запоминается."
  },
  {
    "id": "fipi9-102",
    "wordWithGap": "тр_нажёр",
    "fullWord": "тренажёр",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "тренер",
    "rule": "Безударная проверяемая гласная в корне: тре́нер (словарное «тренажёр»)."
  },
  {
    "id": "fipi9-103",
    "wordWithGap": "удл_нить",
    "fullWord": "удлинить",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "длинный",
    "rule": "Безударная проверяемая гласная в корне: дли́нный."
  },
  {
    "id": "fipi9-104",
    "wordWithGap": "выб_рать",
    "fullWord": "выбирать",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -БИР-/-БЕР-: перед суффиксом -А- пишется буква И."
  },
  {
    "id": "fipi9-105",
    "wordWithGap": "с_стематизировать",
    "fullWord": "систематизировать",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "система",
    "rule": "Безударная проверяемая гласная в корне: систе́ма."
  },
  {
    "id": "fipi9-106",
    "wordWithGap": "бл_стящий",
    "fullWord": "блестящий",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -БЛЕСТ-/-БЛИСТ-: без суффикса -А- после корня пишется буква Е."
  },
  {
    "id": "fipi9-107",
    "wordWithGap": "разр_статься",
    "fullWord": "разрастаться",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -РАСТ-/-РАЩ-/-РОС-: перед СТ пишется буква А."
  },
  {
    "id": "fipi9-108",
    "wordWithGap": "в_рошить",
    "fullWord": "ворошить",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "ворох",
    "rule": "Безударная проверяемая гласная в корне: во́рох."
  },
  {
    "id": "fipi9-109",
    "wordWithGap": "мех_нический",
    "fullWord": "механический",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "механика",
    "rule": "Безударная проверяемая гласная в корне: меха́ника."
  },
  {
    "id": "fipi9-110",
    "wordWithGap": "нащ_пать",
    "fullWord": "нащипать",
    "parenthetical": "травы",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "щиплет",
    "rule": "Безударная проверяемая гласная в корне: щи́плет (не путать с «нащепа́ть» лучины от «ще́пка»)."
  },
  {
    "id": "fipi9-111",
    "wordWithGap": "зап_рать",
    "fullWord": "запирать",
    "parenthetical": "на замок",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -ПИР-/-ПЕР-: перед суффиксом -А- пишется буква И."
  },
  {
    "id": "fipi9-112",
    "wordWithGap": "скр_пить",
    "fullWord": "скрепить",
    "parenthetical": "листы",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "скрепка",
    "rule": "Безударная проверяемая гласная в корне: скре́пка (не путать со «скрипе́ть» от «скрип»)."
  },
  {
    "id": "fipi9-113",
    "wordWithGap": "присп_собиться",
    "fullWord": "приспособиться",
    "parenthetical": "к условиям",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "способ",
    "rule": "Безударная проверяемая гласная в корне: спо́соб."
  },
  {
    "id": "fipi9-114",
    "wordWithGap": "тр_стник",
    "fullWord": "тростник",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "subTopic": "dictionary",
    "rule": "Словарное слово. Безударная гласная О запоминается."
  },
  {
    "id": "fipi9-115",
    "wordWithGap": "др_знить",
    "fullWord": "дразнить",
    "parenthetical": "собаку",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "дразнит",
    "rule": "Безударная проверяемая гласная в корне: дра́знит."
  },
  {
    "id": "fipi9-116",
    "wordWithGap": "сап_ги",
    "fullWord": "сапоги",
    "parenthetical": "резиновые",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "subTopic": "dictionary",
    "rule": "Словарное слово. Безударная гласная О запоминается."
  },
  {
    "id": "fipi9-117",
    "wordWithGap": "взб_дриться",
    "fullWord": "взбодриться",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "бодрый",
    "rule": "Безударная проверяемая гласная в корне: бо́дрый."
  },
  {
    "id": "fipi9-118",
    "wordWithGap": "отв_рить",
    "fullWord": "отворить",
    "parenthetical": "окно",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "створка",
    "rule": "Безударная проверяемая гласная в корне: ство́рка, затво́р (не путать с «отвари́ть» картофель)."
  },
  {
    "id": "fipi9-119",
    "wordWithGap": "ст_рать",
    "fullWord": "стирать",
    "parenthetical": "с доски",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -ТИР-/-ТЕР-: перед суффиксом -А- пишется буква И."
  },
  {
    "id": "fipi9-120",
    "wordWithGap": "объед_нение",
    "fullWord": "объединение",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "единый",
    "rule": "Безударная проверяемая гласная в корне: еди́ный."
  }
];

const FIPI_PART_1: WordEntry[] = [
  {
    "id": "fipi9-121",
    "wordWithGap": "ист_на",
    "fullWord": "истина",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "subTopic": "dictionary",
    "rule": "Словарное слово. Вторая гласная И запоминается."
  },
  {
    "id": "fipi9-122",
    "wordWithGap": "упл_тнитель",
    "fullWord": "уплотнитель",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "плотный",
    "rule": "Безударная проверяемая гласная в корне: пло́тный."
  },
  {
    "id": "fipi9-123",
    "wordWithGap": "сл_гаемые",
    "fullWord": "слагаемые",
    "parenthetical": "успеха",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -ЛАГ-/-ЛОЖ-: перед Г (и перед -А-) пишется буква А."
  },
  {
    "id": "fipi9-124",
    "wordWithGap": "насл_ждение",
    "fullWord": "наслаждение",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "сладкий",
    "rule": "Безударная проверяемая гласная в корне: сла́дкий, усла́да."
  },
  {
    "id": "fipi9-125",
    "wordWithGap": "в_ртуозный",
    "fullWord": "виртуозный",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "subTopic": "dictionary",
    "rule": "Словарное слово (итал. virtuoso). Первая гласная И запоминается."
  },
  {
    "id": "fipi9-126",
    "wordWithGap": "разб_раться",
    "fullWord": "разбираться",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -БИР-/-БЕР-: перед суффиксом -А- пишется буква И."
  },
  {
    "id": "fipi9-127",
    "wordWithGap": "вр_дители",
    "fullWord": "вредители",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "вред",
    "rule": "Безударная проверяемая гласная в корне: вред."
  },
  {
    "id": "fipi9-128",
    "wordWithGap": "сн_мать",
    "fullWord": "снимать",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -НИМ-/-НЯ-: перед суффиксом -А- пишется сочетание -ИМ-."
  },
  {
    "id": "fipi9-129",
    "wordWithGap": "неисс_каемый",
    "fullWord": "неиссякаемый",
    "options": [
      "я",
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "иссякнуть",
    "rule": "Безударная проверяемая гласная в корне: исся́кнуть."
  },
  {
    "id": "fipi9-130",
    "wordWithGap": "задр_жавший",
    "fullWord": "задрожавший",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "дрожь",
    "rule": "Безударная проверяемая гласная в корне: дрожь."
  },
  {
    "id": "fipi9-131",
    "wordWithGap": "загром_здить",
    "fullWord": "загромоздить",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "громоздкий",
    "rule": "Безударная проверяемая гласная в корне: громо́здкий."
  },
  {
    "id": "fipi9-132",
    "wordWithGap": "увл_кательный",
    "fullWord": "увлекательный",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "увлечь",
    "rule": "Безударная проверяемая гласная в корне: увле́чь."
  },
  {
    "id": "fipi9-133",
    "wordWithGap": "побл_дневший",
    "fullWord": "побледневший",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "бледный",
    "rule": "Безударная проверяемая гласная в корне: бле́дный."
  },
  {
    "id": "fipi9-134",
    "wordWithGap": "изм_нить",
    "fullWord": "изменить",
    "parenthetical": "поведение",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "измена",
    "rule": "Безударная проверяемая гласная в корне: изме́на, сме́на."
  },
  {
    "id": "fipi9-135",
    "wordWithGap": "(не) прид_рёшься",
    "fullWord": "(не) придерёшься",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -ДИР-/-ДЕР-: без суффикса -А- после корня пишется Е."
  },
  {
    "id": "fipi9-136",
    "wordWithGap": "парад_ксальный",
    "fullWord": "парадоксальный",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "парадокс",
    "rule": "Безударная проверяемая гласная в корне: парадо́кс."
  },
  {
    "id": "fipi9-137",
    "wordWithGap": "предпол_жительно",
    "fullWord": "предположительно",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -ЛАГ-/-ЛОЖ-: перед Ж пишется буква О."
  },
  {
    "id": "fipi9-138",
    "wordWithGap": "вопл_щать",
    "fullWord": "воплощать",
    "parenthetical": "в жизнь",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "плоть",
    "rule": "Безударная проверяемая гласная в корне: плоть."
  },
  {
    "id": "fipi9-139",
    "wordWithGap": "усл_жнённый",
    "fullWord": "усложнённый",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "сложный",
    "rule": "Безударная проверяемая гласная в корне: сло́жный."
  },
  {
    "id": "fipi9-140",
    "wordWithGap": "осл_пив",
    "fullWord": "ослепив",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "слепит",
    "rule": "Безударная проверяемая гласная в корне: сле́пит, слеп."
  },
  {
    "id": "fipi9-141",
    "wordWithGap": "пл_нительный",
    "fullWord": "пленительный",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "плен",
    "rule": "Безударная проверяемая гласная в корне: плен."
  },
  {
    "id": "fipi9-142",
    "wordWithGap": "од_чать",
    "fullWord": "одичать",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "дикий",
    "rule": "Безударная проверяемая гласная в корне: ди́кий."
  },
  {
    "id": "fipi9-143",
    "wordWithGap": "зам_чание",
    "fullWord": "замечание",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "заметить",
    "rule": "Безударная проверяемая гласная в корне: заме́тить."
  },
  {
    "id": "fipi9-144",
    "wordWithGap": "мат_риал",
    "fullWord": "материал",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "материя",
    "rule": "Безударная проверяемая гласная в корне: мате́рия (словарное слово)."
  },
  {
    "id": "fipi9-145",
    "wordWithGap": "экз_менатор",
    "fullWord": "экзаменатор",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "экзамен",
    "rule": "Безударная проверяемая гласная в корне: экза́мен."
  },
  {
    "id": "fipi9-146",
    "wordWithGap": "пол_скать",
    "fullWord": "поласкать",
    "parenthetical": "кошку",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "ласка",
    "rule": "Безударная проверяемая гласная в корне: ла́ска (не путать с «полоска́ть» бельё)."
  },
  {
    "id": "fipi9-147",
    "wordWithGap": "р_стительность",
    "fullWord": "растительность",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -РАСТ-/-РАЩ-/-РОС-: перед СТ пишется буква А."
  },
  {
    "id": "fipi9-148",
    "wordWithGap": "иск_жать",
    "fullWord": "искажать",
    "parenthetical": "смысл",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "subTopic": "dictionary",
    "rule": "Словарное слово. Безударная гласная А в корне -исказ-/-искаж- запоминается."
  },
  {
    "id": "fipi9-149",
    "wordWithGap": "др_жать",
    "fullWord": "дрожать",
    "parenthetical": "от холода",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "дрожь",
    "rule": "Безударная проверяемая гласная в корне: дрожь."
  },
  {
    "id": "fipi9-150",
    "wordWithGap": "энц_клопедия",
    "fullWord": "энциклопедия",
    "options": [
      "и",
      "ы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "subTopic": "dictionary",
    "rule": "Словарное слово (греч. enkyklios paideia). Гласная И запоминается."
  },
  {
    "id": "fipi9-151",
    "wordWithGap": "ц_линдр",
    "fullWord": "цилиндр",
    "options": [
      "и",
      "ы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "После Ц в корне слова пишется И (кроме слов-исключений)."
  },
  {
    "id": "fipi9-152",
    "wordWithGap": "ц_ганский",
    "fullWord": "цыганский",
    "options": [
      "ы",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Слово-исключение на ЦЫ- («цыган, цыплёнок, на цыпочках, цыц»)."
  },
  {
    "id": "fipi9-153",
    "wordWithGap": "р_форма",
    "fullWord": "реформа",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "subTopic": "dictionary",
    "rule": "Словарное слово (лат. reformatio). Первая гласная Е запоминается."
  },
  {
    "id": "fipi9-154",
    "wordWithGap": "анн_тация",
    "fullWord": "аннотация",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "subTopic": "dictionary",
    "rule": "Словарное слово (лат. annotatio). Безударная гласная О запоминается."
  },
  {
    "id": "fipi9-155",
    "wordWithGap": "тв_рить",
    "fullWord": "творить",
    "parenthetical": "добро",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -ТВАР-/-ТВОР-: в безударной позиции пишется О (исключения: утварь)."
  },
  {
    "id": "fipi9-156",
    "wordWithGap": "упр_кать",
    "fullWord": "упрекать",
    "parenthetical": "в скупости",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "упрёк",
    "rule": "Безударная проверяемая гласная в корне: упрёк (Е/Ё)."
  },
  {
    "id": "fipi9-157",
    "wordWithGap": "прот_реть",
    "fullWord": "протереть",
    "parenthetical": "окно",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -ТИР-/-ТЕР-: без суффикса -А- после корня пишется буква Е."
  },
  {
    "id": "fipi9-158",
    "wordWithGap": "зал_зать",
    "fullWord": "залезать",
    "parenthetical": "на дерево",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "лезет",
    "rule": "Безударная проверяемая гласная в корне: ле́зет (не путать с «зализа́ть» от «ли́жет»)."
  },
  {
    "id": "fipi9-159",
    "wordWithGap": "зан_маться",
    "fullWord": "заниматься",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -НИМ-/-НЯ-: перед суффиксом -А- пишется сочетание -ИМ-."
  },
  {
    "id": "fipi9-160",
    "wordWithGap": "ч_стоплотный",
    "fullWord": "чистоплотный",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "чистый",
    "rule": "Безударная проверяемая гласная в корне: чи́стый (не путать с «часто́тный» от «ча́стый»)."
  },
  {
    "id": "fipi9-161",
    "wordWithGap": "г_роизм",
    "fullWord": "героизм",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "герой",
    "rule": "Безударная проверяемая гласная в корне: геро́й."
  },
  {
    "id": "fipi9-162",
    "wordWithGap": "зап_вал",
    "fullWord": "запивал",
    "parenthetical": "водой",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "пить",
    "rule": "Безударная проверяемая гласная в корне: пить, пи́ть (не путать с «запева́л» от «петь»)."
  },
  {
    "id": "fipi9-163",
    "wordWithGap": "л_бединый",
    "fullWord": "лебединый",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "лебедь",
    "rule": "Безударная проверяемая гласная в корне: ле́бедь."
  },
  {
    "id": "fipi9-164",
    "wordWithGap": "ув_дание",
    "fullWord": "увядание",
    "parenthetical": "цветов",
    "options": [
      "я",
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "вянуть",
    "rule": "Безударная проверяемая гласная в корне: вя́нуть (не путать с «увида́ть» от «ви́деть»)."
  },
  {
    "id": "fipi9-165",
    "wordWithGap": "об_зательно",
    "fullWord": "обязательно",
    "options": [
      "я",
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "обязан",
    "rule": "Безударная проверяемая гласная в корне: обя́зан."
  },
  {
    "id": "fipi9-166",
    "wordWithGap": "ед_номышленник",
    "fullWord": "единомышленник",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "единый",
    "rule": "Безударная проверяемая гласная в корне: еди́ный."
  },
  {
    "id": "fipi9-167",
    "wordWithGap": "пот_рять",
    "fullWord": "потерять",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "потеря",
    "rule": "Безударная проверяемая гласная в корне: поте́ря."
  },
  {
    "id": "fipi9-168",
    "wordWithGap": "исп_лнение",
    "fullWord": "исполнение",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "исполнить",
    "rule": "Безударная проверяемая гласная в корне: испо́лнить, по́лный."
  },
  {
    "id": "fipi9-169",
    "wordWithGap": "прекл_нение",
    "fullWord": "преклонение",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -КЛАН-/-КЛОН-: в безударной позиции пишется буква О."
  },
  {
    "id": "fipi9-170",
    "wordWithGap": "выв_дение",
    "fullWord": "выведение",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "вывел",
    "rule": "Безударная проверяемая гласная в корне: вы́вел."
  },
  {
    "id": "fipi9-171",
    "wordWithGap": "подск_чить",
    "fullWord": "подскочить",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -СКАК-/-СКОЧ-: перед Ч в безударном положении пишется буква О."
  },
  {
    "id": "fipi9-172",
    "wordWithGap": "иск_са",
    "fullWord": "искоса",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "косо",
    "rule": "Безударная проверяемая гласная в корне: ко́со."
  },
  {
    "id": "fipi9-173",
    "wordWithGap": "выр_сти",
    "fullWord": "вырасти",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -РАСТ-/-РАЩ-/-РОС-: перед СТ пишется буква А."
  },
  {
    "id": "fipi9-174",
    "wordWithGap": "экон_мичный",
    "fullWord": "экономичный",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "экономика",
    "rule": "Безударная проверяемая гласная в корне: эконо́мика."
  },
  {
    "id": "fipi9-175",
    "wordWithGap": "изл_гать",
    "fullWord": "излагать",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -ЛАГ-/-ЛОЖ-: перед Г (и перед суффиксом -А-) пишется А."
  },
  {
    "id": "fipi9-176",
    "wordWithGap": "вд_леке",
    "fullWord": "вдалеке",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "даль",
    "rule": "Безударная проверяемая гласная в корне: даль, да́льний."
  },
  {
    "id": "fipi9-177",
    "wordWithGap": "напр_мик",
    "fullWord": "напрямик",
    "options": [
      "я",
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "прямо",
    "rule": "Безударная проверяемая гласная в корне: пря́мо."
  },
  {
    "id": "fipi9-178",
    "wordWithGap": "разув_рять",
    "fullWord": "разуверять",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "вера",
    "rule": "Безударная проверяемая гласная в корне: ве́ра."
  },
  {
    "id": "fipi9-179",
    "wordWithGap": "бюлл_тень",
    "fullWord": "бюллетень",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "subTopic": "dictionary",
    "rule": "Словарное слово (фр. bulletin). Безударная гласная Е запоминается."
  },
  {
    "id": "fipi9-180",
    "wordWithGap": "выч_тать",
    "fullWord": "вычитать",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -ЧИТ-/-ЧЕТ-: перед суффиксом -А- пишется буква И."
  },
  {
    "id": "fipi9-181",
    "wordWithGap": "покл_ниться",
    "fullWord": "поклониться",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -КЛАН-/-КЛОН-: в безударной позиции пишется буква О."
  },
  {
    "id": "fipi9-182",
    "wordWithGap": "ум_лять",
    "fullWord": "умолять",
    "parenthetical": "о помощи",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "молит",
    "rule": "Безударная проверяемая гласная в корне: мо́лит (не путать с «умаля́ть» достоинства от «ма́лый»)."
  },
  {
    "id": "fipi9-183",
    "wordWithGap": "неосп_римый",
    "fullWord": "неоспоримый",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "спор",
    "rule": "Безударная проверяемая гласная в корне: спор, спо́рить."
  },
  {
    "id": "fipi9-184",
    "wordWithGap": "ин_ем",
    "fullWord": "инеем",
    "parenthetical": "покрытый",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "subTopic": "dictionary",
    "rule": "Словарное слово «иней». Безударная гласная Е запоминается."
  },
  {
    "id": "fipi9-185",
    "wordWithGap": "л_петать",
    "fullWord": "лепетать",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "лепет",
    "rule": "Безударная проверяемая гласная в корне: ле́пет."
  },
  {
    "id": "fipi9-186",
    "wordWithGap": "подр_сти",
    "fullWord": "подрасти",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -РАСТ-/-РАЩ-/-РОС-: перед СТ пишется буква А."
  },
  {
    "id": "fipi9-187",
    "wordWithGap": "обог_титься",
    "fullWord": "обогатиться",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "subTopic": "dictionary",
    "rule": "Непроверяемая гласная А в корне словарного слова «бога́тый»."
  },
  {
    "id": "fipi9-188",
    "wordWithGap": "ан_лизировать",
    "fullWord": "анализировать",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "анализ",
    "rule": "Безударная проверяемая гласная в корне: ана́лиз."
  },
  {
    "id": "fipi9-189",
    "wordWithGap": "осн_стить",
    "fullWord": "оснастить",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "снасть",
    "rule": "Безударная проверяемая гласная в корне: снасть."
  },
  {
    "id": "fipi9-190",
    "wordWithGap": "н_велла",
    "fullWord": "новелла",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "subTopic": "dictionary",
    "rule": "Словарное слово (итал. novella). Безударная гласная О запоминается."
  },
  {
    "id": "fipi9-191",
    "wordWithGap": "забл_ставший",
    "fullWord": "заблиставший",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -БЛЕСТ-/-БЛИСТ-: перед суффиксом -А- пишется буква И."
  },
  {
    "id": "fipi9-192",
    "wordWithGap": "выч_тание",
    "fullWord": "вычитание",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -ЧИТ-/-ЧЕТ-: перед суффиксом -А- пишется буква И."
  },
  {
    "id": "fipi9-193",
    "wordWithGap": "оп_раться",
    "fullWord": "опираться",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -ПИР-/-ПЕР-: перед суффиксом -А- пишется буква И."
  },
  {
    "id": "fipi9-194",
    "wordWithGap": "про_вляющийся",
    "fullWord": "проявляющийся",
    "options": [
      "я",
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "явь",
    "rule": "Безударная проверяемая гласная в корне: явь, проя́вит."
  },
  {
    "id": "fipi9-195",
    "wordWithGap": "взгл_нуть",
    "fullWord": "взглянуть",
    "options": [
      "я",
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "взгляд",
    "rule": "Безударная проверяемая гласная в корне: взгляд."
  },
  {
    "id": "fipi9-196",
    "wordWithGap": "благосл_вить",
    "fullWord": "благословить",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "слово",
    "rule": "Безударная проверяемая гласная в корне: сло́во (благое слово)."
  },
  {
    "id": "fipi9-197",
    "wordWithGap": "застр_ховаться",
    "fullWord": "застраховаться",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "страх",
    "rule": "Безударная проверяемая гласная в корне: страх, страхо́вка."
  },
  {
    "id": "fipi9-198",
    "wordWithGap": "ср_внение",
    "fullWord": "сравнение",
    "parenthetical": "данных",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -РАВН-/-РОВН-: слово «сравнение» (сопоставление) пишется с буквой А."
  },
  {
    "id": "fipi9-199",
    "wordWithGap": "уд_вительно",
    "fullWord": "удивительно",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "диво",
    "rule": "Безударная проверяемая гласная в корне: ди́во."
  },
  {
    "id": "fipi9-200",
    "wordWithGap": "нач_нающий",
    "fullWord": "начинающий",
    "options": [
      "и",
      "а",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -ЧИН-/-ЧА-: перед суффиксом -А- пишется -ИН-."
  },
  {
    "id": "fipi9-201",
    "wordWithGap": "сг_рать",
    "fullWord": "сгорать",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -ГАР-/-ГОР-: в безударной позиции пишется буква О."
  },
  {
    "id": "fipi9-202",
    "wordWithGap": "возр_стной",
    "fullWord": "возрастной",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -РАСТ-/-РАЩ-/-РОС-: перед СТ пишется буква А."
  },
  {
    "id": "fipi9-203",
    "wordWithGap": "благоч_стивый",
    "fullWord": "благочестивый",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "честь",
    "rule": "Безударная проверяемая гласная в корне: честь."
  },
  {
    "id": "fipi9-204",
    "wordWithGap": "разг_релся",
    "fullWord": "разгорелся",
    "parenthetical": "спор",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -ГАР-/-ГОР-: в безударной позиции пишется буква О."
  },
  {
    "id": "fipi9-205",
    "wordWithGap": "сокр_венные",
    "fullWord": "сокровенные",
    "parenthetical": "мечты",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "subTopic": "dictionary",
    "rule": "Словарное слово. Гласная О запоминается."
  },
  {
    "id": "fipi9-206",
    "wordWithGap": "затв_рить",
    "fullWord": "затворить",
    "parenthetical": "окно",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "затвор",
    "rule": "Безударная проверяемая гласная в корне: затво́р, ство́рка."
  },
  {
    "id": "fipi9-207",
    "wordWithGap": "осв_щение",
    "fullWord": "освещение",
    "parenthetical": "яркое",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "свет",
    "rule": "Безударная проверяемая гласная в корне: свет (не путать с «освяще́ние»)."
  },
  {
    "id": "fipi9-208",
    "wordWithGap": "зам_реть",
    "fullWord": "замереть",
    "parenthetical": "от восторга",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -МИР-/-МЕР-: без суффикса -А- после корня пишется буква Е."
  },
  {
    "id": "fipi9-209",
    "wordWithGap": "прим_рить",
    "fullWord": "примирить",
    "parenthetical": "друзей",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "мир",
    "rule": "Безударная проверяемая гласная в корне: мир."
  },
  {
    "id": "fipi9-210",
    "wordWithGap": "отск_чить",
    "fullWord": "отскочить",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -СКАК-/-СКОЧ-: перед Ч в безударном положении пишется О."
  },
  {
    "id": "fipi9-211",
    "wordWithGap": "(на) з_ре",
    "fullWord": "(на) заре",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -ЗАР-/-ЗОР-: в безударной позиции пишется буква А."
  },
  {
    "id": "fipi9-212",
    "wordWithGap": "сж_г",
    "fullWord": "сжёг",
    "parenthetical": "дотла",
    "options": [
      "ё",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "жечь",
    "rule": "В корне глагола прошедшего времени «сжёг» после шипящего под ударением пишется Ё (можно подобрать однокоренное с Е: жечь)."
  },
  {
    "id": "fipi9-213",
    "wordWithGap": "трущ_ба",
    "fullWord": "трущоба",
    "options": [
      "о",
      "ё"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "После шипящих под ударением в корнях имен существительных иноязычного или затемнённого происхождения без чередования с Е пишется О («трущоба»)."
  },
  {
    "id": "fipi9-214",
    "wordWithGap": "пощ_чина",
    "fullWord": "пощёчина",
    "options": [
      "ё",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "щека",
    "rule": "В корне слова «пощёчина» после шипящего под ударением пишется Ё (проверочное слово — «щека», чередование Е/Ё)."
  },
  {
    "id": "fipi9-215",
    "wordWithGap": "проч_тать",
    "fullWord": "прочитать",
    "parenthetical": "книгу",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -ЧИТ-/-ЧЕТ-: в слове «прочитать» пишется И (отличать от «прочесть», хотя -а- за корнем исторически даёт -ит-)."
  },
  {
    "id": "fipi9-216",
    "wordWithGap": "ч_стота",
    "fullWord": "чистота",
    "parenthetical": "помещения",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "чистый",
    "rule": "Безударная проверяемая гласная в корне: чи́стый (не путать с «частота́» от «ча́стый»)."
  },
  {
    "id": "fipi9-217",
    "wordWithGap": "б_гровый",
    "fullWord": "багровый",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "subTopic": "dictionary",
    "rule": "Словарное слово. Безударная гласная А запоминается."
  },
  {
    "id": "fipi9-218",
    "wordWithGap": "бар_льеф",
    "fullWord": "барельеф",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "subTopic": "dictionary",
    "rule": "Словарное слово (фр. bas-relief). Гласная Е запоминается."
  },
  {
    "id": "fipi9-219",
    "wordWithGap": "обр_мление",
    "fullWord": "обрамление",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "рамка",
    "rule": "Безударная проверяемая гласная в корне: ра́мка, ра́ма."
  },
  {
    "id": "fipi9-220",
    "wordWithGap": "к_мпания",
    "fullWord": "кампания",
    "parenthetical": "предвыборная",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "subTopic": "dictionary",
    "rule": "Словарное слово «кампания» (совокупность мероприятий — в значении «поход, выборная кампания»; не путать с «компа́ния» — группа людей)."
  },
  {
    "id": "fipi9-221",
    "wordWithGap": "загром_ждать",
    "fullWord": "загромождать",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "громоздкий",
    "rule": "Безударная проверяемая гласная в корне: громо́здкий."
  },
  {
    "id": "fipi9-222",
    "wordWithGap": "т_мительный",
    "fullWord": "томительный",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "томится",
    "rule": "Безударная проверяемая гласная в корне: то́мится, исто́ма."
  },
  {
    "id": "fipi9-223",
    "wordWithGap": "ц_тата",
    "fullWord": "цитата",
    "options": [
      "и",
      "ы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "После Ц в корне слова пишется буква И (кроме исключений на цы-)."
  },
  {
    "id": "fipi9-224",
    "wordWithGap": "ц_ничный",
    "fullWord": "циничный",
    "parenthetical": "человек",
    "options": [
      "и",
      "ы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "После Ц в корне слова пишется буква И."
  },
  {
    "id": "fipi9-225",
    "wordWithGap": "ц_ркачи",
    "fullWord": "циркачи",
    "options": [
      "и",
      "ы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "После Ц в корне слова пишется буква И."
  },
  {
    "id": "fipi9-226",
    "wordWithGap": "л_рический",
    "fullWord": "лирический",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "лирика",
    "rule": "Безударная проверяемая гласная в корне: ли́рика."
  },
  {
    "id": "fipi9-227",
    "wordWithGap": "воскл_цание",
    "fullWord": "восклицание",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "воскликнуть",
    "rule": "Безударная проверяемая гласная в корне: воскли́кнуть."
  },
  {
    "id": "fipi9-228",
    "wordWithGap": "инж_нер",
    "fullWord": "инженер",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "subTopic": "dictionary",
    "rule": "Словарное слово (фр. ingénieur). Безударная гласная Е запоминается."
  },
  {
    "id": "fipi9-229",
    "wordWithGap": "с_нкционировать",
    "fullWord": "санкционировать",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "санкция",
    "rule": "Безударная проверяемая гласная в корне: са́нкция."
  },
  {
    "id": "fipi9-230",
    "wordWithGap": "пощ_дить",
    "fullWord": "пощадить",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "пощада",
    "rule": "Безударная проверяемая гласная в корне: поща́да."
  },
  {
    "id": "fipi9-231",
    "wordWithGap": "ак_демия",
    "fullWord": "академия",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "subTopic": "dictionary",
    "rule": "Словарное слово (греч. akademia). Безударная гласная А запоминается."
  },
  {
    "id": "fipi9-232",
    "wordWithGap": "гориз_нтальный",
    "fullWord": "горизонтальный",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "горизонт",
    "rule": "Безударная проверяемая гласная в корне: горизо́нт."
  },
  {
    "id": "fipi9-233",
    "wordWithGap": "фи_летовый",
    "fullWord": "фиолетовый",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "subTopic": "dictionary",
    "rule": "Словарное слово. Безударная гласная О запоминается."
  },
  {
    "id": "fipi9-234",
    "wordWithGap": "прир_щение",
    "fullWord": "приращение",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -РАСТ-/-РАЩ-/-РОС-: перед Щ пишется буква А."
  },
  {
    "id": "fipi9-235",
    "wordWithGap": "осл_плённый",
    "fullWord": "ослеплённый",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "слеп",
    "rule": "Безударная проверяемая гласная в корне: слеп, сле́пит."
  },
  {
    "id": "fipi9-236",
    "wordWithGap": "сув_ренитет",
    "fullWord": "суверенитет",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "subTopic": "dictionary",
    "rule": "Словарное слово (фр. souveraineté). Безударная гласная Е запоминается."
  },
  {
    "id": "fipi9-237",
    "wordWithGap": "в_щественные",
    "fullWord": "вещественные",
    "parenthetical": "доказательства",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "вещь",
    "rule": "Безударная проверяемая гласная в корне: вещь."
  },
  {
    "id": "fipi9-238",
    "wordWithGap": "разноскл_няемое",
    "fullWord": "разносклоняемое",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -КЛАН-/-КЛОН-: в безударной позиции пишется О."
  },
  {
    "id": "fipi9-239",
    "wordWithGap": "п_ртовый",
    "fullWord": "портовый",
    "parenthetical": "город",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "порт",
    "rule": "Безударная проверяемая гласная в корне: порт."
  },
  {
    "id": "fipi9-240",
    "wordWithGap": "г_роический",
    "fullWord": "героический",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "герой",
    "rule": "Безударная проверяемая гласная в корне: геро́й."
  }
];

const FIPI_PART_2: WordEntry[] = [
  {
    "id": "fipi9-241",
    "wordWithGap": "сл_паются",
    "fullWord": "слипаются",
    "parenthetical": "глаза",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "липкий",
    "rule": "Безударная проверяемая гласная в корне: ли́пкий, ли́пнут (не путать со «слепи́ть» — ле́пка)."
  },
  {
    "id": "fipi9-242",
    "wordWithGap": "ори_нтир",
    "fullWord": "ориентир",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "subTopic": "dictionary",
    "rule": "Словарное слово (нем. orientieren). Безударная гласная Е запоминается."
  },
  {
    "id": "fipi9-243",
    "wordWithGap": "словосоч_тание",
    "fullWord": "словосочетание",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -ЧИТ-/-ЧЕТ-: слово-исключение «сочетание» пишется с буквой Е."
  },
  {
    "id": "fipi9-244",
    "wordWithGap": "инт_ллект",
    "fullWord": "интеллект",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "subTopic": "dictionary",
    "rule": "Словарное слово (лат. intellectus). Безударная гласная Е запоминается."
  },
  {
    "id": "fipi9-245",
    "wordWithGap": "зам_рять",
    "fullWord": "замерять",
    "parenthetical": "длину",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "мерить",
    "rule": "Безударная проверяемая гласная в корне: ме́рить, ме́ра (не путать с «замира́ть»)."
  },
  {
    "id": "fipi9-246",
    "wordWithGap": "посв_щать",
    "fullWord": "посвящать",
    "parenthetical": "в тайну",
    "options": [
      "я",
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "свято",
    "rule": "Безударная проверяемая гласная в корне: свя́то, свя́тость (не путать с «освеща́ть» от «свет»)."
  },
  {
    "id": "fipi9-247",
    "wordWithGap": "потр_сение",
    "fullWord": "потрясение",
    "options": [
      "я",
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "тряска",
    "rule": "Безударная проверяемая гласная в корне: тря́ска, потря́с."
  },
  {
    "id": "fipi9-248",
    "wordWithGap": "к_сички",
    "fullWord": "косички",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "косы",
    "rule": "Безударная проверяемая гласная в корне: ко́сы."
  },
  {
    "id": "fipi9-249",
    "wordWithGap": "пл_вцы",
    "fullWord": "пловцы",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -ПЛАВ-/-ПЛОВ-: буква О пишется только в словах-исключениях «пловец, пловцы, пловчиха»."
  },
  {
    "id": "fipi9-250",
    "wordWithGap": "раск_чаться",
    "fullWord": "раскачаться",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "качка",
    "rule": "Безударная проверяемая гласная в корне: ка́чка."
  },
  {
    "id": "fipi9-251",
    "wordWithGap": "пром_кающий",
    "fullWord": "промокающий",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -МАК-/-МОК-: корень -мок- пишется со значением «впитывать, пропускать жидкость»."
  },
  {
    "id": "fipi9-252",
    "wordWithGap": "предл_жение",
    "fullWord": "предложение",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -ЛАГ-/-ЛОЖ-: перед Ж пишется буква О."
  },
  {
    "id": "fipi9-253",
    "wordWithGap": "параш_т",
    "fullWord": "парашют",
    "options": [
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Слово-исключение: в заимствованных словах «парашют, жюри, брошюра» после шипящего пишется буква Ю."
  },
  {
    "id": "fipi9-254",
    "wordWithGap": "ж_ри",
    "fullWord": "жюри",
    "parenthetical": "члены",
    "options": [
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Слово-исключение: в заимствованных словах «жюри, брошюра, парашют» после шипящего пишется буква Ю."
  },
  {
    "id": "fipi9-255",
    "wordWithGap": "разб_гатеть",
    "fullWord": "разбогатеть",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "subTopic": "dictionary",
    "rule": "Словарное слово (корень -богат-). Безударная гласная О запоминается."
  },
  {
    "id": "fipi9-256",
    "wordWithGap": "провозгл_шать",
    "fullWord": "провозглашать",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "глас",
    "rule": "Безударная проверяемая гласная в корне: глас, огла́ска."
  },
  {
    "id": "fipi9-257",
    "wordWithGap": "ош_ломлённый",
    "fullWord": "ошеломлённый",
    "options": [
      "е",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "subTopic": "dictionary",
    "rule": "Словарное слово. Гласная Е после Ш запоминается."
  },
  {
    "id": "fipi9-258",
    "wordWithGap": "зап_вать",
    "fullWord": "запивать",
    "parenthetical": "водой",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "пить",
    "rule": "Безударная проверяемая гласная в корне: пить (не путать с «запева́ть» от «петь»)."
  },
  {
    "id": "fipi9-259",
    "wordWithGap": "усм_рённый",
    "fullWord": "усмирённый",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "смирный",
    "rule": "Безударная проверяемая гласная в корне: сми́рный, мир."
  },
  {
    "id": "fipi9-260",
    "wordWithGap": "поч_тать",
    "fullWord": "почитать",
    "parenthetical": "старших",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -ЧИТ-/-ЧЕТ-: в слове «почитать» (уважать) пишется И."
  },
  {
    "id": "fipi9-261",
    "wordWithGap": "з_ря",
    "fullWord": "заря",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -ЗАР-/-ЗОР-: в безударной позиции пишется буква А."
  },
  {
    "id": "fipi9-262",
    "wordWithGap": "в_льнолюбивый",
    "fullWord": "вольнолюбивый",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "воля",
    "rule": "Безударная проверяемая гласная в корне: во́ля, во́льный."
  },
  {
    "id": "fipi9-263",
    "wordWithGap": "ср_внять",
    "fullWord": "сравнять",
    "parenthetical": "счёт",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -РАВН-/-РОВН-: слово «сравнять» (сделать равным) пишется с буквой А."
  },
  {
    "id": "fipi9-264",
    "wordWithGap": "пок_ряющий",
    "fullWord": "покоряющий",
    "parenthetical": "горы",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "покорный",
    "rule": "Безударная проверяемая гласная в корне: поко́рный (словарное «покорить»)."
  },
  {
    "id": "fipi9-265",
    "wordWithGap": "асф_льтировать",
    "fullWord": "асфальтировать",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "асфальт",
    "rule": "Безударная проверяемая гласная в корне: асфа́льт."
  },
  {
    "id": "fipi9-266",
    "wordWithGap": "сокр_щение",
    "fullWord": "сокращение",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "краткий",
    "rule": "Безударная проверяемая гласная в корне: кра́ткий."
  },
  {
    "id": "fipi9-267",
    "wordWithGap": "выр_щенные",
    "fullWord": "выращенные",
    "parenthetical": "цветы",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -РАСТ-/-РАЩ-/-РОС-: перед Щ пишется буква А."
  },
  {
    "id": "fipi9-268",
    "wordWithGap": "нак_лить",
    "fullWord": "накалить",
    "parenthetical": "утюг",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "накал",
    "rule": "Безударная проверяемая гласная в корне: нака́л."
  },
  {
    "id": "fipi9-269",
    "wordWithGap": "б_лкон",
    "fullWord": "балкон",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "subTopic": "dictionary",
    "rule": "Словарное слово. Безударная гласная А запоминается."
  },
  {
    "id": "fipi9-270",
    "wordWithGap": "воспом_нание",
    "fullWord": "воспоминание",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -МИН-/-МЯ-: перед суффиксом -А- пишется -ИН-."
  },
  {
    "id": "fipi9-271",
    "wordWithGap": "в_негрет",
    "fullWord": "винегрет",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "subTopic": "dictionary",
    "rule": "Словарное слово (фр. vinaigrette). Безударная гласная И запоминается."
  },
  {
    "id": "fipi9-272",
    "wordWithGap": "накл_ниться",
    "fullWord": "наклониться",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -КЛАН-/-КЛОН-: в безударной позиции пишется буква О."
  },
  {
    "id": "fipi9-273",
    "wordWithGap": "ст_рожил",
    "fullWord": "сторожил",
    "parenthetical": "сад",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "сторож",
    "rule": "Безударная проверяемая гласная в корне: сто́рож, сторо́жка (не путать с «старожи́л» — ста́рый)."
  },
  {
    "id": "fipi9-274",
    "wordWithGap": "п_риодически",
    "fullWord": "периодически",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "subTopic": "dictionary",
    "rule": "Словарное слово (греч. periodos). Безударная гласная Е запоминается."
  },
  {
    "id": "fipi9-275",
    "wordWithGap": "стр_ла",
    "fullWord": "стрела",
    "parenthetical": "летит",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "стрелы",
    "rule": "Безударная проверяемая гласная в корне: стре́лы."
  },
  {
    "id": "fipi9-276",
    "wordWithGap": "одр_хлевший",
    "fullWord": "одряхлевший",
    "options": [
      "я",
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "дряхлый",
    "rule": "Безударная проверяемая гласная в корне: дря́хлый."
  },
  {
    "id": "fipi9-277",
    "wordWithGap": "ув_дает",
    "fullWord": "увядает",
    "parenthetical": "цветок",
    "options": [
      "я",
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "вянуть",
    "rule": "Безударная проверяемая гласная в корне: вя́нет (не путать с «увида́ет»)."
  },
  {
    "id": "fipi9-278",
    "wordWithGap": "дин_мический",
    "fullWord": "динамический",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "динамика",
    "rule": "Безударная проверяемая гласная в корне: дина́мика."
  },
  {
    "id": "fipi9-279",
    "wordWithGap": "раск_лённый",
    "fullWord": "раскалённый",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "накал",
    "rule": "Безударная проверяемая гласная в корне: нака́л."
  },
  {
    "id": "fipi9-280",
    "wordWithGap": "сообр_зить",
    "fullWord": "сообразить",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "subTopic": "dictionary",
    "rule": "Словарное слово. Безударная гласная А запоминается."
  },
  {
    "id": "fipi9-281",
    "wordWithGap": "пол_скать",
    "fullWord": "полоскать",
    "parenthetical": "бельё",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "полощет",
    "rule": "Безударная проверяемая гласная в корне: поло́щет (не путать с «поласка́ть» кошку)."
  },
  {
    "id": "fipi9-282",
    "wordWithGap": "ок_тить",
    "fullWord": "окатить",
    "parenthetical": "водой из ведра",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "окатит",
    "rule": "Безударная проверяемая гласная в корне: ока́тит (не путать с «окоти́ться»)."
  },
  {
    "id": "fipi9-283",
    "wordWithGap": "предл_гать",
    "fullWord": "предлагать",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -ЛАГ-/-ЛОЖ-: перед Г (и перед суффиксом -А-) пишется буква А."
  },
  {
    "id": "fipi9-284",
    "wordWithGap": "бл_стательный",
    "fullWord": "блестательный",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -БЛЕСТ-/-БЛИСТ-: без суффикса -А- после корня пишется буква Е."
  },
  {
    "id": "fipi9-285",
    "wordWithGap": "м_тафора",
    "fullWord": "метафора",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "subTopic": "dictionary",
    "rule": "Словарное слово (греч. metaphora). Безударная гласная Е запоминается."
  },
  {
    "id": "fipi9-286",
    "wordWithGap": "в_ртеть",
    "fullWord": "вертеть",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "вертит",
    "rule": "Безударная проверяемая гласная в корне: ве́ртит."
  },
  {
    "id": "fipi9-287",
    "wordWithGap": "прив_заться",
    "fullWord": "привязаться",
    "options": [
      "я",
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "привязь",
    "rule": "Безударная проверяемая гласная в корне: при́вязь, вя́жет."
  },
  {
    "id": "fipi9-288",
    "wordWithGap": "сгор_ча",
    "fullWord": "сгоряча",
    "options": [
      "я",
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "горячий",
    "rule": "Безударная проверяемая гласная в корне: горя́чий (запомнить корень -горяч-)."
  },
  {
    "id": "fipi9-289",
    "wordWithGap": "эм_лированная",
    "fullWord": "эмалированная",
    "parenthetical": "посуда",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "эмаль",
    "rule": "Безударная проверяемая гласная в корне: эма́ль."
  },
  {
    "id": "fipi9-290",
    "wordWithGap": "ок_нчание",
    "fullWord": "окончание",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "checkWord": "окончить",
    "rule": "Безударная проверяемая гласная в корне: око́нчить."
  },
  {
    "id": "fipi9-291",
    "wordWithGap": "тр_ллейбусный",
    "fullWord": "троллейбусный",
    "parenthetical": "парк",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "subTopic": "dictionary",
    "rule": "Словарное слово (англ. trolleybus). Безударная гласная О запоминается."
  },
  {
    "id": "fipi9-292",
    "wordWithGap": "возг_рание",
    "fullWord": "возгорание",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 9,
    "rule": "Чередование -ГАР-/-ГОР-: в безударной позиции пишется буква О."
  },
  {
    "id": "fipi10-001",
    "wordWithGap": "зав_южило",
    "fullWord": "завьюжило",
    "options": [
      "ь",
      "ъ"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ь пишется в корне (или перед окончанием) слова не после приставки перед буквами Е, Ё, Ю, Я, И (и в ряде заимствованных слов перед О: бульон)."
  },
  {
    "id": "fipi10-002",
    "wordWithGap": "фамил_ярный",
    "fullWord": "фамильярный",
    "options": [
      "ь",
      "ъ"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ь пишется в корне (или перед окончанием) слова не после приставки перед буквами Е, Ё, Ю, Я, И (и в ряде заимствованных слов перед О: бульон)."
  },
  {
    "id": "fipi10-003",
    "wordWithGap": "гнездов_е",
    "fullWord": "гнездовье",
    "options": [
      "ь",
      "ъ"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ь пишется в корне (или перед окончанием) слова не после приставки перед буквами Е, Ё, Ю, Я, И (и в ряде заимствованных слов перед О: бульон)."
  },
  {
    "id": "fipi10-004",
    "wordWithGap": "пр_добрый",
    "fullWord": "предобрый",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРЕ- в значении «очень» (очень добрый)."
  },
  {
    "id": "fipi10-005",
    "wordWithGap": "гостепр_имный",
    "fullWord": "гостеприимный",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Историческая приставка ПРИ- (гостеприимный — радушно принимающий гостей; не путать с приставкой ПРЕ-)."
  },
  {
    "id": "fipi10-006",
    "wordWithGap": "правопр_емник",
    "fullWord": "правопреемник",
    "options": [
      "е",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-007",
    "wordWithGap": "бе_срочный",
    "fullWord": "бессрочный",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-008",
    "wordWithGap": "и_черченный",
    "fullWord": "исчерченный",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-009",
    "wordWithGap": "ра_пущенный",
    "fullWord": "распущенный",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-010",
    "wordWithGap": "вз_скание",
    "fullWord": "взыскание",
    "options": [
      "ы",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После русской приставки, оканчивающейся на СОГЛАСНУЮ (кроме меж- и сверх-), начальная гласная И корня переходит в Ы (исключение: взимать)."
  },
  {
    "id": "fipi10-011",
    "wordWithGap": "без_нтересный",
    "fullWord": "безынтересный",
    "options": [
      "ы",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После русской приставки, оканчивающейся на СОГЛАСНУЮ (кроме меж- и сверх-), начальная гласная И корня переходит в Ы (исключение: взимать)."
  },
  {
    "id": "fipi10-012",
    "wordWithGap": "н_дломить",
    "fullWord": "надломить",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-013",
    "wordWithGap": "поз_бросил",
    "fullWord": "позабросил",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-014",
    "wordWithGap": "з_ночевать",
    "fullWord": "заночевать",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-015",
    "wordWithGap": "р_зобщённо",
    "fullWord": "разобщённо",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Приставка РАЗ- (РАС-) / РОЗ- (РОС-): без ударения пишется А, под ударением — О."
  },
  {
    "id": "fipi10-016",
    "wordWithGap": "н_дпочечник",
    "fullWord": "надпочечник",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-017",
    "wordWithGap": "пр_верка",
    "fullWord": "проверка",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка ПРО- (прообраз, проверка): пишется буква О."
  },
  {
    "id": "fipi10-018",
    "wordWithGap": "пре_пусковой",
    "fullWord": "предпусковой",
    "options": [
      "д",
      "т"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка на согласную (над-, под-, пред-): на письме всегда сохраняется буква Д."
  },
  {
    "id": "fipi10-019",
    "wordWithGap": "по_твердить",
    "fullWord": "подтвердить",
    "options": [
      "д",
      "т"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка на согласную (над-, под-, пред-): на письме всегда сохраняется буква Д."
  },
  {
    "id": "fipi10-020",
    "wordWithGap": "о_душина",
    "fullWord": "отдушина",
    "options": [
      "т",
      "д"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка ОТ- (или об-/от-): на письме всегда сохраняется буква Т."
  },
  {
    "id": "fipi10-021",
    "wordWithGap": "пр_землиться",
    "fullWord": "приземлиться",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- со значением приближения к земле."
  },
  {
    "id": "fipi10-022",
    "wordWithGap": "пр_обретение",
    "fullWord": "приобретение",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Словарное слово с исторической приставкой ПРИ- (приобрести — получить в собственность)."
  },
  {
    "id": "fipi10-023",
    "wordWithGap": "пр_открывшийся",
    "fullWord": "приоткрывшийся",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- со значением неполноты действия (слегка открывшийся)."
  },
  {
    "id": "fipi10-024",
    "wordWithGap": "ра_мешать",
    "fullWord": "размешать",
    "options": [
      "з",
      "с"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед звонким согласным корня пишется буква З."
  },
  {
    "id": "fipi10-025",
    "wordWithGap": "бе_граничный",
    "fullWord": "безграничный",
    "options": [
      "з",
      "с"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед звонким согласным корня пишется буква З."
  },
  {
    "id": "fipi10-026",
    "wordWithGap": "и_портиться",
    "fullWord": "испортиться",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-027",
    "wordWithGap": "с_митировать",
    "fullWord": "сымитировать",
    "options": [
      "ы",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После русской приставки, оканчивающейся на СОГЛАСНУЮ (кроме меж- и сверх-), начальная гласная И корня переходит в Ы (исключение: взимать)."
  },
  {
    "id": "fipi10-028",
    "wordWithGap": "без_сходный",
    "fullWord": "безысходный",
    "options": [
      "ы",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После русской приставки, оканчивающейся на СОГЛАСНУЮ (кроме меж- и сверх-), начальная гласная И корня переходит в Ы (исключение: взимать)."
  },
  {
    "id": "fipi10-029",
    "wordWithGap": "под_грать",
    "fullWord": "подыграть",
    "options": [
      "ы",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После русской приставки, оканчивающейся на СОГЛАСНУЮ (кроме меж- и сверх-), начальная гласная И корня переходит в Ы (исключение: взимать)."
  },
  {
    "id": "fipi10-030",
    "wordWithGap": "ра_средоточивать",
    "fullWord": "рассредоточивать",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-031",
    "wordWithGap": "бе_перспективный",
    "fullWord": "бесперспективный",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-032",
    "wordWithGap": "и_томить",
    "fullWord": "истомить",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-033",
    "wordWithGap": "пр_волье",
    "fullWord": "приволье",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- (исторически связано с близостью к воле, простору; написание запоминается)."
  },
  {
    "id": "fipi10-034",
    "wordWithGap": "пр_мудрый",
    "fullWord": "премудрый",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРЕ- в значении «очень» (очень мудрый)."
  },
  {
    "id": "fipi10-035",
    "wordWithGap": "пр_бавление",
    "fullWord": "прибавление",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- в значении добавления, присоединения."
  },
  {
    "id": "fipi10-036",
    "wordWithGap": "по_стёжка",
    "fullWord": "подстёжка",
    "options": [
      "д",
      "т"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка на согласную (над-, под-, пред-): на письме всегда сохраняется буква Д."
  },
  {
    "id": "fipi10-037",
    "wordWithGap": "на_кусить",
    "fullWord": "надкусить",
    "options": [
      "д",
      "т"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка на согласную (над-, под-, пред-): на письме всегда сохраняется буква Д."
  },
  {
    "id": "fipi10-038",
    "wordWithGap": "пре_шествовать",
    "fullWord": "предшествовать",
    "options": [
      "д",
      "т"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка на согласную (над-, под-, пред-): на письме всегда сохраняется буква Д."
  },
  {
    "id": "fipi10-039",
    "wordWithGap": "пост_ндустриальный",
    "fullWord": "постиндустриальный",
    "options": [
      "и",
      "ы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После иноязычных приставок (дез-, контр-, пост-, суб-, супер-, транс-) буква И в корне сохраняется."
  },
  {
    "id": "fipi10-040",
    "wordWithGap": "от_скать",
    "fullWord": "отыскать",
    "options": [
      "ы",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После русской приставки, оканчивающейся на СОГЛАСНУЮ (кроме меж- и сверх-), начальная гласная И корня переходит в Ы (исключение: взимать)."
  },
  {
    "id": "fipi10-041",
    "wordWithGap": "сверх_зысканный",
    "fullWord": "сверхизысканный",
    "options": [
      "и",
      "ы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После приставок МЕЖ- и СВЕРХ- буква И в корне сохраняется и не меняется на Ы."
  },
  {
    "id": "fipi10-042",
    "wordWithGap": "вз_ерошить",
    "fullWord": "взъерошить",
    "options": [
      "ъ",
      "ь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ъ пишется после приставки (или первой части сложных слов двух-/трёх-) на согласную перед буквами Е, Ё, Ю, Я."
  },
  {
    "id": "fipi10-043",
    "wordWithGap": "порт_ера",
    "fullWord": "портьера",
    "options": [
      "ь",
      "ъ"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ь пишется в корне (или перед окончанием) слова не после приставки перед буквами Е, Ё, Ю, Я, И (и в ряде заимствованных слов перед О: бульон)."
  },
  {
    "id": "fipi10-044",
    "wordWithGap": "с_естной",
    "fullWord": "съестной",
    "options": [
      "ъ",
      "ь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ъ пишется после приставки (или первой части сложных слов двух-/трёх-) на согласную перед буквами Е, Ё, Ю, Я."
  },
  {
    "id": "fipi10-045",
    "wordWithGap": "под_брать",
    "fullWord": "подобрать",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-046",
    "wordWithGap": "нез_вершённая",
    "fullWord": "незавершённая",
    "parenthetical": "работа",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-047",
    "wordWithGap": "п_немногу",
    "fullWord": "понемногу",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-048",
    "wordWithGap": "в_юнок",
    "fullWord": "вьюнок",
    "options": [
      "ь",
      "ъ"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ь пишется в корне (или перед окончанием) слова не после приставки перед буквами Е, Ё, Ю, Я, И (и в ряде заимствованных слов перед О: бульон)."
  },
  {
    "id": "fipi10-049",
    "wordWithGap": "меж_ярусный",
    "fullWord": "межъярусный",
    "options": [
      "ъ",
      "ь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ъ пишется после приставки (или первой части сложных слов двух-/трёх-) на согласную перед буквами Е, Ё, Ю, Я."
  },
  {
    "id": "fipi10-050",
    "wordWithGap": "пр_брежный",
    "fullWord": "прибрежный",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- в значении близости (расположенный около берега)."
  },
  {
    "id": "fipi10-051",
    "wordWithGap": "пр_терпеться",
    "fullWord": "притерпеться",
    "parenthetical": "к боли",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- в значении привыкания."
  },
  {
    "id": "fipi10-052",
    "wordWithGap": "пр_уныть",
    "fullWord": "приуныть",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- в значении неполноты действия (слегка уныть)."
  },
  {
    "id": "fipi10-053",
    "wordWithGap": "бе_компромиссный",
    "fullWord": "бескомпромиссный",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-054",
    "wordWithGap": "во_росший",
    "fullWord": "возросший",
    "options": [
      "з",
      "с"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед звонким согласным корня пишется буква З."
  },
  {
    "id": "fipi10-055",
    "wordWithGap": "не_держанный",
    "fullWord": "несдержанный",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка С- (в том числе после приставки НЕ-: несдержанный, несдобровать, несговорчивый): пишется С независимо от звонкости/глухости следующего согласного."
  },
  {
    "id": "fipi10-056",
    "wordWithGap": "пре_писание",
    "fullWord": "предписание",
    "options": [
      "д",
      "т"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка на согласную (над-, под-, пред-): на письме всегда сохраняется буква Д."
  },
  {
    "id": "fipi10-057",
    "wordWithGap": "по_править",
    "fullWord": "подправить",
    "options": [
      "д",
      "т"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка на согласную (над-, под-, пред-): на письме всегда сохраняется буква Д."
  },
  {
    "id": "fipi10-058",
    "wordWithGap": "н_бросок",
    "fullWord": "набросок",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-059",
    "wordWithGap": "с_трудник",
    "fullWord": "сотрудник",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-060",
    "wordWithGap": "р_зыскать",
    "fullWord": "разыскать",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Приставка РАЗ- (РАС-) / РОЗ- (РОС-): без ударения пишется А, под ударением — О."
  },
  {
    "id": "fipi10-061",
    "wordWithGap": "ра_ширить",
    "fullWord": "расширить",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-062",
    "wordWithGap": "не_держанность",
    "fullWord": "несдержанность",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка С- (в том числе после приставки НЕ-: несдержанный, несдобровать, несговорчивый): пишется С независимо от звонкости/глухости следующего согласного."
  },
  {
    "id": "fipi10-063",
    "wordWithGap": "и_черпать",
    "fullWord": "исчерпать",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-064",
    "wordWithGap": "пр_своить",
    "fullWord": "присвоить",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- в значении приближения, присоединения к себе (сделать своим)."
  },
  {
    "id": "fipi10-065",
    "wordWithGap": "пр_градить",
    "fullWord": "преградить",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРЕ- в значении, близком к «пере-» (перегородить путь)."
  },
  {
    "id": "fipi10-066",
    "wordWithGap": "об_ём",
    "fullWord": "объём",
    "options": [
      "ъ",
      "ь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ъ пишется после приставки (или первой части сложных слов двух-/трёх-) на согласную перед буквами Е, Ё, Ю, Я."
  },
  {
    "id": "fipi10-067",
    "wordWithGap": "в_ётся",
    "fullWord": "вьётся",
    "options": [
      "ь",
      "ъ"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ь пишется в корне (или перед окончанием) слова не после приставки перед буквами Е, Ё, Ю, Я, И (и в ряде заимствованных слов перед О: бульон)."
  },
  {
    "id": "fipi10-068",
    "wordWithGap": "пред_дущий",
    "fullWord": "предыдущий",
    "options": [
      "ы",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После русской приставки, оканчивающейся на СОГЛАСНУЮ (кроме меж- и сверх-), начальная гласная И корня переходит в Ы (исключение: взимать)."
  }
];

const FIPI_PART_3: WordEntry[] = [
  {
    "id": "fipi10-069",
    "wordWithGap": "из_скания",
    "fullWord": "изыскания",
    "options": [
      "ы",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После русской приставки, оканчивающейся на СОГЛАСНУЮ (кроме меж- и сверх-), начальная гласная И корня переходит в Ы (исключение: взимать)."
  },
  {
    "id": "fipi10-070",
    "wordWithGap": "п_дпустить",
    "fullWord": "подпустить",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-071",
    "wordWithGap": "не_хватный",
    "fullWord": "неохватный",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-072",
    "wordWithGap": "в_зместить",
    "fullWord": "возместить",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-073",
    "wordWithGap": "бе_брежный",
    "fullWord": "безбрежный",
    "options": [
      "з",
      "с"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед звонким согласным корня пишется буква З."
  },
  {
    "id": "fipi10-074",
    "wordWithGap": "ра_порядок",
    "fullWord": "распорядок",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-075",
    "wordWithGap": "и_коверкать",
    "fullWord": "исковеркать",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-076",
    "wordWithGap": "пр_страстие",
    "fullWord": "пристрастие",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Историческая приставка ПРИ- (тяга, склонность к чему-либо; написание запоминается)."
  },
  {
    "id": "fipi10-077",
    "wordWithGap": "пр_поднятый",
    "fullWord": "приподнятый",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- со значением неполноты действия (слегка поднятый)."
  },
  {
    "id": "fipi10-078",
    "wordWithGap": "пред_явить",
    "fullWord": "предъявить",
    "options": [
      "ъ",
      "ь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ъ пишется после приставки (или первой части сложных слов двух-/трёх-) на согласную перед буквами Е, Ё, Ю, Я."
  },
  {
    "id": "fipi10-079",
    "wordWithGap": "п_еса",
    "fullWord": "пьеса",
    "options": [
      "ь",
      "ъ"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ь пишется в корне (или перед окончанием) слова не после приставки перед буквами Е, Ё, Ю, Я, И (и в ряде заимствованных слов перед О: бульон)."
  },
  {
    "id": "fipi10-080",
    "wordWithGap": "об_ёмный",
    "fullWord": "объёмный",
    "options": [
      "ъ",
      "ь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ъ пишется после приставки (или первой части сложных слов двух-/трёх-) на согласную перед буквами Е, Ё, Ю, Я."
  },
  {
    "id": "fipi10-081",
    "wordWithGap": "пер_делать",
    "fullWord": "переделать",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка ПЕРЕ- / ВНЕ-: в безударном положении всегда пишется буква Е."
  },
  {
    "id": "fipi10-082",
    "wordWithGap": "пр_ступить",
    "fullWord": "преступить",
    "parenthetical": "закон",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРЕ- в значении, близком к «пере-» (переступить закон; не путать с «приступить к делу»)."
  },
  {
    "id": "fipi10-083",
    "wordWithGap": "вн_служебный",
    "fullWord": "внеслужебный",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка ПЕРЕ- / ВНЕ-: в безударном положении всегда пишется буква Е."
  },
  {
    "id": "fipi10-084",
    "wordWithGap": "непр_будный",
    "fullWord": "непробудный",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка ПРО- (прообраз, проверка): пишется буква О."
  },
  {
    "id": "fipi10-085",
    "wordWithGap": "нед_варить",
    "fullWord": "недоварить",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-086",
    "wordWithGap": "в_схождение",
    "fullWord": "восхождение",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-087",
    "wordWithGap": "пр_знаться",
    "fullWord": "признаться",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Историческая приставка ПРИ- (признать свою вину; написание запоминается)."
  },
  {
    "id": "fipi10-088",
    "wordWithGap": "пр_морский",
    "fullWord": "приморский",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- в значении близости к морю."
  },
  {
    "id": "fipi10-089",
    "wordWithGap": "пр_ласкать",
    "fullWord": "приласкать",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- в значении приближения к себе / доведения действия до результата."
  },
  {
    "id": "fipi10-090",
    "wordWithGap": "чере_чур",
    "fullWord": "чересчур",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-091",
    "wordWithGap": "и_вестить",
    "fullWord": "известить",
    "options": [
      "з",
      "с"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед звонким согласным корня пишется буква З."
  },
  {
    "id": "fipi10-092",
    "wordWithGap": "б_ют",
    "fullWord": "бьют",
    "parenthetical": "часы",
    "options": [
      "ь",
      "ъ"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ь пишется в корне (или перед окончанием) слова не после приставки перед буквами Е, Ё, Ю, Я, И (и в ряде заимствованных слов перед О: бульон)."
  },
  {
    "id": "fipi10-093",
    "wordWithGap": "пред_явитель",
    "fullWord": "предъявитель",
    "options": [
      "ъ",
      "ь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ъ пишется после приставки (или первой части сложных слов двух-/трёх-) на согласную перед буквами Е, Ё, Ю, Я."
  },
  {
    "id": "fipi10-094",
    "wordWithGap": "под_ёмный",
    "fullWord": "подъёмный",
    "options": [
      "ъ",
      "ь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ъ пишется после приставки (или первой части сложных слов двух-/трёх-) на согласную перед буквами Е, Ё, Ю, Я."
  },
  {
    "id": "fipi10-095",
    "wordWithGap": "пред_нфарктный",
    "fullWord": "предынфарктный",
    "options": [
      "ы",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После русской приставки, оканчивающейся на СОГЛАСНУЮ (кроме меж- и сверх-), начальная гласная И корня переходит в Ы (исключение: взимать)."
  },
  {
    "id": "fipi10-096",
    "wordWithGap": "с_грать",
    "fullWord": "сыграть",
    "options": [
      "ы",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После русской приставки, оканчивающейся на СОГЛАСНУЮ (кроме меж- и сверх-), начальная гласная И корня переходит в Ы (исключение: взимать)."
  },
  {
    "id": "fipi10-097",
    "wordWithGap": "пре_полагать",
    "fullWord": "предполагать",
    "options": [
      "д",
      "т"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка на согласную (над-, под-, пред-): на письме всегда сохраняется буква Д."
  },
  {
    "id": "fipi10-098",
    "wordWithGap": "на_рёберный",
    "fullWord": "надрёберный",
    "options": [
      "д",
      "т"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка на согласную (над-, под-, пред-): на письме всегда сохраняется буква Д."
  },
  {
    "id": "fipi10-099",
    "wordWithGap": "по_палить",
    "fullWord": "подпалить",
    "options": [
      "д",
      "т"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка на согласную (над-, под-, пред-): на письме всегда сохраняется буква Д."
  },
  {
    "id": "fipi10-100",
    "wordWithGap": "и_траченный",
    "fullWord": "истраченный",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-101",
    "wordWithGap": "ра_чищенный",
    "fullWord": "расчищенный",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-102",
    "wordWithGap": "бе_хозный",
    "fullWord": "бесхозный",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-103",
    "wordWithGap": "пр_ображённый",
    "fullWord": "преображённый",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРЕ- в значении «пере-» (переделанный, изменившийся)."
  },
  {
    "id": "fipi10-104",
    "wordWithGap": "пр_неприятный",
    "fullWord": "пренеприятный",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРЕ- в значении «очень» (очень неприятный)."
  },
  {
    "id": "fipi10-105",
    "wordWithGap": "из_сканность",
    "fullWord": "изысканность",
    "options": [
      "ы",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После русской приставки, оканчивающейся на СОГЛАСНУЮ (кроме меж- и сверх-), начальная гласная И корня переходит в Ы (исключение: взимать)."
  },
  {
    "id": "fipi10-106",
    "wordWithGap": "мед_нститут",
    "fullWord": "мединститут",
    "options": [
      "и",
      "ы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В сложносокращённых словах (пединститут, мединститут, спортинвентарь) буква И в начале второй основы сохраняется."
  },
  {
    "id": "fipi10-107",
    "wordWithGap": "с_ёмщик",
    "fullWord": "съёмщик",
    "options": [
      "ъ",
      "ь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ъ пишется после приставки (или первой части сложных слов двух-/трёх-) на согласную перед буквами Е, Ё, Ю, Я."
  },
  {
    "id": "fipi10-108",
    "wordWithGap": "в_юга",
    "fullWord": "вьюга",
    "options": [
      "ь",
      "ъ"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ь пишется в корне (или перед окончанием) слова не после приставки перед буквами Е, Ё, Ю, Я, И (и в ряде заимствованных слов перед О: бульон)."
  },
  {
    "id": "fipi10-109",
    "wordWithGap": "трёх_ярусный",
    "fullWord": "трёхъярусный",
    "options": [
      "ъ",
      "ь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ъ пишется после приставки (или первой части сложных слов двух-/трёх-) на согласную перед буквами Е, Ё, Ю, Я."
  },
  {
    "id": "fipi10-110",
    "wordWithGap": "пре_писать",
    "fullWord": "предписать",
    "options": [
      "д",
      "т"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка на согласную (над-, под-, пред-): на письме всегда сохраняется буква Д."
  },
  {
    "id": "fipi10-111",
    "wordWithGap": "по_кладка",
    "fullWord": "подкладка",
    "options": [
      "д",
      "т"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка на согласную (над-, под-, пред-): на письме всегда сохраняется буква Д."
  },
  {
    "id": "fipi10-112",
    "wordWithGap": "о_бросить",
    "fullWord": "отбросить",
    "options": [
      "т",
      "д"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка ОТ- (или об-/от-): на письме всегда сохраняется буква Т."
  },
  {
    "id": "fipi10-113",
    "wordWithGap": "бе_контрольный",
    "fullWord": "бесконтрольный",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-114",
    "wordWithGap": "ра_щедриться",
    "fullWord": "расщедриться",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-115",
    "wordWithGap": "и_пугать",
    "fullWord": "испугать",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-116",
    "wordWithGap": "пр_амурский",
    "fullWord": "приамурский",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- в значении пространственной близости (расположенный у Амура)."
  },
  {
    "id": "fipi10-117",
    "wordWithGap": "непр_глядный",
    "fullWord": "непреглядный",
    "parenthetical": "поступок",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРЕ- в значении «очень» (крайне неприглядный; не путать с «приглядеться»)."
  },
  {
    "id": "fipi10-118",
    "wordWithGap": "пр_ступный",
    "fullWord": "преступный",
    "parenthetical": "сговор",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРЕ- в значении «пере-» (переступающий закон)."
  },
  {
    "id": "fipi10-119",
    "wordWithGap": "от_гранный",
    "fullWord": "отыгранный",
    "options": [
      "ы",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После русской приставки, оканчивающейся на СОГЛАСНУЮ (кроме меж- и сверх-), начальная гласная И корня переходит в Ы (исключение: взимать)."
  },
  {
    "id": "fipi10-120",
    "wordWithGap": "без_скусный",
    "fullWord": "безыскусный",
    "options": [
      "ы",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После русской приставки, оканчивающейся на СОГЛАСНУЮ (кроме меж- и сверх-), начальная гласная И корня переходит в Ы (исключение: взимать)."
  },
  {
    "id": "fipi10-121",
    "wordWithGap": "с_ёмка",
    "fullWord": "съёмка",
    "options": [
      "ъ",
      "ь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ъ пишется после приставки (или первой части сложных слов двух-/трёх-) на согласную перед буквами Е, Ё, Ю, Я."
  },
  {
    "id": "fipi10-122",
    "wordWithGap": "вз_ерошенный",
    "fullWord": "взъерошенный",
    "options": [
      "ъ",
      "ь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ъ пишется после приставки (или первой части сложных слов двух-/трёх-) на согласную перед буквами Е, Ё, Ю, Я."
  },
  {
    "id": "fipi10-123",
    "wordWithGap": "на_пиливать",
    "fullWord": "надпиливать",
    "options": [
      "д",
      "т"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка на согласную (над-, под-, пред-): на письме всегда сохраняется буква Д."
  },
  {
    "id": "fipi10-124",
    "wordWithGap": "по_задорить",
    "fullWord": "подзадорить",
    "options": [
      "д",
      "т"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка на согласную (над-, под-, пред-): на письме всегда сохраняется буква Д."
  },
  {
    "id": "fipi10-125",
    "wordWithGap": "и_порченный",
    "fullWord": "испорченный",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-126",
    "wordWithGap": "ра_шевелить",
    "fullWord": "расшевелить",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-127",
    "wordWithGap": "пр_образование",
    "fullWord": "преобразование",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРЕ- в значении, близком к «пере-» (переделка, переустройство)."
  },
  {
    "id": "fipi10-128",
    "wordWithGap": "пр_обладать",
    "fullWord": "преобладать",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРЕ- в значении «пере-» / высокой степени (перевешивать, господствовать)."
  },
  {
    "id": "fipi10-129",
    "wordWithGap": "небез_звестный",
    "fullWord": "небезызвестный",
    "options": [
      "ы",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После русской приставки, оканчивающейся на СОГЛАСНУЮ (кроме меж- и сверх-), начальная гласная И корня переходит в Ы (исключение: взимать)."
  },
  {
    "id": "fipi10-130",
    "wordWithGap": "раз_ехались",
    "fullWord": "разъехались",
    "options": [
      "ъ",
      "ь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ъ пишется после приставки (или первой части сложных слов двух-/трёх-) на согласную перед буквами Е, Ё, Ю, Я."
  },
  {
    "id": "fipi10-131",
    "wordWithGap": "вороб_иный",
    "fullWord": "воробьиный",
    "options": [
      "ь",
      "ъ"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ь пишется в корне (или перед окончанием) слова не после приставки перед буквами Е, Ё, Ю, Я, И (и в ряде заимствованных слов перед О: бульон)."
  },
  {
    "id": "fipi10-132",
    "wordWithGap": "увеч_е",
    "fullWord": "увечье",
    "options": [
      "ь",
      "ъ"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ь пишется в корне (или перед окончанием) слова не после приставки перед буквами Е, Ё, Ю, Я, И (и в ряде заимствованных слов перед О: бульон)."
  },
  {
    "id": "fipi10-133",
    "wordWithGap": "нед_верчивый",
    "fullWord": "недоверчивый",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-134",
    "wordWithGap": "п_дорожник",
    "fullWord": "подорожник",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-135",
    "wordWithGap": "нен_глядный",
    "fullWord": "ненаглядный",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-136",
    "wordWithGap": "пр_вращение",
    "fullWord": "превращение",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРЕ- в значении, близком к «пере-» (переход в иной вид)."
  },
  {
    "id": "fipi10-137",
    "wordWithGap": "пр_глушить",
    "fullWord": "приглушить",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- со значением неполноты действия (сделать тише, ослабить)."
  },
  {
    "id": "fipi10-138",
    "wordWithGap": "и_брать",
    "fullWord": "избрать",
    "options": [
      "з",
      "с"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед звонким согласным корня пишется буква З."
  },
  {
    "id": "fipi10-139",
    "wordWithGap": "и_желта-красный",
    "fullWord": "изжелта-красный",
    "options": [
      "з",
      "с"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед звонким согласным корня пишется буква З."
  },
  {
    "id": "fipi10-140",
    "wordWithGap": "бе_вестный",
    "fullWord": "безвестный",
    "options": [
      "з",
      "с"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед звонким согласным корня пишется буква З."
  },
  {
    "id": "fipi10-141",
    "wordWithGap": "от_явленный",
    "fullWord": "отъявленный",
    "options": [
      "ъ",
      "ь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ъ пишется после приставки (или первой части сложных слов двух-/трёх-) на согласную перед буквами Е, Ё, Ю, Я."
  },
  {
    "id": "fipi10-142",
    "wordWithGap": "в_южный",
    "fullWord": "вьюжный",
    "options": [
      "ь",
      "ъ"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ь пишется в корне (или перед окончанием) слова не после приставки перед буквами Е, Ё, Ю, Я, И (и в ряде заимствованных слов перед О: бульон)."
  },
  {
    "id": "fipi10-143",
    "wordWithGap": "сверх_дейный",
    "fullWord": "сверхидейный",
    "options": [
      "и",
      "ы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После приставок МЕЖ- и СВЕРХ- буква И в корне сохраняется и не меняется на Ы."
  },
  {
    "id": "fipi10-144",
    "wordWithGap": "пост_мпрессионизм",
    "fullWord": "постимпрессионизм",
    "options": [
      "и",
      "ы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После иноязычных приставок (дез-, контр-, пост-, суб-, супер-, транс-) буква И в корне сохраняется."
  },
  {
    "id": "fipi10-145",
    "wordWithGap": "по_грать",
    "fullWord": "поиграть",
    "options": [
      "и",
      "ы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После русской приставки, оканчивающейся на ГЛАСНУЮ (по-, за-, на-), буква И в начале корня сохраняется."
  },
  {
    "id": "fipi10-146",
    "wordWithGap": "об_льстить",
    "fullWord": "обольстить",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-147",
    "wordWithGap": "из_скать",
    "fullWord": "изыскать",
    "options": [
      "ы",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После русской приставки, оканчивающейся на СОГЛАСНУЮ (кроме меж- и сверх-), начальная гласная И корня переходит в Ы (исключение: взимать)."
  },
  {
    "id": "fipi10-148",
    "wordWithGap": "сверх_скусный",
    "fullWord": "сверхискусный",
    "options": [
      "и",
      "ы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После приставок МЕЖ- и СВЕРХ- буква И в корне сохраняется и не меняется на Ы."
  },
  {
    "id": "fipi10-149",
    "wordWithGap": "пр_стройка",
    "fullWord": "пристройка",
    "parenthetical": "к дому",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- со значении присоединения (часть, пристроенная к дому)."
  },
  {
    "id": "fipi10-150",
    "wordWithGap": "непр_рывный",
    "fullWord": "непрерывный",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРЕ- в значении «пере-» (без перерыва)."
  },
  {
    "id": "fipi10-151",
    "wordWithGap": "пр_станище",
    "fullWord": "пристанище",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- со значением приближения, места остановки (пристать к берегу)."
  },
  {
    "id": "fipi10-152",
    "wordWithGap": "не_добровать",
    "fullWord": "несдобровать",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка С- (в том числе после приставки НЕ-: несдержанный, несдобровать, несговорчивый): пишется С независимо от звонкости/глухости следующего согласного."
  },
  {
    "id": "fipi10-153",
    "wordWithGap": "ра_колоть",
    "fullWord": "расколоть",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-154",
    "wordWithGap": "бе_принципный",
    "fullWord": "беспринципный",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-155",
    "wordWithGap": "с_ёжился",
    "fullWord": "съёжился",
    "options": [
      "ъ",
      "ь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ъ пишется после приставки (или первой части сложных слов двух-/трёх-) на согласную перед буквами Е, Ё, Ю, Я."
  },
  {
    "id": "fipi10-156",
    "wordWithGap": "в_едливый",
    "fullWord": "въедливый",
    "options": [
      "ъ",
      "ь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ъ пишется после приставки (или первой части сложных слов двух-/трёх-) на согласную перед буквами Е, Ё, Ю, Я."
  },
  {
    "id": "fipi10-157",
    "wordWithGap": "б_ющийся",
    "fullWord": "бьющийся",
    "options": [
      "ь",
      "ъ"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ь пишется в корне (или перед окончанием) слова не после приставки перед буквами Е, Ё, Ю, Я, И (и в ряде заимствованных слов перед О: бульон)."
  },
  {
    "id": "fipi10-158",
    "wordWithGap": "пр_ткновения",
    "fullWord": "преткновения",
    "parenthetical": "камень",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРЕ- в устойчивом сочетании «камень преткновения» (от «переткнуться» — споткнуться)."
  },
  {
    "id": "fipi10-159",
    "wordWithGap": "пр_держивать",
    "fullWord": "придерживать",
    "parenthetical": "дверь",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- со значением неполноты действия (слегка удерживать)."
  },
  {
    "id": "fipi10-160",
    "wordWithGap": "пр_смотреть",
    "fullWord": "присмотреть",
    "parenthetical": "за ребёнком",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- со значением доведения действия / заботы (приглядывать за ребёнком)."
  },
  {
    "id": "fipi10-161",
    "wordWithGap": "бе_пробудный",
    "fullWord": "беспробудный",
    "parenthetical": "сон",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-162",
    "wordWithGap": "во_кликнуть",
    "fullWord": "воскликнуть",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-163",
    "wordWithGap": "сверх_нтуиция",
    "fullWord": "сверхинтуиция",
    "options": [
      "и",
      "ы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После приставок МЕЖ- и СВЕРХ- буква И в корне сохраняется и не меняется на Ы."
  },
  {
    "id": "fipi10-164",
    "wordWithGap": "под_грал",
    "fullWord": "подыграл",
    "options": [
      "ы",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После русской приставки, оканчивающейся на СОГЛАСНУЮ (кроме меж- и сверх-), начальная гласная И корня переходит в Ы (исключение: взимать)."
  },
  {
    "id": "fipi10-165",
    "wordWithGap": "под_нтегральный",
    "fullWord": "подынтегральный",
    "options": [
      "ы",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После русской приставки, оканчивающейся на СОГЛАСНУЮ (кроме меж- и сверх-), начальная гласная И корня переходит в Ы (исключение: взимать)."
  },
  {
    "id": "fipi10-166",
    "wordWithGap": "кон_юнктура",
    "fullWord": "конъюнктура",
    "options": [
      "ъ",
      "ь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ъ пишется после приставки (или первой части сложных слов двух-/трёх-) на согласную перед буквами Е, Ё, Ю, Я."
  },
  {
    "id": "fipi10-167",
    "wordWithGap": "р_зговор",
    "fullWord": "разговор",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Приставка РАЗ- (РАС-) / РОЗ- (РОС-): без ударения пишется А, под ударением — О."
  },
  {
    "id": "fipi10-168",
    "wordWithGap": "р_списание",
    "fullWord": "расписание",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-169",
    "wordWithGap": "нед_варенный",
    "fullWord": "недоваренный",
    "parenthetical": "суп",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-170",
    "wordWithGap": "пр_дсказать",
    "fullWord": "предсказать",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка ПРЕД-: буква Е пишется всегда независимо от произношения."
  },
  {
    "id": "fipi10-171",
    "wordWithGap": "пр_нарядиться",
    "fullWord": "принарядиться",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- со значением неполноты/добавления (слегка нарядиться)."
  },
  {
    "id": "fipi10-172",
    "wordWithGap": "пр_школьный",
    "fullWord": "пришкольный",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- в значении близости (находящийся при школе)."
  },
  {
    "id": "fipi10-173",
    "wordWithGap": "пр_шелец",
    "fullWord": "пришелец",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- со значении приближения (тот, кто пришёл со стороны)."
  },
  {
    "id": "fipi10-174",
    "wordWithGap": "бе_помощный",
    "fullWord": "беспомощный",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-175",
    "wordWithGap": "ни_провержение",
    "fullWord": "ниспровержение",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-176",
    "wordWithGap": "воз_меть",
    "fullWord": "возыметь",
    "options": [
      "ы",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После русской приставки, оканчивающейся на СОГЛАСНУЮ (кроме меж- и сверх-), начальная гласная И корня переходит в Ы (исключение: взимать)."
  },
  {
    "id": "fipi10-177",
    "wordWithGap": "сверх_зысканно",
    "fullWord": "сверхизысканно",
    "options": [
      "и",
      "ы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После приставок МЕЖ- и СВЕРХ- буква И в корне сохраняется и не меняется на Ы."
  },
  {
    "id": "fipi10-178",
    "wordWithGap": "вз_скательный",
    "fullWord": "взыскательный",
    "parenthetical": "слушатель",
    "options": [
      "ы",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После русской приставки, оканчивающейся на СОГЛАСНУЮ (кроме меж- и сверх-), начальная гласная И корня переходит в Ы (исключение: взимать)."
  },
  {
    "id": "fipi10-179",
    "wordWithGap": "о_благодарить",
    "fullWord": "отблагодарить",
    "options": [
      "т",
      "д"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка ОТ- (или об-/от-): на письме всегда сохраняется буква Т."
  },
  {
    "id": "fipi10-180",
    "wordWithGap": "на_почечники",
    "fullWord": "надпочечники",
    "options": [
      "д",
      "т"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка на согласную (над-, под-, пред-): на письме всегда сохраняется буква Д."
  },
  {
    "id": "fipi10-181",
    "wordWithGap": "с_ёжиться",
    "fullWord": "съёжиться",
    "options": [
      "ъ",
      "ь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ъ пишется после приставки (или первой части сложных слов двух-/трёх-) на согласную перед буквами Е, Ё, Ю, Я."
  },
  {
    "id": "fipi10-182",
    "wordWithGap": "под_язычный",
    "fullWord": "подъязычный",
    "options": [
      "ъ",
      "ь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ъ пишется после приставки (или первой части сложных слов двух-/трёх-) на согласную перед буквами Е, Ё, Ю, Я."
  },
  {
    "id": "fipi10-183",
    "wordWithGap": "об_ездной",
    "fullWord": "объездной",
    "options": [
      "ъ",
      "ь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ъ пишется после приставки (или первой части сложных слов двух-/трёх-) на согласную перед буквами Е, Ё, Ю, Я."
  },
  {
    "id": "fipi10-184",
    "wordWithGap": "воз_бновил",
    "fullWord": "возобновил",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-185",
    "wordWithGap": "под_шёл",
    "fullWord": "подошёл",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-186",
    "wordWithGap": "с_рвать",
    "fullWord": "сорвать",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-187",
    "wordWithGap": "по_деть",
    "fullWord": "поддеть",
    "options": [
      "д",
      "т"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка на согласную (над-, под-, пред-): на письме всегда сохраняется буква Д."
  },
  {
    "id": "fipi10-188",
    "wordWithGap": "о_бросил",
    "fullWord": "отбросил",
    "options": [
      "т",
      "д"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка ОТ- (или об-/от-): на письме всегда сохраняется буква Т."
  }
];

const FIPI_PART_4: WordEntry[] = [
  {
    "id": "fipi10-189",
    "wordWithGap": "ра_бушевался",
    "fullWord": "разбушевался",
    "options": [
      "з",
      "с"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед звонким согласным корня пишется буква З."
  },
  {
    "id": "fipi10-190",
    "wordWithGap": "и_пуг",
    "fullWord": "испуг",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-191",
    "wordWithGap": "ни_послать",
    "fullWord": "ниспослать",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-192",
    "wordWithGap": "пас_янс",
    "fullWord": "пасьянс",
    "options": [
      "ь",
      "ъ"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ь пишется в корне (или перед окончанием) слова не после приставки перед буквами Е, Ё, Ю, Я, И (и в ряде заимствованных слов перед О: бульон)."
  },
  {
    "id": "fipi10-193",
    "wordWithGap": "обез_яна",
    "fullWord": "обезьяна",
    "options": [
      "ь",
      "ъ"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ь пишется в корне (или перед окончанием) слова не после приставки перед буквами Е, Ё, Ю, Я, И (и в ряде заимствованных слов перед О: бульон)."
  },
  {
    "id": "fipi10-194",
    "wordWithGap": "пр_берёг",
    "fullWord": "приберёг",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- в значении приближения к себе / сохранения (припрятал, сохранил)."
  },
  {
    "id": "fipi10-195",
    "wordWithGap": "пр_одолею",
    "fullWord": "преодолею",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРЕ- в значении «пере-» (пересилить, справиться)."
  },
  {
    "id": "fipi10-196",
    "wordWithGap": "пр_волжский",
    "fullWord": "приволжский",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- в значении близости (расположенный у Волги)."
  },
  {
    "id": "fipi10-197",
    "wordWithGap": "пр_крепить",
    "fullWord": "прикрепить",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- в значении присоединения."
  },
  {
    "id": "fipi10-198",
    "wordWithGap": "под_скать",
    "fullWord": "подыскать",
    "options": [
      "ы",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После русской приставки, оканчивающейся на СОГЛАСНУЮ (кроме меж- и сверх-), начальная гласная И корня переходит в Ы (исключение: взимать)."
  },
  {
    "id": "fipi10-199",
    "wordWithGap": "и_кажённый",
    "fullWord": "искажённый",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-200",
    "wordWithGap": "н_рисовал",
    "fullWord": "нарисовал",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-201",
    "wordWithGap": "не_тъемлемый",
    "fullWord": "неотъемлемый",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-202",
    "wordWithGap": "от_мённое",
    "fullWord": "отымённое",
    "parenthetical": "прилагательное",
    "options": [
      "ы",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После русской приставки, оканчивающейся на СОГЛАСНУЮ (кроме меж- и сверх-), начальная гласная И корня переходит в Ы (исключение: взимать)."
  },
  {
    "id": "fipi10-203",
    "wordWithGap": "раз_грать",
    "fullWord": "разыграть",
    "options": [
      "ы",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После русской приставки, оканчивающейся на СОГЛАСНУЮ (кроме меж- и сверх-), начальная гласная И корня переходит в Ы (исключение: взимать)."
  },
  {
    "id": "fipi10-204",
    "wordWithGap": "с_язвить",
    "fullWord": "съязвить",
    "options": [
      "ъ",
      "ь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ъ пишется после приставки (или первой части сложных слов двух-/трёх-) на согласную перед буквами Е, Ё, Ю, Я."
  },
  {
    "id": "fipi10-205",
    "wordWithGap": "прои_шествие",
    "fullWord": "происшествие",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-206",
    "wordWithGap": "бе_цельный",
    "fullWord": "бесцельный",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-207",
    "wordWithGap": "пр_ступление",
    "fullWord": "преступление",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРЕ- в значении «пере-» (переступление через закон)."
  },
  {
    "id": "fipi10-208",
    "wordWithGap": "пр_щуриться",
    "fullWord": "прищуриться",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- со значением неполноты действия (слегка сощурить глаза)."
  },
  {
    "id": "fipi10-209",
    "wordWithGap": "пр_беречь",
    "fullWord": "приберечь",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- в значении приближения к себе, сохранения."
  },
  {
    "id": "fipi10-210",
    "wordWithGap": "необ_яснимый",
    "fullWord": "необъяснимый",
    "options": [
      "ъ",
      "ь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ъ пишется после приставки (или первой части сложных слов двух-/трёх-) на согласную перед буквами Е, Ё, Ю, Я."
  },
  {
    "id": "fipi10-211",
    "wordWithGap": "сверх_естественный",
    "fullWord": "сверхъестественный",
    "options": [
      "ъ",
      "ь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ъ пишется после приставки (или первой части сложных слов двух-/трёх-) на согласную перед буквами Е, Ё, Ю, Я."
  },
  {
    "id": "fipi10-212",
    "wordWithGap": "соб_ётся",
    "fullWord": "собьётся",
    "options": [
      "ь",
      "ъ"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ь пишется в корне (или перед окончанием) слова не после приставки перед буквами Е, Ё, Ю, Я, И (и в ряде заимствованных слов перед О: бульон)."
  },
  {
    "id": "fipi10-213",
    "wordWithGap": "по_небесный",
    "fullWord": "поднебесный",
    "options": [
      "д",
      "т"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка на согласную (над-, под-, пред-): на письме всегда сохраняется буква Д."
  },
  {
    "id": "fipi10-214",
    "wordWithGap": "на_пись",
    "fullWord": "надпись",
    "options": [
      "д",
      "т"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка на согласную (над-, под-, пред-): на письме всегда сохраняется буква Д."
  },
  {
    "id": "fipi10-215",
    "wordWithGap": "пре_шественник",
    "fullWord": "предшественник",
    "options": [
      "д",
      "т"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка на согласную (над-, под-, пред-): на письме всегда сохраняется буква Д."
  },
  {
    "id": "fipi10-216",
    "wordWithGap": "не_плаченный",
    "fullWord": "неоплаченный",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-217",
    "wordWithGap": "с_звучно",
    "fullWord": "созвучно",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-218",
    "wordWithGap": "р_спорядился",
    "fullWord": "распорядился",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-219",
    "wordWithGap": "р_спорядиться",
    "fullWord": "распорядиться",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-220",
    "wordWithGap": "с_гласие",
    "fullWord": "согласие",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-221",
    "wordWithGap": "поз_вчера",
    "fullWord": "позавчера",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-222",
    "wordWithGap": "ра_торгнуть",
    "fullWord": "расторгнуть",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-223",
    "wordWithGap": "пр_образовать",
    "fullWord": "преобразовать",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРЕ- в значении «пере-» (переделать, переустроить)."
  },
  {
    "id": "fipi10-224",
    "wordWithGap": "пр_успеть",
    "fullWord": "преуспеть",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРЕ- в значении высокой степени («очень преуспеть»)."
  },
  {
    "id": "fipi10-225",
    "wordWithGap": "вз_скать",
    "fullWord": "взыскать",
    "options": [
      "ы",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После русской приставки, оканчивающейся на СОГЛАСНУЮ (кроме меж- и сверх-), начальная гласная И корня переходит в Ы (исключение: взимать)."
  },
  {
    "id": "fipi10-226",
    "wordWithGap": "кар_ера",
    "fullWord": "карьера",
    "options": [
      "ь",
      "ъ"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ь пишется в корне (или перед окончанием) слова не после приставки перед буквами Е, Ё, Ю, Я, И (и в ряде заимствованных слов перед О: бульон)."
  },
  {
    "id": "fipi10-227",
    "wordWithGap": "беспр_страстные",
    "fullWord": "беспристрастные",
    "parenthetical": "судьи",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- (от «пристрастие»; беспристрастные — без личного пристрастия)."
  },
  {
    "id": "fipi10-228",
    "wordWithGap": "пр_ходящая",
    "fullWord": "приходящая",
    "parenthetical": "няня",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- в значении приближения (приходящая няня — та, что приходит на время; не путать с «преходящий» — временный)."
  },
  {
    "id": "fipi10-229",
    "wordWithGap": "з_бежать",
    "fullWord": "забежать",
    "parenthetical": "на минуту",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-230",
    "wordWithGap": "и_биратель",
    "fullWord": "избиратель",
    "options": [
      "з",
      "с"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед звонким согласным корня пишется буква З."
  },
  {
    "id": "fipi10-231",
    "wordWithGap": "с_автор",
    "fullWord": "соавтор",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-232",
    "wordWithGap": "в_плотить",
    "fullWord": "воплотить",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-233",
    "wordWithGap": "пр_изойти",
    "fullWord": "произойти",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка ПРО- (прообраз, проверка): пишется буква О."
  },
  {
    "id": "fipi10-234",
    "wordWithGap": "пр_обрёл",
    "fullWord": "приобрёл",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Словарное слово с исторической приставкой ПРИ- (приобрести)."
  },
  {
    "id": "fipi10-235",
    "wordWithGap": "пр_слушиваться",
    "fullWord": "прислушиваться",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- со значением неполноты действия / приближения внимания."
  },
  {
    "id": "fipi10-236",
    "wordWithGap": "по_солнечник",
    "fullWord": "подсолнечник",
    "options": [
      "д",
      "т"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка на согласную (над-, под-, пред-): на письме всегда сохраняется буква Д."
  },
  {
    "id": "fipi10-237",
    "wordWithGap": "на_смотрщик",
    "fullWord": "надсмотрщик",
    "options": [
      "д",
      "т"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка на согласную (над-, под-, пред-): на письме всегда сохраняется буква Д."
  },
  {
    "id": "fipi10-238",
    "wordWithGap": "пр_стыдить",
    "fullWord": "пристыдить",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- в значении неполноты/доведения действия до результата."
  },
  {
    "id": "fipi10-239",
    "wordWithGap": "об_гнуть",
    "fullWord": "обогнуть",
    "parenthetical": "овраг",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-240",
    "wordWithGap": "с_переживание",
    "fullWord": "сопереживание",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-241",
    "wordWithGap": "пед_нститут",
    "fullWord": "пединститут",
    "options": [
      "и",
      "ы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В сложносокращённых словах (пединститут, мединститут, спортинвентарь) буква И в начале второй основы сохраняется."
  },
  {
    "id": "fipi10-242",
    "wordWithGap": "бе_выходное",
    "fullWord": "безвыходное",
    "options": [
      "з",
      "с"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед звонким согласным корня пишется буква З."
  },
  {
    "id": "fipi10-243",
    "wordWithGap": "бе_дельник",
    "fullWord": "бездельник",
    "options": [
      "з",
      "с"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед звонким согласным корня пишется буква З."
  },
  {
    "id": "fipi10-244",
    "wordWithGap": "ра_мышлять",
    "fullWord": "размышлять",
    "options": [
      "з",
      "с"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед звонким согласным корня пишется буква З."
  },
  {
    "id": "fipi10-245",
    "wordWithGap": "ш_ёт",
    "fullWord": "шьёт",
    "parenthetical": "платье",
    "options": [
      "ь",
      "ъ"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ь пишется в корне (или перед окончанием) слова не после приставки перед буквами Е, Ё, Ю, Я, И (и в ряде заимствованных слов перед О: бульон)."
  },
  {
    "id": "fipi10-246",
    "wordWithGap": "об_ективный",
    "fullWord": "объективный",
    "options": [
      "ъ",
      "ь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ъ пишется после приставки (или первой части сложных слов двух-/трёх-) на согласную перед буквами Е, Ё, Ю, Я."
  },
  {
    "id": "fipi10-247",
    "wordWithGap": "трет_и",
    "fullWord": "третьи",
    "parenthetical": "сутки",
    "options": [
      "ь",
      "ъ"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ь пишется в корне (или перед окончанием) слова не после приставки перед буквами Е, Ё, Ю, Я, И (и в ряде заимствованных слов перед О: бульон)."
  },
  {
    "id": "fipi10-248",
    "wordWithGap": "пр_открыть",
    "fullWord": "приоткрыть",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- со значением неполноты действия (слегка открыть)."
  },
  {
    "id": "fipi10-249",
    "wordWithGap": "пр_возмочь",
    "fullWord": "превозмочь",
    "parenthetical": "боль",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРЕ- в значении «пере-» (пересилить боль)."
  },
  {
    "id": "fipi10-250",
    "wordWithGap": "ра_ширяться",
    "fullWord": "расширяться",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-251",
    "wordWithGap": "ро_пись",
    "fullWord": "роспись",
    "parenthetical": "на стене",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-252",
    "wordWithGap": "чере_полосица",
    "fullWord": "чересполосица",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-253",
    "wordWithGap": "пост_нфарктный",
    "fullWord": "постинфарктный",
    "options": [
      "и",
      "ы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После иноязычных приставок (дез-, контр-, пост-, суб-, супер-, транс-) буква И в корне сохраняется."
  },
  {
    "id": "fipi10-254",
    "wordWithGap": "двух_язычный",
    "fullWord": "двухъязычный",
    "options": [
      "ъ",
      "ь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ъ пишется после приставки (или первой части сложных слов двух-/трёх-) на согласную перед буквами Е, Ё, Ю, Я."
  },
  {
    "id": "fipi10-255",
    "wordWithGap": "де_ясли",
    "fullWord": "детясли",
    "options": [
      "т",
      "тъ",
      "ть"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В сложносокращённых словах («детские ясли» → «детясли») разделительный Ъ перед Е, Ё, Ю, Я не пишется."
  },
  {
    "id": "fipi10-256",
    "wordWithGap": "ни_ходящий",
    "fullWord": "нисходящий",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-257",
    "wordWithGap": "пр_озёрный",
    "fullWord": "приозёрный",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- в значении близости (у озера)."
  },
  {
    "id": "fipi10-258",
    "wordWithGap": "пр_спокойно",
    "fullWord": "преспокойно",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРЕ- в значении «очень» (очень спокойно)."
  },
  {
    "id": "fipi10-259",
    "wordWithGap": "_гиба",
    "fullWord": "сгиба",
    "parenthetical": "на месте",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка С- (в том числе после приставки НЕ-: несдержанный, несдобровать, несговорчивый): пишется С независимо от звонкости/глухости следующего согласного."
  },
  {
    "id": "fipi10-260",
    "wordWithGap": "бе_сердечный",
    "fullWord": "бессердечный",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-261",
    "wordWithGap": "д_верять",
    "fullWord": "доверять",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-262",
    "wordWithGap": "з_ход",
    "fullWord": "заход",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-263",
    "wordWithGap": "пр_славянский",
    "fullWord": "праславянский",
    "parenthetical": "язык",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Приставка ПРА- со значением древности, первоначальности, отдалённой степени родства (праязык, прародина, прадедушка, праславянский)."
  },
  {
    "id": "fipi10-264",
    "wordWithGap": "от_грать",
    "fullWord": "отыграть",
    "options": [
      "ы",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После русской приставки, оканчивающейся на СОГЛАСНУЮ (кроме меж- и сверх-), начальная гласная И корня переходит в Ы (исключение: взимать)."
  },
  {
    "id": "fipi10-265",
    "wordWithGap": "с_езд",
    "fullWord": "съезд",
    "options": [
      "ъ",
      "ь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ъ пишется после приставки (или первой части сложных слов двух-/трёх-) на согласную перед буквами Е, Ё, Ю, Я."
  },
  {
    "id": "fipi10-266",
    "wordWithGap": "из_явительное",
    "fullWord": "изъявительное",
    "parenthetical": "наклонение",
    "options": [
      "ъ",
      "ь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ъ пишется после приставки (или первой части сложных слов двух-/трёх-) на согласную перед буквами Е, Ё, Ю, Я."
  },
  {
    "id": "fipi10-267",
    "wordWithGap": "пр_бинтовать",
    "fullWord": "прибинтовать",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- в значении присоединения."
  },
  {
    "id": "fipi10-268",
    "wordWithGap": "ра_сеять",
    "fullWord": "рассеять",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-269",
    "wordWithGap": "в_балтывать",
    "fullWord": "взбалтывать",
    "options": [
      "з",
      "с"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед звонким согласным корня пишется буква З."
  },
  {
    "id": "fipi10-270",
    "wordWithGap": "бе_голосый",
    "fullWord": "безголосый",
    "options": [
      "з",
      "с"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед звонким согласным корня пишется буква З."
  },
  {
    "id": "fipi10-271",
    "wordWithGap": "без_ндукционный",
    "fullWord": "безындукционный",
    "options": [
      "ы",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После русской приставки, оканчивающейся на СОГЛАСНУЮ (кроме меж- и сверх-), начальная гласная И корня переходит в Ы (исключение: взимать)."
  },
  {
    "id": "fipi10-272",
    "wordWithGap": "меж_гровой",
    "fullWord": "межигровой",
    "options": [
      "и",
      "ы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После приставок МЕЖ- и СВЕРХ- буква И в корне сохраняется и не меняется на Ы."
  },
  {
    "id": "fipi10-273",
    "wordWithGap": "с_мпровизировать",
    "fullWord": "сымпровизировать",
    "options": [
      "ы",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После русской приставки, оканчивающейся на СОГЛАСНУЮ (кроме меж- и сверх-), начальная гласная И корня переходит в Ы (исключение: взимать)."
  },
  {
    "id": "fipi10-274",
    "wordWithGap": "по_цепленный",
    "fullWord": "подцепленный",
    "parenthetical": "вагон",
    "options": [
      "д",
      "т"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка на согласную (над-, под-, пред-): на письме всегда сохраняется буква Д."
  },
  {
    "id": "fipi10-275",
    "wordWithGap": "о_гадать",
    "fullWord": "отгадать",
    "options": [
      "т",
      "д"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка ОТ- (или об-/от-): на письме всегда сохраняется буква Т."
  },
  {
    "id": "fipi10-276",
    "wordWithGap": "з_рисовка",
    "fullWord": "зарисовка",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-277",
    "wordWithGap": "не_тправленное",
    "fullWord": "неотправленное",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-278",
    "wordWithGap": "н_писать",
    "fullWord": "написать",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-279",
    "wordWithGap": "и_балованный",
    "fullWord": "избалованный",
    "options": [
      "з",
      "с"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед звонким согласным корня пишется буква З."
  },
  {
    "id": "fipi10-280",
    "wordWithGap": "в_рыхлить",
    "fullWord": "взрыхлить",
    "options": [
      "з",
      "с"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед звонким согласным корня пишется буква З."
  },
  {
    "id": "fipi10-281",
    "wordWithGap": "мирово_зрение",
    "fullWord": "мировоззрение",
    "options": [
      "з",
      "с"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед звонким согласным корня пишется буква З."
  },
  {
    "id": "fipi10-282",
    "wordWithGap": "пр_остановить",
    "fullWord": "приостановить",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- со значением неполноты действия (на время остановить)."
  },
  {
    "id": "fipi10-283",
    "wordWithGap": "Пр_морье",
    "fullWord": "Приморье",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- в значении близости к морю."
  },
  {
    "id": "fipi10-284",
    "wordWithGap": "прот_планетный",
    "fullWord": "протопланетный",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая греческая приставка ПРОТО- (первоначальный, исходный): пишется буква О."
  },
  {
    "id": "fipi10-285",
    "wordWithGap": "пр_дедушка",
    "fullWord": "прадедушка",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Приставка ПРА- со значением древности, первоначальности, отдалённой степени родства (праязык, прародина, прадедушка, праславянский)."
  },
  {
    "id": "fipi10-286",
    "wordWithGap": "на_ломленный",
    "fullWord": "надломленный",
    "options": [
      "д",
      "т"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка на согласную (над-, под-, пред-): на письме всегда сохраняется буква Д."
  },
  {
    "id": "fipi10-287",
    "wordWithGap": "о_звук",
    "fullWord": "отзвук",
    "options": [
      "т",
      "д"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка ОТ- (или об-/от-): на письме всегда сохраняется буква Т."
  },
  {
    "id": "fipi10-288",
    "wordWithGap": "по_прыгнуть",
    "fullWord": "подпрыгнуть",
    "options": [
      "д",
      "т"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка на согласную (над-, под-, пред-): на письме всегда сохраняется буква Д."
  },
  {
    "id": "fipi10-289",
    "wordWithGap": "комп_ютер",
    "fullWord": "компьютер",
    "options": [
      "ь",
      "ъ"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ь пишется в корне (или перед окончанием) слова не после приставки перед буквами Е, Ё, Ю, Я, И (и в ряде заимствованных слов перед О: бульон)."
  },
  {
    "id": "fipi10-290",
    "wordWithGap": "из_ян",
    "fullWord": "изъян",
    "options": [
      "ъ",
      "ь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ъ пишется после приставки (или первой части сложных слов двух-/трёх-) на согласную перед буквами Е, Ё, Ю, Я."
  },
  {
    "id": "fipi10-291",
    "wordWithGap": "без_дейный",
    "fullWord": "безыдейный",
    "options": [
      "ы",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После русской приставки, оканчивающейся на СОГЛАСНУЮ (кроме меж- и сверх-), начальная гласная И корня переходит в Ы (исключение: взимать)."
  },
  {
    "id": "fipi10-292",
    "wordWithGap": "по_сковик",
    "fullWord": "поисковик",
    "options": [
      "и",
      "ы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После русской приставки, оканчивающейся на ГЛАСНУЮ (по-, за-, на-), буква И в начале корня сохраняется."
  },
  {
    "id": "fipi10-293",
    "wordWithGap": "пр_родина",
    "fullWord": "прародина",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Приставка ПРА- со значением древности, первоначальности, отдалённой степени родства (праязык, прародина, прадедушка, праславянский)."
  },
  {
    "id": "fipi10-294",
    "wordWithGap": "бе_болезненный",
    "fullWord": "безболезненный",
    "options": [
      "з",
      "с"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед звонким согласным корня пишется буква З."
  },
  {
    "id": "fipi10-295",
    "wordWithGap": "з_певала",
    "fullWord": "запевала",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-296",
    "wordWithGap": "пр_ходимость",
    "fullWord": "проходимость",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка ПРО- (прообраз, проверка): пишется буква О."
  },
  {
    "id": "fipi10-297",
    "wordWithGap": "об_ятия",
    "fullWord": "объятия",
    "options": [
      "ъ",
      "ь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ъ пишется после приставки (или первой части сложных слов двух-/трёх-) на согласную перед буквами Е, Ё, Ю, Я."
  },
  {
    "id": "fipi10-298",
    "wordWithGap": "раз_ём",
    "fullWord": "разъём",
    "options": [
      "ъ",
      "ь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ъ пишется после приставки (или первой части сложных слов двух-/трёх-) на согласную перед буквами Е, Ё, Ю, Я."
  },
  {
    "id": "fipi10-299",
    "wordWithGap": "от_рвать",
    "fullWord": "оторвать",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-300",
    "wordWithGap": "пр_вкусный",
    "fullWord": "превкусный",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРЕ- в значении «очень» (очень вкусный)."
  },
  {
    "id": "fipi10-301",
    "wordWithGap": "в_ездной",
    "fullWord": "въездной",
    "options": [
      "ъ",
      "ь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ъ пишется после приставки (или первой части сложных слов двух-/трёх-) на согласную перед буквами Е, Ё, Ю, Я."
  },
  {
    "id": "fipi10-302",
    "wordWithGap": "поз_прошлый",
    "fullWord": "позапрошлый",
    "parenthetical": "год",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-303",
    "wordWithGap": "с_путствовать",
    "fullWord": "сопутствовать",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-304",
    "wordWithGap": "обе_доленный",
    "fullWord": "обездоленный",
    "options": [
      "з",
      "с"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед звонким согласным корня пишется буква З."
  },
  {
    "id": "fipi10-305",
    "wordWithGap": "пр_бить",
    "fullWord": "прибить",
    "parenthetical": "гвоздь",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- в значении присоединения (прибить гвоздь)."
  },
  {
    "id": "fipi10-306",
    "wordWithGap": "пр_клеить",
    "fullWord": "приклеить",
    "parenthetical": "на бумагу",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- в значении присоединения."
  },
  {
    "id": "fipi10-307",
    "wordWithGap": "роз_грыш",
    "fullWord": "розыгрыш",
    "options": [
      "ы",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После русской приставки, оканчивающейся на СОГЛАСНУЮ (кроме меж- и сверх-), начальная гласная И корня переходит в Ы (исключение: взимать)."
  },
  {
    "id": "fipi10-308",
    "wordWithGap": "от_брать",
    "fullWord": "отобрать",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  }
];

const FIPI_PART_5: WordEntry[] = [
  {
    "id": "fipi10-309",
    "wordWithGap": "п_знавательный",
    "fullWord": "познавательный",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-310",
    "wordWithGap": "под_йти",
    "fullWord": "подойти",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-311",
    "wordWithGap": "заш_ёт",
    "fullWord": "зашьёт",
    "options": [
      "ь",
      "ъ"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ь пишется в корне (или перед окончанием) слова не после приставки перед буквами Е, Ё, Ю, Я, И (и в ряде заимствованных слов перед О: бульон)."
  },
  {
    "id": "fipi10-312",
    "wordWithGap": "бур_ян",
    "fullWord": "бурьян",
    "options": [
      "ь",
      "ъ"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ь пишется в корне (или перед окончанием) слова не после приставки перед буквами Е, Ё, Ю, Я, И (и в ряде заимствованных слов перед О: бульон)."
  },
  {
    "id": "fipi10-313",
    "wordWithGap": "под_ярус",
    "fullWord": "подъярус",
    "options": [
      "ъ",
      "ь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ъ пишется после приставки (или первой части сложных слов двух-/трёх-) на согласную перед буквами Е, Ё, Ю, Я."
  },
  {
    "id": "fipi10-314",
    "wordWithGap": "бе_болезненно",
    "fullWord": "безболезненно",
    "options": [
      "з",
      "с"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед звонким согласным корня пишется буква З."
  },
  {
    "id": "fipi10-315",
    "wordWithGap": "и_бавиться",
    "fullWord": "избавиться",
    "options": [
      "з",
      "с"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед звонким согласным корня пишется буква З."
  },
  {
    "id": "fipi10-316",
    "wordWithGap": "ра_грызть",
    "fullWord": "разгрызть",
    "options": [
      "з",
      "с"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед звонким согласным корня пишется буква З."
  },
  {
    "id": "fipi10-317",
    "wordWithGap": "пре_вкушение",
    "fullWord": "предвкушение",
    "options": [
      "д",
      "т"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка на согласную (над-, под-, пред-): на письме всегда сохраняется буква Д."
  },
  {
    "id": "fipi10-318",
    "wordWithGap": "по_тянуть",
    "fullWord": "подтянуть",
    "options": [
      "д",
      "т"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка на согласную (над-, под-, пред-): на письме всегда сохраняется буква Д."
  },
  {
    "id": "fipi10-319",
    "wordWithGap": "п_переменно",
    "fullWord": "попеременно",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-320",
    "wordWithGap": "за_граться",
    "fullWord": "заиграться",
    "options": [
      "и",
      "ы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После русской приставки, оканчивающейся на ГЛАСНУЮ (по-, за-, на-), буква И в начале корня сохраняется."
  },
  {
    "id": "fipi10-321",
    "wordWithGap": "бе_численный",
    "fullWord": "бесчисленный",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-322",
    "wordWithGap": "п_дбодрить",
    "fullWord": "подбодрить",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-323",
    "wordWithGap": "меж_здательский",
    "fullWord": "межиздательский",
    "options": [
      "и",
      "ы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После приставок МЕЖ- и СВЕРХ- буква И в корне сохраняется и не меняется на Ы."
  },
  {
    "id": "fipi10-324",
    "wordWithGap": "не_говорчивый",
    "fullWord": "несговорчивый",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка С- (в том числе после приставки НЕ-: несдержанный, несдобровать, несговорчивый): пишется С независимо от звонкости/глухости следующего согласного."
  },
  {
    "id": "fipi10-325",
    "wordWithGap": "ра_делка",
    "fullWord": "разделка",
    "options": [
      "з",
      "с"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед звонким согласным корня пишется буква З."
  },
  {
    "id": "fipi10-326",
    "wordWithGap": "пр_емлемый",
    "fullWord": "приемлемый",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Словарное слово с исторической приставкой ПРИ- (тот, который можно принять)."
  },
  {
    "id": "fipi10-327",
    "wordWithGap": "пр_плясывать",
    "fullWord": "приплясывать",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- со значением сопутствующего/неполного действия."
  },
  {
    "id": "fipi10-328",
    "wordWithGap": "по_бирать",
    "fullWord": "подбирать",
    "options": [
      "д",
      "т"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка на согласную (над-, под-, пред-): на письме всегда сохраняется буква Д."
  },
  {
    "id": "fipi10-329",
    "wordWithGap": "о_крывать",
    "fullWord": "открывать",
    "options": [
      "т",
      "д"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка ОТ- (или об-/от-): на письме всегда сохраняется буква Т."
  },
  {
    "id": "fipi10-330",
    "wordWithGap": "на_ломиться",
    "fullWord": "надломиться",
    "options": [
      "д",
      "т"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка на согласную (над-, под-, пред-): на письме всегда сохраняется буква Д."
  },
  {
    "id": "fipi10-331",
    "wordWithGap": "з_байкальский",
    "fullWord": "забайкальский",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-332",
    "wordWithGap": "под_ехать",
    "fullWord": "подъехать",
    "options": [
      "ъ",
      "ь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ъ пишется после приставки (или первой части сложных слов двух-/трёх-) на согласную перед буквами Е, Ё, Ю, Я."
  },
  {
    "id": "fipi10-333",
    "wordWithGap": "ра_мешал",
    "fullWord": "размешал",
    "options": [
      "з",
      "с"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед звонким согласным корня пишется буква З."
  },
  {
    "id": "fipi10-334",
    "wordWithGap": "и_правный",
    "fullWord": "исправный",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-335",
    "wordWithGap": "в_дремнуть",
    "fullWord": "вздремнуть",
    "options": [
      "з",
      "с"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед звонким согласным корня пишется буква З."
  },
  {
    "id": "fipi10-336",
    "wordWithGap": "на_пилить",
    "fullWord": "надпилить",
    "options": [
      "д",
      "т"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка на согласную (над-, под-, пред-): на письме всегда сохраняется буква Д."
  },
  {
    "id": "fipi10-337",
    "wordWithGap": "пре_ставить",
    "fullWord": "представить",
    "options": [
      "д",
      "т"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка на согласную (над-, под-, пред-): на письме всегда сохраняется буква Д."
  },
  {
    "id": "fipi10-338",
    "wordWithGap": "з_вязал",
    "fullWord": "завязал",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-339",
    "wordWithGap": "бе_земельный",
    "fullWord": "безземельный",
    "options": [
      "з",
      "с"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед звонким согласным корня пишется буква З."
  },
  {
    "id": "fipi10-340",
    "wordWithGap": "и_сякнуть",
    "fullWord": "иссякнуть",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-341",
    "wordWithGap": "ни_посланный",
    "fullWord": "ниспосланный",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-342",
    "wordWithGap": "по_заправка",
    "fullWord": "подзаправка",
    "options": [
      "д",
      "т"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка на согласную (над-, под-, пред-): на письме всегда сохраняется буква Д."
  },
  {
    "id": "fipi10-343",
    "wordWithGap": "на_кусанный",
    "fullWord": "надкусанный",
    "options": [
      "д",
      "т"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка на согласную (над-, под-, пред-): на письме всегда сохраняется буква Д."
  },
  {
    "id": "fipi10-344",
    "wordWithGap": "о_дежурить",
    "fullWord": "отдежурить",
    "options": [
      "т",
      "д"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка ОТ- (или об-/от-): на письме всегда сохраняется буква Т."
  },
  {
    "id": "fipi10-345",
    "wordWithGap": "пр_горелый",
    "fullWord": "пригорелый",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- со значением неполноты действия (слегка подгоревший)."
  },
  {
    "id": "fipi10-346",
    "wordWithGap": "пр_открытый",
    "fullWord": "приоткрытый",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- со значением неполноты действия (слегка открытый)."
  },
  {
    "id": "fipi10-347",
    "wordWithGap": "из_сканный",
    "fullWord": "изысканный",
    "options": [
      "ы",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После русской приставки, оканчивающейся на СОГЛАСНУЮ (кроме меж- и сверх-), начальная гласная И корня переходит в Ы (исключение: взимать)."
  },
  {
    "id": "fipi10-348",
    "wordWithGap": "от_грывать",
    "fullWord": "отыгрывать",
    "options": [
      "ы",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После русской приставки, оканчивающейся на СОГЛАСНУЮ (кроме меж- и сверх-), начальная гласная И корня переходит в Ы (исключение: взимать)."
  },
  {
    "id": "fipi10-349",
    "wordWithGap": "транс_европейский",
    "fullWord": "трансъевропейский",
    "options": [
      "ъ",
      "ь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ъ пишется после приставки (или первой части сложных слов двух-/трёх-) на согласную перед буквами Е, Ё, Ю, Я."
  },
  {
    "id": "fipi10-350",
    "wordWithGap": "суб_ективизм",
    "fullWord": "субъективизм",
    "options": [
      "ъ",
      "ь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ъ пишется после приставки (или первой части сложных слов двух-/трёх-) на согласную перед буквами Е, Ё, Ю, Я."
  },
  {
    "id": "fipi10-351",
    "wordWithGap": "во_становление",
    "fullWord": "восстановление",
    "parenthetical": "промышленности",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-352",
    "wordWithGap": "ра_париться",
    "fullWord": "распариться",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-353",
    "wordWithGap": "двух_гольный",
    "fullWord": "двухигольный",
    "options": [
      "и",
      "ы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В сложных словах после числительных (двух-, трёх-) начальная гласная И второго корня не переходит в Ы."
  },
  {
    "id": "fipi10-354",
    "wordWithGap": "пред_январский",
    "fullWord": "предъянварский",
    "options": [
      "ъ",
      "ь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ъ пишется после приставки (или первой части сложных слов двух-/трёх-) на согласную перед буквами Е, Ё, Ю, Я."
  },
  {
    "id": "fipi10-355",
    "wordWithGap": "пре_сказание",
    "fullWord": "предсказание",
    "options": [
      "д",
      "т"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка на согласную (над-, под-, пред-): на письме всегда сохраняется буква Д."
  },
  {
    "id": "fipi10-356",
    "wordWithGap": "на_строчный",
    "fullWord": "надстрочный",
    "parenthetical": "символ",
    "options": [
      "д",
      "т"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка на согласную (над-, под-, пред-): на письме всегда сохраняется буква Д."
  },
  {
    "id": "fipi10-357",
    "wordWithGap": "бе_человечный",
    "fullWord": "бесчеловечный",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-358",
    "wordWithGap": "пр_грозить",
    "fullWord": "пригрозить",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- со значении неполноты/направленности действия."
  },
  {
    "id": "fipi10-359",
    "wordWithGap": "на_грать",
    "fullWord": "наиграть",
    "parenthetical": "мелодию",
    "options": [
      "и",
      "ы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После русской приставки, оканчивающейся на ГЛАСНУЮ (по-, за-, на-), буква И в начале корня сохраняется."
  },
  {
    "id": "fipi10-360",
    "wordWithGap": "сош_ют",
    "fullWord": "сошьют",
    "options": [
      "ь",
      "ъ"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ь пишется в корне (или перед окончанием) слова не после приставки перед буквами Е, Ё, Ю, Я, И (и в ряде заимствованных слов перед О: бульон)."
  },
  {
    "id": "fipi10-361",
    "wordWithGap": "о_брасывать",
    "fullWord": "отбрасывать",
    "options": [
      "т",
      "д"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка ОТ- (или об-/от-): на письме всегда сохраняется буква Т."
  },
  {
    "id": "fipi10-362",
    "wordWithGap": "по_черкнуть",
    "fullWord": "подчеркнуть",
    "options": [
      "д",
      "т"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка на согласную (над-, под-, пред-): на письме всегда сохраняется буква Д."
  },
  {
    "id": "fipi10-363",
    "wordWithGap": "в_бираться",
    "fullWord": "взбираться",
    "parenthetical": "на дерево",
    "options": [
      "з",
      "с"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед звонким согласным корня пишется буква З."
  },
  {
    "id": "fipi10-364",
    "wordWithGap": "нера_борчивый",
    "fullWord": "неразборчивый",
    "options": [
      "з",
      "с"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед звонким согласным корня пишется буква З."
  },
  {
    "id": "fipi10-365",
    "wordWithGap": "сопр_косновение",
    "fullWord": "соприкосновение",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Историческая приставка ПРИ- в слове «соприкосновение» (значение приближения, касания; сближение с чем-либо)."
  },
  {
    "id": "fipi10-366",
    "wordWithGap": "бул_он",
    "fullWord": "бульон",
    "options": [
      "ь",
      "ъ"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ь пишется в корне (или перед окончанием) слова не после приставки перед буквами Е, Ё, Ю, Я, И (и в ряде заимствованных слов перед О: бульон)."
  },
  {
    "id": "fipi10-367",
    "wordWithGap": "бе_порядочный",
    "fullWord": "беспорядочный",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-368",
    "wordWithGap": "во_пылать",
    "fullWord": "воспылать",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-369",
    "wordWithGap": "пр_годиться",
    "fullWord": "пригодиться",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- в значении присоединения, нужности."
  },
  {
    "id": "fipi10-370",
    "wordWithGap": "об_ск",
    "fullWord": "обыск",
    "options": [
      "ы",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После русской приставки, оканчивающейся на СОГЛАСНУЮ (кроме меж- и сверх-), начальная гласная И корня переходит в Ы (исключение: взимать)."
  },
  {
    "id": "fipi10-371",
    "wordWithGap": "с_бирать",
    "fullWord": "собирать",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-372",
    "wordWithGap": "доз_правка",
    "fullWord": "дозаправка",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-373",
    "wordWithGap": "пр_глотит",
    "fullWord": "проглотит",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка ПРО- (прообраз, проверка): пишется буква О."
  },
  {
    "id": "fipi10-374",
    "wordWithGap": "из_явить",
    "fullWord": "изъявить",
    "options": [
      "ъ",
      "ь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ъ пишется после приставки (или первой части сложных слов двух-/трёх-) на согласную перед буквами Е, Ё, Ю, Я."
  },
  {
    "id": "fipi10-375",
    "wordWithGap": "меж_языковой",
    "fullWord": "межъязыковой",
    "options": [
      "ъ",
      "ь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ъ пишется после приставки (или первой части сложных слов двух-/трёх-) на согласную перед буквами Е, Ё, Ю, Я."
  },
  {
    "id": "fipi10-376",
    "wordWithGap": "без_ядерный",
    "fullWord": "безъядерный",
    "options": [
      "ъ",
      "ь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ъ пишется после приставки (или первой части сложных слов двух-/трёх-) на согласную перед буквами Е, Ё, Ю, Я."
  },
  {
    "id": "fipi10-377",
    "wordWithGap": "сни_хождение",
    "fullWord": "снисхождение",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-378",
    "wordWithGap": "и_колесить",
    "fullWord": "исколесить",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-379",
    "wordWithGap": "ра_ценки",
    "fullWord": "расценки",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-380",
    "wordWithGap": "беспр_мерный",
    "fullWord": "беспримерный",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- (от «пример» — не имеющий примера)."
  },
  {
    "id": "fipi10-381",
    "wordWithGap": "за_нтересовать",
    "fullWord": "заинтересовать",
    "options": [
      "и",
      "ы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После русской приставки, оканчивающейся на ГЛАСНУЮ (по-, за-, на-), буква И в начале корня сохраняется."
  },
  {
    "id": "fipi10-382",
    "wordWithGap": "непре_сказуемый",
    "fullWord": "непредсказуемый",
    "options": [
      "д",
      "т"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка на согласную (над-, под-, пред-): на письме всегда сохраняется буква Д."
  },
  {
    "id": "fipi10-383",
    "wordWithGap": "о_блеск",
    "fullWord": "отблеск",
    "options": [
      "т",
      "д"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка ОТ- (или об-/от-): на письме всегда сохраняется буква Т."
  },
  {
    "id": "fipi10-384",
    "wordWithGap": "по_точить",
    "fullWord": "подточить",
    "options": [
      "д",
      "т"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка на согласную (над-, под-, пред-): на письме всегда сохраняется буква Д."
  },
  {
    "id": "fipi10-385",
    "wordWithGap": "нер_ссказанный",
    "fullWord": "нерассказанный",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-386",
    "wordWithGap": "под_спел",
    "fullWord": "подоспел",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-387",
    "wordWithGap": "н_илучший",
    "fullWord": "наилучший",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-388",
    "wordWithGap": "пр_рывистое",
    "fullWord": "прерывистое",
    "parenthetical": "движение",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРЕ- в значении «пере-» (с перерывами)."
  },
  {
    "id": "fipi10-389",
    "wordWithGap": "_дравницы",
    "fullWord": "здравницы",
    "parenthetical": "всероссийские",
    "options": [
      "з",
      "с"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В словах «здание, здоровье, здравница, ни зги» буква З является частью корня (приставки з- в русском языке не существует)."
  },
  {
    "id": "fipi10-390",
    "wordWithGap": "обе_главить",
    "fullWord": "обезглавить",
    "options": [
      "з",
      "с"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед звонким согласным корня пишется буква З."
  },
  {
    "id": "fipi10-391",
    "wordWithGap": "во_даяние",
    "fullWord": "воздаяние",
    "options": [
      "з",
      "с"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед звонким согласным корня пишется буква З."
  },
  {
    "id": "fipi10-392",
    "wordWithGap": "в_зомнить",
    "fullWord": "возомнить",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-393",
    "wordWithGap": "пред_ставить",
    "fullWord": "предоставить",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-394",
    "wordWithGap": "з_облачные",
    "fullWord": "заоблачные",
    "parenthetical": "цены",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-395",
    "wordWithGap": "пре_приниматель",
    "fullWord": "предприниматель",
    "options": [
      "д",
      "т"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка на согласную (над-, под-, пред-): на письме всегда сохраняется буква Д."
  },
  {
    "id": "fipi10-396",
    "wordWithGap": "по_сказка",
    "fullWord": "подсказка",
    "parenthetical": "в загадке",
    "options": [
      "д",
      "т"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка на согласную (над-, под-, пред-): на письме всегда сохраняется буква Д."
  },
  {
    "id": "fipi10-397",
    "wordWithGap": "пред_юньский",
    "fullWord": "предыюньский",
    "options": [
      "ы",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После русской приставки, оканчивающейся на СОГЛАСНУЮ (кроме меж- и сверх-), начальная гласная И корня переходит в Ы (исключение: взимать)."
  },
  {
    "id": "fipi10-398",
    "wordWithGap": "по_тапливать",
    "fullWord": "подтапливать",
    "options": [
      "д",
      "т"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка на согласную (над-, под-, пред-): на письме всегда сохраняется буква Д."
  },
  {
    "id": "fipi10-399",
    "wordWithGap": "пр_студа",
    "fullWord": "простуда",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка ПРО- (прообраз, проверка): пишется буква О."
  },
  {
    "id": "fipi10-400",
    "wordWithGap": "р_зровнять",
    "fullWord": "разровнять",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Приставка РАЗ- (РАС-) / РОЗ- (РОС-): без ударения пишется А, под ударением — О."
  },
  {
    "id": "fipi10-401",
    "wordWithGap": "спорт_нвентарь",
    "fullWord": "спортинвентарь",
    "options": [
      "и",
      "ы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В сложносокращённых словах (пединститут, мединститут, спортинвентарь) буква И в начале второй основы сохраняется."
  },
  {
    "id": "fipi10-402",
    "wordWithGap": "и_рисованный",
    "fullWord": "изрисованный",
    "options": [
      "з",
      "с"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед звонким согласным корня пишется буква З."
  },
  {
    "id": "fipi10-403",
    "wordWithGap": "пр_двзятый",
    "fullWord": "предвзятый",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка ПРЕД-: буква Е пишется всегда независимо от произношения."
  },
  {
    "id": "fipi10-404",
    "wordWithGap": "н_зводить",
    "fullWord": "низводить",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Приставки НИЗ- / НИС- (в значении «вниз»): всегда пишутся с буквой И (низводить, нисходящий)."
  },
  {
    "id": "fipi10-405",
    "wordWithGap": "пр_дать",
    "fullWord": "предать",
    "parenthetical": "друга",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРЕ- в значении «пере-» (передать врагу, изменить другу; не путать с «придать форму»)."
  },
  {
    "id": "fipi10-406",
    "wordWithGap": "_дачу",
    "fullWord": "сдачу",
    "parenthetical": "дать",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка С- (в том числе после приставки НЕ-: несдержанный, несдобровать, несговорчивый): пишется С независимо от звонкости/глухости следующего согласного."
  },
  {
    "id": "fipi10-407",
    "wordWithGap": "не_гораемый",
    "fullWord": "несгораемый",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-408",
    "wordWithGap": "супер_ядро",
    "fullWord": "суперъядро",
    "options": [
      "ъ",
      "ь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ъ пишется после приставки (или первой части сложных слов двух-/трёх-) на согласную перед буквами Е, Ё, Ю, Я."
  },
  {
    "id": "fipi10-409",
    "wordWithGap": "пр_язык",
    "fullWord": "праязык",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Приставка ПРА- со значением древности, первоначальности, отдалённой степени родства (праязык, прародина, прадедушка, праславянский)."
  },
  {
    "id": "fipi10-410",
    "wordWithGap": "пр_дзаказ",
    "fullWord": "предзаказ",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка ПРЕД-: буква Е пишется всегда независимо от произношения."
  },
  {
    "id": "fipi10-411",
    "wordWithGap": "пр_седания",
    "fullWord": "приседания",
    "parenthetical": "со штангой",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- в значении неполноты действия (неполное сгибание ног)."
  },
  {
    "id": "fipi10-412",
    "wordWithGap": "ра_каяние",
    "fullWord": "раскаяние",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-413",
    "wordWithGap": "изра_ходовать",
    "fullWord": "израсходовать",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед глухим согласным корня пишется буква С."
  },
  {
    "id": "fipi10-414",
    "wordWithGap": "с_знова",
    "fullWord": "сызнова",
    "options": [
      "ы",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После русской приставки, оканчивающейся на СОГЛАСНУЮ (кроме меж- и сверх-), начальная гласная И корня переходит в Ы (исключение: взимать)."
  },
  {
    "id": "fipi10-415",
    "wordWithGap": "ар_ергард",
    "fullWord": "арьергард",
    "options": [
      "ь",
      "ъ"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ь пишется в корне (или перед окончанием) слова не после приставки перед буквами Е, Ё, Ю, Я, И (и в ряде заимствованных слов перед О: бульон)."
  },
  {
    "id": "fipi10-416",
    "wordWithGap": "л_ющийся",
    "fullWord": "льющийся",
    "parenthetical": "свет",
    "options": [
      "ь",
      "ъ"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ь пишется в корне (или перед окончанием) слова не после приставки перед буквами Е, Ё, Ю, Я, И (и в ряде заимствованных слов перед О: бульон)."
  },
  {
    "id": "fipi10-417",
    "wordWithGap": "раз_ехаться",
    "fullWord": "разъехаться",
    "options": [
      "ъ",
      "ь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ъ пишется после приставки (или первой части сложных слов двух-/трёх-) на согласную перед буквами Е, Ё, Ю, Я."
  },
  {
    "id": "fipi10-418",
    "wordWithGap": "раз_брать",
    "fullWord": "разобрать",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-419",
    "wordWithGap": "п_дкараулить",
    "fullWord": "подкараулить",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-420",
    "wordWithGap": "пр_ёмник",
    "fullWord": "приёмник",
    "parenthetical": "включить",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- в значении присоединения/получения (устройство, принимающее сигнал)."
  },
  {
    "id": "fipi10-421",
    "wordWithGap": "_ги",
    "fullWord": "зги",
    "parenthetical": "не видно ни",
    "options": [
      "з",
      "с"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В словах «здание, здоровье, здравница, ни зги» буква З является частью корня (приставки з- в русском языке не существует)."
  },
  {
    "id": "fipi10-422",
    "wordWithGap": "_дание",
    "fullWord": "здание",
    "parenthetical": "отремонтировать",
    "options": [
      "з",
      "с"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В словах «здание, здоровье, здравница, ни зги» буква З является частью корня (приставки з- в русском языке не существует)."
  },
  {
    "id": "fipi10-423",
    "wordWithGap": "бли_сидящий",
    "fullWord": "близсидящий",
    "options": [
      "з",
      "с"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Корень -близ- оканчивается на З независимо от следующего согласного (близсидящий)."
  },
  {
    "id": "fipi10-424",
    "wordWithGap": "за_нтересоваться",
    "fullWord": "заинтересоваться",
    "options": [
      "и",
      "ы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После русской приставки, оканчивающейся на ГЛАСНУЮ (по-, за-, на-), буква И в начале корня сохраняется."
  },
  {
    "id": "fipi10-425",
    "wordWithGap": "суб_ядерный",
    "fullWord": "субъядерный",
    "options": [
      "ъ",
      "ь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ъ пишется после приставки (или первой части сложных слов двух-/трёх-) на согласную перед буквами Е, Ё, Ю, Я."
  },
  {
    "id": "fipi10-426",
    "wordWithGap": "конт_удар",
    "fullWord": "контрудар",
    "options": [
      "р",
      "ръ",
      "рь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Перед гласной У разделительный Ъ не пишется (Ъ пишется после приставки на согласную только перед Е, Ё, Ю, Я)."
  },
  {
    "id": "fipi10-427",
    "wordWithGap": "п_дарить",
    "fullWord": "подарить",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка (по-, до-, о-, со-, об-, под-, от-, про-, за-, на-, над-): гласная в приставке всегда пишется одинаково независимо от произношения."
  },
  {
    "id": "fipi10-428",
    "wordWithGap": "пр_ветривать",
    "fullWord": "проветривать",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка ПРО- (прообраз, проверка): пишется буква О."
  }
];

const FIPI_PART_6: WordEntry[] = [
  {
    "id": "fipi10-429",
    "wordWithGap": "пр_стыдил",
    "fullWord": "пристыдил",
    "parenthetical": "друга",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- в значении доведения действия до результата / приближения."
  },
  {
    "id": "fipi10-430",
    "wordWithGap": "не_добный",
    "fullWord": "несдобный",
    "parenthetical": "пирог",
    "options": [
      "с",
      "з"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка С- (в том числе после приставки НЕ-: несдержанный, несдобровать, несговорчивый): пишется С независимо от звонкости/глухости следующего согласного."
  },
  {
    "id": "fipi10-431",
    "wordWithGap": "ра_гореться",
    "fullWord": "разгореться",
    "options": [
      "з",
      "с"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед звонким согласным корня пишется буква З."
  },
  {
    "id": "fipi10-432",
    "wordWithGap": "во_держание",
    "fullWord": "воздержание",
    "parenthetical": "от пищи",
    "options": [
      "з",
      "с"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "В приставках на -З/-С перед звонким согласным корня пишется буква З."
  },
  {
    "id": "fipi10-433",
    "wordWithGap": "пред_нфарктное",
    "fullWord": "предынфарктное",
    "parenthetical": "состояние",
    "options": [
      "ы",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "После русской приставки, оканчивающейся на СОГЛАСНУЮ (кроме меж- и сверх-), начальная гласная И корня переходит в Ы (исключение: взимать)."
  },
  {
    "id": "fipi10-434",
    "wordWithGap": "по_веска",
    "fullWord": "подвеска",
    "parenthetical": "с изумрудом",
    "options": [
      "д",
      "т"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка на согласную (над-, под-, пред-): на письме всегда сохраняется буква Д."
  },
  {
    "id": "fipi10-435",
    "wordWithGap": "на_ставить",
    "fullWord": "надставить",
    "parenthetical": "платье",
    "options": [
      "д",
      "т"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка на согласную (над-, под-, пред-): на письме всегда сохраняется буква Д."
  },
  {
    "id": "fipi10-436",
    "wordWithGap": "пре_защита",
    "fullWord": "предзащита",
    "parenthetical": "диссертации",
    "options": [
      "д",
      "т"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка на согласную (над-, под-, пред-): на письме всегда сохраняется буква Д."
  },
  {
    "id": "fipi10-437",
    "wordWithGap": "о_бой",
    "fullWord": "отбой",
    "options": [
      "т",
      "д"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка ОТ- (или об-/от-): на письме всегда сохраняется буква Т."
  },
  {
    "id": "fipi10-438",
    "wordWithGap": "пр_бытие",
    "fullWord": "прибытие",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "subTopic": "pre_pri",
    "rule": "Приставка ПРИ- в значении приближения (приезд, прибытие; не путать с «пребывать» — находиться)."
  },
  {
    "id": "fipi10-439",
    "wordWithGap": "трёх_язычный",
    "fullWord": "трёхъязычный",
    "options": [
      "ъ",
      "ь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ъ пишется после приставки (или первой части сложных слов двух-/трёх-) на согласную перед буквами Е, Ё, Ю, Я."
  },
  {
    "id": "fipi10-440",
    "wordWithGap": "на_кусил",
    "fullWord": "надкусил",
    "options": [
      "д",
      "т"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Неизменяемая приставка на согласную (над-, под-, пред-): на письме всегда сохраняется буква Д."
  },
  {
    "id": "fipi10-441",
    "wordWithGap": "необ_ятный",
    "fullWord": "необъятный",
    "options": [
      "ъ",
      "ь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 10,
    "rule": "Разделительный Ъ пишется после приставки (или первой части сложных слов двух-/трёх-) на согласную перед буквами Е, Ё, Ю, Я."
  },
  {
    "id": "fipi11-001",
    "wordWithGap": "груш_вый",
    "fullWord": "грушевый",
    "options": [
      "е",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В суффиксе прилагательного -ЕВ- после шипящих и Ц без ударения пишется буква Е (кварцевый, глянцевый, грушевый, рыжеватый)."
  },
  {
    "id": "fipi11-002",
    "wordWithGap": "устра_вать",
    "fullWord": "устраивать",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ИВА-: в форме 1-го лица ед.ч. наст./буд. времени гласный сохраняется (я устраиваю, расспрашиваю, обнадёживаю, наслаиваюсь)."
  },
  {
    "id": "fipi11-003",
    "wordWithGap": "въедл_вый",
    "fullWord": "въедливый",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Неизменяемый суффикс прилагательного -ЛИВ- / -ЧИВ- всегда пишется с буквой И."
  },
  {
    "id": "fipi11-004",
    "wordWithGap": "посме_ваться",
    "fullWord": "посмеиваться",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ИВА-: в форме 1-го лица ед.ч. наст./буд. времени гласный сохраняется (я устраиваю, расспрашиваю, обнадёживаю, наслаиваюсь)."
  },
  {
    "id": "fipi11-005",
    "wordWithGap": "запот_вавший",
    "fullWord": "запотевавший",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ЕВА-: в форме 1-го лица ед.ч. глагол оканчивается на -ЮЮ (отвоюю, горюю, врачую, ночую, запотеваю)."
  },
  {
    "id": "fipi11-006",
    "wordWithGap": "питом_ц",
    "fullWord": "питомец",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В существительных мужского рода (и формах мн.ч.) пишется суффикс -ЕЦ- (питомец, владелец, хитрецы, мудрецы)."
  },
  {
    "id": "fipi11-007",
    "wordWithGap": "завид_вать",
    "fullWord": "завидовать",
    "options": [
      "о",
      "ы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ОВА-: в форме 1-го лица ед.ч. глагол оканчивается на -УЮ (завидую, исследую, советую, заведую, командую, беседую, попробую, аплодирую, программирую, потребую)."
  },
  {
    "id": "fipi11-008",
    "wordWithGap": "ма_лся",
    "fullWord": "маялся",
    "options": [
      "я",
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Гласная перед -ТЬ/-Л-/-ВШ- в инфинитиве и формах прошедшего времени сохраняется по словарному облику основы (маяться, отчаяться, раскаяться, кашлять, посеять, лелеять)."
  },
  {
    "id": "fipi11-009",
    "wordWithGap": "отча_ться",
    "fullWord": "отчаяться",
    "options": [
      "я",
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Гласная перед -ТЬ/-Л-/-ВШ- в инфинитиве и формах прошедшего времени сохраняется по словарному облику основы (маяться, отчаяться, раскаяться, кашлять, посеять, лелеять)."
  },
  {
    "id": "fipi11-010",
    "wordWithGap": "запрост_",
    "fullWord": "запросто",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Наречие с приставкой В-, НА-, ЗА- (или от приставочного прилагательного, как «досрочно» от «досрочный»): на конце пишется суффикс -О (в окно, на окно, за окно)."
  },
  {
    "id": "fipi11-011",
    "wordWithGap": "накрепк_",
    "fullWord": "накрепко",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Наречие с приставкой В-, НА-, ЗА- (или от приставочного прилагательного, как «досрочно» от «досрочный»): на конце пишется суффикс -О (в окно, на окно, за окно)."
  },
  {
    "id": "fipi11-012",
    "wordWithGap": "завис_ть",
    "fullWord": "зависеть",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Гласная перед суффиксом -ТЬ/-Л-/-В- сохраняется такой же, как в инфинитиве: обидеть, ненавидеть, зависеть, отклеить, заметить, утратить."
  },
  {
    "id": "fipi11-013",
    "wordWithGap": "надрыв_стый",
    "fullWord": "надрывистый",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Неизменяемый суффикс прилагательного -ИСТ- всегда пишется с буквой И."
  },
  {
    "id": "fipi11-014",
    "wordWithGap": "заносч_вый",
    "fullWord": "заносчивый",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Неизменяемый суффикс прилагательного -ЛИВ- / -ЧИВ- всегда пишется с буквой И."
  },
  {
    "id": "fipi11-015",
    "wordWithGap": "талантл_вый",
    "fullWord": "талантливый",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Неизменяемый суффикс прилагательного -ЛИВ- / -ЧИВ- всегда пишется с буквой И."
  },
  {
    "id": "fipi11-016",
    "wordWithGap": "пугов_ца",
    "fullWord": "пуговица",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В существительных женского рода пишется суффикс -ИЦ- (пуговица, луковица, сахарница, волшебница, медведица)."
  },
  {
    "id": "fipi11-017",
    "wordWithGap": "отво_вать",
    "fullWord": "отвоевать",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ЕВА-: в форме 1-го лица ед.ч. глагол оканчивается на -ЮЮ (отвоюю, горюю, врачую, ночую, запотеваю)."
  },
  {
    "id": "fipi11-018",
    "wordWithGap": "звоноч_к",
    "fullWord": "звоночек",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс существительного -ЕК-: при склонении гласная выпадает (звоночек — звоночка, ножичек — ножичка, мотылёчек — мотылёчка, подарочек — подарочка, кармашек — кармашка, дружочек — дружочка, горошек — горошка)."
  },
  {
    "id": "fipi11-019",
    "wordWithGap": "просматр_вая",
    "fullWord": "просматривая",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ИВА-: в форме 1-го лица ед.ч. наст./буд. времени гласный сохраняется (я устраиваю, расспрашиваю, обнадёживаю, наслаиваюсь)."
  },
  {
    "id": "fipi11-020",
    "wordWithGap": "миндал_вый",
    "fullWord": "миндалевый",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Безударный суффикс прилагательного -ЕВ- (сиреневый, фланелевый, миндалевый, фасолевый, магниевый, алюминиевый, гелевый, тканевый, щавелевый, никелевый, тюлевый, пулевой, вермишелевый, отраслевой, гречневый, рулевой, целевой, ландышевый, ливневые)."
  },
  {
    "id": "fipi11-021",
    "wordWithGap": "карманч_к",
    "fullWord": "карманчик",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс существительного -ИК-: при склонении гласная сохраняется (карманчик — карманчика, ковшик — ковшика)."
  },
  {
    "id": "fipi11-022",
    "wordWithGap": "медвеж_нок",
    "fullWord": "медвежонок",
    "options": [
      "о",
      "ё"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В суффиксах существительных и прилагательных (-ок-, -онк-, -онок-, -ов-, -овк-) после шипящих под ударением пишется О (бочонок, крючок, медвежонок, ручонка, ножовка, камышовый)."
  },
  {
    "id": "fipi11-023",
    "wordWithGap": "горяч_",
    "fullWord": "горячо",
    "parenthetical": "любить",
    "options": [
      "о",
      "ё"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "На конце наречия после шипящего под ударением пишется О (горячо, хорошо; исключение — ещё)."
  },
  {
    "id": "fipi11-024",
    "wordWithGap": "замет_в",
    "fullWord": "заметив",
    "parenthetical": "добычу",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Гласная перед суффиксом -ТЬ/-Л-/-В- сохраняется такой же, как в инфинитиве: обидеть, ненавидеть, зависеть, отклеить, заметить, утратить."
  },
  {
    "id": "fipi11-025",
    "wordWithGap": "толщ_на",
    "fullWord": "толщина",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ИН- в существительном «толщина» (всегда с И)."
  },
  {
    "id": "fipi11-026",
    "wordWithGap": "размеж_ваться",
    "fullWord": "размежеваться",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ЕВА-: в форме 1-го лица ед.ч. глагол оканчивается на -ЮЮ (отвоюю, горюю, врачую, ночую, запотеваю)."
  },
  {
    "id": "fipi11-027",
    "wordWithGap": "кож_ный",
    "fullWord": "кожаный",
    "parenthetical": "ремень",
    "options": [
      "а",
      "я"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Отымённое прилагательное с суффиксом -АН- (после твёрдых согласных и шипящих): кожаный / кожаная."
  },
  {
    "id": "fipi11-028",
    "wordWithGap": "марл_вая",
    "fullWord": "марлевая",
    "parenthetical": "повязка",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ЕВА-: в форме 1-го лица ед.ч. глагол оканчивается на -ЮЮ (отвоюю, горюю, врачую, ночую, запотеваю)."
  },
  {
    "id": "fipi11-029",
    "wordWithGap": "неряшл_во",
    "fullWord": "неряшливо",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Слово образовано от прилагательного с суффиксом -ЛИВ-/-ЧИВ- (неряшливый, надоедливый, кокетливый, приветливый, опрометчивый, изменчивый), поэтому сохраняется буква И."
  },
  {
    "id": "fipi11-030",
    "wordWithGap": "скромн_нький",
    "fullWord": "скромненький",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Уменьшительно-ласкательный суффикс прилагательных -ЕНЬК- (после мягких и твёрдых согласных, кроме г/к/х) всегда пишется с Е."
  },
  {
    "id": "fipi11-031",
    "wordWithGap": "крюч_к",
    "fullWord": "крючок",
    "options": [
      "о",
      "ё"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В суффиксах существительных и прилагательных (-ок-, -онк-, -онок-, -ов-, -овк-) после шипящих под ударением пишется О (бочонок, крючок, медвежонок, ручонка, ножовка, камышовый)."
  },
  {
    "id": "fipi11-032",
    "wordWithGap": "издавн_",
    "fullWord": "издавна",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Наречие с приставкой ИЗ-, ДО-, С- (образовано от бесприставочного прилагательного): на конце пишется суффикс -А (проверочное «окно»: из окна, до окна, с окна)."
  },
  {
    "id": "fipi11-033",
    "wordWithGap": "повизг_вать",
    "fullWord": "повизгивать",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ИВА-: в форме 1-го лица ед.ч. наст./буд. времени гласный сохраняется (я устраиваю, расспрашиваю, обнадёживаю, наслаиваюсь)."
  },
  {
    "id": "fipi11-034",
    "wordWithGap": "глин_стый",
    "fullWord": "глинистый",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Неизменяемый суффикс прилагательного -ИСТ- всегда пишется с буквой И."
  },
  {
    "id": "fipi11-035",
    "wordWithGap": "расчётл_вый",
    "fullWord": "расчётливый",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Неизменяемый суффикс прилагательного -ЛИВ- / -ЧИВ- всегда пишется с буквой И."
  },
  {
    "id": "fipi11-036",
    "wordWithGap": "ливн_вые",
    "fullWord": "ливневые",
    "parenthetical": "дожди",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Безударный суффикс прилагательного -ЕВ- (сиреневый, фланелевый, миндалевый, фасолевый, магниевый, алюминиевый, гелевый, тканевый, щавелевый, никелевый, тюлевый, пулевой, вермишелевый, отраслевой, гречневый, рулевой, целевой, ландышевый, ливневые)."
  },
  {
    "id": "fipi11-037",
    "wordWithGap": "откле_ть",
    "fullWord": "отклеить",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Гласная перед суффиксом -ТЬ/-Л-/-В- сохраняется такой же, как в инфинитиве: обидеть, ненавидеть, зависеть, отклеить, заметить, утратить."
  },
  {
    "id": "fipi11-038",
    "wordWithGap": "уклонч_вый",
    "fullWord": "уклончивый",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Неизменяемый суффикс прилагательного -ЛИВ- / -ЧИВ- всегда пишется с буквой И."
  },
  {
    "id": "fipi11-039",
    "wordWithGap": "сирен_ватый",
    "fullWord": "сиреневатый",
    "options": [
      "е",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В прилагательных с суффиксом -ЕВАТ- после мягких согласных, шипящих и гласных пишется Е (сиреневатый, ноздреватый, синеватый, витиеватый)."
  },
  {
    "id": "fipi11-040",
    "wordWithGap": "лед_ной",
    "fullWord": "ледяной",
    "parenthetical": "покров",
    "options": [
      "я",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В отымённых прилагательных со значением материала или признака пишется суффикс -ЯН- (ледяной, торфяной, глиняный, водяной, берестяной, серебряный, дровяной, костяной, нефтяной, платяной, земляной)."
  },
  {
    "id": "fipi11-041",
    "wordWithGap": "сгущ_нное",
    "fullWord": "сгущённое",
    "parenthetical": "молоко",
    "options": [
      "ё",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В отглагольных образованиях (причастиях сгущённое, решённый, напряжённый; глаголах размежёвывать; существительных ночёвка, тушёнка) и в суффиксе -ЁР- (дирижёр) после шипящих под ударением пишется Ё."
  },
  {
    "id": "fipi11-042",
    "wordWithGap": "ноч_вка",
    "fullWord": "ночёвка",
    "options": [
      "ё",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В отглагольных образованиях (причастиях сгущённое, решённый, напряжённый; глаголах размежёвывать; существительных ночёвка, тушёнка) и в суффиксе -ЁР- (дирижёр) после шипящих под ударением пишется Ё."
  },
  {
    "id": "fipi11-043",
    "wordWithGap": "отста_вать",
    "fullWord": "отстаивать",
    "parenthetical": "убеждения",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ИВА-: в форме 1-го лица ед.ч. наст./буд. времени гласный сохраняется (я устраиваю, расспрашиваю, обнадёживаю, наслаиваюсь)."
  },
  {
    "id": "fipi11-044",
    "wordWithGap": "солом_нка",
    "fullWord": "соломинка",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ИНК- пишется в словах, образованных от существительных на -ИНА (горошина — горошинка, соломина — соломинка)."
  },
  {
    "id": "fipi11-045",
    "wordWithGap": "остр_нький",
    "fullWord": "остренький",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Уменьшительно-ласкательный суффикс прилагательных -ЕНЬК- (после мягких и твёрдых согласных, кроме г/к/х) всегда пишется с Е."
  },
  {
    "id": "fipi11-046",
    "wordWithGap": "обнадёж_вать",
    "fullWord": "обнадёживать",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ИВА-: в форме 1-го лица ед.ч. наст./буд. времени гласный сохраняется (я устраиваю, расспрашиваю, обнадёживаю, наслаиваюсь)."
  },
  {
    "id": "fipi11-047",
    "wordWithGap": "привередл_вый",
    "fullWord": "привередливый",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Неизменяемый суффикс прилагательного -ЛИВ- / -ЧИВ- всегда пишется с буквой И."
  },
  {
    "id": "fipi11-048",
    "wordWithGap": "нож_вкой",
    "fullWord": "ножовкой",
    "parenthetical": "пилить",
    "options": [
      "о",
      "ё"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В суффиксах существительных и прилагательных (-ок-, -онк-, -онок-, -ов-, -овк-) после шипящих под ударением пишется О (бочонок, крючок, медвежонок, ручонка, ножовка, камышовый)."
  },
  {
    "id": "fipi11-049",
    "wordWithGap": "объезд_ик",
    "fullWord": "объездчик",
    "parenthetical": "лесной",
    "options": [
      "ч",
      "щ"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ЧИК- пишется в существительных после согласных Д, Т, З, С, Ж (объездчик, переплётчик, смазчик, разносчик)."
  },
  {
    "id": "fipi11-050",
    "wordWithGap": "свар_ик",
    "fullWord": "сварщик",
    "options": [
      "щ",
      "ч"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ЩИК- пишется после остальных согласных (кроме д, т, з, с, ж): сварщик, банщик."
  },
  {
    "id": "fipi11-051",
    "wordWithGap": "сосед_кий",
    "fullWord": "соседский",
    "options": [
      "с",
      "ц"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -СК- пишется в относительных прилагательных от основ, не оканчивающихся на к/ч/ц (перед -ск- конечные с/з/д основы сохраняются: матросский, соседский, французский)."
  },
  {
    "id": "fipi11-052",
    "wordWithGap": "тунгус_кий",
    "fullWord": "тунгусский",
    "options": [
      "с",
      "ц"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -СК- пишется в относительных прилагательных от основ, не оканчивающихся на к/ч/ц (перед -ск- конечные с/з/д основы сохраняются: матросский, соседский, французский)."
  },
  {
    "id": "fipi11-053",
    "wordWithGap": "выздоравл_вать",
    "fullWord": "выздоравливать",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ИВА-: в форме 1-го лица ед.ч. наст./буд. времени гласный сохраняется (я устраиваю, расспрашиваю, обнадёживаю, наслаиваюсь)."
  },
  {
    "id": "fipi11-054",
    "wordWithGap": "врач_вать",
    "fullWord": "врачевать",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ЕВА-: в форме 1-го лица ед.ч. глагол оканчивается на -ЮЮ (отвоюю, горюю, врачую, ночую, запотеваю)."
  },
  {
    "id": "fipi11-055",
    "wordWithGap": "наставнич_ство",
    "fullWord": "наставничество",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В отымённом существительном «наставничество» пишется суффикс -ЕСТВ-."
  },
  {
    "id": "fipi11-056",
    "wordWithGap": "ноздр_ватый",
    "fullWord": "ноздреватый",
    "options": [
      "е",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В прилагательных с суффиксом -ЕВАТ- после мягких согласных, шипящих и гласных пишется Е (сиреневатый, ноздреватый, синеватый, витиеватый)."
  },
  {
    "id": "fipi11-057",
    "wordWithGap": "расплывч_тый",
    "fullWord": "расплывчатый",
    "parenthetical": "силуэт",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Неизменяемый суффикс прилагательного -ЧАТ- всегда пишется с буквой А."
  },
  {
    "id": "fipi11-058",
    "wordWithGap": "отво_вавший",
    "fullWord": "отвоевавший",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ЕВА-: в форме 1-го лица ед.ч. глагол оканчивается на -ЮЮ (отвоюю, горюю, врачую, ночую, запотеваю)."
  },
  {
    "id": "fipi11-059",
    "wordWithGap": "претерп_вая",
    "fullWord": "претерпевая",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Глаголы с ударным суффиксом -ВА-: перед -ВА- сохраняется та же гласная Е, что и в основе без -ва- (затмевать — затмить, продлевать — продлить, застревать — застрять, ослабевать — ослабеть, овладевать — овладеть, преодолевать — преодолеть, подразумевать, заболевать, обуревать, претерпевать, одолевать, завладевать)."
  },
  {
    "id": "fipi11-060",
    "wordWithGap": "проста_вая",
    "fullWord": "простаивая",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ИВА-: в форме 1-го лица ед.ч. наст./буд. времени гласный сохраняется (я устраиваю, расспрашиваю, обнадёживаю, наслаиваюсь)."
  },
  {
    "id": "fipi11-061",
    "wordWithGap": "ненавид_вший",
    "fullWord": "ненавидевший",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Гласная перед суффиксом -ТЬ/-Л-/-В- сохраняется такой же, как в инфинитиве: обидеть, ненавидеть, зависеть, отклеить, заметить, утратить."
  },
  {
    "id": "fipi11-062",
    "wordWithGap": "исслед_вать",
    "fullWord": "исследовать",
    "options": [
      "о",
      "ы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ОВА-: в форме 1-го лица ед.ч. глагол оканчивается на -УЮ (завидую, исследую, советую, заведую, командую, беседую, попробую, аплодирую, программирую, потребую)."
  },
  {
    "id": "fipi11-063",
    "wordWithGap": "раздум_вать",
    "fullWord": "раздумывать",
    "options": [
      "ы",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ЫВА-: в форме 1-го лица ед.ч. суффикс сохраняется (я рассчитываю, раздумываю, разведываю, проигрываю)."
  },
  {
    "id": "fipi11-064",
    "wordWithGap": "продл_вающий",
    "fullWord": "продлевающий",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Глаголы с ударным суффиксом -ВА-: перед -ВА- сохраняется та же гласная Е, что и в основе без -ва- (затмевать — затмить, продлевать — продлить, застревать — застрять, ослабевать — ослабеть, овладевать — овладеть, преодолевать — преодолеть, подразумевать, заболевать, обуревать, претерпевать, одолевать, завладевать)."
  },
  {
    "id": "fipi11-065",
    "wordWithGap": "ослаб_вать",
    "fullWord": "ослабевать",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Глаголы с ударным суффиксом -ВА-: перед -ВА- сохраняется та же гласная Е, что и в основе без -ва- (затмевать — затмить, продлевать — продлить, застревать — застрять, ослабевать — ослабеть, овладевать — овладеть, преодолевать — преодолеть, подразумевать, заболевать, обуревать, претерпевать, одолевать, завладевать)."
  },
  {
    "id": "fipi11-066",
    "wordWithGap": "назойл_вый",
    "fullWord": "назойливый",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Неизменяемый суффикс прилагательного -ЛИВ- / -ЧИВ- всегда пишется с буквой И."
  },
  {
    "id": "fipi11-067",
    "wordWithGap": "яблон_вый",
    "fullWord": "яблоневый",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Безударный суффикс прилагательного -ЕВ- (сиреневый, фланелевый, миндалевый, фасолевый, магниевый, алюминиевый, гелевый, тканевый, щавелевый, никелевый, тюлевый, пулевой, вермишелевый, отраслевой, гречневый, рулевой, целевой, ландышевый, ливневые)."
  },
  {
    "id": "fipi11-068",
    "wordWithGap": "обустра_ваться",
    "fullWord": "обустраиваться",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ИВА-: в форме 1-го лица ед.ч. наст./буд. времени гласный сохраняется (я устраиваю, расспрашиваю, обнадёживаю, наслаиваюсь)."
  },
  {
    "id": "fipi11-069",
    "wordWithGap": "син_ватый",
    "fullWord": "синеватый",
    "options": [
      "е",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В прилагательных с суффиксом -ЕВАТ- после мягких согласных, шипящих и гласных пишется Е (сиреневатый, ноздреватый, синеватый, витиеватый)."
  },
  {
    "id": "fipi11-070",
    "wordWithGap": "вдумч_вый",
    "fullWord": "вдумчивый",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Неизменяемый суффикс прилагательного -ЛИВ- / -ЧИВ- всегда пишется с буквой И."
  },
  {
    "id": "fipi11-071",
    "wordWithGap": "улыбч_вый",
    "fullWord": "улыбчивый",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Неизменяемый суффикс прилагательного -ЛИВ- / -ЧИВ- всегда пишется с буквой И."
  },
  {
    "id": "fipi11-072",
    "wordWithGap": "порыв_стый",
    "fullWord": "порывистый",
    "parenthetical": "ветер",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Неизменяемый суффикс прилагательного -ИСТ- всегда пишется с буквой И."
  },
  {
    "id": "fipi11-073",
    "wordWithGap": "заботл_вый",
    "fullWord": "заботливый",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Неизменяемый суффикс прилагательного -ЛИВ- / -ЧИВ- всегда пишется с буквой И."
  },
  {
    "id": "fipi11-074",
    "wordWithGap": "луков_ца",
    "fullWord": "луковица",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В существительных женского рода пишется суффикс -ИЦ- (пуговица, луковица, сахарница, волшебница, медведица)."
  },
  {
    "id": "fipi11-075",
    "wordWithGap": "неуживч_вый",
    "fullWord": "неуживчивый",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Неизменяемый суффикс прилагательного -ЛИВ- / -ЧИВ- всегда пишется с буквой И."
  },
  {
    "id": "fipi11-076",
    "wordWithGap": "ножич_к",
    "fullWord": "ножичек",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс существительного -ЕК-: при склонении гласная выпадает (звоночек — звоночка, ножичек — ножичка, мотылёчек — мотылёчка, подарочек — подарочка, кармашек — кармашка, дружочек — дружочка, горошек — горошка)."
  },
  {
    "id": "fipi11-077",
    "wordWithGap": "обур_вают",
    "fullWord": "обуревают",
    "parenthetical": "чувства",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Глаголы с ударным суффиксом -ВА-: перед -ВА- сохраняется та же гласная Е, что и в основе без -ва- (затмевать — затмить, продлевать — продлить, застревать — застрять, ослабевать — ослабеть, овладевать — овладеть, преодолевать — преодолеть, подразумевать, заболевать, обуревать, претерпевать, одолевать, завладевать)."
  },
  {
    "id": "fipi11-078",
    "wordWithGap": "торф_ное",
    "fullWord": "торфяное",
    "parenthetical": "болото",
    "options": [
      "я",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В отымённых прилагательных со значением материала или признака пишется суффикс -ЯН- (ледяной, торфяной, глиняный, водяной, берестяной, серебряный, дровяной, костяной, нефтяной, платяной, земляной)."
  },
  {
    "id": "fipi11-079",
    "wordWithGap": "натри_вый",
    "fullWord": "натриевый",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Безударный суффикс прилагательного -ЕВ- (сиреневый, фланелевый, миндалевый, фасолевый, магниевый, алюминиевый, гелевый, тканевый, щавелевый, никелевый, тюлевый, пулевой, вермишелевый, отраслевой, гречневый, рулевой, целевой, ландышевый, ливневые)."
  },
  {
    "id": "fipi11-080",
    "wordWithGap": "мотылёч_к",
    "fullWord": "мотылёчек",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс существительного -ЕК-: при склонении гласная выпадает (звоночек — звоночка, ножичек — ножичка, мотылёчек — мотылёчка, подарочек — подарочка, кармашек — кармашка, дружочек — дружочка, горошек — горошка)."
  },
  {
    "id": "fipi11-081",
    "wordWithGap": "ландыш_вый",
    "fullWord": "ландышевый",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Безударный суффикс прилагательного -ЕВ- (сиреневый, фланелевый, миндалевый, фасолевый, магниевый, алюминиевый, гелевый, тканевый, щавелевый, никелевый, тюлевый, пулевой, вермишелевый, отраслевой, гречневый, рулевой, целевой, ландышевый, ливневые)."
  },
  {
    "id": "fipi11-082",
    "wordWithGap": "обеспеч_вать",
    "fullWord": "обеспечивать",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ИВА-: в форме 1-го лица ед.ч. наст./буд. времени гласный сохраняется (я устраиваю, расспрашиваю, обнадёживаю, наслаиваюсь)."
  },
  {
    "id": "fipi11-083",
    "wordWithGap": "обла_вая",
    "fullWord": "облаивая",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ИВА-: в форме 1-го лица ед.ч. наст./буд. времени гласный сохраняется (я устраиваю, расспрашиваю, обнадёживаю, наслаиваюсь)."
  },
  {
    "id": "fipi11-084",
    "wordWithGap": "кавказ_кий",
    "fullWord": "кавказский",
    "options": [
      "с",
      "ц"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -СК- пишется в относительных прилагательных от основ, не оканчивающихся на к/ч/ц (перед -ск- конечные с/з/д основы сохраняются: матросский, соседский, французский)."
  },
  {
    "id": "fipi11-085",
    "wordWithGap": "матрос_кий",
    "fullWord": "матросский",
    "options": [
      "с",
      "ц"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -СК- пишется в относительных прилагательных от основ, не оканчивающихся на к/ч/ц (перед -ск- конечные с/з/д основы сохраняются: матросский, соседский, французский)."
  },
  {
    "id": "fipi11-086",
    "wordWithGap": "разборч_вый",
    "fullWord": "разборчивый",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Неизменяемый суффикс прилагательного -ЛИВ- / -ЧИВ- всегда пишется с буквой И."
  },
  {
    "id": "fipi11-087",
    "wordWithGap": "подчёрк_вать",
    "fullWord": "подчёркивать",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ИВА-: в форме 1-го лица ед.ч. наст./буд. времени гласный сохраняется (я устраиваю, расспрашиваю, обнадёживаю, наслаиваюсь)."
  },
  {
    "id": "fipi11-088",
    "wordWithGap": "фасол_вый",
    "fullWord": "фасолевый",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Безударный суффикс прилагательного -ЕВ- (сиреневый, фланелевый, миндалевый, фасолевый, магниевый, алюминиевый, гелевый, тканевый, щавелевый, никелевый, тюлевый, пулевой, вермишелевый, отраслевой, гречневый, рулевой, целевой, ландышевый, ливневые)."
  },
  {
    "id": "fipi11-089",
    "wordWithGap": "недоум_вать",
    "fullWord": "недоумевать",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Глагол-исключение «недоумевать» (и «недоумевая»): перед ударным суффиксом -ВА- сохраняется Е."
  },
  {
    "id": "fipi11-090",
    "wordWithGap": "подароч_к",
    "fullWord": "подарочек",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс существительного -ЕК-: при склонении гласная выпадает (звоночек — звоночка, ножичек — ножичка, мотылёчек — мотылёчка, подарочек — подарочка, кармашек — кармашка, дружочек — дружочка, горошек — горошка)."
  },
  {
    "id": "fipi11-091",
    "wordWithGap": "нефт_ная",
    "fullWord": "нефтяная",
    "parenthetical": "скважина",
    "options": [
      "я",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В отымённых прилагательных со значением материала или признака пишется суффикс -ЯН- (ледяной, торфяной, глиняный, водяной, берестяной, серебряный, дровяной, костяной, нефтяной, платяной, земляной)."
  },
  {
    "id": "fipi11-092",
    "wordWithGap": "ветр_ная",
    "fullWord": "ветряная",
    "parenthetical": "мельница",
    "options": [
      "я",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Прилагательное «ветряная» (мельница, оспа — работающая силой ветра) пишется с суффиксом -ЯН- (не путать с «ветреный день» — с -ЕН-)."
  },
  {
    "id": "fipi11-093",
    "wordWithGap": "обид_ться",
    "fullWord": "обидеться",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Гласная перед суффиксом -ТЬ/-Л-/-В- сохраняется такой же, как в инфинитиве: обидеть, ненавидеть, зависеть, отклеить, заметить, утратить."
  },
  {
    "id": "fipi11-094",
    "wordWithGap": "черешн_вый",
    "fullWord": "черешневый",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Безударный суффикс прилагательного -ЕВ- (сиреневый, фланелевый, миндалевый, фасолевый, магниевый, алюминиевый, гелевый, тканевый, щавелевый, никелевый, тюлевый, пулевой, вермишелевый, отраслевой, гречневый, рулевой, целевой, ландышевый, ливневые)."
  },
  {
    "id": "fipi11-095",
    "wordWithGap": "надоедл_во",
    "fullWord": "надоедливо",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Слово образовано от прилагательного с суффиксом -ЛИВ-/-ЧИВ- (неряшливый, надоедливый, кокетливый, приветливый, опрометчивый, изменчивый), поэтому сохраняется буква И."
  },
  {
    "id": "fipi11-096",
    "wordWithGap": "обеспеч_нный",
    "fullWord": "обеспеченный",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В причастии от глагола на -ИТЬ («обеспечить») перед -НН- пишется Е."
  },
  {
    "id": "fipi11-097",
    "wordWithGap": "изворотл_вый",
    "fullWord": "изворотливый",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Неизменяемый суффикс прилагательного -ЛИВ- / -ЧИВ- всегда пишется с буквой И."
  },
  {
    "id": "fipi11-098",
    "wordWithGap": "усидч_вый",
    "fullWord": "усидчивый",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Неизменяемый суффикс прилагательного -ЛИВ- / -ЧИВ- всегда пишется с буквой И."
  },
  {
    "id": "fipi11-099",
    "wordWithGap": "перекле_вать",
    "fullWord": "переклеивать",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ИВА-: в форме 1-го лица ед.ч. наст./буд. времени гласный сохраняется (я устраиваю, расспрашиваю, обнадёживаю, наслаиваюсь)."
  },
  {
    "id": "fipi11-100",
    "wordWithGap": "рубаш_чный",
    "fullWord": "рубашечный",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В прилагательном «рубашечный» (беглый гласный Е в суффиксе) пишется Е."
  },
  {
    "id": "fipi11-101",
    "wordWithGap": "вдавл_вая",
    "fullWord": "вдавливая",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ИВА-: в форме 1-го лица ед.ч. наст./буд. времени гласный сохраняется (я устраиваю, расспрашиваю, обнадёживаю, наслаиваюсь)."
  },
  {
    "id": "fipi11-102",
    "wordWithGap": "магни_вый",
    "fullWord": "магниевый",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Безударный суффикс прилагательного -ЕВ- (сиреневый, фланелевый, миндалевый, фасолевый, магниевый, алюминиевый, гелевый, тканевый, щавелевый, никелевый, тюлевый, пулевой, вермишелевый, отраслевой, гречневый, рулевой, целевой, ландышевый, ливневые)."
  },
  {
    "id": "fipi11-103",
    "wordWithGap": "хитр_цы",
    "fullWord": "хитрецы",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В существительных мужского рода (и формах мн.ч.) пишется суффикс -ЕЦ- (питомец, владелец, хитрецы, мудрецы)."
  },
  {
    "id": "fipi11-104",
    "wordWithGap": "затм_вавший",
    "fullWord": "затмевавший",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Глаголы с ударным суффиксом -ВА-: перед -ВА- сохраняется та же гласная Е, что и в основе без -ва- (затмевать — затмить, продлевать — продлить, застревать — застрять, ослабевать — ослабеть, овладевать — овладеть, преодолевать — преодолеть, подразумевать, заболевать, обуревать, претерпевать, одолевать, завладевать)."
  },
  {
    "id": "fipi11-105",
    "wordWithGap": "молод_нький",
    "fullWord": "молоденький",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Уменьшительно-ласкательный суффикс прилагательных -ЕНЬК- (после мягких и твёрдых согласных, кроме г/к/х) всегда пишется с Е."
  },
  {
    "id": "fipi11-106",
    "wordWithGap": "камыш_вый",
    "fullWord": "камышовый",
    "options": [
      "о",
      "ё"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В суффиксах существительных и прилагательных (-ок-, -онк-, -онок-, -ов-, -овк-) после шипящих под ударением пишется О (бочонок, крючок, медвежонок, ручонка, ножовка, камышовый)."
  },
  {
    "id": "fipi11-107",
    "wordWithGap": "кармаш_к",
    "fullWord": "кармашек",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс существительного -ЕК-: при склонении гласная выпадает (звоночек — звоночка, ножичек — ножичка, мотылёчек — мотылёчка, подарочек — подарочка, кармашек — кармашка, дружочек — дружочка, горошек — горошка)."
  }
];

const FIPI_PART_7: WordEntry[] = [
  {
    "id": "fipi11-108",
    "wordWithGap": "забол_вающий",
    "fullWord": "заболевающий",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Глаголы с ударным суффиксом -ВА-: перед -ВА- сохраняется та же гласная Е, что и в основе без -ва- (затмевать — затмить, продлевать — продлить, застревать — застрять, ослабевать — ослабеть, овладевать — овладеть, преодолевать — преодолеть, подразумевать, заболевать, обуревать, претерпевать, одолевать, завладевать)."
  },
  {
    "id": "fipi11-109",
    "wordWithGap": "овлад_вать",
    "fullWord": "овладевать",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Глаголы с ударным суффиксом -ВА-: перед -ВА- сохраняется та же гласная Е, что и в основе без -ва- (затмевать — затмить, продлевать — продлить, застревать — застрять, ослабевать — ослабеть, овладевать — овладеть, преодолевать — преодолеть, подразумевать, заболевать, обуревать, претерпевать, одолевать, завладевать)."
  },
  {
    "id": "fipi11-110",
    "wordWithGap": "неприветл_вый",
    "fullWord": "неприветливый",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Неизменяемый суффикс прилагательного -ЛИВ- / -ЧИВ- всегда пишется с буквой И."
  },
  {
    "id": "fipi11-111",
    "wordWithGap": "лед_нить",
    "fullWord": "леденить",
    "parenthetical": "душу",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В глаголе «леденить» (от «ледяной» / суффикс -ен-) пишется Е."
  },
  {
    "id": "fipi11-112",
    "wordWithGap": "рассматр_вая",
    "fullWord": "рассматривая",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ИВА-: в форме 1-го лица ед.ч. наст./буд. времени гласный сохраняется (я устраиваю, расспрашиваю, обнадёживаю, наслаиваюсь)."
  },
  {
    "id": "fipi11-113",
    "wordWithGap": "раска_лся",
    "fullWord": "раскаялся",
    "options": [
      "я",
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Гласная перед -ТЬ/-Л-/-ВШ- в инфинитиве и формах прошедшего времени сохраняется по словарному облику основы (маяться, отчаяться, раскаяться, кашлять, посеять, лелеять)."
  },
  {
    "id": "fipi11-114",
    "wordWithGap": "глин_ный",
    "fullWord": "глиняный",
    "parenthetical": "кувшин",
    "options": [
      "я",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В отымённых прилагательных со значением материала или признака пишется суффикс -ЯН- (ледяной, торфяной, глиняный, водяной, берестяной, серебряный, дровяной, костяной, нефтяной, платяной, земляной)."
  },
  {
    "id": "fipi11-115",
    "wordWithGap": "застра_вать",
    "fullWord": "застраивать",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ИВА-: в форме 1-го лица ед.ч. наст./буд. времени гласный сохраняется (я устраиваю, расспрашиваю, обнадёживаю, наслаиваюсь)."
  },
  {
    "id": "fipi11-116",
    "wordWithGap": "завистл_вый",
    "fullWord": "завистливый",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Неизменяемый суффикс прилагательного -ЛИВ- / -ЧИВ- всегда пишется с буквой И."
  },
  {
    "id": "fipi11-117",
    "wordWithGap": "вывеш_вать",
    "fullWord": "вывешивать",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ИВА-: в форме 1-го лица ед.ч. наст./буд. времени гласный сохраняется (я устраиваю, расспрашиваю, обнадёживаю, наслаиваюсь)."
  },
  {
    "id": "fipi11-118",
    "wordWithGap": "кокетл_во",
    "fullWord": "кокетливо",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Слово образовано от прилагательного с суффиксом -ЛИВ-/-ЧИВ- (неряшливый, надоедливый, кокетливый, приветливый, опрометчивый, изменчивый), поэтому сохраняется буква И."
  },
  {
    "id": "fipi11-119",
    "wordWithGap": "сладк_ватый",
    "fullWord": "сладковатый",
    "options": [
      "о",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В прилагательных с суффиксом -ОВАТ- после твёрдых согласных пишется О (сладковатый)."
  },
  {
    "id": "fipi11-120",
    "wordWithGap": "подразум_вая",
    "fullWord": "подразумевая",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Глаголы с ударным суффиксом -ВА-: перед -ВА- сохраняется та же гласная Е, что и в основе без -ва- (затмевать — затмить, продлевать — продлить, застревать — застрять, ослабевать — ослабеть, овладевать — овладеть, преодолевать — преодолеть, подразумевать, заболевать, обуревать, претерпевать, одолевать, завладевать)."
  },
  {
    "id": "fipi11-121",
    "wordWithGap": "налаж_вать",
    "fullWord": "налаживать",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ИВА-: в форме 1-го лица ед.ч. наст./буд. времени гласный сохраняется (я устраиваю, расспрашиваю, обнадёживаю, наслаиваюсь)."
  },
  {
    "id": "fipi11-122",
    "wordWithGap": "алюмини_вый",
    "fullWord": "алюминиевый",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Безударный суффикс прилагательного -ЕВ- (сиреневый, фланелевый, миндалевый, фасолевый, магниевый, алюминиевый, гелевый, тканевый, щавелевый, никелевый, тюлевый, пулевой, вермишелевый, отраслевой, гречневый, рулевой, целевой, ландышевый, ливневые)."
  },
  {
    "id": "fipi11-123",
    "wordWithGap": "раскра_вать",
    "fullWord": "раскраивать",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ИВА-: в форме 1-го лица ед.ч. наст./буд. времени гласный сохраняется (я устраиваю, расспрашиваю, обнадёживаю, наслаиваюсь)."
  },
  {
    "id": "fipi11-124",
    "wordWithGap": "болот_стая",
    "fullWord": "болотистая",
    "parenthetical": "местность",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Неизменяемый суффикс прилагательного -ИСТ- всегда пишется с буквой И."
  },
  {
    "id": "fipi11-125",
    "wordWithGap": "обезлюд_ли",
    "fullWord": "обезлюдели",
    "parenthetical": "улицы",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Непереходный глагол на -ЕТЬ («улицы обезлюдели», «реки обезводели» — сами стали безлюдными/безводными) пишется с Е."
  },
  {
    "id": "fipi11-126",
    "wordWithGap": "берест_ной",
    "fullWord": "берестяной",
    "options": [
      "я",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В отымённых прилагательных со значением материала или признака пишется суффикс -ЯН- (ледяной, торфяной, глиняный, водяной, берестяной, серебряный, дровяной, костяной, нефтяной, платяной, земляной)."
  },
  {
    "id": "fipi11-127",
    "wordWithGap": "горош_нка",
    "fullWord": "горошинка",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ИНК- пишется в словах, образованных от существительных на -ИНА (горошина — горошинка, соломина — соломинка)."
  },
  {
    "id": "fipi11-128",
    "wordWithGap": "передёрг_вая",
    "fullWord": "передёргивая",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ИВА-: в форме 1-го лица ед.ч. наст./буд. времени гласный сохраняется (я устраиваю, расспрашиваю, обнадёживаю, наслаиваюсь)."
  },
  {
    "id": "fipi11-129",
    "wordWithGap": "владел_ц",
    "fullWord": "владелец",
    "parenthetical": "новый",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В существительных мужского рода (и формах мн.ч.) пишется суффикс -ЕЦ- (питомец, владелец, хитрецы, мудрецы)."
  },
  {
    "id": "fipi11-130",
    "wordWithGap": "француз_кий",
    "fullWord": "французский",
    "options": [
      "с",
      "ц"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -СК- пишется в относительных прилагательных от основ, не оканчивающихся на к/ч/ц (перед -ск- конечные с/з/д основы сохраняются: матросский, соседский, французский)."
  },
  {
    "id": "fipi11-131",
    "wordWithGap": "англо-рус_кий",
    "fullWord": "англо-русский",
    "options": [
      "с",
      "ц"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -СК- пишется в относительных прилагательных от основ, не оканчивающихся на к/ч/ц (перед -ск- конечные с/з/д основы сохраняются: матросский, соседский, французский)."
  },
  {
    "id": "fipi11-132",
    "wordWithGap": "обезвод_ли",
    "fullWord": "обезводели",
    "parenthetical": "реки в жару",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Непереходный глагол на -ЕТЬ («улицы обезлюдели», «реки обезводели» — сами стали безлюдными/безводными) пишется с Е."
  },
  {
    "id": "fipi11-133",
    "wordWithGap": "вод_ной",
    "fullWord": "водяной",
    "options": [
      "я",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В отымённых прилагательных со значением материала или признака пишется суффикс -ЯН- (ледяной, торфяной, глиняный, водяной, берестяной, серебряный, дровяной, костяной, нефтяной, платяной, земляной)."
  },
  {
    "id": "fipi11-134",
    "wordWithGap": "немец_ий",
    "fullWord": "немецкий",
    "options": [
      "к",
      "ск"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -К- в относительном прилагательном от основы на Ц / К («немец» → «немецкий», «моряк» → «моряцкий»)."
  },
  {
    "id": "fipi11-135",
    "wordWithGap": "совет_вать",
    "fullWord": "советовать",
    "options": [
      "о",
      "ы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ОВА-: в форме 1-го лица ед.ч. глагол оканчивается на -УЮ (завидую, исследую, советую, заведую, командую, беседую, попробую, аплодирую, программирую, потребую)."
  },
  {
    "id": "fipi11-136",
    "wordWithGap": "переплёт_ик",
    "fullWord": "переплётчик",
    "options": [
      "ч",
      "щ"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ЧИК- пишется в существительных после согласных Д, Т, З, С, Ж (объездчик, переплётчик, смазчик, разносчик)."
  },
  {
    "id": "fipi11-137",
    "wordWithGap": "смаз_ик",
    "fullWord": "смазчик",
    "options": [
      "ч",
      "щ"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ЧИК- пишется в существительных после согласных Д, Т, З, С, Ж (объездчик, переплётчик, смазчик, разносчик)."
  },
  {
    "id": "fipi11-138",
    "wordWithGap": "застра_вающий",
    "fullWord": "застраивающий",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ИВА-: в форме 1-го лица ед.ч. наст./буд. времени гласный сохраняется (я устраиваю, расспрашиваю, обнадёживаю, наслаиваюсь)."
  },
  {
    "id": "fipi11-139",
    "wordWithGap": "чист_нький",
    "fullWord": "чистенький",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Уменьшительно-ласкательный суффикс прилагательных -ЕНЬК- (после мягких и твёрдых согласных, кроме г/к/х) всегда пишется с Е."
  },
  {
    "id": "fipi11-140",
    "wordWithGap": "гел_вый",
    "fullWord": "гелевый",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Безударный суффикс прилагательного -ЕВ- (сиреневый, фланелевый, миндалевый, фасолевый, магниевый, алюминиевый, гелевый, тканевый, щавелевый, никелевый, тюлевый, пулевой, вермишелевый, отраслевой, гречневый, рулевой, целевой, ландышевый, ливневые)."
  },
  {
    "id": "fipi11-141",
    "wordWithGap": "цел_вой",
    "fullWord": "целевой",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Безударный суффикс прилагательного -ЕВ- (сиреневый, фланелевый, миндалевый, фасолевый, магниевый, алюминиевый, гелевый, тканевый, щавелевый, никелевый, тюлевый, пулевой, вермишелевый, отраслевой, гречневый, рулевой, целевой, ландышевый, ливневые)."
  },
  {
    "id": "fipi11-142",
    "wordWithGap": "танц_вать",
    "fullWord": "танцевать",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ЕВА-: в форме 1-го лица ед.ч. глагол оканчивается на -ЮЮ (отвоюю, горюю, врачую, ночую, запотеваю)."
  },
  {
    "id": "fipi11-143",
    "wordWithGap": "ткан_вый",
    "fullWord": "тканевый",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Безударный суффикс прилагательного -ЕВ- (сиреневый, фланелевый, миндалевый, фасолевый, магниевый, алюминиевый, гелевый, тканевый, щавелевый, никелевый, тюлевый, пулевой, вермишелевый, отраслевой, гречневый, рулевой, целевой, ландышевый, ливневые)."
  },
  {
    "id": "fipi11-144",
    "wordWithGap": "переменч_вый",
    "fullWord": "переменчивый",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Неизменяемый суффикс прилагательного -ЛИВ- / -ЧИВ- всегда пишется с буквой И."
  },
  {
    "id": "fipi11-145",
    "wordWithGap": "дружоч_к",
    "fullWord": "дружочек",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс существительного -ЕК-: при склонении гласная выпадает (звоночек — звоночка, ножичек — ножичка, мотылёчек — мотылёчка, подарочек — подарочка, кармашек — кармашка, дружочек — дружочка, горошек — горошка)."
  },
  {
    "id": "fipi11-146",
    "wordWithGap": "щавел_вый",
    "fullWord": "щавелевый",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Безударный суффикс прилагательного -ЕВ- (сиреневый, фланелевый, миндалевый, фасолевый, магниевый, алюминиевый, гелевый, тканевый, щавелевый, никелевый, тюлевый, пулевой, вермишелевый, отраслевой, гречневый, рулевой, целевой, ландышевый, ливневые)."
  },
  {
    "id": "fipi11-147",
    "wordWithGap": "нож_вка",
    "fullWord": "ножовка",
    "options": [
      "о",
      "ё"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В суффиксах существительных и прилагательных (-ок-, -онк-, -онок-, -ов-, -овк-) после шипящих под ударением пишется О (бочонок, крючок, медвежонок, ручонка, ножовка, камышовый)."
  },
  {
    "id": "fipi11-148",
    "wordWithGap": "син_ва",
    "fullWord": "синева",
    "parenthetical": "неба",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В существительных с суффиксом -ЕВ- («синева», «листва» — -в-) без ударения и под ударением пишется Е."
  },
  {
    "id": "fipi11-149",
    "wordWithGap": "пул_вое",
    "fullWord": "пулевое",
    "parenthetical": "ранение",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Безударный суффикс прилагательного -ЕВ- (сиреневый, фланелевый, миндалевый, фасолевый, магниевый, алюминиевый, гелевый, тканевый, щавелевый, никелевый, тюлевый, пулевой, вермишелевый, отраслевой, гречневый, рулевой, целевой, ландышевый, ливневые)."
  },
  {
    "id": "fipi11-150",
    "wordWithGap": "потреб_вать",
    "fullWord": "потребовать",
    "options": [
      "о",
      "ы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ОВА-: в форме 1-го лица ед.ч. глагол оканчивается на -УЮ (завидую, исследую, советую, заведую, командую, беседую, попробую, аплодирую, программирую, потребую)."
  },
  {
    "id": "fipi11-151",
    "wordWithGap": "камыш_вые",
    "fullWord": "камышовые",
    "parenthetical": "заросли",
    "options": [
      "о",
      "ё"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В суффиксах существительных и прилагательных (-ок-, -онк-, -онок-, -ов-, -овк-) после шипящих под ударением пишется О (бочонок, крючок, медвежонок, ручонка, ножовка, камышовый)."
  },
  {
    "id": "fipi11-152",
    "wordWithGap": "земл_ные",
    "fullWord": "земляные",
    "parenthetical": "работы",
    "options": [
      "я",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В отымённых прилагательных со значением материала или признака пишется суффикс -ЯН- (ледяной, торфяной, глиняный, водяной, берестяной, серебряный, дровяной, костяной, нефтяной, платяной, земляной)."
  },
  {
    "id": "fipi11-153",
    "wordWithGap": "стар_нький",
    "fullWord": "старенький",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Уменьшительно-ласкательный суффикс прилагательных -ЕНЬК- (после мягких и твёрдых согласных, кроме г/к/х) всегда пишется с Е."
  },
  {
    "id": "fipi11-154",
    "wordWithGap": "насмешл_вый",
    "fullWord": "насмешливый",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Неизменяемый суффикс прилагательного -ЛИВ- / -ЧИВ- всегда пишется с буквой И."
  },
  {
    "id": "fipi11-155",
    "wordWithGap": "эмал_вый",
    "fullWord": "эмалевый",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Безударный суффикс прилагательного -ЕВ- (сиреневый, фланелевый, миндалевый, фасолевый, магниевый, алюминиевый, гелевый, тканевый, щавелевый, никелевый, тюлевый, пулевой, вермишелевый, отраслевой, гречневый, рулевой, целевой, ландышевый, ливневые)."
  },
  {
    "id": "fipi11-156",
    "wordWithGap": "наста_вал",
    "fullWord": "настаивал",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ИВА-: в форме 1-го лица ед.ч. наст./буд. времени гласный сохраняется (я устраиваю, расспрашиваю, обнадёживаю, наслаиваюсь)."
  },
  {
    "id": "fipi11-157",
    "wordWithGap": "мудр_цы",
    "fullWord": "мудрецы",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В существительных мужского рода (и формах мн.ч.) пишется суффикс -ЕЦ- (питомец, владелец, хитрецы, мудрецы)."
  },
  {
    "id": "fipi11-158",
    "wordWithGap": "реш_нный",
    "fullWord": "решённый",
    "options": [
      "ё",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В отглагольных образованиях (причастиях сгущённое, решённый, напряжённый; глаголах размежёвывать; существительных ночёвка, тушёнка) и в суффиксе -ЁР- (дирижёр) после шипящих под ударением пишется Ё."
  },
  {
    "id": "fipi11-159",
    "wordWithGap": "утрат_в",
    "fullWord": "утратив",
    "parenthetical": "силу",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Гласная перед суффиксом -ТЬ/-Л-/-В- сохраняется такой же, как в инфинитиве: обидеть, ненавидеть, зависеть, отклеить, заметить, утратить."
  },
  {
    "id": "fipi11-160",
    "wordWithGap": "вити_ватый",
    "fullWord": "витиеватый",
    "options": [
      "е",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В прилагательных с суффиксом -ЕВАТ- после мягких согласных, шипящих и гласных пишется Е (сиреневатый, ноздреватый, синеватый, витиеватый)."
  },
  {
    "id": "fipi11-161",
    "wordWithGap": "суч_к",
    "fullWord": "сучок",
    "options": [
      "о",
      "ё"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В суффиксах существительных и прилагательных (-ок-, -онк-, -онок-, -ов-, -овк-) после шипящих под ударением пишется О (бочонок, крючок, медвежонок, ручонка, ножовка, камышовый)."
  },
  {
    "id": "fipi11-162",
    "wordWithGap": "преподават_ль",
    "fullWord": "преподаватель",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В существительном «преподаватель» пишется суффикс -ТЕЛЬ."
  },
  {
    "id": "fipi11-163",
    "wordWithGap": "спорщ_к",
    "fullWord": "спорщик",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс существительного -ИК-: при склонении гласная сохраняется (карманчик — карманчика, ковшик — ковшика)."
  },
  {
    "id": "fipi11-164",
    "wordWithGap": "программир_вать",
    "fullWord": "программировать",
    "options": [
      "о",
      "ы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ОВА-: в форме 1-го лица ед.ч. глагол оканчивается на -УЮ (завидую, исследую, советую, заведую, командую, беседую, попробую, аплодирую, программирую, потребую)."
  },
  {
    "id": "fipi11-165",
    "wordWithGap": "распар_вать",
    "fullWord": "распаривать",
    "parenthetical": "швы",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ИВА-: в форме 1-го лица ед.ч. наст./буд. времени гласный сохраняется (я устраиваю, расспрашиваю, обнадёживаю, наслаиваюсь)."
  },
  {
    "id": "fipi11-166",
    "wordWithGap": "кост_ная",
    "fullWord": "костяная",
    "parenthetical": "нога",
    "options": [
      "я",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В отымённых прилагательных со значением материала или признака пишется суффикс -ЯН- (ледяной, торфяной, глиняный, водяной, берестяной, серебряный, дровяной, костяной, нефтяной, платяной, земляной)."
  },
  {
    "id": "fipi11-167",
    "wordWithGap": "дров_ной",
    "fullWord": "дровяной",
    "parenthetical": "сарай",
    "options": [
      "я",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В отымённых прилагательных со значением материала или признака пишется суффикс -ЯН- (ледяной, торфяной, глиняный, водяной, берестяной, серебряный, дровяной, костяной, нефтяной, платяной, земляной)."
  },
  {
    "id": "fipi11-168",
    "wordWithGap": "сач_к",
    "fullWord": "сачок",
    "parenthetical": "рыболовный",
    "options": [
      "о",
      "ё"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В суффиксах существительных и прилагательных (-ок-, -онк-, -онок-, -ов-, -овк-) после шипящих под ударением пишется О (бочонок, крючок, медвежонок, ручонка, ножовка, камышовый)."
  },
  {
    "id": "fipi11-169",
    "wordWithGap": "девч_нка",
    "fullWord": "девчонка",
    "options": [
      "о",
      "ё"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В суффиксах существительных и прилагательных (-ок-, -онк-, -онок-, -ов-, -овк-) после шипящих под ударением пишется О (бочонок, крючок, медвежонок, ручонка, ножовка, камышовый)."
  },
  {
    "id": "fipi11-170",
    "wordWithGap": "приветл_во",
    "fullWord": "приветливо",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Слово образовано от прилагательного с суффиксом -ЛИВ-/-ЧИВ- (неряшливый, надоедливый, кокетливый, приветливый, опрометчивый, изменчивый), поэтому сохраняется буква И."
  },
  {
    "id": "fipi11-171",
    "wordWithGap": "напор_стый",
    "fullWord": "напористый",
    "parenthetical": "человек",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Неизменяемый суффикс прилагательного -ИСТ- всегда пишется с буквой И."
  },
  {
    "id": "fipi11-172",
    "wordWithGap": "рождеств_нский",
    "fullWord": "рождественский",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В прилагательном «рождественский» пишется суффикс -ЕНСК-."
  },
  {
    "id": "fipi11-173",
    "wordWithGap": "сахарн_ца",
    "fullWord": "сахарница",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В существительных женского рода пишется суффикс -ИЦ- (пуговица, луковица, сахарница, волшебница, медведица)."
  },
  {
    "id": "fipi11-174",
    "wordWithGap": "шеств_вать",
    "fullWord": "шествовать",
    "options": [
      "о",
      "ы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ОВА-: в форме 1-го лица ед.ч. глагол оканчивается на -УЮ (завидую, исследую, советую, заведую, командую, беседую, попробую, аплодирую, программирую, потребую)."
  },
  {
    "id": "fipi11-175",
    "wordWithGap": "преодол_вавший",
    "fullWord": "преодолевавший",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Глаголы с ударным суффиксом -ВА-: перед -ВА- сохраняется та же гласная Е, что и в основе без -ва- (затмевать — затмить, продлевать — продлить, застревать — застрять, ослабевать — ослабеть, овладевать — овладеть, преодолевать — преодолеть, подразумевать, заболевать, обуревать, претерпевать, одолевать, завладевать)."
  },
  {
    "id": "fipi11-176",
    "wordWithGap": "рул_вой",
    "fullWord": "рулевой",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Безударный суффикс прилагательного -ЕВ- (сиреневый, фланелевый, миндалевый, фасолевый, магниевый, алюминиевый, гелевый, тканевый, щавелевый, никелевый, тюлевый, пулевой, вермишелевый, отраслевой, гречневый, рулевой, целевой, ландышевый, ливневые)."
  },
  {
    "id": "fipi11-177",
    "wordWithGap": "замш_вый",
    "fullWord": "замшевый",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Безударный суффикс прилагательного -ЕВ- (сиреневый, фланелевый, миндалевый, фасолевый, магниевый, алюминиевый, гелевый, тканевый, щавелевый, никелевый, тюлевый, пулевой, вермишелевый, отраслевой, гречневый, рулевой, целевой, ландышевый, ливневые)."
  },
  {
    "id": "fipi11-178",
    "wordWithGap": "обид_лись",
    "fullWord": "обиделись",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Гласная перед суффиксом -ТЬ/-Л-/-В- сохраняется такой же, как в инфинитиве: обидеть, ненавидеть, зависеть, отклеить, заметить, утратить."
  },
  {
    "id": "fipi11-179",
    "wordWithGap": "дымч_тый",
    "fullWord": "дымчатый",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Неизменяемый суффикс прилагательного -ЧАТ- всегда пишется с буквой А."
  },
  {
    "id": "fipi11-180",
    "wordWithGap": "весёл_нький",
    "fullWord": "весёленький",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Уменьшительно-ласкательный суффикс прилагательных -ЕНЬК- (после мягких и твёрдых согласных, кроме г/к/х) всегда пишется с Е."
  },
  {
    "id": "fipi11-181",
    "wordWithGap": "наста_вать",
    "fullWord": "настаивать",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ИВА-: в форме 1-го лица ед.ч. наст./буд. времени гласный сохраняется (я устраиваю, расспрашиваю, обнадёживаю, наслаиваюсь)."
  },
  {
    "id": "fipi11-182",
    "wordWithGap": "боч_нок",
    "fullWord": "бочонок",
    "options": [
      "о",
      "ё"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В суффиксах существительных и прилагательных (-ок-, -онк-, -онок-, -ов-, -овк-) после шипящих под ударением пишется О (бочонок, крючок, медвежонок, ручонка, ножовка, камышовый)."
  },
  {
    "id": "fipi11-183",
    "wordWithGap": "размеж_вывать",
    "fullWord": "размежёвывать",
    "parenthetical": "участки",
    "options": [
      "ё",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В отглагольных образованиях (причастиях сгущённое, решённый, напряжённый; глаголах размежёвывать; существительных ночёвка, тушёнка) и в суффиксе -ЁР- (дирижёр) после шипящих под ударением пишется Ё."
  },
  {
    "id": "fipi11-184",
    "wordWithGap": "предприимч_вый",
    "fullWord": "предприимчивый",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Неизменяемый суффикс прилагательного -ЛИВ- / -ЧИВ- всегда пишется с буквой И."
  },
  {
    "id": "fipi11-185",
    "wordWithGap": "сначал_",
    "fullWord": "сначала",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Наречие с приставкой ИЗ-, ДО-, С- (образовано от бесприставочного прилагательного): на конце пишется суффикс -А (проверочное «окно»: из окна, до окна, с окна)."
  },
  {
    "id": "fipi11-186",
    "wordWithGap": "кож_ная",
    "fullWord": "кожаная",
    "parenthetical": "куртка",
    "options": [
      "а",
      "я"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Отымённое прилагательное с суффиксом -АН- (после твёрдых согласных и шипящих): кожаный / кожаная."
  },
  {
    "id": "fipi11-187",
    "wordWithGap": "клетч_тый",
    "fullWord": "клетчатый",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Неизменяемый суффикс прилагательного -ЧАТ- всегда пишется с буквой А."
  },
  {
    "id": "fipi11-188",
    "wordWithGap": "швед_кий",
    "fullWord": "шведский",
    "options": [
      "с",
      "ц"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -СК- пишется в относительных прилагательных от основ, не оканчивающихся на к/ч/ц (перед -ск- конечные с/з/д основы сохраняются: матросский, соседский, французский)."
  },
  {
    "id": "fipi11-189",
    "wordWithGap": "свет_кий",
    "fullWord": "светский",
    "options": [
      "с",
      "ц"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -СК- пишется в относительных прилагательных от основ, не оканчивающихся на к/ч/ц (перед -ск- конечные с/з/д основы сохраняются: матросский, соседский, французский)."
  },
  {
    "id": "fipi11-190",
    "wordWithGap": "снов_",
    "fullWord": "снова",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Наречие с приставкой ИЗ-, ДО-, С- (образовано от бесприставочного прилагательного): на конце пишется суффикс -А (проверочное «окно»: из окна, до окна, с окна)."
  },
  {
    "id": "fipi11-191",
    "wordWithGap": "проигр_вать",
    "fullWord": "проигрывать",
    "parenthetical": "схватку",
    "options": [
      "ы",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ЫВА-: в форме 1-го лица ед.ч. суффикс сохраняется (я рассчитываю, раздумываю, разведываю, проигрываю)."
  },
  {
    "id": "fipi11-192",
    "wordWithGap": "завед_вал",
    "fullWord": "заведовал",
    "options": [
      "о",
      "ы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ОВА-: в форме 1-го лица ед.ч. глагол оканчивается на -УЮ (завидую, исследую, советую, заведую, командую, беседую, попробую, аплодирую, программирую, потребую)."
  },
  {
    "id": "fipi11-193",
    "wordWithGap": "руч_нка",
    "fullWord": "ручонка",
    "options": [
      "о",
      "ё"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В суффиксах существительных и прилагательных (-ок-, -онк-, -онок-, -ов-, -овк-) после шипящих под ударением пишется О (бочонок, крючок, медвежонок, ручонка, ножовка, камышовый)."
  },
  {
    "id": "fipi11-194",
    "wordWithGap": "опрометч_вость",
    "fullWord": "опрометчивость",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Слово образовано от прилагательного с суффиксом -ЛИВ-/-ЧИВ- (неряшливый, надоедливый, кокетливый, приветливый, опрометчивый, изменчивый), поэтому сохраняется буква И."
  },
  {
    "id": "fipi11-195",
    "wordWithGap": "вежл_вый",
    "fullWord": "вежливый",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В слове «вежливый» пишется суффикс -ЛИВ- (всегда с И)."
  },
  {
    "id": "fipi11-196",
    "wordWithGap": "сердц_вина",
    "fullWord": "сердцевина",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В слове «сердцевина» пишется суффикс -ЕВ-."
  },
  {
    "id": "fipi11-197",
    "wordWithGap": "воодуш_вить",
    "fullWord": "воодушевить",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В глаголе «воодушевить» (от «душа») в суффиксе -ев- перед -ить пишется Е."
  },
  {
    "id": "fipi11-198",
    "wordWithGap": "вышаг_вать",
    "fullWord": "вышагивать",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ИВА-: в форме 1-го лица ед.ч. наст./буд. времени гласный сохраняется (я устраиваю, расспрашиваю, обнадёживаю, наслаиваюсь)."
  },
  {
    "id": "fipi11-199",
    "wordWithGap": "влев_",
    "fullWord": "влево",
    "parenthetical": "свернуть",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Наречие с приставкой В-, НА-, ЗА- (или от приставочного прилагательного, как «досрочно» от «досрочный»): на конце пишется суффикс -О (в окно, на окно, за окно)."
  },
  {
    "id": "fipi11-200",
    "wordWithGap": "обур_вавший",
    "fullWord": "обуревавший",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Глаголы с ударным суффиксом -ВА-: перед -ВА- сохраняется та же гласная Е, что и в основе без -ва- (затмевать — затмить, продлевать — продлить, застревать — застрять, ослабевать — ослабеть, овладевать — овладеть, преодолевать — преодолеть, подразумевать, заболевать, обуревать, претерпевать, одолевать, завладевать)."
  },
  {
    "id": "fipi11-201",
    "wordWithGap": "непоседл_во",
    "fullWord": "непоседливо",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Слово образовано от прилагательного с суффиксом -ЛИВ-/-ЧИВ- (неряшливый, надоедливый, кокетливый, приветливый, опрометчивый, изменчивый), поэтому сохраняется буква И."
  },
  {
    "id": "fipi11-202",
    "wordWithGap": "отверд_вать",
    "fullWord": "отвердевать",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Глаголы с ударным суффиксом -ВА-: перед -ВА- сохраняется та же гласная Е, что и в основе без -ва- (затмевать — затмить, продлевать — продлить, застревать — застрять, ослабевать — ослабеть, овладевать — овладеть, преодолевать — преодолеть, подразумевать, заболевать, обуревать, претерпевать, одолевать, завладевать)."
  },
  {
    "id": "fipi11-203",
    "wordWithGap": "обла_вать",
    "fullWord": "облаивать",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ИВА-: в форме 1-го лица ед.ч. наст./буд. времени гласный сохраняется (я устраиваю, расспрашиваю, обнадёживаю, наслаиваюсь)."
  },
  {
    "id": "fipi11-204",
    "wordWithGap": "старш_нство",
    "fullWord": "старшинство",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В существительном «старшинство» (ударение на окончании, от «старшина») пишется -ИН-."
  },
  {
    "id": "fipi11-205",
    "wordWithGap": "вороч_ться",
    "fullWord": "ворочаться",
    "options": [
      "а",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Гласная перед суффиксом -ТЬ/-Л-/-В- сохраняется такой же, как в инфинитиве: обидеть, ненавидеть, зависеть, отклеить, заметить, утратить."
  },
  {
    "id": "fipi11-206",
    "wordWithGap": "задумч_вый",
    "fullWord": "задумчивый",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Неизменяемый суффикс прилагательного -ЛИВ- / -ЧИВ- всегда пишется с буквой И."
  },
  {
    "id": "fipi11-207",
    "wordWithGap": "затверд_вать",
    "fullWord": "затвердевать",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Глаголы с ударным суффиксом -ВА-: перед -ВА- сохраняется та же гласная Е, что и в основе без -ва- (затмевать — затмить, продлевать — продлить, застревать — застрять, ослабевать — ослабеть, овладевать — овладеть, преодолевать — преодолеть, подразумевать, заболевать, обуревать, претерпевать, одолевать, завладевать)."
  },
  {
    "id": "fipi11-208",
    "wordWithGap": "сетч_тый",
    "fullWord": "сетчатый",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Неизменяемый суффикс прилагательного -ЧАТ- всегда пишется с буквой А."
  },
  {
    "id": "fipi11-209",
    "wordWithGap": "запот_вать",
    "fullWord": "запотевать",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ЕВА-: в форме 1-го лица ед.ч. глагол оканчивается на -ЮЮ (отвоюю, горюю, врачую, ночую, запотеваю)."
  },
  {
    "id": "fipi11-210",
    "wordWithGap": "моряц_ий",
    "fullWord": "моряцкий",
    "options": [
      "к",
      "ск"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -К- в относительном прилагательном от основы на Ц / К («немец» → «немецкий», «моряк» → «моряцкий»)."
  },
  {
    "id": "fipi11-211",
    "wordWithGap": "просиж_вать",
    "fullWord": "просиживать",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ИВА-: в форме 1-го лица ед.ч. наст./буд. времени гласный сохраняется (я устраиваю, расспрашиваю, обнадёживаю, наслаиваюсь)."
  },
  {
    "id": "fipi11-212",
    "wordWithGap": "тюлен_вый",
    "fullWord": "тюленевый",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Безударный суффикс прилагательного -ЕВ- (сиреневый, фланелевый, миндалевый, фасолевый, магниевый, алюминиевый, гелевый, тканевый, щавелевый, никелевый, тюлевый, пулевой, вермишелевый, отраслевой, гречневый, рулевой, целевой, ландышевый, ливневые)."
  },
  {
    "id": "fipi11-213",
    "wordWithGap": "досрочн_",
    "fullWord": "досрочно",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Наречие с приставкой В-, НА-, ЗА- (или от приставочного прилагательного, как «досрочно» от «досрочный»): на конце пишется суффикс -О (в окно, на окно, за окно)."
  },
  {
    "id": "fipi11-214",
    "wordWithGap": "начист_",
    "fullWord": "начисто",
    "parenthetical": "переписать",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Наречие с приставкой В-, НА-, ЗА- (или от приставочного прилагательного, как «досрочно» от «досрочный»): на конце пишется суффикс -О (в окно, на окно, за окно)."
  },
  {
    "id": "fipi11-215",
    "wordWithGap": "туш_нка",
    "fullWord": "тушёнка",
    "options": [
      "ё",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В отглагольных образованиях (причастиях сгущённое, решённый, напряжённый; глаголах размежёвывать; существительных ночёвка, тушёнка) и в суффиксе -ЁР- (дирижёр) после шипящих под ударением пишется Ё."
  },
  {
    "id": "fipi11-216",
    "wordWithGap": "дириж_р",
    "fullWord": "дирижёр",
    "options": [
      "ё",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В отглагольных образованиях (причастиях сгущённое, решённый, напряжённый; глаголах размежёвывать; существительных ночёвка, тушёнка) и в суффиксе -ЁР- (дирижёр) после шипящих под ударением пишется Ё."
  },
  {
    "id": "fipi11-217",
    "wordWithGap": "перешаг_вающий",
    "fullWord": "перешагивающий",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ИВА-: в форме 1-го лица ед.ч. наст./буд. времени гласный сохраняется (я устраиваю, расспрашиваю, обнадёживаю, наслаиваюсь)."
  },
  {
    "id": "fipi11-218",
    "wordWithGap": "взрывч_тые",
    "fullWord": "взрывчатые",
    "parenthetical": "вещества",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Неизменяемый суффикс прилагательного -ЧАТ- всегда пишется с буквой А."
  },
  {
    "id": "fipi11-219",
    "wordWithGap": "насла_ваться",
    "fullWord": "наслаиваться",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ИВА-: в форме 1-го лица ед.ч. наст./буд. времени гласный сохраняется (я устраиваю, расспрашиваю, обнадёживаю, наслаиваюсь)."
  },
  {
    "id": "fipi11-220",
    "wordWithGap": "посе_ть",
    "fullWord": "посеять",
    "options": [
      "я",
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Гласная перед -ТЬ/-Л-/-ВШ- в инфинитиве и формах прошедшего времени сохраняется по словарному облику основы (маяться, отчаяться, раскаяться, кашлять, посеять, лелеять)."
  },
  {
    "id": "fipi11-221",
    "wordWithGap": "еж_вые",
    "fullWord": "ежовые",
    "parenthetical": "рукавицы",
    "options": [
      "о",
      "ё"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В суффиксах существительных и прилагательных (-ок-, -онк-, -онок-, -ов-, -овк-) после шипящих под ударением пишется О (бочонок, крючок, медвежонок, ручонка, ножовка, камышовый)."
  },
  {
    "id": "fipi11-222",
    "wordWithGap": "ситц_вый",
    "fullWord": "ситцевый",
    "options": [
      "е",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В суффиксе прилагательного -ЕВ- после шипящих и Ц без ударения пишется буква Е (кварцевый, глянцевый, грушевый, рыжеватый)."
  },
  {
    "id": "fipi11-223",
    "wordWithGap": "отта_вать",
    "fullWord": "оттаивать",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ИВА-: в форме 1-го лица ед.ч. наст./буд. времени гласный сохраняется (я устраиваю, расспрашиваю, обнадёживаю, наслаиваюсь)."
  },
  {
    "id": "fipi11-224",
    "wordWithGap": "насла_ваясь",
    "fullWord": "наслаиваясь",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ИВА-: в форме 1-го лица ед.ч. наст./буд. времени гласный сохраняется (я устраиваю, расспрашиваю, обнадёживаю, наслаиваюсь)."
  },
  {
    "id": "fipi11-225",
    "wordWithGap": "завлад_вать",
    "fullWord": "завладевать",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Глаголы с ударным суффиксом -ВА-: перед -ВА- сохраняется та же гласная Е, что и в основе без -ва- (затмевать — затмить, продлевать — продлить, застревать — застрять, ослабевать — ослабеть, овладевать — овладеть, преодолевать — преодолеть, подразумевать, заболевать, обуревать, претерпевать, одолевать, завладевать)."
  },
  {
    "id": "fipi11-226",
    "wordWithGap": "волшебн_ца",
    "fullWord": "волшебница",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В существительных женского рода пишется суффикс -ИЦ- (пуговица, луковица, сахарница, волшебница, медведица)."
  },
  {
    "id": "fipi11-227",
    "wordWithGap": "обессил_ть",
    "fullWord": "обессилить",
    "parenthetical": "врага",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Переходный глагол «обессилить (кого-то)» (лишить сил другого) пишется с суффиксом -И- (ср. непереходный «обессилеть самому» — Е)."
  }
];

const FIPI_PART_8: WordEntry[] = [
  {
    "id": "fipi11-228",
    "wordWithGap": "плат_ной",
    "fullWord": "платяной",
    "parenthetical": "шкаф",
    "options": [
      "я",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В отымённых прилагательных со значением материала или признака пишется суффикс -ЯН- (ледяной, торфяной, глиняный, водяной, берестяной, серебряный, дровяной, костяной, нефтяной, платяной, земляной)."
  },
  {
    "id": "fipi11-229",
    "wordWithGap": "собач_нка",
    "fullWord": "собачонка",
    "options": [
      "о",
      "ё"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В суффиксах существительных и прилагательных (-ок-, -онк-, -онок-, -ов-, -овк-) после шипящих под ударением пишется О (бочонок, крючок, медвежонок, ручонка, ножовка, камышовый)."
  },
  {
    "id": "fipi11-230",
    "wordWithGap": "хорош_",
    "fullWord": "хорошо",
    "parenthetical": "нам",
    "options": [
      "о",
      "ё"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "На конце наречия после шипящего под ударением пишется О (горячо, хорошо; исключение — ещё)."
  },
  {
    "id": "fipi11-231",
    "wordWithGap": "разнос_ик",
    "fullWord": "разносчик",
    "options": [
      "ч",
      "щ"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ЧИК- пишется в существительных после согласных Д, Т, З, С, Ж (объездчик, переплётчик, смазчик, разносчик)."
  },
  {
    "id": "fipi11-232",
    "wordWithGap": "бан_ик",
    "fullWord": "банщик",
    "parenthetical": "работник бани",
    "options": [
      "щ",
      "ч"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ЩИК- пишется после остальных согласных (кроме д, т, з, с, ж): сварщик, банщик."
  },
  {
    "id": "fipi11-233",
    "wordWithGap": "попроб_вать",
    "fullWord": "попробовать",
    "options": [
      "о",
      "ы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ОВА-: в форме 1-го лица ед.ч. глагол оканчивается на -УЮ (завидую, исследую, советую, заведую, командую, беседую, попробую, аплодирую, программирую, потребую)."
  },
  {
    "id": "fipi11-234",
    "wordWithGap": "зачёрк_вать",
    "fullWord": "зачёркивать",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ИВА-: в форме 1-го лица ед.ч. наст./буд. времени гласный сохраняется (я устраиваю, расспрашиваю, обнадёживаю, наслаиваюсь)."
  },
  {
    "id": "fipi11-235",
    "wordWithGap": "сызнов_",
    "fullWord": "сызнова",
    "options": [
      "а",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Наречие с приставкой ИЗ-, ДО-, С- (образовано от бесприставочного прилагательного): на конце пишется суффикс -А (проверочное «окно»: из окна, до окна, с окна)."
  },
  {
    "id": "fipi11-236",
    "wordWithGap": "недолюбл_вать",
    "fullWord": "недолюбливать",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ИВА-: в форме 1-го лица ед.ч. наст./буд. времени гласный сохраняется (я устраиваю, расспрашиваю, обнадёживаю, наслаиваюсь)."
  },
  {
    "id": "fipi11-237",
    "wordWithGap": "изменч_вость",
    "fullWord": "изменчивость",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Слово образовано от прилагательного с суффиксом -ЛИВ-/-ЧИВ- (неряшливый, надоедливый, кокетливый, приветливый, опрометчивый, изменчивый), поэтому сохраняется буква И."
  },
  {
    "id": "fipi11-238",
    "wordWithGap": "варень_це",
    "fullWord": "вареньице",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В существительных среднего рода на -ИЦ-/-ЕЦ- при ударении ДО суффикса пишется -ИЦ- (кре́слице, ма́слице, пла́тьице, варе́ньице)."
  },
  {
    "id": "fipi11-239",
    "wordWithGap": "выносл_вый",
    "fullWord": "выносливый",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Неизменяемый суффикс прилагательного -ЛИВ- / -ЧИВ- всегда пишется с буквой И."
  },
  {
    "id": "fipi11-240",
    "wordWithGap": "отрасл_вой",
    "fullWord": "отраслевой",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Безударный суффикс прилагательного -ЕВ- (сиреневый, фланелевый, миндалевый, фасолевый, магниевый, алюминиевый, гелевый, тканевый, щавелевый, никелевый, тюлевый, пулевой, вермишелевый, отраслевой, гречневый, рулевой, целевой, ландышевый, ливневые)."
  },
  {
    "id": "fipi11-241",
    "wordWithGap": "гречн_вый",
    "fullWord": "гречневый",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Безударный суффикс прилагательного -ЕВ- (сиреневый, фланелевый, миндалевый, фасолевый, магниевый, алюминиевый, гелевый, тканевый, щавелевый, никелевый, тюлевый, пулевой, вермишелевый, отраслевой, гречневый, рулевой, целевой, ландышевый, ливневые)."
  },
  {
    "id": "fipi11-242",
    "wordWithGap": "светл_нький",
    "fullWord": "светленький",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Уменьшительно-ласкательный суффикс прилагательных -ЕНЬК- (после мягких и твёрдых согласных, кроме г/к/х) всегда пишется с Е."
  },
  {
    "id": "fipi11-243",
    "wordWithGap": "медвед_ца",
    "fullWord": "медведица",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В существительных женского рода пишется суффикс -ИЦ- (пуговица, луковица, сахарница, волшебница, медведица)."
  },
  {
    "id": "fipi11-244",
    "wordWithGap": "ковш_к",
    "fullWord": "ковшик",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс существительного -ИК-: при склонении гласная сохраняется (карманчик — карманчика, ковшик — ковшика)."
  },
  {
    "id": "fipi11-245",
    "wordWithGap": "череш_нка",
    "fullWord": "черешенка",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ЕНК- пишется в словах, образованных от существительных на -НЯ (черешня — черешенка)."
  },
  {
    "id": "fipi11-246",
    "wordWithGap": "обезвод_ли",
    "fullWord": "обезводили",
    "parenthetical": "землю",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Переходный глагол «обезводить (что?) землю» пишется с суффиксом -И- (ср. непереходный «реки обезводели» — Е)."
  },
  {
    "id": "fipi11-247",
    "wordWithGap": "свинц_вый",
    "fullWord": "свинцовый",
    "parenthetical": "слиток",
    "options": [
      "о",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В суффиксе прилагательного -ОВ- после шипящих и Ц под ударением пишется буква О."
  },
  {
    "id": "fipi11-248",
    "wordWithGap": "раздва_ваться",
    "fullWord": "раздваиваться",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ИВА-: в форме 1-го лица ед.ч. наст./буд. времени гласный сохраняется (я устраиваю, расспрашиваю, обнадёживаю, наслаиваюсь)."
  },
  {
    "id": "fipi11-249",
    "wordWithGap": "ливн_вый",
    "fullWord": "ливневый",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Безударный суффикс прилагательного -ЕВ- (сиреневый, фланелевый, миндалевый, фасолевый, магниевый, алюминиевый, гелевый, тканевый, щавелевый, никелевый, тюлевый, пулевой, вермишелевый, отраслевой, гречневый, рулевой, целевой, ландышевый, ливневые)."
  },
  {
    "id": "fipi11-250",
    "wordWithGap": "застенч_вый",
    "fullWord": "застенчивый",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Неизменяемый суффикс прилагательного -ЛИВ- / -ЧИВ- всегда пишется с буквой И."
  },
  {
    "id": "fipi11-251",
    "wordWithGap": "недоум_вая",
    "fullWord": "недоумевая",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Глагол-исключение «недоумевать» (и «недоумевая»): перед ударным суффиксом -ВА- сохраняется Е."
  },
  {
    "id": "fipi11-252",
    "wordWithGap": "вермишел_вый",
    "fullWord": "вермишелевый",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Безударный суффикс прилагательного -ЕВ- (сиреневый, фланелевый, миндалевый, фасолевый, магниевый, алюминиевый, гелевый, тканевый, щавелевый, никелевый, тюлевый, пулевой, вермишелевый, отраслевой, гречневый, рулевой, целевой, ландышевый, ливневые)."
  },
  {
    "id": "fipi11-253",
    "wordWithGap": "напряж_нный",
    "fullWord": "напряжённый",
    "options": [
      "ё",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В отглагольных образованиях (причастиях сгущённое, решённый, напряжённый; глаголах размежёвывать; существительных ночёвка, тушёнка) и в суффиксе -ЁР- (дирижёр) после шипящих под ударением пишется Ё."
  },
  {
    "id": "fipi11-254",
    "wordWithGap": "глин_стая",
    "fullWord": "глинистая",
    "parenthetical": "почва",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Неизменяемый суффикс прилагательного -ИСТ- всегда пишется с буквой И."
  },
  {
    "id": "fipi11-255",
    "wordWithGap": "обур_вающий",
    "fullWord": "обуревающий",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Глаголы с ударным суффиксом -ВА-: перед -ВА- сохраняется та же гласная Е, что и в основе без -ва- (затмевать — затмить, продлевать — продлить, застревать — застрять, ослабевать — ослабеть, овладевать — овладеть, преодолевать — преодолеть, подразумевать, заболевать, обуревать, претерпевать, одолевать, завладевать)."
  },
  {
    "id": "fipi11-256",
    "wordWithGap": "рыж_ватый",
    "fullWord": "рыжеватый",
    "options": [
      "е",
      "о"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В суффиксе прилагательного -ЕВ- после шипящих и Ц без ударения пишется буква Е (кварцевый, глянцевый, грушевый, рыжеватый)."
  },
  {
    "id": "fipi11-257",
    "wordWithGap": "нов_нький",
    "fullWord": "новенький",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Уменьшительно-ласкательный суффикс прилагательных -ЕНЬК- (после мягких и твёрдых согласных, кроме г/к/х) всегда пишется с Е."
  },
  {
    "id": "fipi11-258",
    "wordWithGap": "пугов_чка",
    "fullWord": "пуговичка",
    "options": [
      "и",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ИЧК- пишется в существительных, образованных от слов на -ИЦА (пуговица — пуговичка)."
  },
  {
    "id": "fipi11-259",
    "wordWithGap": "избирательн_",
    "fullWord": "избирательно",
    "options": [
      "о",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Наречие с приставкой В-, НА-, ЗА- (или от приставочного прилагательного, как «досрочно» от «досрочный»): на конце пишется суффикс -О (в окно, на окно, за окно)."
  },
  {
    "id": "fipi11-260",
    "wordWithGap": "серебр_ный",
    "fullWord": "серебряный",
    "options": [
      "я",
      "е"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "В отымённых прилагательных со значением материала или признака пишется суффикс -ЯН- (ледяной, торфяной, глиняный, водяной, берестяной, серебряный, дровяной, костяной, нефтяной, платяной, земляной)."
  },
  {
    "id": "fipi11-261",
    "wordWithGap": "ненавид_ли",
    "fullWord": "ненавидели",
    "options": [
      "е",
      "и"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Гласная перед суффиксом -ТЬ/-Л-/-В- сохраняется такой же, как в инфинитиве: обидеть, ненавидеть, зависеть, отклеить, заметить, утратить."
  },
  {
    "id": "fipi11-262",
    "wordWithGap": "аплодир_вать",
    "fullWord": "аплодировать",
    "options": [
      "о",
      "ы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 11,
    "rule": "Суффикс -ОВА-: в форме 1-го лица ед.ч. глагол оканчивается на -УЮ (завидую, исследую, советую, заведую, командую, беседую, попробую, аплодирую, программирую, потребую)."
  },
  {
    "id": "fipi12-001",
    "wordWithGap": "стел_тся",
    "fullWord": "стелются",
    "parenthetical": "туманы",
    "options": [
      "ю",
      "у",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "стелить",
    "rule": "Глагол-исключение I спряжения «стелить»: в окончании 3-го лица ед.ч. пишется Е («туман стелется»)."
  },
  {
    "id": "fipi12-002",
    "wordWithGap": "ка_тся",
    "fullWord": "каются",
    "parenthetical": "враги",
    "options": [
      "ю",
      "у",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол I спряжения в 3-м лице множественного числа: пишется окончание -ЮТ."
  },
  {
    "id": "fipi12-003",
    "wordWithGap": "гон_т",
    "fullWord": "гонят",
    "parenthetical": "ветра",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "гнать",
    "rule": "Глагол-исключение II спряжения «гнать»: в окончании 3-го лица мн.ч. пишется Я."
  },
  {
    "id": "fipi12-004",
    "wordWithGap": "чу_т",
    "fullWord": "чуют",
    "parenthetical": "собаки",
    "options": [
      "ю",
      "у",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол I спряжения в 3-м лице множественного числа: пишется окончание -ЮТ."
  },
  {
    "id": "fipi12-005",
    "wordWithGap": "ответ_т",
    "fullWord": "ответят",
    "parenthetical": "ученики",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол II спряжения в 3-м лице множественного числа: пишется окончание -ЯТ."
  },
  {
    "id": "fipi12-006",
    "wordWithGap": "вскоч_шь",
    "fullWord": "вскочишь",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-007",
    "wordWithGap": "вспен_вшийся",
    "fullWord": "вспенившийся",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие/деепричастие прошедшего времени: перед суффиксом -ВШ-/-В- сохраняется гласная И из основы инфинитива."
  },
  {
    "id": "fipi12-008",
    "wordWithGap": "обяж_шь",
    "fullWord": "обяжешь",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-009",
    "wordWithGap": "предусмотр_нный",
    "fullWord": "предусмотренный",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "rule": "Страдательное причастие прошедшего времени от глагола на -ИТЬ / -ЕТЬ: перед -НН- пишется буква Е."
  },
  {
    "id": "fipi12-010",
    "wordWithGap": "встрет_шь",
    "fullWord": "встретишь",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-011",
    "wordWithGap": "сброш_нный",
    "fullWord": "сброшенный",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "rule": "Страдательное причастие прошедшего времени от глагола на -ИТЬ / -ЕТЬ: перед -НН- пишется буква Е."
  },
  {
    "id": "fipi12-012",
    "wordWithGap": "долож_шь",
    "fullWord": "доложишь",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-013",
    "wordWithGap": "расцвеч_нный",
    "fullWord": "расцвеченный",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "rule": "Страдательное причастие прошедшего времени от глагола на -ИТЬ / -ЕТЬ: перед -НН- пишется буква Е."
  },
  {
    "id": "fipi12-014",
    "wordWithGap": "постигн_шь",
    "fullWord": "постигнешь",
    "parenthetical": "умом",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-015",
    "wordWithGap": "привстан_шь",
    "fullWord": "привстанешь",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-016",
    "wordWithGap": "довер_нная",
    "fullWord": "доверенная",
    "parenthetical": "тайна",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "rule": "Страдательное причастие прошедшего времени от глагола на -ИТЬ / -ЕТЬ: перед -НН- пишется буква Е."
  },
  {
    "id": "fipi12-017",
    "wordWithGap": "дорогосто_щие",
    "fullWord": "дорогостоящие",
    "parenthetical": "препараты",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "дорогостоящий",
    "rule": "Причастие/прилагательное «дорогостоящий» от «стоить» (II спр.): суффикс -ЯЩ-."
  },
  {
    "id": "fipi12-018",
    "wordWithGap": "дар_т",
    "fullWord": "дарят",
    "parenthetical": "родители сувениры",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол II спряжения в 3-м лице множественного числа: пишется окончание -ЯТ."
  },
  {
    "id": "fipi12-019",
    "wordWithGap": "загон_шь",
    "fullWord": "загонишь",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-020",
    "wordWithGap": "свищ_т",
    "fullWord": "свищет",
    "parenthetical": "ветер",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-021",
    "wordWithGap": "тревож_вшийся",
    "fullWord": "тревожившийся",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "тревожиться",
    "rule": "Действительное причастие прошедшего времени: перед -ВШ- сохраняется гласная инфинитива «тревожиться» — И."
  },
  {
    "id": "fipi12-022",
    "wordWithGap": "наточ_т",
    "fullWord": "наточит",
    "parenthetical": "он ножницы",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-023",
    "wordWithGap": "топч_т",
    "fullWord": "топчут",
    "parenthetical": "они траву",
    "options": [
      "у",
      "ю",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол I спряжения в 3-м лице множественного числа: пишется окончание -УТ."
  },
  {
    "id": "fipi12-024",
    "wordWithGap": "блещ_щий",
    "fullWord": "блещущий",
    "parenthetical": "умом",
    "options": [
      "у",
      "ю",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие настоящего времени от глагола I спряжения: пишется суффикс -УЩ-."
  },
  {
    "id": "fipi12-025",
    "wordWithGap": "надломл_нный",
    "fullWord": "надломленный",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "rule": "Страдательное причастие прошедшего времени от глагола на -ИТЬ / -ЕТЬ: перед -НН- пишется буква Е."
  },
  {
    "id": "fipi12-026",
    "wordWithGap": "окраш_нный",
    "fullWord": "окрашенный",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "rule": "Страдательное причастие прошедшего времени от глагола на -ИТЬ / -ЕТЬ: перед -НН- пишется буква Е."
  },
  {
    "id": "fipi12-027",
    "wordWithGap": "улучш_нный",
    "fullWord": "улучшенный",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "rule": "Страдательное причастие прошедшего времени от глагола на -ИТЬ / -ЕТЬ: перед -НН- пишется буква Е."
  },
  {
    "id": "fipi12-028",
    "wordWithGap": "помн_шь",
    "fullWord": "помнишь",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-029",
    "wordWithGap": "расскаж_шь",
    "fullWord": "расскажешь",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-030",
    "wordWithGap": "верт_шься",
    "fullWord": "вертишься",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "вертеться",
    "rule": "Глагол-исключение II спряжения «вертеться»: во 2-м лице ед.ч. пишется окончание -ИШЬ."
  },
  {
    "id": "fipi12-031",
    "wordWithGap": "потрат_вший",
    "fullWord": "потративший",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие/деепричастие прошедшего времени: перед суффиксом -ВШ-/-В- сохраняется гласная И из основы инфинитива."
  },
  {
    "id": "fipi12-032",
    "wordWithGap": "леле_шь",
    "fullWord": "лелеешь",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-033",
    "wordWithGap": "несгиба_мый",
    "fullWord": "несгибаемый",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Страдательное причастие настоящего времени от глагола I спряжения: пишется суффикс -ЕМ-."
  },
  {
    "id": "fipi12-034",
    "wordWithGap": "самокле_щиеся",
    "fullWord": "самоклеящиеся",
    "parenthetical": "обои",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "клеиться",
    "rule": "Причастие от глагола II спряжения «клеиться» (на -ить): суффикс -ЯЩ-."
  },
  {
    "id": "fipi12-035",
    "wordWithGap": "перемел_тся",
    "fullWord": "перемелются",
    "parenthetical": "зёрна",
    "options": [
      "ю",
      "у",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "перемолоться",
    "rule": "Глагол I спряжения «перемолоться» (на -оть): в 3-м лице мн.ч. пишется окончание -ЮТ."
  },
  {
    "id": "fipi12-036",
    "wordWithGap": "гон_тся",
    "fullWord": "гонятся",
    "parenthetical": "они за мячом",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "гнаться",
    "rule": "Глагол-исключение II спряжения «гнаться»: в окончании 3-го лица мн.ч. пишется Я."
  },
  {
    "id": "fipi12-037",
    "wordWithGap": "закле_шь",
    "fullWord": "заклеишь",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "заклеить",
    "rule": "Глагол II спряжения «заклеить» (на -ить): во 2-м лице ед.ч. пишется окончание -ИШЬ."
  },
  {
    "id": "fipi12-038",
    "wordWithGap": "неслыш_мый",
    "fullWord": "неслышимый",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "слышать",
    "rule": "Страдательное причастие от глагола-исключения II спряжения «слышать»: суффикс -ИМ-."
  },
  {
    "id": "fipi12-039",
    "wordWithGap": "помож_шь",
    "fullWord": "поможешь",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-040",
    "wordWithGap": "подта_вший",
    "fullWord": "подтаявший",
    "parenthetical": "снег",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие/деепричастие прошедшего времени: перед суффиксом -ВШ-/-В- сохраняется гласная Я из основы инфинитива."
  },
  {
    "id": "fipi12-041",
    "wordWithGap": "брызж_щий",
    "fullWord": "брызжущий",
    "parenthetical": "искрами",
    "options": [
      "у",
      "ю",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "брызгать",
    "rule": "Причастие от глагола I спряжения «брызгать» (чередование г//ж): суффикс -УЩ-."
  },
  {
    "id": "fipi12-042",
    "wordWithGap": "щебеч_т",
    "fullWord": "щебечут",
    "parenthetical": "птицы",
    "options": [
      "у",
      "ю",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол I спряжения в 3-м лице множественного числа: пишется окончание -УТ."
  },
  {
    "id": "fipi12-043",
    "wordWithGap": "кле_т",
    "fullWord": "клеят",
    "parenthetical": "мастерицы",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "клеить",
    "rule": "Глагол II спряжения «клеить» (на -ить): в 3-м лице мн.ч. пишется окончание -ЯТ."
  },
  {
    "id": "fipi12-044",
    "wordWithGap": "пол_щий",
    "fullWord": "полющий",
    "parenthetical": "грядку",
    "options": [
      "ю",
      "у",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "полоть",
    "rule": "Действительное причастие от глагола I спряжения «полоть» (на -оть): суффикс -ЮЩ-."
  },
  {
    "id": "fipi12-045",
    "wordWithGap": "бор_тся",
    "fullWord": "борются",
    "parenthetical": "народы",
    "options": [
      "ю",
      "у",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "бороться",
    "rule": "Глагол I спряжения «бороться» (на -оть): в 3-м лице мн.ч. пишется -ЮТ (в ед.ч. «борется» — -ЕТ)."
  },
  {
    "id": "fipi12-046",
    "wordWithGap": "мес_т",
    "fullWord": "месят",
    "parenthetical": "кондитеры тесто",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "месить",
    "rule": "Глагол II спряжения «месить» (на -ить): в 3-м лице мн.ч. пишется окончание -ЯТ."
  },
  {
    "id": "fipi12-047",
    "wordWithGap": "взлеле_нный",
    "fullWord": "взлелеянный",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "rule": "Страдательное причастие прошедшего времени: перед -НН- сохраняется гласная Я из инфинитива на -ять."
  },
  {
    "id": "fipi12-048",
    "wordWithGap": "мел_щий",
    "fullWord": "мелющий",
    "parenthetical": "кофе",
    "options": [
      "ю",
      "у",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "молоть",
    "rule": "Действительное причастие от глагола I спряжения «молоть» (на -оть): суффикс -ЮЩ-."
  },
  {
    "id": "fipi12-049",
    "wordWithGap": "подмен_т",
    "fullWord": "подменят",
    "parenthetical": "друзья",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол II спряжения в 3-м лице множественного числа: пишется окончание -ЯТ."
  },
  {
    "id": "fipi12-050",
    "wordWithGap": "кол_шь",
    "fullWord": "колешь",
    "parenthetical": "дрова",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "колоть",
    "rule": "Глагол I спряжения «колоть» (на -оть): во 2-м лице ед.ч. пишется окончание -ЕШЬ."
  },
  {
    "id": "fipi12-051",
    "wordWithGap": "клянч_щий",
    "fullWord": "клянчащий",
    "parenthetical": "конфету",
    "options": [
      "а",
      "я",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие настоящего времени от глагола II спряжения: пишется суффикс -АЩ-."
  },
  {
    "id": "fipi12-052",
    "wordWithGap": "плач_т",
    "fullWord": "плачут",
    "parenthetical": "дети",
    "options": [
      "у",
      "ю",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол I спряжения в 3-м лице множественного числа: пишется окончание -УТ."
  },
  {
    "id": "fipi12-053",
    "wordWithGap": "замет_шь",
    "fullWord": "заметишь",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-054",
    "wordWithGap": "немысл_мые",
    "fullWord": "немыслимые",
    "parenthetical": "последствия",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "мыслить",
    "rule": "Страдательное причастие от глагола II спряжения «мыслить» (на -ить): суффикс -ИМ-."
  },
  {
    "id": "fipi12-055",
    "wordWithGap": "колыш_щейся",
    "fullWord": "колышущейся",
    "parenthetical": "во ржи",
    "options": [
      "у",
      "ю",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие настоящего времени от глагола I спряжения: пишется суффикс -УЩ-."
  },
  {
    "id": "fipi12-056",
    "wordWithGap": "защебеч_т",
    "fullWord": "защебечут",
    "parenthetical": "птицы",
    "options": [
      "у",
      "ю",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол I спряжения в 3-м лице множественного числа: пишется окончание -УТ."
  },
  {
    "id": "fipi12-057",
    "wordWithGap": "выгон_шь",
    "fullWord": "выгонишь",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-058",
    "wordWithGap": "освеща_мый",
    "fullWord": "освещаемый",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Страдательное причастие настоящего времени от глагола I спряжения: пишется суффикс -ЕМ-."
  },
  {
    "id": "fipi12-059",
    "wordWithGap": "выкидыва_шь",
    "fullWord": "выкидываешь",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-060",
    "wordWithGap": "рыщ_т",
    "fullWord": "рыщут",
    "parenthetical": "волки",
    "options": [
      "у",
      "ю",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол I спряжения в 3-м лице множественного числа: пишется окончание -УТ."
  },
  {
    "id": "fipi12-061",
    "wordWithGap": "точ_тся",
    "fullWord": "точатся",
    "parenthetical": "ножи",
    "options": [
      "а",
      "я",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол II спряжения в 3-м лице множественного числа: пишется окончание -АТ."
  },
  {
    "id": "fipi12-062",
    "wordWithGap": "грохоч_щие",
    "fullWord": "грохочущие",
    "parenthetical": "валы",
    "options": [
      "у",
      "ю",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие настоящего времени от глагола I спряжения: пишется суффикс -УЩ-."
  },
  {
    "id": "fipi12-063",
    "wordWithGap": "ран_шь",
    "fullWord": "ранишь",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-064",
    "wordWithGap": "потрач_нный",
    "fullWord": "потраченный",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "rule": "Страдательное причастие прошедшего времени от глагола на -ИТЬ / -ЕТЬ: перед -НН- пишется буква Е."
  },
  {
    "id": "fipi12-065",
    "wordWithGap": "тревож_тся",
    "fullWord": "тревожатся",
    "parenthetical": "родители",
    "options": [
      "а",
      "я",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "тревожиться",
    "rule": "Глагол II спряжения «тревожиться» (на -ить): после Ж в 3-м лице мн.ч. пишется окончание -АТ."
  },
  {
    "id": "fipi12-066",
    "wordWithGap": "дорогосто_щая",
    "fullWord": "дорогостоящая",
    "parenthetical": "мебель",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "дорогостоящий",
    "rule": "Причастие/прилагательное «дорогостоящий» от «стоить» (II спр.): суффикс -ЯЩ-."
  },
  {
    "id": "fipi12-067",
    "wordWithGap": "разве_т",
    "fullWord": "развеют",
    "parenthetical": "ветры тучи",
    "options": [
      "ю",
      "у",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол I спряжения в 3-м лице множественного числа: пишется окончание -ЮТ."
  },
  {
    "id": "fipi12-068",
    "wordWithGap": "излеч_шься",
    "fullWord": "излечишься",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-069",
    "wordWithGap": "муч_мый",
    "fullWord": "мучимый",
    "parenthetical": "сомнениями",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "мучить",
    "rule": "Страдательное причастие от глагола II спряжения «мучить» (на -ить): суффикс -ИМ-."
  },
  {
    "id": "fipi12-070",
    "wordWithGap": "посад_т",
    "fullWord": "посадят",
    "parenthetical": "ученики",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол II спряжения в 3-м лице множественного числа: пишется окончание -ЯТ."
  },
  {
    "id": "fipi12-071",
    "wordWithGap": "желте_щий",
    "fullWord": "желтеющий",
    "parenthetical": "лес",
    "options": [
      "ю",
      "у",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие настоящего времени от глагола I спряжения: пишется суффикс -ЮЩ-."
  },
  {
    "id": "fipi12-072",
    "wordWithGap": "провер_т",
    "fullWord": "проверят",
    "parenthetical": "врачи",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол II спряжения в 3-м лице множественного числа: пишется окончание -ЯТ."
  },
  {
    "id": "fipi12-073",
    "wordWithGap": "ро_щий",
    "fullWord": "роющий",
    "parenthetical": "яму",
    "options": [
      "ю",
      "у",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие настоящего времени от глагола I спряжения: пишется суффикс -ЮЩ-."
  },
  {
    "id": "fipi12-074",
    "wordWithGap": "се_т",
    "fullWord": "сеют",
    "parenthetical": "фермеры",
    "options": [
      "ю",
      "у",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол I спряжения в 3-м лице множественного числа: пишется окончание -ЮТ."
  },
  {
    "id": "fipi12-075",
    "wordWithGap": "сто_щие",
    "fullWord": "стоящие",
    "parenthetical": "недорого книги",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "стоить",
    "rule": "Причастие от глагола II спряжения «стоить» (на -ить): суффикс -ЯЩ- (не путать со «стоять»)."
  },
  {
    "id": "fipi12-076",
    "wordWithGap": "жар_тся",
    "fullWord": "жарятся",
    "parenthetical": "оладьи",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол II спряжения в 3-м лице множественного числа: пишется окончание -ЯТ."
  },
  {
    "id": "fipi12-077",
    "wordWithGap": "расчист_вший",
    "fullWord": "расчистивший",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие/деепричастие прошедшего времени: перед суффиксом -ВШ-/-В- сохраняется гласная И из основы инфинитива."
  },
  {
    "id": "fipi12-078",
    "wordWithGap": "посмотр_шь",
    "fullWord": "посмотришь",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-079",
    "wordWithGap": "незанавеш_нный",
    "fullWord": "незанавешенный",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "rule": "Страдательное причастие прошедшего времени от глагола на -ИТЬ / -ЕТЬ: перед -НН- пишется буква Е."
  },
  {
    "id": "fipi12-080",
    "wordWithGap": "мерещ_тся",
    "fullWord": "мерещится",
    "parenthetical": "это",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "мерещиться",
    "rule": "Глагол II спряжения «мерещиться» (на -ить): в 3-м лице ед.ч. пишется окончание -ИТ."
  },
  {
    "id": "fipi12-081",
    "wordWithGap": "шепч_шь",
    "fullWord": "шепчешь",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-082",
    "wordWithGap": "огранич_нный",
    "fullWord": "ограниченный",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "rule": "Страдательное причастие прошедшего времени от глагола на -ИТЬ / -ЕТЬ: перед -НН- пишется буква Е."
  },
  {
    "id": "fipi12-083",
    "wordWithGap": "незабыва_мый",
    "fullWord": "незабываемый",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Страдательное причастие настоящего времени от глагола I спряжения: пишется суффикс -ЕМ-."
  },
  {
    "id": "fipi12-084",
    "wordWithGap": "заслуша_шься",
    "fullWord": "заслушаешься",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-085",
    "wordWithGap": "мину_т",
    "fullWord": "минует",
    "parenthetical": "всё",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  }
];

const FIPI_PART_9: WordEntry[] = [
  {
    "id": "fipi12-086",
    "wordWithGap": "беспоко_щийся",
    "fullWord": "беспокоящийся",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие настоящего времени от глагола II спряжения: пишется суффикс -ЯЩ-."
  },
  {
    "id": "fipi12-087",
    "wordWithGap": "стро_т",
    "fullWord": "строят",
    "parenthetical": "рабочие",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "строить",
    "rule": "Глагол II спряжения «строить» (на -ить): в 3-м лице мн.ч. пишется окончание -ЯТ."
  },
  {
    "id": "fipi12-088",
    "wordWithGap": "раскол_шь",
    "fullWord": "расколешь",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-089",
    "wordWithGap": "стел_тся",
    "fullWord": "стелется",
    "parenthetical": "туман",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "стелить",
    "rule": "Глагол-исключение I спряжения «стелить»: в окончании 3-го лица ед.ч. пишется Е («туман стелется»)."
  },
  {
    "id": "fipi12-090",
    "wordWithGap": "муч_ться",
    "fullWord": "мучиться",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "мучиться",
    "rule": "В инфинитиве пишется «мучиться» (на -ить, хотя в разг. также «мучаться»; в ЕГЭ: мучИться, II спр.)."
  },
  {
    "id": "fipi12-091",
    "wordWithGap": "ненавид_шь",
    "fullWord": "ненавидишь",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "ненавидеть",
    "rule": "Глагол-исключение II спряжения «ненавидеть»: во 2-м лице ед.ч. пишется окончание -ИШЬ."
  },
  {
    "id": "fipi12-092",
    "wordWithGap": "подстрел_нный",
    "fullWord": "подстреленный",
    "parenthetical": "хищник",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "checkWord": "подстрелить",
    "rule": "Страдательное причастие от «подстрелить» (подбить выстрелом): перед -НН- пишется Е."
  },
  {
    "id": "fipi12-093",
    "wordWithGap": "верт_тся",
    "fullWord": "вертится",
    "parenthetical": "стенд",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "вертеться",
    "rule": "Глагол-исключение II спряжения «вертеться»: в 3-м лице ед.ч. пишется окончание -ИТ."
  },
  {
    "id": "fipi12-094",
    "wordWithGap": "стара_тся",
    "fullWord": "старается",
    "parenthetical": "он",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-095",
    "wordWithGap": "зате_шь",
    "fullWord": "затеешь",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-096",
    "wordWithGap": "получ_нный",
    "fullWord": "полученный",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "rule": "Страдательное причастие прошедшего времени от глагола на -ИТЬ / -ЕТЬ: перед -НН- пишется буква Е."
  },
  {
    "id": "fipi12-097",
    "wordWithGap": "стон_шь",
    "fullWord": "стонешь",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-098",
    "wordWithGap": "расслаб_вшийся",
    "fullWord": "расслабившийся",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие/деепричастие прошедшего времени: перед суффиксом -ВШ-/-В- сохраняется гласная И из основы инфинитива."
  },
  {
    "id": "fipi12-099",
    "wordWithGap": "суме_шь",
    "fullWord": "сумеешь",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-100",
    "wordWithGap": "засе_нный",
    "fullWord": "засеянный",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "rule": "Страдательное причастие прошедшего времени: перед -НН- сохраняется гласная Я из инфинитива на -ять."
  },
  {
    "id": "fipi12-101",
    "wordWithGap": "брод_шь",
    "fullWord": "бродишь",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-102",
    "wordWithGap": "неотъемл_мая",
    "fullWord": "неотъемлемая",
    "parenthetical": "часть",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "отнимать",
    "rule": "Страдательное причастие от глагола I спряжения: пишется суффикс -ЕМ-."
  },
  {
    "id": "fipi12-103",
    "wordWithGap": "завис_шь",
    "fullWord": "зависишь",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "зависеть",
    "rule": "Глагол-исключение II спряжения «зависеть»: во 2-м лице ед.ч. пишется окончание -ИШЬ."
  },
  {
    "id": "fipi12-104",
    "wordWithGap": "ответ_вший",
    "fullWord": "ответивший",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие/деепричастие прошедшего времени: перед суффиксом -ВШ-/-В- сохраняется гласная И из основы инфинитива."
  },
  {
    "id": "fipi12-105",
    "wordWithGap": "вспомн_шь",
    "fullWord": "вспомнишь",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-106",
    "wordWithGap": "бор_шься",
    "fullWord": "борешься",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "бороться",
    "rule": "Глагол I спряжения «бороться» (на -оть): во 2-м лице ед.ч. пишется окончание -ЕШЬ."
  },
  {
    "id": "fipi12-107",
    "wordWithGap": "вытащ_нный",
    "fullWord": "вытащенный",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "rule": "Страдательное причастие прошедшего времени от глагола на -ИТЬ / -ЕТЬ: перед -НН- пишется буква Е."
  },
  {
    "id": "fipi12-108",
    "wordWithGap": "наряд_шься",
    "fullWord": "нарядишься",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-109",
    "wordWithGap": "повенч_нный",
    "fullWord": "повенчанный",
    "options": [
      "а",
      "я",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "rule": "Страдательное причастие прошедшего времени: перед -НН- сохраняется гласная А из инфинитива на -ать."
  },
  {
    "id": "fipi12-110",
    "wordWithGap": "высуш_тся",
    "fullWord": "высушатся",
    "parenthetical": "вещи",
    "options": [
      "а",
      "я",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол II спряжения в 3-м лице множественного числа: пишется окончание -АТ."
  },
  {
    "id": "fipi12-111",
    "wordWithGap": "выстрел_вший",
    "fullWord": "выстреливший",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие/деепричастие прошедшего времени: перед суффиксом -ВШ-/-В- сохраняется гласная И из основы инфинитива."
  },
  {
    "id": "fipi12-112",
    "wordWithGap": "взглян_шь",
    "fullWord": "взглянешь",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-113",
    "wordWithGap": "присво_шь",
    "fullWord": "присвоишь",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-114",
    "wordWithGap": "поразмысл_шь",
    "fullWord": "поразмыслишь",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-115",
    "wordWithGap": "купл_нный",
    "fullWord": "купленный",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "rule": "Страдательное причастие прошедшего времени от глагола на -ИТЬ / -ЕТЬ: перед -НН- пишется буква Е."
  },
  {
    "id": "fipi12-116",
    "wordWithGap": "наде_щийся",
    "fullWord": "надеющийся",
    "options": [
      "ю",
      "у",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие настоящего времени от глагола I спряжения: пишется суффикс -ЮЩ-."
  },
  {
    "id": "fipi12-117",
    "wordWithGap": "колебл_тся",
    "fullWord": "колеблются",
    "parenthetical": "травы",
    "options": [
      "ю",
      "у",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "колебаться",
    "rule": "Глагол I спряжения «колебаться» (на -ать): в 3-м лице мн.ч. пишется окончание -ЮТ."
  },
  {
    "id": "fipi12-118",
    "wordWithGap": "искупа_шь",
    "fullWord": "искупаешь",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-119",
    "wordWithGap": "раздел_м",
    "fullWord": "разделим",
    "parenthetical": "мы",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-120",
    "wordWithGap": "ка_щийся",
    "fullWord": "кающийся",
    "parenthetical": "грешник",
    "options": [
      "ю",
      "у",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие настоящего времени от глагола I спряжения: пишется суффикс -ЮЩ-."
  },
  {
    "id": "fipi12-121",
    "wordWithGap": "переспор_т",
    "fullWord": "переспорят",
    "parenthetical": "они",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол II спряжения в 3-м лице множественного числа: пишется окончание -ЯТ."
  },
  {
    "id": "fipi12-122",
    "wordWithGap": "воспринима_мый",
    "fullWord": "воспринимаемый",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Страдательное причастие настоящего времени от глагола I спряжения: пишется суффикс -ЕМ-."
  },
  {
    "id": "fipi12-123",
    "wordWithGap": "накол_м",
    "fullWord": "наколем",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "наколоть",
    "rule": "Глагол I спряжения «наколоть» (на -оть): в 1-м лице мн.ч. пишется окончание -ЕМ."
  },
  {
    "id": "fipi12-124",
    "wordWithGap": "разбавл_нный",
    "fullWord": "разбавленный",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "rule": "Страдательное причастие прошедшего времени от глагола на -ИТЬ / -ЕТЬ: перед -НН- пишется буква Е."
  },
  {
    "id": "fipi12-125",
    "wordWithGap": "маш_т",
    "fullWord": "машет",
    "parenthetical": "он",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-126",
    "wordWithGap": "запиш_т",
    "fullWord": "запишут",
    "parenthetical": "они",
    "options": [
      "у",
      "ю",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол I спряжения в 3-м лице множественного числа: пишется окончание -УТ."
  },
  {
    "id": "fipi12-127",
    "wordWithGap": "курлыч_щие",
    "fullWord": "курлычущие",
    "options": [
      "у",
      "ю",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие настоящего времени от глагола I спряжения: пишется суффикс -УЩ-."
  },
  {
    "id": "fipi12-128",
    "wordWithGap": "повер_шь",
    "fullWord": "поверишь",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-129",
    "wordWithGap": "накол_шь",
    "fullWord": "наколешь",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "наколоть",
    "rule": "Глагол I спряжения «наколоть» (на -оть): во 2-м лице ед.ч. пишется окончание -ЕШЬ."
  },
  {
    "id": "fipi12-130",
    "wordWithGap": "вытерп_шь",
    "fullWord": "вытерпишь",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "вытерпеть",
    "rule": "Глагол-исключение II спряжения «вытерпеть» (приставка ВЫ- перетягивает ударение): пишется И."
  },
  {
    "id": "fipi12-131",
    "wordWithGap": "запомн_вшийся",
    "fullWord": "запомнившийся",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие/деепричастие прошедшего времени: перед суффиксом -ВШ-/-В- сохраняется гласная И из основы инфинитива."
  },
  {
    "id": "fipi12-132",
    "wordWithGap": "дремл_шь",
    "fullWord": "дремлешь",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "дремать",
    "rule": "Глагол I спряжения «дремать» (на -ать): в окончании 2-го лица ед.ч. пишется Е."
  },
  {
    "id": "fipi12-133",
    "wordWithGap": "предвид_вший",
    "fullWord": "предвидевший",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "предвидеть",
    "rule": "Действительное причастие прошедшего времени: перед -ВШ- сохраняется гласная инфинитива «предвидеть» — Е."
  },
  {
    "id": "fipi12-134",
    "wordWithGap": "поджар_шь",
    "fullWord": "поджаришь",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-135",
    "wordWithGap": "наследу_мый",
    "fullWord": "наследуемый",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Страдательное причастие настоящего времени от глагола I спряжения: пишется суффикс -ЕМ-."
  },
  {
    "id": "fipi12-136",
    "wordWithGap": "обид_вшийся",
    "fullWord": "обидевшийся",
    "parenthetical": "на всех",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "обидеться",
    "rule": "Действительное причастие прошедшего времени: перед -ВШ- сохраняется гласная инфинитива «обидеться» — Е."
  },
  {
    "id": "fipi12-137",
    "wordWithGap": "повер_вший",
    "fullWord": "поверивший",
    "parenthetical": "в чудо",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие/деепричастие прошедшего времени: перед суффиксом -ВШ-/-В- сохраняется гласная И из основы инфинитива."
  },
  {
    "id": "fipi12-138",
    "wordWithGap": "обла_нный",
    "fullWord": "облаянный",
    "parenthetical": "собакой прохожий",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "rule": "Страдательное причастие прошедшего времени: перед -НН- сохраняется гласная Я из инфинитива на -ять."
  },
  {
    "id": "fipi12-139",
    "wordWithGap": "исследу_мый",
    "fullWord": "исследуемый",
    "parenthetical": "вопрос",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Страдательное причастие настоящего времени от глагола I спряжения: пишется суффикс -ЕМ-."
  },
  {
    "id": "fipi12-140",
    "wordWithGap": "трепещ_щий",
    "fullWord": "трепещущий",
    "parenthetical": "от страха",
    "options": [
      "у",
      "ю",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие настоящего времени от глагола I спряжения: пишется суффикс -УЩ-."
  },
  {
    "id": "fipi12-141",
    "wordWithGap": "грохоч_т",
    "fullWord": "грохочут",
    "parenthetical": "волны",
    "options": [
      "у",
      "ю",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол I спряжения в 3-м лице множественного числа: пишется окончание -УТ."
  },
  {
    "id": "fipi12-142",
    "wordWithGap": "ищ_т",
    "fullWord": "ищут",
    "parenthetical": "геологи",
    "options": [
      "у",
      "ю",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол I спряжения в 3-м лице множественного числа: пишется окончание -УТ."
  },
  {
    "id": "fipi12-143",
    "wordWithGap": "хлопоч_щая",
    "fullWord": "хлопочущая",
    "parenthetical": "за сына",
    "options": [
      "у",
      "ю",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие настоящего времени от глагола I спряжения: пишется суффикс -УЩ-."
  },
  {
    "id": "fipi12-144",
    "wordWithGap": "выжив_т",
    "fullWord": "выживет",
    "parenthetical": "он",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-145",
    "wordWithGap": "выкач_нный",
    "fullWord": "выкаченный",
    "parenthetical": "из гаража автомобиль",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "checkWord": "выкатить",
    "rule": "Страдательное причастие от глагола «выкатить (автомобиль из гаража)»: -И- переходит в Е перед -НН- (не путать с «выкачанный» бензин от «выкачать»)."
  },
  {
    "id": "fipi12-146",
    "wordWithGap": "сия_шь",
    "fullWord": "сияешь",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-147",
    "wordWithGap": "закле_вший",
    "fullWord": "заклеивший",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "заклеить",
    "rule": "Действительное причастие прошедшего времени: перед -ВШ- сохраняется гласная инфинитива «заклеить» — И."
  },
  {
    "id": "fipi12-148",
    "wordWithGap": "потян_шься",
    "fullWord": "потянешься",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-149",
    "wordWithGap": "воспева_мый",
    "fullWord": "воспеваемый",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Страдательное причастие настоящего времени от глагола I спряжения: пишется суффикс -ЕМ-."
  },
  {
    "id": "fipi12-150",
    "wordWithGap": "онеме_шь",
    "fullWord": "онемеешь",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-151",
    "wordWithGap": "ожида_мый",
    "fullWord": "ожидаемый",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Страдательное причастие настоящего времени от глагола I спряжения: пишется суффикс -ЕМ-."
  },
  {
    "id": "fipi12-152",
    "wordWithGap": "выстро_шь",
    "fullWord": "выстроишь",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-153",
    "wordWithGap": "беспоко_щаяся",
    "fullWord": "беспокоящаяся",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие настоящего времени от глагола II спряжения: пишется суффикс -ЯЩ-."
  },
  {
    "id": "fipi12-154",
    "wordWithGap": "замес_т",
    "fullWord": "замесят",
    "parenthetical": "кулинары тесто",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "замесить",
    "rule": "Глагол II спряжения «замесить» (на -ить): в 3-м лице мн.ч. пишется окончание -ЯТ."
  },
  {
    "id": "fipi12-155",
    "wordWithGap": "уед_шь",
    "fullWord": "уедешь",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-156",
    "wordWithGap": "сбав_вший",
    "fullWord": "сбавивший",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие/деепричастие прошедшего времени: перед суффиксом -ВШ-/-В- сохраняется гласная И из основы инфинитива."
  },
  {
    "id": "fipi12-157",
    "wordWithGap": "немину_мый",
    "fullWord": "неминуемый",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Страдательное причастие настоящего времени от глагола I спряжения: пишется суффикс -ЕМ-."
  },
  {
    "id": "fipi12-158",
    "wordWithGap": "спряч_шься",
    "fullWord": "спрячешься",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-159",
    "wordWithGap": "высад_шь",
    "fullWord": "высадишь",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-160",
    "wordWithGap": "охраня_мый",
    "fullWord": "охраняемый",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Страдательное причастие настоящего времени от глагола I спряжения: пишется суффикс -ЕМ-."
  },
  {
    "id": "fipi12-161",
    "wordWithGap": "забле_т",
    "fullWord": "заблеют",
    "parenthetical": "ягнята",
    "options": [
      "ю",
      "у",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол I спряжения в 3-м лице множественного числа: пишется окончание -ЮТ."
  },
  {
    "id": "fipi12-162",
    "wordWithGap": "призна_шься",
    "fullWord": "признаешься",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-163",
    "wordWithGap": "наде_мся",
    "fullWord": "надеемся",
    "parenthetical": "на лучшее",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-164",
    "wordWithGap": "щур_щийся",
    "fullWord": "щурящийся",
    "parenthetical": "от солнца",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие настоящего времени от глагола II спряжения: пишется суффикс -ЯЩ-."
  },
  {
    "id": "fipi12-165",
    "wordWithGap": "отскоч_шь",
    "fullWord": "отскочишь",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-166",
    "wordWithGap": "покаж_шь",
    "fullWord": "покажешь",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-167",
    "wordWithGap": "налажива_мый",
    "fullWord": "налаживаемый",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Страдательное причастие настоящего времени от глагола I спряжения: пишется суффикс -ЕМ-."
  },
  {
    "id": "fipi12-168",
    "wordWithGap": "восстанов_шь",
    "fullWord": "восстановишь",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-169",
    "wordWithGap": "тащ_щаяся",
    "fullWord": "тащащаяся",
    "parenthetical": "повозка",
    "options": [
      "а",
      "я",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "тащиться",
    "rule": "Причастие от глагола II спряжения «тащиться» (на -ить): после Щ пишется суффикс -АЩ-."
  },
  {
    "id": "fipi12-170",
    "wordWithGap": "подслуш_нный",
    "fullWord": "подслушанный",
    "options": [
      "а",
      "я",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "rule": "Страдательное причастие прошедшего времени: перед -НН- сохраняется гласная А из инфинитива на -ать."
  },
  {
    "id": "fipi12-171",
    "wordWithGap": "удерж_нный",
    "fullWord": "удержанный",
    "options": [
      "а",
      "я",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "rule": "Страдательное причастие прошедшего времени: перед -НН- сохраняется гласная А из инфинитива на -ать."
  },
  {
    "id": "fipi12-172",
    "wordWithGap": "бор_тся",
    "fullWord": "борется",
    "parenthetical": "она",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "бороться",
    "rule": "Глагол I спряжения «бороться» (на -оть): в 3-м лице мн.ч. пишется -ЮТ (в ед.ч. «борется» — -ЕТ)."
  },
  {
    "id": "fipi12-173",
    "wordWithGap": "ре_т",
    "fullWord": "реет",
    "parenthetical": "флаг",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-174",
    "wordWithGap": "шепч_тся",
    "fullWord": "шепчутся",
    "parenthetical": "они",
    "options": [
      "у",
      "ю",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол I спряжения в 3-м лице множественного числа: пишется окончание -УТ."
  },
  {
    "id": "fipi12-175",
    "wordWithGap": "маш_щий",
    "fullWord": "машущий",
    "parenthetical": "крыльями",
    "options": [
      "у",
      "ю",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие настоящего времени от глагола I спряжения: пишется суффикс -УЩ-."
  },
  {
    "id": "fipi12-176",
    "wordWithGap": "немысл_мое",
    "fullWord": "немыслимое",
    "parenthetical": "дело",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "мыслить",
    "rule": "Страдательное причастие от глагола II спряжения «мыслить» (на -ить): суффикс -ИМ-."
  },
  {
    "id": "fipi12-177",
    "wordWithGap": "застел_шь",
    "fullWord": "застелешь",
    "parenthetical": "покрывалом",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "застелить",
    "rule": "Глагол-исключение I спряжения «застелить» (образован от «стелить»): пишется окончание -ЕШЬ."
  },
  {
    "id": "fipi12-178",
    "wordWithGap": "прокашл_вшийся",
    "fullWord": "прокашлявшийся",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие/деепричастие прошедшего времени: перед суффиксом -ВШ-/-В- сохраняется гласная Я из основы инфинитива."
  },
  {
    "id": "fipi12-179",
    "wordWithGap": "медл_щий",
    "fullWord": "медлящий",
    "parenthetical": "с выбором",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие настоящего времени от глагола II спряжения: пишется суффикс -ЯЩ-."
  },
  {
    "id": "fipi12-180",
    "wordWithGap": "приуч_тся",
    "fullWord": "приучатся",
    "parenthetical": "дети",
    "options": [
      "а",
      "я",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол II спряжения в 3-м лице множественного числа: пишется окончание -АТ."
  },
  {
    "id": "fipi12-181",
    "wordWithGap": "рыщ_щие",
    "fullWord": "рыщущие",
    "parenthetical": "волки",
    "options": [
      "у",
      "ю",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие настоящего времени от глагола I спряжения: пишется суффикс -УЩ-."
  },
  {
    "id": "fipi12-182",
    "wordWithGap": "припорош_т",
    "fullWord": "припорошат",
    "parenthetical": "снега",
    "options": [
      "а",
      "я",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол II спряжения в 3-м лице множественного числа: пишется окончание -АТ."
  },
  {
    "id": "fipi12-183",
    "wordWithGap": "руш_щееся",
    "fullWord": "рушащееся",
    "parenthetical": "здание",
    "options": [
      "а",
      "я",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "рушиться",
    "rule": "Причастие от глагола II спряжения «рушиться» (на -ить): после Ш пишется суффикс -АЩ-."
  },
  {
    "id": "fipi12-184",
    "wordWithGap": "сдерж_нное",
    "fullWord": "сдержанное",
    "parenthetical": "обещание",
    "options": [
      "а",
      "я",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "rule": "Страдательное причастие прошедшего времени: перед -НН- сохраняется гласная А из инфинитива на -ать."
  },
  {
    "id": "fipi12-185",
    "wordWithGap": "пересуш_нное",
    "fullWord": "пересушенное",
    "parenthetical": "бельё",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "rule": "Страдательное причастие прошедшего времени от глагола на -ИТЬ / -ЕТЬ: перед -НН- пишется буква Е."
  },
  {
    "id": "fipi12-186",
    "wordWithGap": "науч_т",
    "fullWord": "научат",
    "parenthetical": "дрессировщики льва",
    "options": [
      "а",
      "я",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол II спряжения в 3-м лице множественного числа: пишется окончание -АТ."
  },
  {
    "id": "fipi12-187",
    "wordWithGap": "хлещ_щие",
    "fullWord": "хлещущие",
    "parenthetical": "струи",
    "options": [
      "у",
      "ю",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие настоящего времени от глагола I спряжения: пишется суффикс -УЩ-."
  },
  {
    "id": "fipi12-188",
    "wordWithGap": "противореч_т",
    "fullWord": "противоречит",
    "parenthetical": "это правилам",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "противоречить",
    "rule": "Глагол II спряжения «противоречить» (на -ить): в 3-м лице ед.ч. пишется окончание -ИТ."
  },
  {
    "id": "fipi12-189",
    "wordWithGap": "зачист_вший",
    "fullWord": "зачистивший",
    "parenthetical": "напильником деталь",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие/деепричастие прошедшего времени: перед суффиксом -ВШ-/-В- сохраняется гласная И из основы инфинитива."
  },
  {
    "id": "fipi12-190",
    "wordWithGap": "сел_тся",
    "fullWord": "селятся",
    "parenthetical": "соседи",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол II спряжения в 3-м лице множественного числа: пишется окончание -ЯТ."
  },
  {
    "id": "fipi12-191",
    "wordWithGap": "спе_щие",
    "fullWord": "спеющие",
    "parenthetical": "яблоки",
    "options": [
      "ю",
      "у",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие настоящего времени от глагола I спряжения: пишется суффикс -ЮЩ-."
  },
  {
    "id": "fipi12-192",
    "wordWithGap": "сцеп_тся",
    "fullWord": "сцепятся",
    "parenthetical": "вагоны",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол II спряжения в 3-м лице множественного числа: пишется окончание -ЯТ."
  },
  {
    "id": "fipi12-193",
    "wordWithGap": "стара_щийся",
    "fullWord": "старающийся",
    "options": [
      "ю",
      "у",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие настоящего времени от глагола I спряжения: пишется суффикс -ЮЩ-."
  },
  {
    "id": "fipi12-194",
    "wordWithGap": "побел_т",
    "fullWord": "побелят",
    "parenthetical": "маляры",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол II спряжения в 3-м лице множественного числа: пишется окончание -ЯТ."
  },
  {
    "id": "fipi12-195",
    "wordWithGap": "став_щий",
    "fullWord": "ставящий",
    "parenthetical": "на окно",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие настоящего времени от глагола II спряжения: пишется суффикс -ЯЩ-."
  },
  {
    "id": "fipi12-196",
    "wordWithGap": "ужал_т",
    "fullWord": "ужалят",
    "parenthetical": "пчёлы",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол II спряжения в 3-м лице множественного числа: пишется окончание -ЯТ."
  },
  {
    "id": "fipi12-197",
    "wordWithGap": "ла_щая",
    "fullWord": "лающая",
    "parenthetical": "на прохожих",
    "options": [
      "ю",
      "у",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие настоящего времени от глагола I спряжения: пишется суффикс -ЮЩ-."
  },
  {
    "id": "fipi12-198",
    "wordWithGap": "пол_шь",
    "fullWord": "полешь",
    "parenthetical": "грядки",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "полоть",
    "rule": "Глагол I спряжения «полоть» (на -оть): во 2-м лице ед.ч. пишется окончание -ЕШЬ."
  },
  {
    "id": "fipi12-199",
    "wordWithGap": "пилотиру_мый",
    "fullWord": "пилотируемый",
    "parenthetical": "спутник",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Страдательное причастие настоящего времени от глагола I спряжения: пишется суффикс -ЕМ-."
  },
  {
    "id": "fipi12-200",
    "wordWithGap": "перекол_шь",
    "fullWord": "переколешь",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "переколоть",
    "rule": "Глагол I спряжения «переколоть» (на -оть): во 2-м лице ед.ч. пишется окончание -ЕШЬ."
  },
  {
    "id": "fipi12-201",
    "wordWithGap": "подкле_нный",
    "fullWord": "подклеенный",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "checkWord": "подклеить",
    "rule": "Страдательное причастие от глагола на -ИТЬ («подклеить»): перед -НН- -И- переходит в Е."
  },
  {
    "id": "fipi12-202",
    "wordWithGap": "дремл_т",
    "fullWord": "дремлет",
    "parenthetical": "он",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "дремать",
    "rule": "Глагол I спряжения «дремать» (на -ать): в окончании 3-го лица ед.ч. пишется Е."
  },
  {
    "id": "fipi12-203",
    "wordWithGap": "точ_т",
    "fullWord": "точат",
    "parenthetical": "токари",
    "options": [
      "а",
      "я",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол II спряжения в 3-м лице множественного числа: пишется окончание -АТ."
  },
  {
    "id": "fipi12-204",
    "wordWithGap": "бре_щий",
    "fullWord": "бреющий",
    "parenthetical": "усы",
    "options": [
      "ю",
      "у",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "брить",
    "rule": "Действительное причастие от глагола-исключения I спряжения «брить»: суффикс -ЮЩ-."
  },
  {
    "id": "fipi12-205",
    "wordWithGap": "колыш_тся",
    "fullWord": "колышется",
    "parenthetical": "тростник",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  }
];

const FIPI_PART_10: WordEntry[] = [
  {
    "id": "fipi12-206",
    "wordWithGap": "наруша_т",
    "fullWord": "нарушает",
    "parenthetical": "водитель",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-207",
    "wordWithGap": "лепеч_шь",
    "fullWord": "лепечешь",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-208",
    "wordWithGap": "независ_мый",
    "fullWord": "независимый",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "зависеть",
    "rule": "Страдательное причастие от глагола-исключения II спряжения «зависеть»: суффикс -ИМ-."
  },
  {
    "id": "fipi12-209",
    "wordWithGap": "подпрыгн_шь",
    "fullWord": "подпрыгнешь",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-210",
    "wordWithGap": "завис_мый",
    "fullWord": "зависимый",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "зависеть",
    "rule": "Страдательное причастие от глагола-исключения II спряжения «зависеть»: суффикс -ИМ-."
  },
  {
    "id": "fipi12-211",
    "wordWithGap": "подремл_шь",
    "fullWord": "подремлешь",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-212",
    "wordWithGap": "определя_мый",
    "fullWord": "определяемый",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Страдательное причастие настоящего времени от глагола I спряжения: пишется суффикс -ЕМ-."
  },
  {
    "id": "fipi12-213",
    "wordWithGap": "рассмотр_шь",
    "fullWord": "рассмотришь",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-214",
    "wordWithGap": "оконч_вший",
    "fullWord": "окончивший",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие/деепричастие прошедшего времени: перед суффиксом -ВШ-/-В- сохраняется гласная И из основы инфинитива."
  },
  {
    "id": "fipi12-215",
    "wordWithGap": "намаж_шь",
    "fullWord": "намажешь",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-216",
    "wordWithGap": "накле_вший",
    "fullWord": "наклеивший",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "наклеить",
    "rule": "Действительное причастие прошедшего времени: перед -ВШ- сохраняется гласная инфинитива «наклеить» — И."
  },
  {
    "id": "fipi12-217",
    "wordWithGap": "кол_щийся",
    "fullWord": "колющийся",
    "parenthetical": "предмет",
    "options": [
      "ю",
      "у",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "колоться",
    "rule": "Действительное причастие от глагола I спряжения «колоться» (на -оть): суффикс -ЮЩ-."
  },
  {
    "id": "fipi12-218",
    "wordWithGap": "та_т",
    "fullWord": "тают",
    "parenthetical": "льды",
    "options": [
      "ю",
      "у",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол I спряжения в 3-м лице множественного числа: пишется окончание -ЮТ."
  },
  {
    "id": "fipi12-219",
    "wordWithGap": "вылеч_шься",
    "fullWord": "вылечишься",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-220",
    "wordWithGap": "невид_мый",
    "fullWord": "невидимый",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "видеть",
    "rule": "Страдательное причастие от глагола-исключения II спряжения «видеть»: суффикс -ИМ-."
  },
  {
    "id": "fipi12-221",
    "wordWithGap": "высто_вший",
    "fullWord": "выстоявший",
    "parenthetical": "в бою",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "выстоять",
    "rule": "Действительное причастие прошедшего времени: перед -ВШ- сохраняется гласная инфинитива «выстоять» — Я."
  },
  {
    "id": "fipi12-222",
    "wordWithGap": "засвищ_т",
    "fullWord": "засвищут",
    "parenthetical": "соловьи",
    "options": [
      "у",
      "ю",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол I спряжения в 3-м лице множественного числа: пишется окончание -УТ."
  },
  {
    "id": "fipi12-223",
    "wordWithGap": "слыш_т",
    "fullWord": "слышат",
    "parenthetical": "люди",
    "options": [
      "а",
      "я",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "слышать",
    "rule": "Глагол-исключение II спряжения «слышать»: в окончании 3-го лица мн.ч. пишется А."
  },
  {
    "id": "fipi12-224",
    "wordWithGap": "обид_шься",
    "fullWord": "обидишься",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "обидеться",
    "rule": "Глагол-исключение II спряжения «обидеться»: во 2-м лице ед.ч. пишется окончание -ИШЬ."
  },
  {
    "id": "fipi12-225",
    "wordWithGap": "завис_вший",
    "fullWord": "зависевший",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "зависеть",
    "rule": "Действительное причастие прошедшего времени: перед -ВШ- сохраняется гласная инфинитива «зависеть» — Е."
  },
  {
    "id": "fipi12-226",
    "wordWithGap": "пряч_т",
    "fullWord": "прячут",
    "parenthetical": "они",
    "options": [
      "у",
      "ю",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол I спряжения в 3-м лице множественного числа: пишется окончание -УТ."
  },
  {
    "id": "fipi12-227",
    "wordWithGap": "тащ_щий",
    "fullWord": "тащащий",
    "options": [
      "а",
      "я",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "тащить",
    "rule": "Причастие от глагола II спряжения «тащить» (на -ить): после Щ пишется суффикс -АЩ-."
  },
  {
    "id": "fipi12-228",
    "wordWithGap": "слыш_тся",
    "fullWord": "слышатся",
    "parenthetical": "звуки",
    "options": [
      "а",
      "я",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "слышаться",
    "rule": "Глагол-исключение II спряжения «слышаться»: в окончании 3-го лица мн.ч. пишется А."
  },
  {
    "id": "fipi12-229",
    "wordWithGap": "незнач_щий",
    "fullWord": "незначащий",
    "options": [
      "а",
      "я",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "значить",
    "rule": "Причастие от глагола II спряжения «значить» (на -ить): после Ч пишется суффикс -АЩ-."
  },
  {
    "id": "fipi12-230",
    "wordWithGap": "задерж_тся",
    "fullWord": "задержатся",
    "parenthetical": "они",
    "options": [
      "а",
      "я",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол II спряжения в 3-м лице множественного числа: пишется окончание -АТ."
  },
  {
    "id": "fipi12-231",
    "wordWithGap": "скач_нный",
    "fullWord": "скачанный",
    "parenthetical": "файл",
    "options": [
      "а",
      "я",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "rule": "Страдательное причастие прошедшего времени: перед -НН- сохраняется гласная А из инфинитива на -ать."
  },
  {
    "id": "fipi12-232",
    "wordWithGap": "плещ_тся",
    "fullWord": "плещутся",
    "parenthetical": "они",
    "options": [
      "у",
      "ю",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол I спряжения в 3-м лице множественного числа: пишется окончание -УТ."
  },
  {
    "id": "fipi12-233",
    "wordWithGap": "леч_щий",
    "fullWord": "лечащий",
    "parenthetical": "врач",
    "options": [
      "а",
      "я",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "лечить",
    "rule": "Причастие от глагола II спряжения «лечить» (на -ить): после Ч пишется суффикс -АЩ-."
  },
  {
    "id": "fipi12-234",
    "wordWithGap": "пляш_м",
    "fullWord": "пляшем",
    "parenthetical": "мы",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-235",
    "wordWithGap": "закле_нный",
    "fullWord": "заклеенный",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "checkWord": "заклеить",
    "rule": "Страдательное причастие от глагола на -ИТЬ («заклеить»): перед -НН- -И- переходит в Е."
  },
  {
    "id": "fipi12-236",
    "wordWithGap": "напил_шь",
    "fullWord": "напилишь",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-237",
    "wordWithGap": "оглядыва_тся",
    "fullWord": "оглядывается",
    "parenthetical": "он",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-238",
    "wordWithGap": "просуш_шь",
    "fullWord": "просушишь",
    "parenthetical": "бельё",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-239",
    "wordWithGap": "предъявля_шь",
    "fullWord": "предъявляешь",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-240",
    "wordWithGap": "воссоздава_мый",
    "fullWord": "воссоздаваемый",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Страдательное причастие настоящего времени от глагола I спряжения: пишется суффикс -ЕМ-."
  },
  {
    "id": "fipi12-241",
    "wordWithGap": "свер_шь",
    "fullWord": "сверишь",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-242",
    "wordWithGap": "укороч_нный",
    "fullWord": "укороченный",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "rule": "Страдательное причастие прошедшего времени от глагола на -ИТЬ / -ЕТЬ: перед -НН- пишется буква Е."
  },
  {
    "id": "fipi12-243",
    "wordWithGap": "встрет_шься",
    "fullWord": "встретишься",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-244",
    "wordWithGap": "выруч_шь",
    "fullWord": "выручишь",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-245",
    "wordWithGap": "беспоко_шься",
    "fullWord": "беспокоишься",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-246",
    "wordWithGap": "омыва_мый",
    "fullWord": "омываемый",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Страдательное причастие настоящего времени от глагола I спряжения: пишется суффикс -ЕМ-."
  },
  {
    "id": "fipi12-247",
    "wordWithGap": "перестро_нный",
    "fullWord": "перестроенный",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "rule": "Страдательное причастие прошедшего времени от глагола на -ИТЬ / -ЕТЬ: перед -НН- пишется буква Е."
  },
  {
    "id": "fipi12-248",
    "wordWithGap": "ссор_щиеся",
    "fullWord": "ссорящиеся",
    "parenthetical": "ребята",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие настоящего времени от глагола II спряжения: пишется суффикс -ЯЩ-."
  },
  {
    "id": "fipi12-249",
    "wordWithGap": "отча_нный",
    "fullWord": "отчаянный",
    "parenthetical": "крик",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "rule": "Страдательное причастие прошедшего времени: перед -НН- сохраняется гласная Я из инфинитива на -ять."
  },
  {
    "id": "fipi12-250",
    "wordWithGap": "познаком_шься",
    "fullWord": "познакомишься",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-251",
    "wordWithGap": "зала_вший",
    "fullWord": "залаявший",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие/деепричастие прошедшего времени: перед суффиксом -ВШ-/-В- сохраняется гласная Я из основы инфинитива."
  },
  {
    "id": "fipi12-252",
    "wordWithGap": "сыпл_шь",
    "fullWord": "сыплешь",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-253",
    "wordWithGap": "провер_шь",
    "fullWord": "проверишь",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-254",
    "wordWithGap": "осмысл_нный",
    "fullWord": "осмысленный",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "rule": "Страдательное причастие прошедшего времени от глагола на -ИТЬ / -ЕТЬ: перед -НН- пишется буква Е."
  },
  {
    "id": "fipi12-255",
    "wordWithGap": "скач_щий",
    "fullWord": "скачущий",
    "parenthetical": "на коне",
    "options": [
      "у",
      "ю",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие настоящего времени от глагола I спряжения: пишется суффикс -УЩ-."
  },
  {
    "id": "fipi12-256",
    "wordWithGap": "выдерж_т",
    "fullWord": "выдержат",
    "parenthetical": "они",
    "options": [
      "а",
      "я",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол II спряжения в 3-м лице множественного числа: пишется окончание -АТ."
  },
  {
    "id": "fipi12-257",
    "wordWithGap": "проед_шься",
    "fullWord": "проедешься",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-258",
    "wordWithGap": "необита_мый",
    "fullWord": "необитаемый",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Страдательное причастие настоящего времени от глагола I спряжения: пишется суффикс -ЕМ-."
  },
  {
    "id": "fipi12-259",
    "wordWithGap": "обнаруж_нный",
    "fullWord": "обнаруженный",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "rule": "Страдательное причастие прошедшего времени от глагола на -ИТЬ / -ЕТЬ: перед -НН- пишется буква Е."
  },
  {
    "id": "fipi12-260",
    "wordWithGap": "подстриж_нный",
    "fullWord": "подстриженный",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "rule": "Страдательное причастие прошедшего времени от глагола на -ИТЬ / -ЕТЬ: перед -НН- пишется буква Е."
  },
  {
    "id": "fipi12-261",
    "wordWithGap": "леч_тся",
    "fullWord": "лечатся",
    "parenthetical": "пациенты",
    "options": [
      "а",
      "я",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "лечиться",
    "rule": "Глагол II спряжения «лечиться» (на -ить): после Ч в 3-м лице мн.ч. пишется окончание -АТ."
  },
  {
    "id": "fipi12-262",
    "wordWithGap": "внемл_щий",
    "fullWord": "внемлющий",
    "parenthetical": "советам",
    "options": [
      "ю",
      "у",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие настоящего времени от глагола I спряжения: пишется суффикс -ЮЩ-."
  },
  {
    "id": "fipi12-263",
    "wordWithGap": "кол_т",
    "fullWord": "колют",
    "parenthetical": "они дрова",
    "options": [
      "ю",
      "у",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "колоть",
    "rule": "Глагол I спряжения «колоть» (на -оть): в 3-м лице мн.ч. пишется окончание -ЮТ."
  },
  {
    "id": "fipi12-264",
    "wordWithGap": "вер_щий",
    "fullWord": "верящий",
    "parenthetical": "в судьбу",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие настоящего времени от глагола II спряжения: пишется суффикс -ЯЩ-."
  },
  {
    "id": "fipi12-265",
    "wordWithGap": "увид_т",
    "fullWord": "увидят",
    "parenthetical": "гости",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "увидеть",
    "rule": "Глагол-исключение II спряжения «увидеть»: в 3-м лице мн.ч. пишется окончание -ЯТ."
  },
  {
    "id": "fipi12-266",
    "wordWithGap": "ре_щий",
    "fullWord": "реющий",
    "parenthetical": "стяг",
    "options": [
      "ю",
      "у",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие настоящего времени от глагола I спряжения: пишется суффикс -ЮЩ-."
  },
  {
    "id": "fipi12-267",
    "wordWithGap": "пронос_тся",
    "fullWord": "проносятся",
    "parenthetical": "самолёты",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол II спряжения в 3-м лице множественного числа: пишется окончание -ЯТ."
  },
  {
    "id": "fipi12-268",
    "wordWithGap": "разлож_шь",
    "fullWord": "разложишь",
    "parenthetical": "вещи",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-269",
    "wordWithGap": "устро_вший",
    "fullWord": "устроивший",
    "parenthetical": "встречу",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие/деепричастие прошедшего времени: перед суффиксом -ВШ-/-В- сохраняется гласная И из основы инфинитива."
  },
  {
    "id": "fipi12-270",
    "wordWithGap": "завал_шь",
    "fullWord": "завалишь",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-271",
    "wordWithGap": "обид_вшись",
    "fullWord": "обидевшись",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "обидеться",
    "rule": "Деепричастие прошедшего времени: перед -ВШИ- сохраняется гласная инфинитива «обидеться» — Е."
  },
  {
    "id": "fipi12-272",
    "wordWithGap": "стрекоч_т",
    "fullWord": "стрекочет",
    "parenthetical": "кузнечик",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-273",
    "wordWithGap": "раскле_шь",
    "fullWord": "расклеишь",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "расклеить",
    "rule": "Глагол II спряжения «расклеить» (на -ить): во 2-м лице ед.ч. пишется окончание -ИШЬ."
  },
  {
    "id": "fipi12-274",
    "wordWithGap": "колебл_шься",
    "fullWord": "колеблешься",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "колебаться",
    "rule": "Глагол I спряжения «колебаться» (на -ать): во 2-м лице ед.ч. пишется окончание -ЕШЬ."
  },
  {
    "id": "fipi12-275",
    "wordWithGap": "рассе_нный",
    "fullWord": "рассеянный",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "rule": "Страдательное причастие прошедшего времени: перед -НН- сохраняется гласная Я из инфинитива на -ять."
  },
  {
    "id": "fipi12-276",
    "wordWithGap": "донос_тся",
    "fullWord": "доносятся",
    "parenthetical": "крики",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол II спряжения в 3-м лице множественного числа: пишется окончание -ЯТ."
  },
  {
    "id": "fipi12-277",
    "wordWithGap": "занос_шь",
    "fullWord": "заносишь",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-278",
    "wordWithGap": "украш_нный",
    "fullWord": "украшенный",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "rule": "Страдательное причастие прошедшего времени от глагола на -ИТЬ / -ЕТЬ: перед -НН- пишется буква Е."
  },
  {
    "id": "fipi12-279",
    "wordWithGap": "колыш_тся",
    "fullWord": "колышутся",
    "parenthetical": "травы",
    "options": [
      "у",
      "ю",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол I спряжения в 3-м лице множественного числа: пишется окончание -УТ."
  },
  {
    "id": "fipi12-280",
    "wordWithGap": "услыш_вший",
    "fullWord": "услышавший",
    "parenthetical": "звуки",
    "options": [
      "а",
      "я",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие/деепричастие прошедшего времени: перед суффиксом -ВШ-/-В- сохраняется гласная А из основы инфинитива."
  },
  {
    "id": "fipi12-281",
    "wordWithGap": "осмотр_шься",
    "fullWord": "осмотришься",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-282",
    "wordWithGap": "наруша_мый",
    "fullWord": "нарушаемый",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Страдательное причастие настоящего времени от глагола I спряжения: пишется суффикс -ЕМ-."
  },
  {
    "id": "fipi12-283",
    "wordWithGap": "остав_вший",
    "fullWord": "оставивший",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие/деепричастие прошедшего времени: перед суффиксом -ВШ-/-В- сохраняется гласная И из основы инфинитива."
  },
  {
    "id": "fipi12-284",
    "wordWithGap": "дав_щий",
    "fullWord": "давящий",
    "parenthetical": "груз",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие настоящего времени от глагола II спряжения: пишется суффикс -ЯЩ-."
  },
  {
    "id": "fipi12-285",
    "wordWithGap": "заплат_т",
    "fullWord": "заплатят",
    "parenthetical": "они",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол II спряжения в 3-м лице множественного числа: пишется окончание -ЯТ."
  },
  {
    "id": "fipi12-286",
    "wordWithGap": "засе_шь",
    "fullWord": "засеешь",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-287",
    "wordWithGap": "стро_вший",
    "fullWord": "строивший",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "строить",
    "rule": "Действительное причастие прошедшего времени: перед -ВШ- сохраняется гласная инфинитива «строить» — И."
  },
  {
    "id": "fipi12-288",
    "wordWithGap": "выскоч_шь",
    "fullWord": "выскочишь",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-289",
    "wordWithGap": "неопису_мый",
    "fullWord": "неописуемый",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Страдательное причастие настоящего времени от глагола I спряжения: пишется суффикс -ЕМ-."
  },
  {
    "id": "fipi12-290",
    "wordWithGap": "выстел_шь",
    "fullWord": "выстелешь",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "выстелить",
    "rule": "Глагол-исключение I спряжения «выстелить» (приставка ВЫ- перетягивает ударение; от «стелить»): пишется Е."
  },
  {
    "id": "fipi12-291",
    "wordWithGap": "занима_мый",
    "fullWord": "занимаемый",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Страдательное причастие настоящего времени от глагола I спряжения: пишется суффикс -ЕМ-."
  },
  {
    "id": "fipi12-292",
    "wordWithGap": "предвид_т",
    "fullWord": "предвидит",
    "parenthetical": "он",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-293",
    "wordWithGap": "знач_мый",
    "fullWord": "значимый",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "значить",
    "rule": "Страдательное причастие от глагола II спряжения «значить» (на -ить): суффикс -ИМ-."
  },
  {
    "id": "fipi12-294",
    "wordWithGap": "задремл_шь",
    "fullWord": "задремлешь",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-295",
    "wordWithGap": "ознаком_вшийся",
    "fullWord": "ознакомившийся",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие/деепричастие прошедшего времени: перед суффиксом -ВШ-/-В- сохраняется гласная И из основы инфинитива."
  },
  {
    "id": "fipi12-296",
    "wordWithGap": "осмотр_шь",
    "fullWord": "осмотришь",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-297",
    "wordWithGap": "останов_шься",
    "fullWord": "остановишься",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-298",
    "wordWithGap": "затихн_т",
    "fullWord": "затихнет",
    "parenthetical": "он",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-299",
    "wordWithGap": "выгляд_шь",
    "fullWord": "выглядишь",
    "parenthetical": "хорошо",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-300",
    "wordWithGap": "увлека_мый",
    "fullWord": "увлекаемый",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Страдательное причастие настоящего времени от глагола I спряжения: пишется суффикс -ЕМ-."
  },
  {
    "id": "fipi12-301",
    "wordWithGap": "относ_шься",
    "fullWord": "относишься",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-302",
    "wordWithGap": "распущ_нный",
    "fullWord": "распущенный",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "rule": "Страдательное причастие прошедшего времени от глагола на -ИТЬ / -ЕТЬ: перед -НН- пишется буква Е."
  },
  {
    "id": "fipi12-303",
    "wordWithGap": "отуч_шься",
    "fullWord": "отучишься",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-304",
    "wordWithGap": "выглян_шь",
    "fullWord": "выглянешь",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-305",
    "wordWithGap": "услыш_шь",
    "fullWord": "услышишь",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-306",
    "wordWithGap": "животрепещ_щий",
    "fullWord": "животрепещущий",
    "options": [
      "у",
      "ю",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие настоящего времени от глагола I спряжения: пишется суффикс -УЩ-."
  },
  {
    "id": "fipi12-307",
    "wordWithGap": "паш_т",
    "fullWord": "пашут",
    "parenthetical": "тракторы",
    "options": [
      "у",
      "ю",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол I спряжения в 3-м лице множественного числа: пишется окончание -УТ."
  },
  {
    "id": "fipi12-308",
    "wordWithGap": "ла_т",
    "fullWord": "лают",
    "parenthetical": "собаки",
    "options": [
      "ю",
      "у",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол I спряжения в 3-м лице множественного числа: пишется окончание -ЮТ."
  },
  {
    "id": "fipi12-309",
    "wordWithGap": "жал_т",
    "fullWord": "жалят",
    "parenthetical": "пчёлы",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол II спряжения в 3-м лице множественного числа: пишется окончание -ЯТ."
  },
  {
    "id": "fipi12-310",
    "wordWithGap": "дыш_т",
    "fullWord": "дышат",
    "parenthetical": "рыбы жабрами",
    "options": [
      "а",
      "я",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "дышать",
    "rule": "Глагол-исключение II спряжения «дышать»: в окончании 3-го лица мн.ч. пишется А."
  },
  {
    "id": "fipi12-311",
    "wordWithGap": "сверка_щий",
    "fullWord": "сверкающий",
    "options": [
      "ю",
      "у",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие настоящего времени от глагола I спряжения: пишется суффикс -ЮЩ-."
  },
  {
    "id": "fipi12-312",
    "wordWithGap": "развяж_тся",
    "fullWord": "развяжутся",
    "parenthetical": "шнурки",
    "options": [
      "у",
      "ю",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол I спряжения в 3-м лице множественного числа: пишется окончание -УТ."
  },
  {
    "id": "fipi12-313",
    "wordWithGap": "пляш_щие",
    "fullWord": "пляшущие",
    "parenthetical": "люди",
    "options": [
      "у",
      "ю",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие настоящего времени от глагола I спряжения: пишется суффикс -УЩ-."
  },
  {
    "id": "fipi12-314",
    "wordWithGap": "выкуп_т",
    "fullWord": "выкупят",
    "parenthetical": "они",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол II спряжения в 3-м лице множественного числа: пишется окончание -ЯТ."
  },
  {
    "id": "fipi12-315",
    "wordWithGap": "вылет_шь",
    "fullWord": "вылетишь",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "вылететь",
    "rule": "Приставка ВЫ- перетягивает ударение: от «лететь» (летИт) -> вылетИшь."
  },
  {
    "id": "fipi12-316",
    "wordWithGap": "посвет_м",
    "fullWord": "посветим",
    "parenthetical": "фонарём",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-317",
    "wordWithGap": "проверя_мый",
    "fullWord": "проверяемый",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Страдательное причастие настоящего времени от глагола I спряжения: пишется суффикс -ЕМ-."
  },
  {
    "id": "fipi12-318",
    "wordWithGap": "беле_щий",
    "fullWord": "белеющий",
    "options": [
      "ю",
      "у",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие настоящего времени от глагола I спряжения: пишется суффикс -ЮЩ-."
  },
  {
    "id": "fipi12-319",
    "wordWithGap": "крас_щийся",
    "fullWord": "красящийся",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие настоящего времени от глагола II спряжения: пишется суффикс -ЯЩ-."
  },
  {
    "id": "fipi12-320",
    "wordWithGap": "сине_т",
    "fullWord": "синеет",
    "parenthetical": "он",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-321",
    "wordWithGap": "пропил_нное",
    "fullWord": "пропиленное",
    "parenthetical": "отверстие",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "rule": "Страдательное причастие прошедшего времени от глагола на -ИТЬ / -ЕТЬ: перед -НН- пишется буква Е."
  },
  {
    "id": "fipi12-322",
    "wordWithGap": "представ_шься",
    "fullWord": "представишься",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-323",
    "wordWithGap": "налад_шь",
    "fullWord": "наладишь",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-324",
    "wordWithGap": "скле_нный",
    "fullWord": "склеенный",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "checkWord": "склеить",
    "rule": "Страдательное причастие от глагола на -ИТЬ («склеить»): перед -НН- -И- переходит в Е."
  },
  {
    "id": "fipi12-325",
    "wordWithGap": "увид_тся",
    "fullWord": "увидятся",
    "parenthetical": "друзья",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "увидеться",
    "rule": "Глагол-исключение II спряжения «увидеться»: в 3-м лице мн.ч. пишется окончание -ЯТ."
  }
];

const FIPI_PART_11: WordEntry[] = [
  {
    "id": "fipi12-326",
    "wordWithGap": "добыва_мый",
    "fullWord": "добываемый",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Страдательное причастие настоящего времени от глагола I спряжения: пишется суффикс -ЕМ-."
  },
  {
    "id": "fipi12-327",
    "wordWithGap": "задерж_шься",
    "fullWord": "задержишься",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-328",
    "wordWithGap": "закручива_мый",
    "fullWord": "закручиваемый",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Страдательное причастие настоящего времени от глагола I спряжения: пишется суффикс -ЕМ-."
  },
  {
    "id": "fipi12-329",
    "wordWithGap": "руш_тся",
    "fullWord": "рушатся",
    "parenthetical": "планы",
    "options": [
      "а",
      "я",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "рушиться",
    "rule": "Глагол II спряжения «рушиться» (на -ить): после Ш в 3-м лице мн.ч. пишется окончание -АТ."
  },
  {
    "id": "fipi12-330",
    "wordWithGap": "прослуш_нный",
    "fullWord": "прослушанный",
    "options": [
      "а",
      "я",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "rule": "Страдательное причастие прошедшего времени: перед -НН- сохраняется гласная А из инфинитива на -ать."
  },
  {
    "id": "fipi12-331",
    "wordWithGap": "выбер_шь",
    "fullWord": "выберешь",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-332",
    "wordWithGap": "замаж_т",
    "fullWord": "замажет",
    "parenthetical": "мастер",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-333",
    "wordWithGap": "постро_т",
    "fullWord": "построит",
    "parenthetical": "он",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола II спряжения (-ишь, -ит, -им): пишется буква И."
  },
  {
    "id": "fipi12-334",
    "wordWithGap": "покле_нный",
    "fullWord": "поклеенный",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "checkWord": "поклеить",
    "rule": "Страдательное причастие от глагола на -ИТЬ («поклеить»): перед -НН- -И- переходит в Е."
  },
  {
    "id": "fipi12-335",
    "wordWithGap": "обид_тся",
    "fullWord": "обидятся",
    "parenthetical": "они",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "обидеться",
    "rule": "Глагол-исключение II спряжения «обидеться»: в 3-м лице мн.ч. пишется окончание -ЯТ."
  },
  {
    "id": "fipi12-336",
    "wordWithGap": "пове_вший",
    "fullWord": "повеявший",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие/деепричастие прошедшего времени: перед суффиксом -ВШ-/-В- сохраняется гласная Я из основы инфинитива."
  },
  {
    "id": "fipi12-337",
    "wordWithGap": "опаса_шься",
    "fullWord": "опасаешься",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-338",
    "wordWithGap": "цен_т",
    "fullWord": "ценят",
    "parenthetical": "учителя",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол II спряжения в 3-м лице множественного числа: пишется окончание -ЯТ."
  },
  {
    "id": "fipi12-339",
    "wordWithGap": "сия_щий",
    "fullWord": "сияющий",
    "parenthetical": "от радости",
    "options": [
      "ю",
      "у",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие настоящего времени от глагола I спряжения: пишется суффикс -ЮЩ-."
  },
  {
    "id": "fipi12-340",
    "wordWithGap": "ро_т",
    "fullWord": "роют",
    "parenthetical": "экскаваторы",
    "options": [
      "ю",
      "у",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол I спряжения в 3-м лице множественного числа: пишется окончание -ЮТ."
  },
  {
    "id": "fipi12-341",
    "wordWithGap": "сме_щий",
    "fullWord": "смеющий",
    "parenthetical": "возражать",
    "options": [
      "ю",
      "у",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие настоящего времени от глагола I спряжения: пишется суффикс -ЮЩ-."
  },
  {
    "id": "fipi12-342",
    "wordWithGap": "выкро_т",
    "fullWord": "выкроят",
    "parenthetical": "друзья время",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол II спряжения в 3-м лице множественного числа: пишется окончание -ЯТ."
  },
  {
    "id": "fipi12-343",
    "wordWithGap": "ве_щий",
    "fullWord": "веющий",
    "parenthetical": "ветерок",
    "options": [
      "ю",
      "у",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие настоящего времени от глагола I спряжения: пишется суффикс -ЮЩ-."
  },
  {
    "id": "fipi12-344",
    "wordWithGap": "трат_щий",
    "fullWord": "тратящий",
    "parenthetical": "накопления",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие настоящего времени от глагола II спряжения: пишется суффикс -ЯЩ-."
  },
  {
    "id": "fipi12-345",
    "wordWithGap": "постро_т",
    "fullWord": "построят",
    "parenthetical": "шефы школу",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол II спряжения в 3-м лице множественного числа: пишется окончание -ЯТ."
  },
  {
    "id": "fipi12-346",
    "wordWithGap": "расходу_мый",
    "fullWord": "расходуемый",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Страдательное причастие настоящего времени от глагола I спряжения: пишется суффикс -ЕМ-."
  },
  {
    "id": "fipi12-347",
    "wordWithGap": "утеш_т",
    "fullWord": "утешат",
    "parenthetical": "друзья",
    "options": [
      "а",
      "я",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол II спряжения в 3-м лице множественного числа: пишется окончание -АТ."
  },
  {
    "id": "fipi12-348",
    "wordWithGap": "выключ_вший",
    "fullWord": "выключивший",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие/деепричастие прошедшего времени: перед суффиксом -ВШ-/-В- сохраняется гласная И из основы инфинитива."
  },
  {
    "id": "fipi12-349",
    "wordWithGap": "переч_т",
    "fullWord": "перечат",
    "parenthetical": "невежи окружающим",
    "options": [
      "а",
      "я",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол II спряжения в 3-м лице множественного числа: пишется окончание -АТ."
  },
  {
    "id": "fipi12-350",
    "wordWithGap": "движ_щаяся",
    "fullWord": "движущаяся",
    "parenthetical": "машина",
    "options": [
      "у",
      "ю",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "двигать",
    "rule": "Причастие от глагола I спряжения «двигать» (основа движ-): после шипящего Ж пишется суффикс -УЩ-."
  },
  {
    "id": "fipi12-351",
    "wordWithGap": "высуш_т",
    "fullWord": "высушат",
    "parenthetical": "ветры",
    "options": [
      "а",
      "я",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол II спряжения в 3-м лице множественного числа: пишется окончание -АТ."
  },
  {
    "id": "fipi12-352",
    "wordWithGap": "почу_вший",
    "fullWord": "почуявший",
    "parenthetical": "опасность",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие/деепричастие прошедшего времени: перед суффиксом -ВШ-/-В- сохраняется гласная Я из основы инфинитива."
  },
  {
    "id": "fipi12-353",
    "wordWithGap": "припа_нный",
    "fullWord": "припаянный",
    "parenthetical": "к чайнику носик",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "rule": "Страдательное причастие прошедшего времени: перед -НН- сохраняется гласная Я из инфинитива на -ять."
  },
  {
    "id": "fipi12-354",
    "wordWithGap": "курлыч_т",
    "fullWord": "курлычут",
    "parenthetical": "журавли",
    "options": [
      "у",
      "ю",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Глагол I спряжения в 3-м лице множественного числа: пишется окончание -УТ."
  },
  {
    "id": "fipi12-355",
    "wordWithGap": "противореч_щий",
    "fullWord": "противоречащий",
    "options": [
      "а",
      "я",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "противоречить",
    "rule": "Причастие от глагола II спряжения «противоречить» (на -ить): после Ч пишется суффикс -АЩ-."
  },
  {
    "id": "fipi12-356",
    "wordWithGap": "выгор_т",
    "fullWord": "выгорит",
    "parenthetical": "земля",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "выгореть",
    "rule": "Глагол «выгореть» (в личных формах ударное окончание -ИТ, с перетягивающей ударение приставкой ВЫ-): пишется И."
  },
  {
    "id": "fipi12-357",
    "wordWithGap": "паш_т",
    "fullWord": "пашет",
    "parenthetical": "крестьянин",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-358",
    "wordWithGap": "обгоня_мый",
    "fullWord": "обгоняемый",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Страдательное причастие настоящего времени от глагола I спряжения: пишется суффикс -ЕМ-."
  },
  {
    "id": "fipi12-359",
    "wordWithGap": "замеш_н",
    "fullWord": "замешан",
    "parenthetical": "в деле",
    "options": [
      "а",
      "я",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "checkWord": "замешать",
    "rule": "Краткое причастие «замешан (в деле)» от «замешать» (на -ать): перед -Н- сохраняется гласная А (не путать с «замесить тесто» — «замешен»)."
  },
  {
    "id": "fipi12-360",
    "wordWithGap": "выброш_нный",
    "fullWord": "выброшенный",
    "parenthetical": "на обочину дороги",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "rule": "Страдательное причастие прошедшего времени от глагола на -ИТЬ / -ЕТЬ: перед -НН- пишется буква Е."
  },
  {
    "id": "fipi12-361",
    "wordWithGap": "посе_нный",
    "fullWord": "посеянный",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "rule": "Страдательное причастие прошедшего времени: перед -НН- сохраняется гласная Я из инфинитива на -ять."
  },
  {
    "id": "fipi12-362",
    "wordWithGap": "взлеле_в",
    "fullWord": "взлелеяв",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие/деепричастие прошедшего времени: перед суффиксом -ВШ-/-В- сохраняется гласная Я из основы инфинитива."
  },
  {
    "id": "fipi12-363",
    "wordWithGap": "дорогосто_щий",
    "fullWord": "дорогостоящий",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "дорогостоящий",
    "rule": "Причастие/прилагательное «дорогостоящий» от «стоить» (II спр.): суффикс -ЯЩ-."
  },
  {
    "id": "fipi12-364",
    "wordWithGap": "вылин_вшая",
    "fullWord": "вылинявшая",
    "parenthetical": "ткань",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие/деепричастие прошедшего времени: перед суффиксом -ВШ-/-В- сохраняется гласная Я из основы инфинитива."
  },
  {
    "id": "fipi12-365",
    "wordWithGap": "прав_вший",
    "fullWord": "правивший",
    "parenthetical": "лошадьми",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие/деепричастие прошедшего времени: перед суффиксом -ВШ-/-В- сохраняется гласная И из основы инфинитива."
  },
  {
    "id": "fipi12-366",
    "wordWithGap": "завещ_нный",
    "fullWord": "завещанный",
    "parenthetical": "дом",
    "options": [
      "а",
      "я",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "rule": "Страдательное причастие прошедшего времени: перед -НН- сохраняется гласная А из инфинитива на -ать."
  },
  {
    "id": "fipi12-367",
    "wordWithGap": "распор_шь",
    "fullWord": "распорешь",
    "parenthetical": "швы",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "распороть",
    "rule": "Глагол I спряжения «распороть» (на -оть): во 2-м лице ед.ч. пишется окончание -ЕШЬ."
  },
  {
    "id": "fipi12-368",
    "wordWithGap": "скро_нный",
    "fullWord": "скроенный",
    "parenthetical": "костюм",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "rule": "Страдательное причастие прошедшего времени от глагола на -ИТЬ / -ЕТЬ: перед -НН- пишется буква Е."
  },
  {
    "id": "fipi12-369",
    "wordWithGap": "контролиру_мая",
    "fullWord": "контролируемая",
    "parenthetical": "ситуация",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Страдательное причастие настоящего времени от глагола I спряжения: пишется суффикс -ЕМ-."
  },
  {
    "id": "fipi12-370",
    "wordWithGap": "слыш_м",
    "fullWord": "слышим",
    "options": [
      "и",
      "е",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "слышать",
    "rule": "Глагол-исключение II спряжения «слышать»: в окончании 1-го лица мн.ч. пишется И."
  },
  {
    "id": "fipi12-371",
    "wordWithGap": "рокоч_т",
    "fullWord": "рокочет",
    "parenthetical": "море",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-372",
    "wordWithGap": "курлыч_т",
    "fullWord": "курлычет",
    "parenthetical": "журавль",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-373",
    "wordWithGap": "зала_вшая",
    "fullWord": "залаявшая",
    "parenthetical": "собака",
    "options": [
      "я",
      "а",
      "ю",
      "у"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Действительное причастие/деепричастие прошедшего времени: перед суффиксом -ВШ-/-В- сохраняется гласная Я из основы инфинитива."
  },
  {
    "id": "fipi12-374",
    "wordWithGap": "застел_м",
    "fullWord": "застелем",
    "parenthetical": "постель",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "застелить",
    "rule": "Глагол-исключение I спряжения «застелить» (образован от «стелить»): пишется окончание -ЕМ."
  },
  {
    "id": "fipi12-375",
    "wordWithGap": "брош_нный",
    "fullWord": "брошенный",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "rule": "Страдательное причастие прошедшего времени от глагола на -ИТЬ / -ЕТЬ: перед -НН- пишется буква Е."
  },
  {
    "id": "fipi12-376",
    "wordWithGap": "довер_нный",
    "fullWord": "доверенный",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "subTopic": "before_nn",
    "rule": "Страдательное причастие прошедшего времени от глагола на -ИТЬ / -ЕТЬ: перед -НН- пишется буква Е."
  },
  {
    "id": "fipi12-377",
    "wordWithGap": "стел_шь",
    "fullWord": "стелешь",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "стелить",
    "rule": "Глагол-исключение I спряжения «стелить»: в окончании 2-го лица ед.ч. пишется Е."
  },
  {
    "id": "fipi12-378",
    "wordWithGap": "затихн_шь",
    "fullWord": "затихнешь",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "rule": "Личное окончание глагола I спряжения (-ешь, -ет, -ем): пишется буква Е."
  },
  {
    "id": "fipi12-379",
    "wordWithGap": "движ_щийся",
    "fullWord": "движущийся",
    "options": [
      "у",
      "ю",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "двигать",
    "rule": "Причастие от глагола I спряжения «двигать» (основа движ-): после шипящего Ж пишется суффикс -УЩ-."
  },
  {
    "id": "fipi12-380",
    "wordWithGap": "ненавид_вший",
    "fullWord": "ненавидевший",
    "options": [
      "е",
      "и",
      "я",
      "а"
    ],
    "correctOptionIndex": 0,
    "egeTask": 12,
    "checkWord": "ненавидеть",
    "rule": "Действительное причастие прошедшего времени: перед -ВШ- сохраняется гласная инфинитива «ненавидеть» — Е."
  },
  {
    "id": "fipi13-001",
    "wordWithGap": "к совершенно _ острову",
    "fullWord": "к совершенно неизвестному острову",
    "options": [
      "неизвестному",
      "не известному"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Прилагательное с НЕ пишется слитно при наличии наречия меры и степени «совершенно» (без противопоставления и слов «вовсе не», «далеко не»)."
  },
  {
    "id": "fipi13-002",
    "wordWithGap": "лежать _",
    "fullWord": "лежать не двигаясь",
    "options": [
      "не двигаясь",
      "недвигаясь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Деепричастие с частицей НЕ пишется раздельно (исключения: «недоумевая», «негодуя» и др., не употребляющиеся без НЕ)."
  },
  {
    "id": "fipi13-003",
    "wordWithGap": "в _ комнату",
    "fullWord": "в неосвещённую комнату",
    "options": [
      "неосвещённую",
      "не освещённую"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Полное причастие без зависимых слов и противопоставления пишется с НЕ слитно."
  },
  {
    "id": "fipi13-004",
    "wordWithGap": "ещё _ местность",
    "fullWord": "ещё не исследованная местность",
    "options": [
      "не исследованная",
      "неисследованная"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Полное причастие при наличии зависимого слова («ещё не исследованная») пишется с НЕ раздельно."
  },
  {
    "id": "fipi13-005",
    "wordWithGap": "небольшие _ на дороге",
    "fullWord": "небольшие неровности на дороге",
    "options": [
      "неровности",
      "не ровности"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Существительное с НЕ пишется слитно, если его можно заменить синонимом без НЕ («ухабы, бугры») и нет противопоставления."
  },
  {
    "id": "fipi13-006",
    "wordWithGap": "короткими, _ всей сложности",
    "fullWord": "короткими, не отражающими всей сложности",
    "options": [
      "не отражающими",
      "неотражающими"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Полное причастие с зависимыми словами («не отражающими чего? — всей сложности») пишется с НЕ раздельно."
  },
  {
    "id": "fipi13-007",
    "wordWithGap": "_ на летний зной",
    "fullWord": "невзирая на летний зной",
    "options": [
      "невзирая",
      "не взирая"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Производный предлог «невзирая на» (в значении «вопреки») всегда пишется слитно (в отличие от деепричастия «не взирая» — не глядя)."
  },
  {
    "id": "fipi13-008",
    "wordWithGap": "и, _ у нас свечей",
    "fullWord": "и, не будь у нас свечей",
    "options": [
      "не будь",
      "небудь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Глагол в повелительном наклонении с частицей НЕ пишется раздельно."
  },
  {
    "id": "fipi13-009",
    "wordWithGap": "переживать _ от возраста",
    "fullWord": "переживать независимо от возраста",
    "options": [
      "независимо",
      "не зависимо"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Наречие/предлог «независимо (от)» без противопоставления и пояснительных слов вроде «вовсе не» пишется слитно."
  },
  {
    "id": "fipi13-010",
    "wordWithGap": "он вовсе _ произошедшим",
    "fullWord": "он вовсе не смущён произошедшим",
    "options": [
      "не смущён",
      "несмущён"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Краткое причастие с частицей НЕ всегда пишется раздельно (дополнительно усиливает «вовсе не»)."
  },
  {
    "id": "fipi13-011",
    "wordWithGap": "людей, вовсе _ о пользе",
    "fullWord": "людей, вовсе не думающих о пользе",
    "options": [
      "не думающих",
      "недумающих"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Причастие с зависимыми словами и усилительным словом «вовсе» пишется с НЕ раздельно."
  },
  {
    "id": "fipi13-012",
    "wordWithGap": "в полном _",
    "fullWord": "в полном негодовании",
    "options": [
      "негодовании",
      "не годовании"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Существительное «негодование» без НЕ не употребляется, поэтому пишется слитно."
  },
  {
    "id": "fipi13-013",
    "wordWithGap": "какую-то _ песню",
    "fullWord": "какую-то незнакомую песню",
    "options": [
      "незнакомую",
      "не знакомую"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Прилагательное «незнакомый» можно заменить синонимом («чужой, новый»), противопоставления нет — пишется слитно."
  },
  {
    "id": "fipi13-014",
    "wordWithGap": "отец был _, что затеял разговор",
    "fullWord": "отец был не рад, что затеял разговор",
    "options": [
      "не рад",
      "нерад"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Краткое прилагательное «не рад» (не имеет полной формы в этом значении) с НЕ всегда пишется раздельно."
  },
  {
    "id": "fipi13-015",
    "wordWithGap": "получал каждый день _ пяти писем",
    "fullWord": "получал каждый день не менее пяти писем",
    "options": [
      "не менее",
      "неменее"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Сравнительная степень наречия/прилагательного с частицей НЕ («не менее», «не больше», «не лучше») всегда пишется раздельно."
  },
  {
    "id": "fipi13-016",
    "wordWithGap": "пёс нисколько _",
    "fullWord": "пёс нисколько не обозлён",
    "options": [
      "не обозлён",
      "необозлён"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Краткое причастие («не обозлён») с НЕ всегда пишется раздельно; слово «нисколько» также требует раздельного написания."
  },
  {
    "id": "fipi13-017",
    "wordWithGap": "образовав _, но глубокий затон",
    "fullWord": "образовав неширокий, но глубокий затон",
    "options": [
      "неширокий",
      "не широкий"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Союз «но» соединяет разные, не противоположные признаки (узкий, но глубокий), поэтому прилагательное пишется с НЕ слитно."
  },
  {
    "id": "fipi13-018",
    "wordWithGap": "дно Байкала далеко _",
    "fullWord": "дно Байкала далеко не ровное",
    "options": [
      "не ровное",
      "неровное"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "При наличии пояснительных слов «далеко не», «вовсе не», «отнюдь не» прилагательное с НЕ пишется раздельно."
  },
  {
    "id": "fipi13-019",
    "wordWithGap": "знакомство, которое _ любви",
    "fullWord": "знакомство, которое не предвещало любви",
    "options": [
      "не предвещало",
      "непредвещало"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Глагол с частицей НЕ пишется раздельно."
  },
  {
    "id": "fipi13-020",
    "wordWithGap": "_ перед дождём",
    "fullWord": "незадолго перед дождём",
    "options": [
      "незадолго",
      "не задолго"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Наречие «незадолго» без противопоставления и усилительных слов пишется с НЕ слитно."
  },
  {
    "id": "fipi13-021",
    "wordWithGap": "ещё _ дождём следы",
    "fullWord": "ещё не смытые дождём следы",
    "options": [
      "не смытые",
      "несмытые"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Полное причастие с зависимыми словами («ещё», «дождём») пишется с НЕ раздельно."
  },
  {
    "id": "fipi13-022",
    "wordWithGap": "дым, _ над трубой",
    "fullWord": "дым, не поднимаясь над трубой",
    "options": [
      "не поднимаясь",
      "неподнимаясь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Деепричастие с частицей НЕ пишется раздельно."
  },
  {
    "id": "fipi13-023",
    "wordWithGap": "трудились _ дикие пчёлы",
    "fullWord": "трудились неповоротливые дикие пчёлы",
    "options": [
      "неповоротливые",
      "не поворотливые"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Прилагательное «неповоротливый» в современном языке без НЕ не употребляется (или не имеет пары «поворотливый» в данном употреблении) и пишется слитно."
  },
  {
    "id": "fipi13-024",
    "wordWithGap": "никакой запах _ заглушить",
    "fullWord": "никакой запах не мог заглушить",
    "options": [
      "не мог",
      "немог"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Глагол с частицей НЕ пишется раздельно."
  },
  {
    "id": "fipi13-025",
    "wordWithGap": "преодолевать чувство _",
    "fullWord": "преодолевать чувство неуверенности",
    "options": [
      "неуверенности",
      "не уверенности"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Существительное «неуверенность» пишется слитно (синоним — «робость, сомнение»), противопоставления нет."
  },
  {
    "id": "fipi13-026",
    "wordWithGap": "лежал неподвижно, почти _",
    "fullWord": "лежал неподвижно, почти не дыша",
    "options": [
      "не дыша",
      "недыша"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Деепричастие «не дыша» с частицей НЕ пишется раздельно."
  },
  {
    "id": "fipi13-027",
    "wordWithGap": "от смущения _, куда деваться",
    "fullWord": "от смущения не знал, куда деваться",
    "options": [
      "не знал",
      "незнал"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Глагол с частицей НЕ пишется раздельно."
  },
  {
    "id": "fipi13-028",
    "wordWithGap": "стоящего в _ позе",
    "fullWord": "стоящего в непринуждённой позе",
    "options": [
      "непринуждённой",
      "не принуждённой"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Прилагательное «непринуждённый» без зависимых слов и противопоставления пишется слитно (синоним — «свободный, естественный»)."
  },
  {
    "id": "fipi13-029",
    "wordWithGap": "понимаю ваше _ говорить",
    "fullWord": "понимаю ваше нежелание говорить",
    "options": [
      "нежелание",
      "не желание"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Существительное «нежелание» пишется слитно (синоним — «отказ, неохота»)."
  },
  {
    "id": "fipi13-030",
    "wordWithGap": "его ответ был _, но оригинальным",
    "fullWord": "его ответ был неполным, но оригинальным",
    "options": [
      "неполным",
      "не полным"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "При союзе «но» нет противопоставления антонимов (признаки совместимы), поэтому прилагательное пишется с НЕ слитно."
  },
  {
    "id": "fipi13-031",
    "wordWithGap": "_ я бывал здесь",
    "fullWord": "не раз я бывал здесь",
    "options": [
      "не раз",
      "нераз"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Устойчивое сочетание «не раз» (в значении «много раз, неоднократно») пишется с НЕ раздельно (в отличие от «ни разу» с НИ)."
  },
  {
    "id": "fipi13-032",
    "wordWithGap": "_ трели соловья",
    "fullWord": "незабываемые трели соловья",
    "options": [
      "незабываемые",
      "не забываемые"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Прилагательное (и страдательное причастие на -мый без зависимых слов в творительном падеже) «незабываемые» пишется слитно."
  },
  {
    "id": "fipi13-033",
    "wordWithGap": "даже _ мастером камень",
    "fullWord": "даже не обработанный мастером камень",
    "options": [
      "не обработанный",
      "необработанный"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Полное причастие с зависимым словом («кем? — мастером») пишется с НЕ раздельно."
  },
  {
    "id": "fipi13-034",
    "wordWithGap": "прошёл мимо, _ в нашу сторону",
    "fullWord": "прошёл мимо, не смотря в нашу сторону",
    "options": [
      "не смотря",
      "несмотря"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Деепричастие в прямом значении («не глядя глазами») пишется с НЕ раздельно (в отличие от предлога «несмотря на»)."
  },
  {
    "id": "fipi13-035",
    "wordWithGap": "идея в романе _ сочетается",
    "fullWord": "идея в романе неразрывно сочетается",
    "options": [
      "неразрывно",
      "не разрывно"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Наречие «неразрывно» без НЕ не употребляется («разрывно» нет в этом значении) и пишется слитно."
  },
  {
    "id": "fipi13-036",
    "wordWithGap": "вызвала крайне _ реакцию",
    "fullWord": "вызвала крайне неоднозначную реакцию",
    "options": [
      "неоднозначную",
      "не однозначную"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Наречие меры и степени «крайне» не влияет на раздельное написание — прилагательное пишется с НЕ слитно (синоним «спорную»)."
  },
  {
    "id": "fipi13-037",
    "wordWithGap": "он был молод, отнюдь _",
    "fullWord": "он был молод, отнюдь не наивен",
    "options": [
      "не наивен",
      "ненаивен"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Слово «отнюдь не» требует раздельного написания с прилагательным."
  },
  {
    "id": "fipi13-038",
    "wordWithGap": "о чём бы его _",
    "fullWord": "о чём бы его ни спросили",
    "options": [
      "ни спросили",
      "ниспросили"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Частица НИ с глаголом в придаточном уступительном предложении («о чём бы ни спросили») всегда пишется раздельно."
  },
  {
    "id": "fipi13-039",
    "wordWithGap": "наша цель ещё _",
    "fullWord": "наша цель ещё не достигнута",
    "options": [
      "не достигнута",
      "недостигнута"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Краткое причастие («не достигнута») с НЕ всегда пишется раздельно."
  },
  {
    "id": "fipi13-040",
    "wordWithGap": "не назначают пациентам _ препараты",
    "fullWord": "не назначают пациентам неизученные препараты",
    "options": [
      "неизученные",
      "не изученные"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Полное причастие без зависимых слов и противопоставления пишется с НЕ слитно."
  },
  {
    "id": "fipi13-041",
    "wordWithGap": "я же _ не хочу обидеть",
    "fullWord": "я же никого не хочу обидеть",
    "options": [
      "никого",
      "ни кого"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Отрицательное местоимение «никого» без предлога между НИ и местоимением пишется слитно (в безударном положении — НИ)."
  },
  {
    "id": "fipi13-042",
    "wordWithGap": "корил себя за _",
    "fullWord": "корил себя за нерешительность",
    "options": [
      "нерешительность",
      "не решительность"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Существительное «нерешительность» пишется слитно (синоним — «робость, колебания»)."
  },
  {
    "id": "fipi13-043",
    "wordWithGap": "мы ещё _ будем возвращаться",
    "fullWord": "мы ещё не раз будем возвращаться",
    "options": [
      "не раз",
      "нераз"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Устойчивое выражение «не раз» (в значении «многократно») пишется раздельно."
  },
  {
    "id": "fipi13-044",
    "wordWithGap": "дом, _ на квартиры",
    "fullWord": "дом, не разделённый на квартиры",
    "options": [
      "не разделённый",
      "неразделённый"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Полное причастие с зависимым словом («на квартиры») пишется с НЕ раздельно."
  },
  {
    "id": "fipi13-045",
    "wordWithGap": "имеют в виду _ вещества, а соединения",
    "fullWord": "имеют в виду не простые вещества, а соединения",
    "options": [
      "не простые",
      "непростые"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "При наличии противопоставления с союзом «а» («не простые, а соединения») НЕ пишется раздельно."
  },
  {
    "id": "fipi13-046",
    "wordWithGap": "_ на тёплую неделю, пошёл снег",
    "fullWord": "несмотря на тёплую неделю, пошёл снег",
    "options": [
      "несмотря",
      "не смотря"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Производный уступительный предлог «несмотря на» (в значении «вопреки») всегда пишется слитно."
  },
  {
    "id": "fipi13-047",
    "wordWithGap": "я _ не была в театре",
    "fullWord": "я ни разу не была в театре",
    "options": [
      "ни разу",
      "ниразу"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Устойчивое сочетание «ни разу» (в значении «никогда») всегда пишется раздельно с частицей НИ."
  },
  {
    "id": "fipi13-048",
    "wordWithGap": "гость искренне _",
    "fullWord": "гость искренне недоумевал",
    "options": [
      "недоумевал",
      "не доумевал"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Глагол «недоумевать» без НЕ не употребляется, поэтому пишется слитно."
  },
  {
    "id": "fipi13-049",
    "wordWithGap": "_ вовремя работа",
    "fullWord": "не прочитанная вовремя работа",
    "options": [
      "не прочитанная",
      "непрочитанная"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Полное причастие с зависимым словом («вовремя») пишется с НЕ раздельно."
  },
  {
    "id": "fipi13-050",
    "wordWithGap": "два чувства: _ обидеть друга",
    "fullWord": "два чувства: нежелание обидеть друга",
    "options": [
      "нежелание",
      "не желание"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Существительное «нежелание» без противопоставления пишется с НЕ слитно."
  },
  {
    "id": "fipi13-051",
    "wordWithGap": "мотивы поступка отнюдь _",
    "fullWord": "мотивы поступка отнюдь не очевидны",
    "options": [
      "не очевидны",
      "неочевидны"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "При наличии слова «отнюдь не» прилагательное пишется с НЕ раздельно."
  },
  {
    "id": "fipi13-052",
    "wordWithGap": "мои рассказы вас _ не смешат",
    "fullWord": "мои рассказы вас ничуть не смешат",
    "options": [
      "ничуть",
      "ни чуть"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Отрицательное наречие «ничуть» (усиливает отрицание) всегда пишется слитно с приставкой НИ-."
  },
  {
    "id": "fipi13-053",
    "wordWithGap": "простите: сегодня я так _!",
    "fullWord": "простите: сегодня я так неуклюж!",
    "options": [
      "неуклюж",
      "не уклюж"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Слово «неуклюжий» («неуклюж») без НЕ не употребляется, поэтому пишется слитно (даже со словом «так»)."
  },
  {
    "id": "fipi13-054",
    "wordWithGap": "я _ глядел на неё",
    "fullWord": "я не отрываясь глядел на неё",
    "options": [
      "не отрываясь",
      "неотрываясь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Деепричастие («не отрываясь») с частицей НЕ пишется раздельно."
  },
  {
    "id": "fipi13-055",
    "wordWithGap": "за озером местность _ изменилась",
    "fullWord": "за озером местность неожиданно изменилась",
    "options": [
      "неожиданно",
      "не ожиданно"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Наречие на -О «неожиданно» без противопоставления и слов вроде «вовсе не» пишется слитно (синоним — «внезапно»)."
  },
  {
    "id": "fipi13-056",
    "wordWithGap": "смотрел, _, что происходит",
    "fullWord": "смотрел, не понимая, что происходит",
    "options": [
      "не понимая",
      "непонимая"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Деепричастие с частицей НЕ пишется раздельно."
  },
  {
    "id": "fipi13-057",
    "wordWithGap": "_ словами не передать",
    "fullWord": "никакими словами не передать",
    "options": [
      "никакими",
      "ни какими"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Отрицательное местоимение «никакими» без предлога пишется слитно."
  },
  {
    "id": "fipi13-058",
    "wordWithGap": "ветер дул _, а тёплый",
    "fullWord": "ветер дул не холодный, а тёплый",
    "options": [
      "не холодный",
      "нехолодный"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "При противопоставлении с союзом «а» («не холодный, а тёплый») прилагательное с НЕ пишется раздельно."
  },
  {
    "id": "fipi13-059",
    "wordWithGap": "любовь к бурям, грозе и _",
    "fullWord": "любовь к бурям, грозе и непогоде",
    "options": [
      "непогоде",
      "не погоде"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Существительное «непогода» пишется с НЕ слитно (синоним — «ненастье»)."
  },
  {
    "id": "fipi13-060",
    "wordWithGap": "Аркадий понял, что поступил _",
    "fullWord": "Аркадий понял, что поступил не по-товарищески",
    "options": [
      "не по-товарищески",
      "непо-товарищески"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Наречия, образованные с приставкой по- и пишущиеся через дефис («по-товарищески»), с частицей НЕ всегда пишутся раздельно."
  },
  {
    "id": "fipi13-061",
    "wordWithGap": "шли вперёд, _ ни на какие трудности",
    "fullWord": "шли вперёд, несмотря ни на какие трудности",
    "options": [
      "несмотря",
      "не смотря"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Производный предлог «несмотря на» (даже с усилительной конструкцией «ни на какие») пишется слитно — значение «вопреки трудностям»."
  },
  {
    "id": "fipi13-062",
    "wordWithGap": "был тихий, вовсе _ июньский день",
    "fullWord": "был тихий, вовсе не жаркий июньский день",
    "options": [
      "не жаркий",
      "нежаркий"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Слово «вовсе не» требует раздельного написания с прилагательным."
  },
  {
    "id": "fipi13-063",
    "wordWithGap": "солнце, ещё _ облаками",
    "fullWord": "солнце, ещё не скрытое облаками",
    "options": [
      "не скрытое",
      "нескрытое"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Полное причастие с зависимыми словами («ещё», «облаками») пишется с НЕ раздельно."
  },
  {
    "id": "fipi13-064",
    "wordWithGap": "_ журавля в небе",
    "fullWord": "не сули журавля в небе",
    "options": [
      "не сули",
      "несули"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Глагол с частицей НЕ пишется раздельно."
  },
  {
    "id": "fipi13-065",
    "wordWithGap": "это меня _ не огорчит",
    "fullWord": "это меня нимало не огорчит",
    "options": [
      "нимало",
      "ни мало"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Отрицательное наречие «нимало» (в значении «нисколько, ничуть») всегда пишется слитно."
  }
];

const FIPI_PART_12: WordEntry[] = [
  {
    "id": "fipi13-066",
    "wordWithGap": "без труда _ и рыбку",
    "fullWord": "без труда не выловишь и рыбку",
    "options": [
      "не выловишь",
      "невыловишь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Глагол с частицей НЕ пишется раздельно."
  },
  {
    "id": "fipi13-067",
    "wordWithGap": "Алёша _ не сомневался в том",
    "fullWord": "Алёша нимало не сомневался в том",
    "options": [
      "нимало",
      "ни мало"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Отрицательное наречие «нимало» («нисколько, ничуть») всегда пишется слитно."
  },
  {
    "id": "fipi13-068",
    "wordWithGap": "обследование ещё _",
    "fullWord": "обследование ещё не завершено",
    "options": [
      "не завершено",
      "незавершено"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Краткое причастие («не завершено») с частицей НЕ всегда пишется раздельно."
  },
  {
    "id": "fipi13-069",
    "wordWithGap": "в таком _ мужчине",
    "fullWord": "в таком неприметном мужчине",
    "options": [
      "неприметном",
      "не приметном"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Прилагательное «неприметном» пишется с НЕ слитно (синоним — «обычном, незаметном», противопоставления нет)."
  },
  {
    "id": "fipi13-070",
    "wordWithGap": "она слушает, _ о своих обязанностях",
    "fullWord": "она слушает, не забывая о своих обязанностях",
    "options": [
      "не забывая",
      "незабывая"
    ],
    "correctOptionIndex": 0,
    "egeTask": 13,
    "rule": "Деепричастие с частицей НЕ пишется раздельно."
  },
  {
    "id": "fipi14-001",
    "wordWithGap": "_ виднеются горы",
    "fullWord": "вдалеке виднеются горы",
    "options": [
      "вдалеке",
      "в далеке"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Наречие «вдалеке» (нет зависимого существительного вроде «в далеке туманной») пишется слитно."
  },
  {
    "id": "fipi14-002",
    "wordWithGap": "во _ то ни стало",
    "fullWord": "во что бы то ни стало",
    "options": [
      "что бы",
      "чтобы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Фразеологизм «во что бы то ни стало» пишется раздельно (союзное слово «что» + частица «бы»)."
  },
  {
    "id": "fipi14-003",
    "wordWithGap": "_ солнце взошло",
    "fullWord": "наутро солнце взошло",
    "options": [
      "наутро",
      "на утро"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Наречие «наутро» (отвечает на вопрос «когда?» — утром следующего дня) пишется слитно (в отличие от «перенести на утро»)."
  },
  {
    "id": "fipi14-004",
    "wordWithGap": "море стихло, _ стыдясь",
    "fullWord": "море стихло, будто стыдясь",
    "options": [
      "будто",
      "буд-то"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Союз «будто» всегда пишется слитно (частица -то слилась с основой)."
  },
  {
    "id": "fipi14-005",
    "wordWithGap": "жаворонок поёт, _ что ощущает",
    "fullWord": "жаворонок поёт, потому что ощущает",
    "options": [
      "потому",
      "по тому"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Союз «потому что» состоит из слитно пишущегося «потому» и отдельного слова «что» (не путать с «по тому пути»)."
  },
  {
    "id": "fipi14-006",
    "wordWithGap": "делать звонче мир _",
    "fullWord": "делать звонче мир вокруг",
    "options": [
      "вокруг",
      "во круг"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Наречие / предлог «вокруг» пишется слитно."
  },
  {
    "id": "fipi14-007",
    "wordWithGap": "сестра опоздала _, как и все",
    "fullWord": "сестра опоздала так же, как и все",
    "options": [
      "так же",
      "также"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Сочетание наречия «так» и частицы «же» в сравнении «так же, как» всегда пишется раздельно (частицу «же» можно опустить)."
  },
  {
    "id": "fipi14-008",
    "wordWithGap": "как и все, _ на целый час",
    "fullWord": "как и все, причём на целый час",
    "options": [
      "причём",
      "при чём"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Присоединительный союз «причём» (в значении «притом, к тому же») пишется слитно (в отличие от вопроса «при чём тут я?»)."
  },
  {
    "id": "fipi14-009",
    "wordWithGap": "_ маленькой дверцы не было других",
    "fullWord": "помимо маленькой дверцы не было других",
    "options": [
      "помимо",
      "по мимо"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Предлог «помимо» (кроме) всегда пишется слитно."
  },
  {
    "id": "fipi14-010",
    "wordWithGap": "_ чего освещалась она лампами",
    "fullWord": "вследствие чего освещалась она лампами",
    "options": [
      "вследствие",
      "в следствие"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Производный предлог «вследствие» (в значении «по причине, из-за») пишется слитно с буквой Е на конце."
  },
  {
    "id": "fipi14-011",
    "wordWithGap": "отец _ часа говорил со мной",
    "fullWord": "отец в течение часа говорил со мной",
    "options": [
      "в течение",
      "втечение"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Производный предлог «в течение» (указывает на продолжительность времени) всегда пишется раздельно с Е на конце."
  },
  {
    "id": "fipi14-012",
    "wordWithGap": "говорил со мной _ поездки",
    "fullWord": "говорил со мной насчёт поездки",
    "options": [
      "насчёт",
      "на счёт"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Производный предлог «насчёт» (можно заменить на «о»: говорил о поездке) пишется слитно."
  },
  {
    "id": "fipi14-013",
    "wordWithGap": "_ обстоятельств встречу перенесли",
    "fullWord": "ввиду обстоятельств встречу перенесли",
    "options": [
      "ввиду",
      "в виду"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Производный предлог «ввиду» (в значении «по причине, из-за») пишется слитно (но: «иметь в виду» — раздельно)."
  },
  {
    "id": "fipi14-014",
    "wordWithGap": "встречу пришлось перенести _",
    "fullWord": "встречу пришлось перенести на утро",
    "options": [
      "на утро",
      "наутро"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Существительное с предлогом «на утро» (указывает на время, на которое перенесли действие; ср. «на вечер») здесь пишется раздельно."
  },
  {
    "id": "fipi14-015",
    "wordWithGap": "высились _ сосны",
    "fullWord": "высились вечнозелёные сосны",
    "options": [
      "вечнозелёные",
      "вечно-зелёные",
      "вечно зелёные"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Сложное прилагательное «вечнозелёные» образовано от словосочетания «вечно зелёные» (наречие + прилагательное) и пишется слитно."
  },
  {
    "id": "fipi14-016",
    "wordWithGap": "дорожка уходила _",
    "fullWord": "дорожка уходила вдаль",
    "options": [
      "вдаль",
      "в даль"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Наречие «вдаль» (куда? — без зависимого слова) пишется слитно (в отличие от «в даль морскую»)."
  },
  {
    "id": "fipi14-017",
    "wordWithGap": "_ он ни предлагал, его слушали",
    "fullWord": "что бы он ни предлагал, его слушали",
    "options": [
      "что бы",
      "чтобы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Местоимение «что» с частицей «бы» (частицу «бы» можно переставить: что он ни предлагал бы) пишется раздельно."
  },
  {
    "id": "fipi14-018",
    "wordWithGap": "слушали так, _ это давно известно",
    "fullWord": "слушали так, как будто это давно известно",
    "options": [
      "как будто",
      "как-будто",
      "какбудто"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Составной союз «как будто» всегда пишется раздельно (без дефиса!)."
  },
  {
    "id": "fipi14-019",
    "wordWithGap": "брат приехал _ марта",
    "fullWord": "брат приехал в начале марта",
    "options": [
      "в начале",
      "вначале"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Существительное с предлогом «в начале (чего?) марта» (есть пояснительное слово) пишется раздельно."
  },
  {
    "id": "fipi14-020",
    "wordWithGap": "_ весны закончить отделку",
    "fullWord": "в течение весны закончить отделку",
    "options": [
      "в течение",
      "втечение"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Производный временной предлог «в течение» всегда пишется раздельно с Е на конце."
  },
  {
    "id": "fipi14-021",
    "wordWithGap": "чтение стихотворений _",
    "fullWord": "чтение стихотворений наизусть",
    "options": [
      "наизусть",
      "на изусть"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Наречие «наизусть» всегда пишется слитно (образовано от предлога «на» и утраченного существительного)."
  },
  {
    "id": "fipi14-022",
    "wordWithGap": "и, _, за создание праздника",
    "fullWord": "и, наконец, за создание праздника",
    "options": [
      "наконец",
      "на конец"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Наречие / вводное слово «наконец» пишется слитно (в отличие от «на конец урока»)."
  },
  {
    "id": "fipi14-023",
    "wordWithGap": "_ у кого-то возникнут сомнения",
    "fullWord": "вряд ли у кого-то возникнут сомнения",
    "options": [
      "вряд ли",
      "врядли"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Частица «ли» со словами («вряд ли», «едва ли», «чуть ли») всегда пишется раздельно."
  },
  {
    "id": "fipi14-024",
    "wordWithGap": "сомнения _ того, что укроп полезен",
    "fullWord": "сомнения насчёт того, что укроп полезен",
    "options": [
      "насчёт",
      "на счёт"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Предлог «насчёт» (в значении «о»: сомнения о том) пишется слитно."
  },
  {
    "id": "fipi14-025",
    "wordWithGap": "_ года сроки сдачи изменялись",
    "fullWord": "с начала года сроки сдачи изменялись",
    "options": [
      "с начала",
      "сначала"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Существительное с предлогом «с начала (чего?) года» (есть зависимое слово) пишется раздельно."
  },
  {
    "id": "fipi14-026",
    "wordWithGap": "изменялись _ недопоставки",
    "fullWord": "изменялись вследствие недопоставки",
    "options": [
      "вследствие",
      "в следствие"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Производный предлог «вследствие» (по причине) пишется слитно с Е на конце."
  },
  {
    "id": "fipi14-027",
    "wordWithGap": "небо _ заволокло тучами",
    "fullWord": "небо всплошную заволокло тучами",
    "options": [
      "всплошную",
      "в сплошную"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Наречие «всплошную» (образовано от предлога «в» и прилагательного) пишется слитно."
  },
  {
    "id": "fipi14-028",
    "wordWithGap": "в _ мгновенье послышался гром",
    "fullWord": "в то же мгновенье послышался гром",
    "options": [
      "то же",
      "тоже"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Указательное местоимение «то» с частицей «же» («в то же мгновенье») пишется раздельно (можно заменить: «в то самое»)."
  },
  {
    "id": "fipi14-029",
    "wordWithGap": "обогнал соперника на _",
    "fullWord": "обогнал соперника на полсекунды",
    "options": [
      "полсекунды",
      "пол-секунды"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Сложные слова с пол- перед согласными (кроме л) пишутся слитно («полсекунды»)."
  },
  {
    "id": "fipi14-030",
    "wordWithGap": "занял призовое место, причём _",
    "fullWord": "занял призовое место, причём впервые",
    "options": [
      "впервые",
      "в первые"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Наречие «впервые» (когда? — в первый раз, без существительного) пишется слитно (но: «в первые дни»)."
  },
  {
    "id": "fipi14-031",
    "wordWithGap": "_ обеда Ирина спросила",
    "fullWord": "во время обеда Ирина спросила",
    "options": [
      "во время",
      "вовремя"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Предложное сочетание «во время (чего?) обеда» пишется раздельно (ср. «вовремя прийти» — слитно)."
  },
  {
    "id": "fipi14-032",
    "wordWithGap": "кто и _ принёс это письмо",
    "fullWord": "кто и откуда принёс это письмо",
    "options": [
      "откуда",
      "от куда"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Местоименное наречие «откуда» всегда пишется слитно."
  },
  {
    "id": "fipi14-033",
    "wordWithGap": "через _ трава высохла",
    "fullWord": "через полмесяца трава высохла",
    "options": [
      "полмесяца",
      "пол-месяца"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Сложные слова с пол- перед согласной (кроме Л) пишутся слитно («полмесяца»)."
  },
  {
    "id": "fipi14-034",
    "wordWithGap": "трава выглядела _ щетины",
    "fullWord": "трава выглядела наподобие щетины",
    "options": [
      "наподобие",
      "на подобие"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Производный предлог «наподобие» (в значении «вроде, подобно») пишется слитно с Е на конце."
  },
  {
    "id": "fipi14-035",
    "wordWithGap": "через открытые _ окна",
    "fullWord": "через открытые нараспашку окна",
    "options": [
      "нараспашку",
      "на распашку"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Наречие «нараспашку» всегда пишется слитно."
  },
  {
    "id": "fipi14-036",
    "wordWithGap": "всё _ лился свет зари",
    "fullWord": "всё так же лился свет зари",
    "options": [
      "так же",
      "также"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Сочетание «всё так же» (наречие «так» + частица «же») пишется раздельно (можно сказать «по-прежнему так»)."
  },
  {
    "id": "fipi14-037",
    "wordWithGap": "_ января установилась погода",
    "fullWord": "в начале января установилась погода",
    "options": [
      "в начале",
      "вначале"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Существительное с предлогом «в начале (чего?) января» (есть зависимое слово) пишется раздельно."
  },
  {
    "id": "fipi14-038",
    "wordWithGap": "нам _ пришлось переехать",
    "fullWord": "нам поневоле пришлось переехать",
    "options": [
      "поневоле",
      "по неволе"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Наречие «поневоле» (вынужденно) всегда пишется слитно."
  },
  {
    "id": "fipi14-039",
    "wordWithGap": "_ оленёнок шёл медленно, но потом...",
    "fullWord": "сначала оленёнок шёл медленно, но потом...",
    "options": [
      "сначала",
      "с начала"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Наречие времени «сначала» (сперва, сначала... потом) пишется слитно (в отличие от «с начала месяца»)."
  },
  {
    "id": "fipi14-040",
    "wordWithGap": "он побежал вперёд, _ не остаться во тьме",
    "fullWord": "он побежал вперёд, чтобы не остаться во тьме",
    "options": [
      "чтобы",
      "что бы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Подчинительный союз цели «чтобы» (= «для того чтобы») пишется слитно."
  },
  {
    "id": "fipi14-041",
    "wordWithGap": "_ ему ни говорили, он оставался при своём",
    "fullWord": "что бы ему ни говорили, он оставался при своём",
    "options": [
      "что бы",
      "чтобы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Сочетание местоимения «что» с частицей «бы» (частицу «бы» можно переставить или убрать) пишется раздельно."
  },
  {
    "id": "fipi14-042",
    "wordWithGap": "он _ оставался при своём мнении",
    "fullWord": "он всё равно оставался при своём мнении",
    "options": [
      "всё равно",
      "всё-равно"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Устойчивое наречное выражение «всё равно» всегда пишется раздельно (без дефиса!)."
  },
  {
    "id": "fipi14-043",
    "wordWithGap": "_ вдруг озарилось молнией",
    "fullWord": "полнеба вдруг озарилось молнией",
    "options": [
      "полнеба",
      "пол-неба"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Слова с пол- перед согласными (кроме Л) пишутся слитно («полнеба»)."
  },
  {
    "id": "fipi14-044",
    "wordWithGap": "и _ стало светло, как днём",
    "fullWord": "и на миг стало светло, как днём",
    "options": [
      "на миг",
      "намиг"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Наречное сочетание «на миг» (предлог + существительное, сохранившее форму) пишется раздельно."
  },
  {
    "id": "fipi14-045",
    "wordWithGap": "_ берегу идти приятнее",
    "fullWord": "по этому берегу идти приятнее",
    "options": [
      "по этому",
      "поэтому"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Предлог «по» с указательным местоимением «этому» («по какому берегу? — по этому») пишется раздельно."
  },
  {
    "id": "fipi14-046",
    "wordWithGap": "идти приятнее, _ здесь больше тени",
    "fullWord": "идти приятнее, потому что здесь больше тени",
    "options": [
      "потому что",
      "потомучто"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Составной причинный союз «потому что» всегда пишется в два слова — раздельно."
  },
  {
    "id": "fipi14-047",
    "wordWithGap": "_ нескольких лет проводили исследования",
    "fullWord": "в течение нескольких лет проводили исследования",
    "options": [
      "в течение",
      "втечение"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Производный временной предлог «в течение» пишется раздельно с Е на конце."
  },
  {
    "id": "fipi14-048",
    "wordWithGap": "_ обращаясь за помощью",
    "fullWord": "зачастую обращаясь за помощью",
    "options": [
      "зачастую",
      "за частую"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Наречие «зачастую» (= часто) всегда пишется слитно."
  },
  {
    "id": "fipi14-049",
    "wordWithGap": "_ июня прошёл первый пароход",
    "fullWord": "в начале июня прошёл первый пароход",
    "options": [
      "в начале",
      "вначале"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Существительное с предлогом «в начале (чего?) июня» пишется раздельно."
  },
  {
    "id": "fipi14-050",
    "wordWithGap": "жизнь опять потекла _",
    "fullWord": "жизнь опять потекла по-прежнему",
    "options": [
      "по-прежнему",
      "по прежнему",
      "попрежнему"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Наречия с приставкой ПО- и суффиксом -ЕМУ («по-прежнему») пишутся через дефис."
  },
  {
    "id": "fipi14-051",
    "wordWithGap": "она всегда приходит _ с друзьями",
    "fullWord": "она всегда приходит на встречи с друзьями",
    "options": [
      "на встречи",
      "навстречи"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Предлог с существительным во мн. числе «приходит на встречи» (на какие мероприятия?) пишется раздельно (ср. предлог «навстречу»)."
  },
  {
    "id": "fipi14-052",
    "wordWithGap": "она всегда приходит _",
    "fullWord": "она всегда приходит вовремя",
    "options": [
      "вовремя",
      "во время"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Наречие «вовремя» (в нужный момент, без задержки) пишется слитно (в отличие от «во время урока»)."
  },
  {
    "id": "fipi14-053",
    "wordWithGap": "_ берега отошла лодка",
    "fullWord": "от того берега отошла лодка",
    "options": [
      "от того",
      "оттого"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Предлог «от» с указательным местоимением «того» («от какого берега?») пишется раздельно."
  },
  {
    "id": "fipi14-054",
    "wordWithGap": "лодка _ сильного течения не пристала",
    "fullWord": "лодка вследствие сильного течения не пристала",
    "options": [
      "вследствие",
      "в следствие"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Производный предлог «вследствие» (= из-за) пишется слитно с Е на конце."
  },
  {
    "id": "fipi14-055",
    "wordWithGap": "она была на _ выше сестры",
    "fullWord": "она была на полголовы выше сестры",
    "options": [
      "полголовы",
      "пол-головы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Сложное слово с пол- перед согласной (кроме Л) пишется слитно («полголовы»)."
  },
  {
    "id": "fipi14-056",
    "wordWithGap": "она зачёсывала волосы _",
    "fullWord": "она зачёсывала волосы назад",
    "options": [
      "назад",
      "на зад"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Наречие «назад» пишется слитно."
  },
  {
    "id": "fipi14-057",
    "wordWithGap": "стены _, как и потолок, были...",
    "fullWord": "стены так же, как и потолок, были...",
    "options": [
      "так же",
      "также"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Сочетание «так же, как (и)» пишется раздельно."
  },
  {
    "id": "fipi14-058",
    "wordWithGap": "стены были _ оштукатурены, а после расписаны",
    "fullWord": "стены были сначала оштукатурены, а после расписаны",
    "options": [
      "сначала",
      "с начала"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Наречие времени «сначала» (= сперва) пишется слитно."
  },
  {
    "id": "fipi14-059",
    "wordWithGap": "нельзя идти _ природе",
    "fullWord": "нельзя идти наперекор природе",
    "options": [
      "наперекор",
      "на перекор"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Предлог / наречие «наперекор» (= вопреки) всегда пишется слитно."
  },
  {
    "id": "fipi14-060",
    "wordWithGap": "идти наперекор, _ не сожалеть",
    "fullWord": "идти наперекор, чтобы не сожалеть",
    "options": [
      "чтобы",
      "что бы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Союз цели «чтобы» (= для того чтобы) пишется слитно."
  },
  {
    "id": "fipi14-061",
    "wordWithGap": "этот _ тихий человек",
    "fullWord": "этот с виду тихий человек",
    "options": [
      "с виду",
      "свиду"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Наречное выражение «с виду» (= по внешнему виду) всегда пишется раздельно."
  },
  {
    "id": "fipi14-062",
    "wordWithGap": "_ проявил себя как герой",
    "fullWord": "впоследствии проявил себя как герой",
    "options": [
      "впоследствии",
      "в последствии"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Наречие «впоследствии» (затем, позже) всегда пишется слитно с буквой И на конце."
  },
  {
    "id": "fipi14-063",
    "wordWithGap": "вскоре мы уехали _",
    "fullWord": "вскоре мы уехали за город",
    "options": [
      "за город",
      "загород"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Сочетание предлога «за» с существительным «город» (куда? — за пределы города) пишется раздельно (но прилагательное «загородный» — слитно)."
  },
  {
    "id": "fipi14-064",
    "wordWithGap": "надо дождаться во _ то ни стало",
    "fullWord": "надо дождаться во что бы то ни стало",
    "options": [
      "что бы",
      "чтобы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Устойчивый оборот «во что бы то ни стало» пишется раздельно."
  },
  {
    "id": "fipi14-065",
    "wordWithGap": "он приезжал, _ часто присылал гостинцы",
    "fullWord": "он приезжал, при этом часто присылал гостинцы",
    "options": [
      "при этом",
      "приэтом"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Сочетание предлога с местоимением «при этом» (в значении «к тому же») всегда пишется раздельно."
  },
  {
    "id": "fipi14-066",
    "wordWithGap": "присылал и _, как средний брат",
    "fullWord": "присылал и так же, как средний брат",
    "options": [
      "так же",
      "также"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Сравнительный оборот «так же, как» пишется раздельно."
  },
  {
    "id": "fipi14-067",
    "wordWithGap": "окончив университет: _ настал день",
    "fullWord": "окончив университет: наконец настал день",
    "options": [
      "наконец",
      "на конец"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Наречие «наконец» (в значении «в результате, после всего») пишется слитно."
  },
  {
    "id": "fipi14-068",
    "wordWithGap": "настал _, когда я смогу...",
    "fullWord": "настал тот час, когда я смогу...",
    "options": [
      "тот час",
      "тотчас"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Указательное местоимение «тот» с существительным «час» («настал тот час, когда...» — в значении «наступило время») пишется раздельно (в отличие от наречия «тотчас» = сразу)."
  },
  {
    "id": "fipi14-069",
    "wordWithGap": "в _ миг стая бросилась...",
    "fullWord": "в тот же миг стая бросилась...",
    "options": [
      "тот же",
      "тотже"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Местоимение «тот» с частицей «же» («в тот же миг») пишется раздельно."
  },
  {
    "id": "fipi14-070",
    "wordWithGap": "стая голубей бросилась _",
    "fullWord": "стая голубей бросилась врассыпную",
    "options": [
      "врассыпную",
      "в рассыпную"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Наречие «врассыпную» (в разные стороны) пишется слитно."
  },
  {
    "id": "fipi14-071",
    "wordWithGap": "_ адресу находится здание",
    "fullWord": "по этому адресу находится здание",
    "options": [
      "по этому",
      "поэтому"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Предлог «по» с указательным местоимением «этому» («по какому адресу?») пишется раздельно."
  },
  {
    "id": "fipi14-072",
    "wordWithGap": "здание, _ которого располагается ресторан",
    "fullWord": "здание, внизу которого располагается ресторан",
    "options": [
      "внизу",
      "в низу"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Наречие / предлог «внизу» без зависимого существительного вроде «в низу картины» пишется слитно."
  },
  {
    "id": "fipi14-073",
    "wordWithGap": "поставил приборы, _ принёс чайник",
    "fullWord": "поставил приборы, затем принёс чайник",
    "options": [
      "затем",
      "за тем"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Наречие «затем» (= потом, после этого) пишется слитно (в отличие от «за тем домом»)."
  },
  {
    "id": "fipi14-074",
    "wordWithGap": "принёс _ на блюдце",
    "fullWord": "принёс пол-лимона на блюдце",
    "options": [
      "пол-лимона",
      "поллимона",
      "пол лимона"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Слова с пол- перед буквой Л («пол-лимона») пишутся через дефис."
  },
  {
    "id": "fipi14-075",
    "wordWithGap": "Глеб _ был ошеломлён",
    "fullWord": "Глеб настолько был ошеломлён",
    "options": [
      "настолько",
      "на столько"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Наречие меры и степени «настолько» (= так сильно) пишется слитно (в отличие от числительного «на столько лет»)."
  },
  {
    "id": "fipi14-076",
    "wordWithGap": "ничего не мог сказать и _ молчал",
    "fullWord": "ничего не мог сказать и оттого молчал",
    "options": [
      "оттого",
      "от того"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Союз / наречие причины «оттого» (= поэтому) пишется слитно (в отличие от «от того берега»)."
  },
  {
    "id": "fipi14-077",
    "wordWithGap": "различить _ что-нибудь",
    "fullWord": "различить вдалеке что-нибудь",
    "options": [
      "вдалеке",
      "в далеке"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Наречие «вдалеке» (без пояснительных слов при слове «даль») пишется слитно."
  },
  {
    "id": "fipi14-078",
    "wordWithGap": "различить что-нибудь _ лодки",
    "fullWord": "различить что-нибудь наподобие лодки",
    "options": [
      "наподобие",
      "на подобие"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Предлог «наподобие» (= вроде) пишется слитно с Е на конце."
  },
  {
    "id": "fipi14-079",
    "wordWithGap": "_ оказалось, что всё было маской",
    "fullWord": "впоследствии оказалось, что всё было маской",
    "options": [
      "впоследствии",
      "в последствии"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Наречие «впоследствии» (= потом) пишется слитно с И на конце."
  },
  {
    "id": "fipi14-080",
    "wordWithGap": "маской _ очень честолюбивого художника",
    "fullWord": "маской втайне очень честолюбивого художника",
    "options": [
      "втайне",
      "в тайне"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Наречие «втайне» (тайно, скрытно — без существительного в роли дополнения) пишется слитно (но: «хранить в тайне»)."
  },
  {
    "id": "fipi14-081",
    "wordWithGap": "_ ей вышла старая женщина",
    "fullWord": "навстречу ей вышла старая женщина",
    "options": [
      "навстречу",
      "на встречу"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Наречие / предлог «навстречу» (куда? / кому?) пишется слитно (в отличие от «идти на встречу с другом»)."
  },
  {
    "id": "fipi14-082",
    "wordWithGap": "и _, как вчера, спросила",
    "fullWord": "и так же, как вчера, спросила",
    "options": [
      "так же",
      "также"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Сочетание «так же, как» пишется раздельно."
  },
  {
    "id": "fipi14-083",
    "wordWithGap": "раскинувшийся на карте _ рака",
    "fullWord": "раскинувшийся на карте в виде рака",
    "options": [
      "в виде",
      "ввиде"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Производный предлог «в виде» (в форме чего-то) всегда пишется раздельно (в отличие от «ввиду дождя»)."
  },
  {
    "id": "fipi14-084",
    "wordWithGap": "с заливами _ большой клешни",
    "fullWord": "с заливами наподобие большой клешни",
    "options": [
      "наподобие",
      "на подобие"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Предлог «наподобие» пишется слитно с Е на конце."
  },
  {
    "id": "fipi14-085",
    "wordWithGap": "_, все мои блестящие надежды рушились",
    "fullWord": "итак, все мои блестящие надежды рушились",
    "options": [
      "итак",
      "и так"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Вводное слово «итак» (= следовательно, таким образом) пишется слитно (в отличие от «и так было хорошо»)."
  },
  {
    "id": "fipi14-086",
    "wordWithGap": "_ весёлой жизни ожидала скука",
    "fullWord": "вместо весёлой жизни ожидала скука",
    "options": [
      "вместо",
      "в место"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Предлог «вместо» (взамен) всегда пишется слитно (в отличие от «в место назначения»)."
  },
  {
    "id": "fipi14-087",
    "wordWithGap": "белые берёзы, _ редкие",
    "fullWord": "белые берёзы, сначала редкие",
    "options": [
      "сначала",
      "с начала"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Наречие «сначала» (сперва) пишется слитно."
  },
  {
    "id": "fipi14-088",
    "wordWithGap": "отделённые друг от друга, _ сливаются",
    "fullWord": "отделённые друг от друга, вдали сливаются",
    "options": [
      "вдали",
      "в дали"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Наречие «вдали» (без пояснительных слов вроде «в дали голубой») пишется слитно."
  },
  {
    "id": "fipi14-089",
    "wordWithGap": "она пела, и, _, что-то грустное",
    "fullWord": "она пела, и, по-моему, что-то грустное",
    "options": [
      "по-моему",
      "по моему",
      "помоему"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Вводное слово / наречие «по-моему» с приставкой ПО- и суффиксом -ЕМУ пишется через дефис."
  },
  {
    "id": "fipi14-090",
    "wordWithGap": "пела _ грустное",
    "fullWord": "пела что-то грустное",
    "options": [
      "что-то",
      "что то"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Неопределённое местоимение с суффиксом -ТО («что-то») пишется через дефис."
  },
  {
    "id": "fipi14-091",
    "wordWithGap": "_ домов были видны верхушки",
    "fullWord": "из-за домов были видны верхушки",
    "options": [
      "из-за",
      "из за"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Сложный предлог «из-за» (как и «из-под») всегда пишется через дефис."
  },
  {
    "id": "fipi14-092",
    "wordWithGap": "верхушки _ клёнов",
    "fullWord": "верхушки изжелта-красных клёнов",
    "options": [
      "изжелта-красных",
      "изжелта красных",
      "изжелтакрасных"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Сложные прилагательные, обозначающие оттенки цветов («изжелта-красный»), пишутся через дефис."
  },
  {
    "id": "fipi14-093",
    "wordWithGap": "никто не _ внезапной выходке",
    "fullWord": "никто не удивился бы внезапной выходке",
    "options": [
      "удивился бы",
      "удивился-бы",
      "удивилсябы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Формообразующая частица «бы» («б») с глаголами всегда пишется раздельно (без дефиса!)."
  },
  {
    "id": "fipi14-094",
    "wordWithGap": "не удивился _ выходке",
    "fullWord": "не удивился какой-нибудь выходке",
    "options": [
      "какой-нибудь",
      "какой нибудь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Неопределённое местоимение с суффиксом -НИБУДЬ («какой-нибудь») пишется через дефис."
  },
  {
    "id": "fipi14-095",
    "wordWithGap": "он за _ написал сценарии",
    "fullWord": "он за полгода написал сценарии",
    "options": [
      "полгода",
      "пол-года"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Слова с пол- перед согласной (кроме Л) пишутся слитно («полгода»)."
  },
  {
    "id": "fipi14-096",
    "wordWithGap": "несколько сценариев _ фильмов",
    "fullWord": "несколько сценариев научно-популярных фильмов",
    "options": [
      "научно-популярных",
      "научнопопулярных"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Сложное прилагательное из двух равноправных понятий («научный и популярный») пишется через дефис."
  },
  {
    "id": "fipi14-097",
    "wordWithGap": "молодой художник _ сводил концы с концами",
    "fullWord": "молодой художник еле-еле сводил концы с концами",
    "options": [
      "еле-еле",
      "еле еле"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Наречие, образованное повтором одного и того же слова («еле-еле»), пишется через дефис."
  },
  {
    "id": "fipi14-098",
    "wordWithGap": "_ ему приходилось брать дорогие заказы",
    "fullWord": "поэтому ему приходилось брать дорогие заказы",
    "options": [
      "поэтому",
      "по этому"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Наречие причины «поэтому» (= по этой причине) пишется слитно."
  },
  {
    "id": "fipi14-099",
    "wordWithGap": "не может остановиться, _ что движется",
    "fullWord": "не может остановиться, потому что движется",
    "options": [
      "потому",
      "по тому"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Союз «потому что» состоит из слитно пишущегося «потому» и слова «что»."
  },
  {
    "id": "fipi14-100",
    "wordWithGap": "_ самое можно сказать о любом теле",
    "fullWord": "то же самое можно сказать о любом теле",
    "options": [
      "то же",
      "тоже"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Местоимение «то» с частицей «же» в сочетании «то же самое» всегда пишется раздельно."
  },
  {
    "id": "fipi14-101",
    "wordWithGap": "выспросили всё _ его жизни",
    "fullWord": "выспросили всё насчёт его жизни",
    "options": [
      "насчёт",
      "на счёт"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Предлог «насчёт» (= о его жизни) пишется слитно."
  },
  {
    "id": "fipi14-102",
    "wordWithGap": "_ попросили рассказать о происшествии",
    "fullWord": "в заключение попросили рассказать о происшествии",
    "options": [
      "в заключение",
      "взаключение"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Производное наречие / предложное сочетание «в заключение» (в значении «под конец, в конце») пишется раздельно с Е на конце."
  },
  {
    "id": "fipi14-103",
    "wordWithGap": "я _ удивлялась спокойствию Лизы",
    "fullWord": "я втайне удивлялась спокойствию Лизы",
    "options": [
      "втайне",
      "в тайне"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Наречие «втайне» (тайно, про себя) пишется слитно."
  },
  {
    "id": "fipi14-104",
    "wordWithGap": "которая так легко, _ шутя",
    "fullWord": "которая так легко, будто шутя",
    "options": [
      "будто",
      "буд-то"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Союз / частица «будто» всегда пишется слитно."
  },
  {
    "id": "fipi14-105",
    "wordWithGap": "а я _ не понял",
    "fullWord": "а я сначала не понял",
    "options": [
      "сначала",
      "с начала"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Наречие «сначала» (= сперва, вначале) пишется слитно."
  },
  {
    "id": "fipi14-106",
    "wordWithGap": "не понял, _ поднялся хохот",
    "fullWord": "не понял, отчего поднялся хохот",
    "options": [
      "отчего",
      "от чего"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Союзное наречие причины «отчего» (= почему) пишется слитно (в отличие от «от чего вы отказались?»)."
  },
  {
    "id": "fipi14-107",
    "wordWithGap": "_ люди не летают, как птицы?",
    "fullWord": "отчего люди не летают, как птицы?",
    "options": [
      "отчего",
      "от чего"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Вопросительное наречие причины «отчего» (= почему) пишется слитно."
  },
  {
    "id": "fipi14-108",
    "wordWithGap": "бежать _ нужно",
    "fullWord": "бежать отсюда нужно",
    "options": [
      "отсюда",
      "от сюда"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Местоименное наречие «отсюда» всегда пишется слитно."
  },
  {
    "id": "fipi14-109",
    "wordWithGap": "бежать нужно, да _!",
    "fullWord": "бежать нужно, да поскорее!",
    "options": [
      "поскорее",
      "по скорее"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Сравнительная степень наречия с приставкой ПО- («поскорее», «побольше») всегда пишется слитно (без дефиса!)."
  },
  {
    "id": "fipi14-110",
    "wordWithGap": "_ он был уже весь мокрый",
    "fullWord": "к вечеру он был уже весь мокрый",
    "options": [
      "к вечеру",
      "квечеру"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Предлог «к» с существительным «вечеру» («к какому времени?») пишется раздельно."
  },
  {
    "id": "fipi14-111",
    "wordWithGap": "сумка в конце концов _ намокла",
    "fullWord": "сумка в конце концов тоже намокла",
    "options": [
      "тоже",
      "то же"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Присоединительный союз «тоже» (= также, и сумка намокла) пишется слитно."
  },
  {
    "id": "fipi14-112",
    "wordWithGap": "он следил _, чтобы фраза соответствовала",
    "fullWord": "он следил за тем, чтобы фраза соответствовала",
    "options": [
      "за тем",
      "затем"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Указательное местоимение «тем» с предлогом «за» (в конструкции «следил за тем, чтобы...») пишется раздельно (в отличие от наречия «затем» = потом)."
  },
  {
    "id": "fipi14-113",
    "wordWithGap": "следил за тем, _ фраза соответствовала",
    "fullWord": "следил за тем, чтобы фраза соответствовала",
    "options": [
      "чтобы",
      "что бы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Подчинительный союз «чтобы» пишется слитно."
  },
  {
    "id": "fipi14-114",
    "wordWithGap": "да и _ не такой это человек",
    "fullWord": "да и вообще не такой это человек",
    "options": [
      "вообще",
      "во обще"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Наречие / вводное слово «вообще» всегда пишется слитно."
  },
  {
    "id": "fipi14-115",
    "wordWithGap": "не такой человек, чтобы работать _",
    "fullWord": "не такой человек, чтобы работать вполсилы",
    "options": [
      "вполсилы",
      "в полсилы",
      "в пол-силы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Наречие «вполсилы» (как? — не в полную меру) пишется слитно."
  }
];

const FIPI_PART_13: WordEntry[] = [
  {
    "id": "fipi14-116",
    "wordWithGap": "сегодня мне _ удастся уйти",
    "fullWord": "сегодня мне вряд ли удастся уйти",
    "options": [
      "вряд ли",
      "врядли"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Частица «ли» («вряд ли») всегда пишется раздельно."
  },
  {
    "id": "fipi14-117",
    "wordWithGap": "промозглый _ ветер",
    "fullWord": "промозглый северо-восточный ветер",
    "options": [
      "северо-восточный",
      "северовосточный"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Сложные прилагательные, обозначающие промежуточные стороны света («северо-восточный», «юго-западный»), пишутся через дефис."
  },
  {
    "id": "fipi14-118",
    "wordWithGap": "ветер продувал _ старое пальто",
    "fullWord": "ветер продувал насквозь старое пальто",
    "options": [
      "насквозь",
      "на сквозь"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Наречие «насквозь» всегда пишется слитно."
  },
  {
    "id": "fipi14-119",
    "wordWithGap": "_ мне выскочил пёс Соболько",
    "fullWord": "навстречу мне выскочил пёс Соболько",
    "options": [
      "навстречу",
      "на встречу"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Наречие / предлог «навстречу» (выскочил кому? / куда?) пишется слитно."
  },
  {
    "id": "fipi14-120",
    "wordWithGap": "пёс _ узнал меня и завилял хвостом",
    "fullWord": "пёс тоже узнал меня и завилял хвостом",
    "options": [
      "тоже",
      "то же"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Союз «тоже» (в значении «также») пишется слитно."
  },
  {
    "id": "fipi14-121",
    "wordWithGap": "_ выйти к озеру, надо пробраться...",
    "fullWord": "чтобы выйти к озеру, надо пробраться...",
    "options": [
      "чтобы",
      "что бы"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Союз цели «чтобы» (= для того чтобы) пишется слитно."
  },
  {
    "id": "fipi14-122",
    "wordWithGap": "надо почти _ пробраться сквозь кусты",
    "fullWord": "надо почти вслепую пробраться сквозь кусты",
    "options": [
      "вслепую",
      "в слепую"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Наречие «вслепую» (образовано от предлога «в» и прилагательного) пишется слитно."
  },
  {
    "id": "fipi14-123",
    "wordWithGap": "начинался в Китае, _ шёл через Азию",
    "fullWord": "начинался в Китае, затем шёл через Азию",
    "options": [
      "затем",
      "за тем"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Наречие времени «затем» (= потом) пишется слитно."
  },
  {
    "id": "fipi14-124",
    "wordWithGap": "через Азию, а _ в Европу",
    "fullWord": "через Азию, а оттуда в Европу",
    "options": [
      "оттуда",
      "от туда"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Местоименное наречие «оттуда» всегда пишется слитно."
  },
  {
    "id": "fipi14-125",
    "wordWithGap": "сам пошёл _, сказав...",
    "fullWord": "сам пошёл куда-то, сказав...",
    "options": [
      "куда-то",
      "куда то"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Неопределённое наречие с суффиксом -ТО («куда-то») пишется через дефис."
  },
  {
    "id": "fipi14-126",
    "wordWithGap": "сказал, что ему нужно _ встретиться",
    "fullWord": "сказал, что ему нужно кое с кем встретиться",
    "options": [
      "кое с кем",
      "кое-с-кем"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "При наличии предлога частица «кое» с местоимением пишется в три слова раздельно («кое с кем», «кое о чём»)."
  },
  {
    "id": "fipi14-127",
    "wordWithGap": "выползала _ туча",
    "fullWord": "выползала пепельно-синяя туча",
    "options": [
      "пепельно-синяя",
      "пепельносиняя",
      "пепельно синяя"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Сложные прилагательные, обозначающие оттенки цветов («пепельно-синяя»), пишутся через дефис."
  },
  {
    "id": "fipi14-128",
    "wordWithGap": "и от этого _ сразу становилось холодно",
    "fullWord": "и от этого как-то сразу становилось холодно",
    "options": [
      "как-то",
      "как то"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Неопределённое наречие с суффиксом -ТО («как-то») пишется через дефис."
  },
  {
    "id": "fipi14-129",
    "wordWithGap": "становилось _ холодно и неуютно",
    "fullWord": "становилось по-зимнему холодно и неуютно",
    "options": [
      "по-зимнему",
      "по зимнему",
      "позимнему"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Наречия с приставкой ПО- и суффиксом -ЕМУ («по-зимнему») пишутся через дефис."
  },
  {
    "id": "fipi14-130",
    "wordWithGap": "слушал, как _ него замирали звуки",
    "fullWord": "слушал, как позади него замирали звуки",
    "options": [
      "позади",
      "по зади"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Наречие / предлог «позади» всегда пишется слитно."
  },
  {
    "id": "fipi14-131",
    "wordWithGap": "звуки _ замирали",
    "fullWord": "звуки мало-помалу замирали",
    "options": [
      "мало-помалу",
      "мало помалу"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Наречие «мало-помалу» (образовано повторением однокоренных слов) пишется через дефис."
  },
  {
    "id": "fipi14-132",
    "wordWithGap": "я изъездил Россию _ не по всем направлениям",
    "fullWord": "я изъездил Россию чуть ли не по всем направлениям",
    "options": [
      "чуть ли",
      "чуть-ли",
      "чутьли"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Частица «ли» («чуть ли») всегда пишется раздельно."
  },
  {
    "id": "fipi14-133",
    "wordWithGap": "но _ лучшего места не нашёл",
    "fullWord": "но всё же лучшего места не нашёл",
    "options": [
      "всё же",
      "всё-же",
      "всёже"
    ],
    "correctOptionIndex": 0,
    "egeTask": 14,
    "rule": "Частица «же» («всё же») всегда пишется раздельно (без дефиса!)."
  },
  {
    "id": "fipi15-001",
    "wordWithGap": "разрежё_ость",
    "fullWord": "разрежённость",
    "parenthetical": "воздуха",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Существительное «разрежённость» образовано от страдательного причастия «разрежённый» (в котором пишется НН, так как есть приставка раз- и совершенный вид)."
  },
  {
    "id": "fipi15-002",
    "wordWithGap": "златотка_ых",
    "fullWord": "златотканых",
    "parenthetical": "одежд",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Сложное слово «златотканый» (первая часть «злато-» не считается приставкой) образовано от бесприставочного отглагольного прилагательного «тканый» — пишется одна буква Н."
  },
  {
    "id": "fipi15-003",
    "wordWithGap": "румя_ого",
    "fullWord": "румяного",
    "parenthetical": "лица",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Прилагательное «румяный» не имеет суффикса: буква Н входит в состав корня -румян-."
  },
  {
    "id": "fipi15-004",
    "wordWithGap": "подли_ый",
    "fullWord": "подлинный",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Прилагательное «подлинный» пишется с двумя НН (исторически на стыке основы -длин- и суффикса -н-)."
  },
  {
    "id": "fipi15-005",
    "wordWithGap": "це_ому",
    "fullWord": "ценному",
    "parenthetical": "памятнику",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Прилагательное «ценный» образовано от существительного «цена» (основа на Н) с помощью суффикса -Н- (стык морфем: цен + н)."
  },
  {
    "id": "fipi15-006",
    "wordWithGap": "сформирова_о",
    "fullWord": "сформировано",
    "parenthetical": "было",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Краткое страдательное причастие «сформировано» (можно заменить глаголом: его ещё не сформировали) — в кратких причастиях всегда пишется одна Н."
  },
  {
    "id": "fipi15-007",
    "wordWithGap": "проявле_ы",
    "fullWord": "проявлены",
    "parenthetical": "были",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Краткое страдательное причастие «проявлены» (были проявлены черты) — всегда одна буква Н."
  },
  {
    "id": "fipi15-008",
    "wordWithGap": "свойстве_ые",
    "fullWord": "свойственные",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Прилагательное с суффиксом -ЕНН- («свойственный») пишется с двумя НН."
  },
  {
    "id": "fipi15-009",
    "wordWithGap": "изыска_ость",
    "fullWord": "изысканность",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Существительное «изысканность» образовано от причастия/прилагательного «изысканный» (от глагола сов. вида «изыскать»), поэтому сохраняется НН."
  },
  {
    "id": "fipi15-010",
    "wordWithGap": "лома_ой",
    "fullWord": "ломаной",
    "parenthetical": "линии",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Отглагольное прилагательное «ломаный» (от глагола несов. вида «ломать» без приставок и зависимых слов) пишется с одной Н."
  },
  {
    "id": "fipi15-011",
    "wordWithGap": "наброса_ых",
    "fullWord": "набросанных",
    "parenthetical": "тут и там",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Страдательное причастие прошедшего времени «набросанных» (от глагола сов. вида «набросать», есть приставка на- и зависимые слова) пишется с НН."
  },
  {
    "id": "fipi15-012",
    "wordWithGap": "медле_о",
    "fullWord": "медленно",
    "parenthetical": "двигалась",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Наречие «медленно» образовано от слова-исключения «медленный», в котором пишется НН."
  },
  {
    "id": "fipi15-013",
    "wordWithGap": "нагруже_ыми",
    "fullWord": "нагруженными",
    "parenthetical": "камнями",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие с приставкой на- и зависимым словом («камнями») пишется с НН."
  },
  {
    "id": "fipi15-014",
    "wordWithGap": "обнаруже_ы",
    "fullWord": "обнаружены",
    "parenthetical": "археологами",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Краткое страдательное причастие («обнаружены археологами») — всегда одна буква Н."
  },
  {
    "id": "fipi15-015",
    "wordWithGap": "величестве_ых",
    "fullWord": "величественных",
    "parenthetical": "зданий",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Прилагательное «величественный» с суффиксом -ЕНН- пишется с НН."
  },
  {
    "id": "fipi15-016",
    "wordWithGap": "созда_ых",
    "fullWord": "созданных",
    "parenthetical": "неизвестными зодчими",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Полное страдательное причастие от глагола совершенного вида «создать» (плюс зависимые слова) пишется с НН."
  },
  {
    "id": "fipi15-017",
    "wordWithGap": "извая_ые",
    "fullWord": "изваянные",
    "parenthetical": "скульпторами",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Полное страдательное причастие от глагола совершенного вида «изваять» (есть приставка из- и зависимое слово) пишется с НН."
  },
  {
    "id": "fipi15-018",
    "wordWithGap": "отечестве_ому",
    "fullWord": "отечественному",
    "parenthetical": "художнику",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Прилагательное «отечественный» с суффиксом -ЕНН- пишется с НН."
  },
  {
    "id": "fipi15-019",
    "wordWithGap": "присужде_о",
    "fullWord": "присуждено",
    "parenthetical": "было звание",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Краткое страдательное причастие («было присуждено») — всегда одна буква Н."
  },
  {
    "id": "fipi15-020",
    "wordWithGap": "поруче_о",
    "fullWord": "поручено",
    "parenthetical": "написать",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Краткое страдательное причастие («было поручено написать») — всегда одна буква Н."
  },
  {
    "id": "fipi15-021",
    "wordWithGap": "вое_ые",
    "fullWord": "военные",
    "parenthetical": "порты",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Прилагательное «военный» (основа на Н + суффикс -ЕНН-/-Н-) пишется с НН."
  },
  {
    "id": "fipi15-022",
    "wordWithGap": "доставле_а",
    "fullWord": "доставлена",
    "parenthetical": "была",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Краткое страдательное причастие («была доставлена») — всегда одна буква Н."
  },
  {
    "id": "fipi15-023",
    "wordWithGap": "одобре_а",
    "fullWord": "одобрена",
    "parenthetical": "императрицей",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Краткое страдательное причастие («одобрена императрицей») — всегда одна буква Н."
  },
  {
    "id": "fipi15-024",
    "wordWithGap": "торжестве_ая",
    "fullWord": "торжественная",
    "parenthetical": "церемония",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Прилагательное «торжественный» с суффиксом -ЕНН- пишется с НН."
  },
  {
    "id": "fipi15-025",
    "wordWithGap": "броше_ы",
    "fullWord": "брошены",
    "parenthetical": "были",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Краткое страдательное причастие («были брошены») — всегда одна буква Н."
  },
  {
    "id": "fipi15-026",
    "wordWithGap": "глиня_ые",
    "fullWord": "глиняные",
    "parenthetical": "кувшины",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Отымённое прилагательное «глиняный» с суффиксом -ЯН- пишется с одной буквой Н."
  },
  {
    "id": "fipi15-027",
    "wordWithGap": "жестя_ые",
    "fullWord": "жестяные",
    "parenthetical": "банки",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Отымённое прилагательное «жестяной» с суффиксом -ЯН- пишется с одной буквой Н."
  },
  {
    "id": "fipi15-028",
    "wordWithGap": "высуше_ые",
    "fullWord": "высушенные",
    "parenthetical": "букеты",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Полное страдательное причастие с приставкой вы- (сов. вид «высушить») пишется с НН."
  },
  {
    "id": "fipi15-029",
    "wordWithGap": "безветре_ая",
    "fullWord": "безветренная",
    "parenthetical": "погода",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Слово-исключение «безветренный» (от «ветреный» с добавлением приставки без-) пишется с НН."
  },
  {
    "id": "fipi15-030",
    "wordWithGap": "ржа_ое",
    "fullWord": "ржаное",
    "parenthetical": "поле",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Отымённое прилагательное «ржаной» (от «рожь») с суффиксом -АН- пишется с одной буквой Н."
  },
  {
    "id": "fipi15-031",
    "wordWithGap": "величестве_ом",
    "fullWord": "величественном",
    "parenthetical": "молчании",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Прилагательное «величественный» с суффиксом -ЕНН- пишется с НН."
  },
  {
    "id": "fipi15-032",
    "wordWithGap": "золочё_ая",
    "fullWord": "золочёная",
    "parenthetical": "поверхность",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Отглагольное прилагательное «золочёный» (от несов. вида «золотить» без приставки и зависимых слов) пишется с одной Н."
  },
  {
    "id": "fipi15-033",
    "wordWithGap": "точё_ый",
    "fullWord": "точёный",
    "parenthetical": "силуэт",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Отглагольное прилагательное «точёный» (от несов. вида «точить» без приставки и зависимых слов) пишется с одной Н."
  },
  {
    "id": "fipi15-034",
    "wordWithGap": "особе_о",
    "fullWord": "особенно",
    "parenthetical": "выделяется",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Наречие «особенно» образовано от прилагательного «особенный» (суффикс -енн-) — сохраняется НН."
  },
  {
    "id": "fipi15-035",
    "wordWithGap": "белё_ой",
    "fullWord": "белёной",
    "parenthetical": "стены",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Отглагольное прилагательное «белёный» (от несов. вида «белить» без приставки и зависимых слов) пишется с одной Н."
  },
  {
    "id": "fipi15-036",
    "wordWithGap": "оторва_ых",
    "fullWord": "оторванных",
    "parenthetical": "от родных мест",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие «оторванных» (приставка о-, сов. вид, зависимые слова) пишется с НН."
  },
  {
    "id": "fipi15-037",
    "wordWithGap": "рубле_ые",
    "fullWord": "рубленые",
    "parenthetical": "домишки",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Отглагольное прилагательное «рубленый» (от несов. вида «рубить» без приставки и зависимых слов) пишется с одной Н."
  },
  {
    "id": "fipi15-038",
    "wordWithGap": "давно не краше_ые",
    "fullWord": "давно не крашенные",
    "parenthetical": "домишки",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие при наличии зависимого слова «давно» («давно не крашенные домишки») пишется с НН (приставка не- сама по себе на НН не влияет)."
  },
  {
    "id": "fipi15-039",
    "wordWithGap": "расставле_ые",
    "fullWord": "расставленные",
    "parenthetical": "аккуратно",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие с приставкой рас- и зависимым словом («аккуратно») пишется с НН."
  },
  {
    "id": "fipi15-040",
    "wordWithGap": "тка_ая",
    "fullWord": "тканая",
    "parenthetical": "скатерть",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Отглагольное прилагательное «тканый» (от несов. вида «ткать» без приставки и зависимых слов) пишется с одной Н."
  },
  {
    "id": "fipi15-041",
    "wordWithGap": "деревя_ые",
    "fullWord": "деревянные",
    "parenthetical": "блюда",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Слово-исключение «деревянный» (вместе со «стеклянный, оловянный») пишется с двумя НН."
  },
  {
    "id": "fipi15-042",
    "wordWithGap": "выжже_ыми",
    "fullWord": "выжженными",
    "parenthetical": "на них",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие с приставкой вы- (и зависимыми словами) пишется с НН."
  },
  {
    "id": "fipi15-043",
    "wordWithGap": "оловя_ые",
    "fullWord": "оловянные",
    "parenthetical": "ложки",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Слово-исключение «оловянный» (вместе со «стеклянный, деревянный») пишется с двумя НН."
  },
  {
    "id": "fipi15-044",
    "wordWithGap": "использова_ы",
    "fullWord": "использованы",
    "parenthetical": "были",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Краткое страдательное причастие («были использованы») — всегда одна буква Н."
  },
  {
    "id": "fipi15-045",
    "wordWithGap": "тонко написа_ых",
    "fullWord": "тонко написанных",
    "parenthetical": "акварелей",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Полное страдательное причастие «написанных» (приставка на-, сов. вид, зависимое слово «тонко») пишется с НН."
  },
  {
    "id": "fipi15-046",
    "wordWithGap": "сдела_ых",
    "fullWord": "сделанных",
    "parenthetical": "одной краской",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Полное страдательное причастие «сделанных» (приставка с-, сов. вид, зависимое слово «одной краской») пишется с НН."
  },
  {
    "id": "fipi15-047",
    "wordWithGap": "письме_ом",
    "fullWord": "письменном",
    "parenthetical": "столе",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Прилагательное «письменный» с суффиксом -ЕНН- пишется с НН."
  },
  {
    "id": "fipi15-048",
    "wordWithGap": "посвящё_ую",
    "fullWord": "посвящённую",
    "parenthetical": "морю",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие «посвящённый» (сов. вид «посвятить», зависимое слово «морю») пишется с НН."
  },
  {
    "id": "fipi15-049",
    "wordWithGap": "нарисова_а",
    "fullWord": "нарисована",
    "parenthetical": "была",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Краткое страдательное причастие («была нарисована») — всегда одна буква Н."
  },
  {
    "id": "fipi15-050",
    "wordWithGap": "не испыта_ое ранее",
    "fullWord": "не испытанное ранее",
    "parenthetical": "волнение",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Полное причастие с зависимым словом «ранее» (и от глагола сов. вида «испытать») пишется с НН."
  },
  {
    "id": "fipi15-051",
    "wordWithGap": "одноимё_ому",
    "fullWord": "одноимённому",
    "parenthetical": "роману",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Прилагательное «одноимённый» образовано от основы на Н («имя», имен-) + суффикс -Н- (стык морфем) — пишется НН."
  },
  {
    "id": "fipi15-052",
    "wordWithGap": "посвящё_ые",
    "fullWord": "посвящённые",
    "parenthetical": "веку машин",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие «посвящённые» (сов. вид «посвятить», зависимые слова) пишется с НН."
  },
  {
    "id": "fipi15-053",
    "wordWithGap": "связа_ы",
    "fullWord": "связаны",
    "parenthetical": "были",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Краткое страдательное причастие («были связаны») — всегда одна буква Н."
  },
  {
    "id": "fipi15-054",
    "wordWithGap": "соотечестве_иков",
    "fullWord": "соотечественников",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Существительное «соотечественник» образовано от прилагательного «отечественный» (суффикс -енн-) — сохраняется НН."
  },
  {
    "id": "fipi15-055",
    "wordWithGap": "увере_о",
    "fullWord": "уверенно",
    "parenthetical": "чувствовал себя",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Наречие «уверенно» (от «уверенный», где НН по сов. виду «уверить» / суффиксу) — сохраняется НН."
  },
  {
    "id": "fipi15-056",
    "wordWithGap": "естестве_о",
    "fullWord": "естественно",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Наречие «естественно» образовано от прилагательного «естественный» (суффикс -енн-) — сохраняется НН."
  },
  {
    "id": "fipi15-057",
    "wordWithGap": "отечестве_ой",
    "fullWord": "отечественной",
    "parenthetical": "культуры",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Прилагательное «отечественный» с суффиксом -ЕНН- пишется с НН."
  },
  {
    "id": "fipi15-058",
    "wordWithGap": "осмысле_ости",
    "fullWord": "осмысленности",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Существительное «осмысленность» образовано от причастия «осмысленный» (сов. вид, приставка о-) — сохраняется НН."
  },
  {
    "id": "fipi15-059",
    "wordWithGap": "гарнизо_ой",
    "fullWord": "гарнизонной",
    "parenthetical": "повседневностью",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Прилагательное «гарнизонный» (основа гарнизон- на Н + суффикс -Н-) пишется с НН."
  },
  {
    "id": "fipi15-060",
    "wordWithGap": "казарме_ой",
    "fullWord": "казарменной",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Прилагательное «казарменный» с суффиксом -ЕНН- пишется с НН."
  },
  {
    "id": "fipi15-061",
    "wordWithGap": "стари_ых",
    "fullWord": "старинных",
    "parenthetical": "предметов",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Прилагательное «старинный» образовано от «старина» (основа на Н) + суффикс -Н- (стык морфем) — пишется НН."
  },
  {
    "id": "fipi15-062",
    "wordWithGap": "глиня_ой",
    "fullWord": "глиняной",
    "parenthetical": "посуды",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Отымённое прилагательное «глиняный» с суффиксом -ЯН- пишется с одной Н."
  },
  {
    "id": "fipi15-063",
    "wordWithGap": "берестя_ых",
    "fullWord": "берестяных",
    "parenthetical": "грамот",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Отымённое прилагательное «берестяной» с суффиксом -ЯН- пишется с одной Н."
  },
  {
    "id": "fipi15-064",
    "wordWithGap": "распространё_ых",
    "fullWord": "распространённых",
    "parenthetical": "когда-то",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие с приставкой рас- (сов. вид) и зависимым словом «когда-то» пишется с НН."
  },
  {
    "id": "fipi15-065",
    "wordWithGap": "противопоставле_а",
    "fullWord": "противопоставлена",
    "parenthetical": "Петербургу",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Краткое страдательное причастие («противопоставлена Петербургу») — всегда одна Н."
  },
  {
    "id": "fipi15-066",
    "wordWithGap": "естестве_ого",
    "fullWord": "естественного",
    "parenthetical": "течения",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Прилагательное «естественный» с суффиксом -ЕНН- пишется с НН."
  },
  {
    "id": "fipi15-067",
    "wordWithGap": "степе_ости",
    "fullWord": "степенности",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Существительное «степенность» образовано от «степенный» (стык основы степен- на Н и суффикса -Н-) — пишется НН."
  },
  {
    "id": "fipi15-068",
    "wordWithGap": "размере_ости",
    "fullWord": "размеренности",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Существительное «размеренность» образовано от причастия/прилагательного «размеренный» (приставка раз-, сов. вид) — пишется НН."
  },
  {
    "id": "fipi15-069",
    "wordWithGap": "представле_ы",
    "fullWord": "представлены",
    "parenthetical": "лучшие качества",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Краткое страдательное причастие («представлены качества») — всегда одна Н."
  },
  {
    "id": "fipi15-070",
    "wordWithGap": "повыше_ое",
    "fullWord": "повышенное",
    "parenthetical": "внимание",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие/прилагательное «повышенное» (от глагола сов. вида «повысить», приставка по-) пишется с НН."
  },
  {
    "id": "fipi15-071",
    "wordWithGap": "стру_ой",
    "fullWord": "струнной",
    "parenthetical": "группе",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Прилагательное «струнный» образовано от основы на Н («струна») + суффикс -Н- — пишется НН."
  },
  {
    "id": "fipi15-072",
    "wordWithGap": "приотворё_ую",
    "fullWord": "приотворённую",
    "parenthetical": "дверь",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие «приотворённый» (приставки при-, от-, сов. вид «приотворить») пишется с НН."
  },
  {
    "id": "fipi15-073",
    "wordWithGap": "некраше_ой",
    "fullWord": "некрашеной",
    "parenthetical": "лавкой",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Отглагольное прилагательное «некрашеный» (от глагола несов. вида «красить»; приставка не- на количество Н не влияет, зависимых слов нет) пишется с одной Н."
  },
  {
    "id": "fipi15-074",
    "wordWithGap": "развеша_ые",
    "fullWord": "развешанные",
    "parenthetical": "снасти",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие «развешанные» (приставка раз-, сов. вид «развешать») пишется с НН."
  },
  {
    "id": "fipi15-075",
    "wordWithGap": "разносторо_им",
    "fullWord": "разносторонним",
    "parenthetical": "дарованием",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Прилагательное «разносторонний» образовано от основы на Н («сторона») + суффикс -Н- — пишется НН."
  },
  {
    "id": "fipi15-076",
    "wordWithGap": "сопряже_ы",
    "fullWord": "сопряжены",
    "parenthetical": "были",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Краткое страдательное причастие («были сопряжены») — всегда одна Н."
  },
  {
    "id": "fipi15-077",
    "wordWithGap": "соверше_о",
    "fullWord": "совершенно",
    "parenthetical": "необходимые",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Наречие «совершенно» образовано от «совершенный» (суффикс -енн-) — сохраняется НН."
  },
  {
    "id": "fipi15-078",
    "wordWithGap": "постоя_ого",
    "fullWord": "постоянного",
    "parenthetical": "жительства",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Словарное/историческое прилагательное «постоянный» пишется с двумя НН."
  },
  {
    "id": "fipi15-079",
    "wordWithGap": "построе_ы",
    "fullWord": "построены",
    "parenthetical": "были",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Краткое страдательное причастие («строки построены») — всегда одна Н."
  },
  {
    "id": "fipi15-080",
    "wordWithGap": "художестве_ая",
    "fullWord": "художественная",
    "parenthetical": "мастерская",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Прилагательное «художественный» с суффиксом -ЕНН- пишется с НН."
  },
  {
    "id": "fipi15-081",
    "wordWithGap": "устрое_ы",
    "fullWord": "устроены",
    "parenthetical": "были комнаты",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Краткое страдательное причастие («были устроены») — всегда одна Н."
  },
  {
    "id": "fipi15-082",
    "wordWithGap": "расписа_ы",
    "fullWord": "расписаны",
    "parenthetical": "потолки",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Краткое страдательное причастие («потолки расписаны») — всегда одна Н."
  },
  {
    "id": "fipi15-083",
    "wordWithGap": "масля_ыми",
    "fullWord": "масляными",
    "parenthetical": "красками",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Отымённое прилагательное «масляный» (от «масло», со значением «состоящий/сделанный на масле») с суффиксом -ЯН- пишется с одной Н (не путать с «масленый блин»)."
  },
  {
    "id": "fipi15-084",
    "wordWithGap": "утомлё_ый",
    "fullWord": "утомлённый",
    "parenthetical": "путешественник",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие «утомлённый» (сов. вид «утомить», приставка у-) пишется с НН."
  },
  {
    "id": "fipi15-085",
    "wordWithGap": "путешестве_ик",
    "fullWord": "путешественник",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Существительное «путешественник» образовано от прилагательного с суффиксом -ЕНН- («путешественный») — пишется НН."
  },
  {
    "id": "fipi15-086",
    "wordWithGap": "сосредоточе_о",
    "fullWord": "сосредоточенно",
    "parenthetical": "осматривал",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Наречие «сосредоточенно» образовано от причастия/прилагательного «сосредоточенный» (сов. вид, приставка со-) — пишется НН."
  },
  {
    "id": "fipi15-087",
    "wordWithGap": "рва_ых",
    "fullWord": "рваных",
    "parenthetical": "башмаков",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Отглагольное прилагательное «рваный» (от несов. вида «рвать» без приставки и зависимых слов) пишется с одной Н."
  },
  {
    "id": "fipi15-088",
    "wordWithGap": "удивлё_ый",
    "fullWord": "удивлённый",
    "parenthetical": "матрос",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие/прилагательное от глагола совершенного вида «удивить» пишется с НН."
  },
  {
    "id": "fipi15-089",
    "wordWithGap": "тка_ый",
    "fullWord": "тканый",
    "parenthetical": "ковёр",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Отглагольное прилагательное «тканый» (от несов. вида «ткать» без приставки и зависимых слов) пишется с одной Н."
  },
  {
    "id": "fipi15-090",
    "wordWithGap": "стари_ые",
    "fullWord": "старинные",
    "parenthetical": "ружья",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Прилагательное «старинный» образовано от «старина» (основа на Н) + суффикс -Н- — пишется НН."
  },
  {
    "id": "fipi15-091",
    "wordWithGap": "увеша_ы",
    "fullWord": "увешаны",
    "parenthetical": "были стены",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Краткое страдательное причастие («были увешаны») — всегда одна Н."
  },
  {
    "id": "fipi15-092",
    "wordWithGap": "убежде_ы",
    "fullWord": "убеждены",
    "parenthetical": "были",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Краткое страдательное причастие («были убеждены») — всегда одна Н."
  },
  {
    "id": "fipi15-093",
    "wordWithGap": "предназначе_о",
    "fullWord": "предназначено",
    "parenthetical": "искусство",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Краткое страдательное причастие («искусство предназначено») — всегда одна Н."
  },
  {
    "id": "fipi15-094",
    "wordWithGap": "глуби_ого",
    "fullWord": "глубинного",
    "parenthetical": "постижения",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Прилагательное «глубинный» образовано от «глубина» (основа на Н) + суффикс -Н- — пишется НН."
  },
  {
    "id": "fipi15-095",
    "wordWithGap": "изображе_а",
    "fullWord": "изображена",
    "parenthetical": "природа",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Краткое страдательное причастие («изображена природа») — всегда одна Н."
  },
  {
    "id": "fipi15-096",
    "wordWithGap": "художестве_ыми",
    "fullWord": "художественными",
    "parenthetical": "достоинствами",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Прилагательное «художественный» с суффиксом -ЕНН- пишется с НН."
  },
  {
    "id": "fipi15-097",
    "wordWithGap": "це_остью",
    "fullWord": "ценностью",
    "parenthetical": "исторической",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Существительное «ценность» образовано от прилагательного «ценный» (цен + н) — сохраняется НН."
  },
  {
    "id": "fipi15-098",
    "wordWithGap": "уставле_ые",
    "fullWord": "уставленные",
    "parenthetical": "почти до потолка",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие «уставленные» (приставка у-, сов. вид, зависимые слова «до потолка») пишется с НН."
  },
  {
    "id": "fipi15-099",
    "wordWithGap": "письме_ый",
    "fullWord": "письменный",
    "parenthetical": "стол",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Прилагательное «письменный» с суффиксом -ЕНН- пишется с НН."
  },
  {
    "id": "fipi15-100",
    "wordWithGap": "чита_ой",
    "fullWord": "читанной",
    "parenthetical": "им книгой",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Полное страдательное причастие «читанной» имеет зависимое слово («читанной кем? — им»), поэтому пишется с НН (в отличие от «читаная книга»)."
  },
  {
    "id": "fipi15-101",
    "wordWithGap": "приготовле_ый",
    "fullWord": "приготовленный",
    "parenthetical": "бабушкой",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие «приготовленный» (приставка при-, сов. вид, зависимое слово «бабушкой») пишется с НН."
  },
  {
    "id": "fipi15-102",
    "wordWithGap": "клюкве_ый",
    "fullWord": "клюквенный",
    "parenthetical": "морс",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Прилагательное «клюквенный» с суффиксом -ЕНН- пишется с НН."
  }
];

const FIPI_PART_14: WordEntry[] = [
  {
    "id": "fipi15-103",
    "wordWithGap": "стекля_ого",
    "fullWord": "стеклянного",
    "parenthetical": "графина",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Слово-исключение «стеклянный» (вместе с «оловянный, деревянный») пишется с двумя НН."
  },
  {
    "id": "fipi15-104",
    "wordWithGap": "вяза_ой",
    "fullWord": "вязаной",
    "parenthetical": "скатертью",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Отглагольное прилагательное «вязаный» (от несов. вида «вязать» без приставки и зависимых слов) пишется с одной Н."
  },
  {
    "id": "fipi15-105",
    "wordWithGap": "восстановле_о",
    "fullWord": "восстановлено",
    "parenthetical": "было здание",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Краткое страдательное причастие («было восстановлено») — всегда одна Н."
  },
  {
    "id": "fipi15-106",
    "wordWithGap": "перестрое_о",
    "fullWord": "перестроено",
    "parenthetical": "архитектором",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Краткое страдательное причастие («перестроено архитектором») — всегда одна Н."
  },
  {
    "id": "fipi15-107",
    "wordWithGap": "еди_ый",
    "fullWord": "единый",
    "parenthetical": "замысел",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Прилагательное «единый» не имеет суффикса: буква Н входит в корень -един-."
  },
  {
    "id": "fipi15-108",
    "wordWithGap": "композицио_ый",
    "fullWord": "композиционный",
    "parenthetical": "замысел",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Прилагательное «композиционный» с суффиксом -ОНН- пишется с НН."
  },
  {
    "id": "fipi15-109",
    "wordWithGap": "интонацио_о-мелодическом",
    "fullWord": "интонационно-мелодическом",
    "parenthetical": "подъёме",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Первая часть сложного слова «интонационно-» образована от прилагательного «интонационный» с суффиксом -ОНН- — пишется НН."
  },
  {
    "id": "fipi15-110",
    "wordWithGap": "наполне_ы",
    "fullWord": "наполнены",
    "parenthetical": "они",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Краткое страдательное причастие («они наполнены») — всегда одна Н."
  },
  {
    "id": "fipi15-111",
    "wordWithGap": "пламе_ой",
    "fullWord": "пламенной",
    "parenthetical": "любовью",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Прилагательное «пламенный» образовано от основы на -Н («пламя», пламен-) + суффикс -Н- — пишется НН."
  },
  {
    "id": "fipi15-112",
    "wordWithGap": "надума_ым",
    "fullWord": "надуманным",
    "parenthetical": "работам",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие/прилагательное «надуманный» (приставка на-, сов. вид «надумать») пишется с НН."
  },
  {
    "id": "fipi15-113",
    "wordWithGap": "призна_ых",
    "fullWord": "признанных",
    "parenthetical": "живописцев",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие/прилагательное «признанный» (приставка при-, сов. вид «признать») пишется с НН."
  },
  {
    "id": "fipi15-114",
    "wordWithGap": "сало_ых",
    "fullWord": "салонных",
    "parenthetical": "живописцев",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Прилагательное «салонный» образовано от основы на Н («салон») + суффикс -Н- — пишется НН."
  },
  {
    "id": "fipi15-115",
    "wordWithGap": "багря_ыми",
    "fullWord": "багряными",
    "parenthetical": "полосами",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Первообразное непроизводное прилагательное «багряный» (как «румяный, юный, зелёный») пишется с одной Н."
  },
  {
    "id": "fipi15-116",
    "wordWithGap": "вымаза_ого",
    "fullWord": "вымазанного",
    "parenthetical": "широкими ударами",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие «вымазанного» (приставка вы-, сов. вид, зависимые слова) пишется с НН."
  },
  {
    "id": "fipi15-117",
    "wordWithGap": "представле_ого",
    "fullWord": "представленного",
    "parenthetical": "тёмным силуэтом",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие «представленного» (сов. вид «представить», зависимые слова) пишется с НН."
  },
  {
    "id": "fipi15-118",
    "wordWithGap": "нарисова_ы",
    "fullWord": "нарисованы",
    "parenthetical": "были тушью",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Краткое страдательное причастие («были нарисованы») — всегда одна Н."
  },
  {
    "id": "fipi15-119",
    "wordWithGap": "настрое_ы",
    "fullWord": "настроены",
    "parenthetical": "были против",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Краткое страдательное причастие («были настроены») — всегда одна Н."
  },
  {
    "id": "fipi15-120",
    "wordWithGap": "посла_ика",
    "fullWord": "посланника",
    "parenthetical": "русского",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Существительное «посланник» образовано от причастия «посланный» (от сов. вида «послать») — сохраняется НН."
  },
  {
    "id": "fipi15-121",
    "wordWithGap": "изыска_о",
    "fullWord": "изысканно",
    "parenthetical": "вежлив",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Наречие «изысканно» («изысканно вежлив») образовано от прилагательного «изысканный» (сов. вид «изыскать») — пишется НН."
  },
  {
    "id": "fipi15-122",
    "wordWithGap": "краше_ые",
    "fullWord": "крашенные",
    "parenthetical": "алой краской",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие «крашенные (алой краской)» при наличии зависимого слова пишется с НН."
  },
  {
    "id": "fipi15-123",
    "wordWithGap": "выреза_ы",
    "fullWord": "вырезаны",
    "parenthetical": "скульптором",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Краткое страдательное причастие («вырезаны скульптором») — всегда одна Н."
  },
  {
    "id": "fipi15-124",
    "wordWithGap": "необыкнове_о",
    "fullWord": "необыкновенно",
    "parenthetical": "естественны",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Наречие «необыкновенно» образовано от прилагательного «необыкновенный» (суффикс -енн-) — сохраняется НН."
  },
  {
    "id": "fipi15-125",
    "wordWithGap": "естестве_ы",
    "fullWord": "естественны",
    "parenthetical": "цветы",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Краткое прилагательное «естественны» (от полной формы «естественный» с суффиксом -енн-) сохраняет столько Н, сколько в полной форме — НН."
  },
  {
    "id": "fipi15-126",
    "wordWithGap": "заплака_ая",
    "fullWord": "заплаканная",
    "parenthetical": "дама",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие/прилагательное «заплаканный» (от сов. вида «заплакать», приставка за-) пишется с НН."
  },
  {
    "id": "fipi15-127",
    "wordWithGap": "приглашё_ого",
    "fullWord": "приглашённого",
    "parenthetical": "доктора",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие «приглашённый» (от сов. вида «пригласить», приставка при-) пишется с НН."
  },
  {
    "id": "fipi15-128",
    "wordWithGap": "посеребрё_ом",
    "fullWord": "посеребрённом",
    "parenthetical": "пенсне",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие «посеребрённый» (от сов. вида «посеребрить», приставка по-) пишется с НН."
  },
  {
    "id": "fipi15-129",
    "wordWithGap": "утомлё_ое",
    "fullWord": "утомлённое",
    "parenthetical": "лицо",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие/прилагательное «утомлённое» (от сов. вида «утомить») пишется с НН."
  },
  {
    "id": "fipi15-130",
    "wordWithGap": "обветре_ое",
    "fullWord": "обветренное",
    "parenthetical": "лицо",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие/прилагательное «обветренный» (от сов. вида «обветрить», приставка об-) пишется с НН."
  },
  {
    "id": "fipi15-131",
    "wordWithGap": "сосредоточе_ое",
    "fullWord": "сосредоточенное",
    "parenthetical": "лицо",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие/прилагательное «сосредоточенный» (от сов. вида «сосредоточить») пишется с НН."
  },
  {
    "id": "fipi15-132",
    "wordWithGap": "бессо_ой",
    "fullWord": "бессонной",
    "parenthetical": "ночи",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Прилагательное «бессонный» образовано от «сон» (основа на Н) + суффикс -Н- — пишется НН."
  },
  {
    "id": "fipi15-133",
    "wordWithGap": "ошеломлё_ый",
    "fullWord": "ошеломлённый",
    "parenthetical": "услышанным",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие «ошеломлённый» (от сов. вида «ошеломить», плюс зависимое слово) пишется с НН."
  },
  {
    "id": "fipi15-134",
    "wordWithGap": "услыша_ым",
    "fullWord": "услышанным",
    "parenthetical": "от адъютанта",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Субстантивированное причастие «услышанным» (от сов. вида «услышать», зависимое слово «от адъютанта») пишется с НН."
  },
  {
    "id": "fipi15-135",
    "wordWithGap": "восстановле_ая",
    "fullWord": "восстановленная",
    "parenthetical": "связь",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие «восстановленная» (приставка вос-, сов. вид «восстановить») пишется с НН."
  },
  {
    "id": "fipi15-136",
    "wordWithGap": "наруше_а",
    "fullWord": "нарушена",
    "parenthetical": "была",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Краткое страдательное причастие («была нарушена») — всегда одна Н."
  },
  {
    "id": "fipi15-137",
    "wordWithGap": "увлечё_ый",
    "fullWord": "увлечённый",
    "parenthetical": "Пушкиным",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие «увлечённый» (приставка у-, сов. вид, зависимое слово «Пушкиным») пишется с НН."
  },
  {
    "id": "fipi15-138",
    "wordWithGap": "золочё_ые",
    "fullWord": "золочёные",
    "parenthetical": "вазы",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Отглагольное прилагательное «золочёные» (от несов. вида «золотить» без приставки и зависимых слов) пишется с одной Н."
  },
  {
    "id": "fipi15-139",
    "wordWithGap": "застеклё_ых",
    "fullWord": "застеклённых",
    "parenthetical": "нишах",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие/прилагательное «застеклённых» (от сов. вида «застеклить», приставка за-) пишется с НН."
  },
  {
    "id": "fipi15-140",
    "wordWithGap": "инкрустирова_ая",
    "fullWord": "инкрустированная",
    "parenthetical": "слоновой костью",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие на -ОВАННЫЙ («инкрустированная») пишется с НН."
  },
  {
    "id": "fipi15-141",
    "wordWithGap": "домотка_ые",
    "fullWord": "домотканые",
    "parenthetical": "полотенца",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Сложное отглагольное прилагательное «домотканые» (от бесприставочного несов. вида «ткать»; первая основа «домо-» не является приставкой) пишется с одной Н."
  },
  {
    "id": "fipi15-142",
    "wordWithGap": "льня_ые",
    "fullWord": "льняные",
    "parenthetical": "полотенца",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Отымённое прилагательное «льняной» с суффиксом -ЯН- пишется с одной Н."
  },
  {
    "id": "fipi15-143",
    "wordWithGap": "дли_охвостые",
    "fullWord": "длиннохвостые",
    "parenthetical": "петухи",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Сложное прилагательное «длиннохвостые» образовано от «длинный» (длин + н) — сохраняется НН."
  },
  {
    "id": "fipi15-144",
    "wordWithGap": "полотня_ые",
    "fullWord": "полотняные",
    "parenthetical": "скатерти",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Отымённое прилагательное «полотняный» с суффиксом -ЯН- пишется с одной Н."
  },
  {
    "id": "fipi15-145",
    "wordWithGap": "женстве_ости",
    "fullWord": "женственности",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Существительное «женственность» образовано от «женственный» (суффикс -енн-) — сохраняется НН."
  },
  {
    "id": "fipi15-146",
    "wordWithGap": "преда_ости",
    "fullWord": "преданности",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Существительное «преданность» образовано от причастия/прилагательного «преданный» (сов. вид «предать») — сохраняется НН."
  },
  {
    "id": "fipi15-147",
    "wordWithGap": "нравстве_ый",
    "fullWord": "нравственный",
    "parenthetical": "уклад",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Прилагательное «нравственный» с суффиксом -ЕНН- пишется с НН."
  },
  {
    "id": "fipi15-148",
    "wordWithGap": "пусты_ы",
    "fullWord": "пустынны",
    "parenthetical": "берега",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Краткое прилагательное «пустынны» (от «пустынный»: пустын + н) сохраняет НН."
  },
  {
    "id": "fipi15-149",
    "wordWithGap": "затеря_ым",
    "fullWord": "затерянным",
    "parenthetical": "в просторах",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие «затерянным» (приставка за-, сов. вид, зависимое слово «в просторах») пишется с НН."
  },
  {
    "id": "fipi15-150",
    "wordWithGap": "неисследова_ых",
    "fullWord": "неисследованных",
    "parenthetical": "просторах",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие/прилагательное на -ОВАННЫЙ («неисследованных», от сов. вида «исследовать») пишется с НН."
  },
  {
    "id": "fipi15-151",
    "wordWithGap": "позолоче_ая",
    "fullWord": "позолоченная",
    "parenthetical": "некогда мебель",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие «позолоченная» (приставка по-, сов. вид, зависимое слово «некогда») пишется с НН."
  },
  {
    "id": "fipi15-152",
    "wordWithGap": "расставле_а",
    "fullWord": "расставлена",
    "parenthetical": "была вдоль стен",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Краткое страдательное причастие («была расставлена») — всегда одна Н."
  },
  {
    "id": "fipi15-153",
    "wordWithGap": "изображе_ы",
    "fullWord": "изображены",
    "parenthetical": "были на фоне",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Краткое страдательное причастие («изображены были») — всегда одна Н."
  },
  {
    "id": "fipi15-154",
    "wordWithGap": "совреме_ых",
    "fullWord": "современных",
    "parenthetical": "норм",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Прилагательное «современный» образовано от основы на Н («время», времен-) + суффикс -Н- — пишется НН."
  },
  {
    "id": "fipi15-155",
    "wordWithGap": "внутре_ей",
    "fullWord": "внутренней",
    "parenthetical": "драмы",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Прилагательное «внутренний» с суффиксом -ЕНН- пишется с НН."
  },
  {
    "id": "fipi15-156",
    "wordWithGap": "ране_ого",
    "fullWord": "раненого",
    "parenthetical": "поэта",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Одиночное отглагольное прилагательное «раненый» (слово-исключение: без зависимых слов и приставок даже при двувидовом глаголе «ранить») пишется с одной Н."
  },
  {
    "id": "fipi15-157",
    "wordWithGap": "загна_ого",
    "fullWord": "загнанного",
    "parenthetical": "поэта",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие «загнанного» (приставка за-, сов. вид «загнать») пишется с НН."
  },
  {
    "id": "fipi15-158",
    "wordWithGap": "стари_ом",
    "fullWord": "старинном",
    "parenthetical": "зале",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Прилагательное «старинный» (старин + н) пишется с НН."
  },
  {
    "id": "fipi15-159",
    "wordWithGap": "развеша_ы",
    "fullWord": "развешаны",
    "parenthetical": "были полотна",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Краткое страдательное причастие («были развешаны») — всегда одна Н."
  },
  {
    "id": "fipi15-160",
    "wordWithGap": "удостое_ы",
    "fullWord": "удостоены",
    "parenthetical": "были наград",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Краткое страдательное причастие («были удостоены») — всегда одна Н."
  },
  {
    "id": "fipi15-161",
    "wordWithGap": "искре_е",
    "fullWord": "искренне",
    "parenthetical": "утверждала",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Наречие «искренне» образовано от прилагательного «искренний» (корень искренн-) — пишется с двумя НН."
  },
  {
    "id": "fipi15-162",
    "wordWithGap": "собстве_ости",
    "fullWord": "собственности",
    "parenthetical": "чувство",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Существительное «собственность» образовано от «собственный» (суффикс -енн-) — сохраняется НН."
  },
  {
    "id": "fipi15-163",
    "wordWithGap": "ограниче_о",
    "fullWord": "ограничено",
    "parenthetical": "детьми",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Краткое страдательное причастие («чувство ограничено детьми») — всегда одна Н."
  },
  {
    "id": "fipi15-164",
    "wordWithGap": "постепе_о",
    "fullWord": "постепенно",
    "parenthetical": "проникать",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Наречие «постепенно» образовано от «постепенный» (суффикс -енн- / стык на Н) — сохраняется НН."
  },
  {
    "id": "fipi15-165",
    "wordWithGap": "заложе_о",
    "fullWord": "заложено",
    "parenthetical": "в природе",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Краткое страдательное причастие («добро заложено») — всегда одна Н."
  },
  {
    "id": "fipi15-166",
    "wordWithGap": "созда_ое",
    "fullWord": "созданное",
    "parenthetical": "природой",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Полное страдательное причастие от сов. вида «создать» (с зависимым словом «природой») пишется с НН."
  },
  {
    "id": "fipi15-167",
    "wordWithGap": "рожде_о",
    "fullWord": "рождено",
    "parenthetical": "для счастья",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Краткое страдательное причастие («существо рождено») — всегда одна Н."
  },
  {
    "id": "fipi15-168",
    "wordWithGap": "таможе_ая",
    "fullWord": "таможенная",
    "parenthetical": "декларация",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Прилагательное «таможенный» с суффиксом -ЕНН- пишется с НН."
  },
  {
    "id": "fipi15-169",
    "wordWithGap": "составле_ый",
    "fullWord": "составленный",
    "parenthetical": "по форме",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие «составленный» (приставка со-, сов. вид, зависимое слово «по форме») пишется с НН."
  },
  {
    "id": "fipi15-170",
    "wordWithGap": "установле_ой",
    "fullWord": "установленной",
    "parenthetical": "форме",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие «установленный» (сов. вид «установить») пишется с НН."
  },
  {
    "id": "fipi15-171",
    "wordWithGap": "предназначе_а",
    "fullWord": "предназначена",
    "parenthetical": "для заполнения",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Краткое страдательное причастие («предназначена для заполнения») — всегда одна Н."
  },
  {
    "id": "fipi15-172",
    "wordWithGap": "усыпа_ая",
    "fullWord": "усыпанная",
    "parenthetical": "хвоей",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие «усыпанная» (приставка у-, сов. вид, зависимое слово «хвоей») пишется с НН."
  },
  {
    "id": "fipi15-173",
    "wordWithGap": "раскраше_ой",
    "fullWord": "раскрашенной",
    "parenthetical": "вышкой",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие «раскрашенной» (приставка рас-, сов. вид) пишется с НН."
  },
  {
    "id": "fipi15-174",
    "wordWithGap": "выстрое_ой",
    "fullWord": "выстроенной",
    "parenthetical": "подобно терему",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие «выстроенной» (приставка вы-, сов. вид, зависимое слово) пишется с НН."
  },
  {
    "id": "fipi15-175",
    "wordWithGap": "притворё_ые",
    "fullWord": "притворённые",
    "parenthetical": "неплотно",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие «притворённые» (приставка при-, сов. вид, зависимое слово «неплотно») пишется с НН."
  },
  {
    "id": "fipi15-176",
    "wordWithGap": "свежевыкраше_ые",
    "fullWord": "свежевыкрашенные",
    "parenthetical": "полы",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Сложное причастие/прилагательное «свежевыкрашенные» содержит приставку вы- (от сов. вида «выкрасить») — пишется НН."
  },
  {
    "id": "fipi15-177",
    "wordWithGap": "увеша_ые",
    "fullWord": "увешанные",
    "parenthetical": "рисунками",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие «увешанные» (приставка у-, сов. вид, зависимые слова) пишется с НН."
  },
  {
    "id": "fipi15-178",
    "wordWithGap": "осе_ем",
    "fullWord": "осеннем",
    "parenthetical": "парке",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Прилагательное «осенний» образовано от основы на Н («осень») + суффикс -Н- — пишется НН."
  },
  {
    "id": "fipi15-179",
    "wordWithGap": "расчище_ые",
    "fullWord": "расчищенные",
    "parenthetical": "утром дорожки",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие «расчищенные» (приставка рас-, сов. вид, зависимое слово «утром») пишется с НН."
  },
  {
    "id": "fipi15-180",
    "wordWithGap": "скоше_ую",
    "fullWord": "скошенную",
    "parenthetical": "траву",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие «скошенную» (приставка с-, сов. вид «скосить») пишется с НН."
  },
  {
    "id": "fipi15-181",
    "wordWithGap": "внутре_ий",
    "fullWord": "внутренний",
    "parenthetical": "рейд",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Прилагательное «внутренний» с суффиксом -ЕНН- пишется с НН."
  },
  {
    "id": "fipi15-182",
    "wordWithGap": "железобето_ым",
    "fullWord": "железобетонным",
    "parenthetical": "молом",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Прилагательное «железобетонный» образовано от основы на Н («бетон») + суффикс -Н- — пишется НН."
  },
  {
    "id": "fipi15-183",
    "wordWithGap": "выбра_ых",
    "fullWord": "выбранных",
    "parenthetical": "почётными академиками",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие «выбранных» (приставка вы-, сов. вид, зависимое слово «почётными академиками») пишется с НН."
  },
  {
    "id": "fipi15-184",
    "wordWithGap": "организова_ое",
    "fullWord": "организованное",
    "parenthetical": "в 1899 году",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие на -ОВАННЫЙ («организованное») пишется с НН."
  },
  {
    "id": "fipi15-185",
    "wordWithGap": "приуроче_а",
    "fullWord": "приурочена",
    "parenthetical": "была",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Краткое страдательное причастие («была приурочена») — всегда одна Н."
  },
  {
    "id": "fipi15-186",
    "wordWithGap": "завале_ое",
    "fullWord": "заваленное",
    "parenthetical": "снегом",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие «заваленное» (приставка за-, сов. вид, зависимое слово «снегом») пишется с НН."
  },
  {
    "id": "fipi15-187",
    "wordWithGap": "стекля_ое",
    "fullWord": "стеклянное",
    "parenthetical": "окно",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Слово-исключение «стеклянный» (вместе с «оловянный, деревянный») пишется с двумя НН."
  },
  {
    "id": "fipi15-188",
    "wordWithGap": "утре_ем",
    "fullWord": "утреннем",
    "parenthetical": "полумраке",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Прилагательное «утренний» с суффиксом -ЕНН- пишется с НН."
  },
  {
    "id": "fipi15-189",
    "wordWithGap": "запуще_ым",
    "fullWord": "запущенным",
    "parenthetical": "сараем",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие/прилагательное «запущенный» (приставка за-, сов. вид «запустить») пишется с НН."
  },
  {
    "id": "fipi15-190",
    "wordWithGap": "серебря_ая",
    "fullWord": "серебряная",
    "parenthetical": "ложка",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Отымённое прилагательное «серебряный» с суффиксом -ЯН- пишется с одной Н."
  },
  {
    "id": "fipi15-191",
    "wordWithGap": "застеле_ом",
    "fullWord": "застеленном",
    "parenthetical": "скатертью",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие «застеленном» (приставка за-, сов. вид, зависимое слово «скатертью») пишется с НН."
  },
  {
    "id": "fipi15-192",
    "wordWithGap": "папи_ой",
    "fullWord": "папиной",
    "parenthetical": "косоворотки",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Притяжательное прилагательное «папин» (суффикс -ИН-) всегда пишется с одной Н."
  },
  {
    "id": "fipi15-193",
    "wordWithGap": "лу_ый",
    "fullWord": "лунный",
    "parenthetical": "свет",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Прилагательное «лунный» образовано от основы на Н («луна») + суффикс -Н- — пишется НН."
  },
  {
    "id": "fipi15-194",
    "wordWithGap": "време_ых",
    "fullWord": "временных",
    "parenthetical": "лет",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Прилагательное «временный» (от «время», основа времен- + суффикс -Н-) пишется с НН."
  },
  {
    "id": "fipi15-195",
    "wordWithGap": "торжестве_о",
    "fullWord": "торжественно",
    "parenthetical": "поящими",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Наречие «торжественно» образовано от прилагательного «торжественный» (суффикс -енн-) — сохраняется НН."
  },
  {
    "id": "fipi15-196",
    "wordWithGap": "Вселе_ую",
    "fullWord": "Вселенную",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Существительное «Вселенная» (перешло из причастия «вселённый» с приставкой вс- и сов. видом) пишется с НН."
  },
  {
    "id": "fipi15-197",
    "wordWithGap": "поисти_е",
    "fullWord": "поистине",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Наречие «поистине» образовано от существительного «истина» (в корне одна Н) — пишется одна буква Н."
  },
  {
    "id": "fipi15-198",
    "wordWithGap": "изыска_ости",
    "fullWord": "изысканности",
    "parenthetical": "блюд",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Существительное «изысканность» образовано от причастия/прилагательного «изысканный» (от глагола сов. вида «изыскать»), поэтому сохраняется НН."
  },
  {
    "id": "fipi15-199",
    "wordWithGap": "топлё_ое",
    "fullWord": "топлёное",
    "parenthetical": "молоко",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Отглагольное прилагательное «топлёное» (от несов. вида «топить» без приставки и зависимых слов) пишется с одной Н."
  },
  {
    "id": "fipi15-200",
    "wordWithGap": "печё_ый",
    "fullWord": "печёный",
    "parenthetical": "картофель",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Отглагольное прилагательное «печёный» (от несов. вида «печь» без приставки и зависимых слов) пишется с одной Н."
  },
  {
    "id": "fipi15-201",
    "wordWithGap": "приготовле_ые",
    "fullWord": "приготовленные",
    "parenthetical": "в русской печи",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие «приготовленные» (приставка при-, сов. вид, зависимое слово «в русской печи») пишется с НН."
  },
  {
    "id": "fipi15-202",
    "wordWithGap": "учё_ые",
    "fullWord": "учёные",
    "parenthetical": "некоторые",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Отглагольное прилагательное/существительное «учёный» (от несов. вида «учить» без приставки и зависимых слов) пишется с одной Н."
  },
  {
    "id": "fipi15-203",
    "wordWithGap": "утаё_ой",
    "fullWord": "утаённой",
    "parenthetical": "любовью",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие «утаённой» (приставка у-, сов. вид «утаить») пишется с НН."
  },
  {
    "id": "fipi15-204",
    "wordWithGap": "написа_ые",
    "fullWord": "написанные",
    "parenthetical": "им на юге",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие «написанные» (приставка на-, сов. вид, зависимые слова «им на юге») пишется с НН."
  },
  {
    "id": "fipi15-205",
    "wordWithGap": "в сторо_е",
    "fullWord": "в стороне",
    "parenthetical": "от леса",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Существительное «сторона» в предложном падеже («в стороне») — в корне одна буква Н."
  },
  {
    "id": "fipi15-206",
    "wordWithGap": "подновле_ы",
    "fullWord": "подновлены",
    "parenthetical": "свежими досками",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Краткое страдательное причастие («подновлены досками») — всегда одна Н."
  },
  {
    "id": "fipi15-207",
    "wordWithGap": "покраше_ы",
    "fullWord": "покрашены",
    "parenthetical": "окна",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Краткое страдательное причастие («окна покрашены») — всегда одна Н."
  },
  {
    "id": "fipi15-208",
    "wordWithGap": "изукраше_ое",
    "fullWord": "изукрашенное",
    "parenthetical": "резьбой",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие «изукрашенное» (приставка из-, сов. вид, зависимое слово «резьбой») пишется с НН."
  },
  {
    "id": "fipi15-209",
    "wordWithGap": "изображё_ого",
    "fullWord": "изображённого",
    "parenthetical": "им действия",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Причастие «изображённого» (сов. вид «изобразить», зависимое слово «им») пишется с НН."
  },
  {
    "id": "fipi15-210",
    "wordWithGap": "композицио_ого",
    "fullWord": "композиционного",
    "parenthetical": "решения",
    "options": [
      "нн",
      "н"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Прилагательное «композиционный» с суффиксом -ОНН- пишется с НН."
  },
  {
    "id": "fipi15-211",
    "wordWithGap": "зара_ее",
    "fullWord": "заранее",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Наречие «заранее» (сравнительная форма от «рано», корень -ран- с одной Н) пишется с одной Н."
  },
  {
    "id": "fipi15-212",
    "wordWithGap": "учте_о",
    "fullWord": "учтено",
    "parenthetical": "как будто",
    "options": [
      "н",
      "нн"
    ],
    "correctOptionIndex": 0,
    "egeTask": 15,
    "rule": "Краткое страдательное причастие («всё учтено») — всегда одна Н."
  }
];

export const FIPI_BANK_WORDS: WordEntry[] = [
  ...FIPI_PART_0,
  ...FIPI_PART_1,
  ...FIPI_PART_2,
  ...FIPI_PART_3,
  ...FIPI_PART_4,
  ...FIPI_PART_5,
  ...FIPI_PART_6,
  ...FIPI_PART_7,
  ...FIPI_PART_8,
  ...FIPI_PART_9,
  ...FIPI_PART_10,
  ...FIPI_PART_11,
  ...FIPI_PART_12,
  ...FIPI_PART_13,
  ...FIPI_PART_14,
];
