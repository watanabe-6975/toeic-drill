/* 弱点集中コースの長文（オリジナル問題）。course: w3 = Part 6 時制・態・数、w4 = Part 7 2つの文書の突き合わせ。形式は reading_p6.js・reading_p7m.js と同じ */
window.READING = (window.READING || []).concat([
 {
  "type": "p6",
  "course": "w3",
  "genre": "メール",
  "title": "新製品の発表会",
  "text": "To: Sales Team\nFrom: Laura Bennett\nDate: May 6\nSubject: Launch event\n\nThank you all for your hard work on the new Vexa coffee maker. Its official launch event (1) ______ at the Grand Plaza Hotel next month, on June 4. About 200 guests, including several journalists, have been invited.\n\nThe invitations (2) ______ to our major clients last week, and many of them have already replied. (3) ______. Please check the attached guest list and let me know if anyone is missing.\n\nEach member of the sales team (4) ______ a specific role at the event. Your assignments will be announced at Friday's meeting.\n\nLaura Bennett\nMarketing Director",
  "qs": [
   [
    "(1)",
    [
     "will be held",
     "was held",
     "holds",
     "has been held"
    ],
    "Its official launch event (1) ______ at the Grand Plaza Hotel next month, on June 4.",
    "ルール：時を表す語を先に探し、物が主語なら【受動態】を疑う。next month, on June 4 はこれからの予定。発表会は『開かれる』側なので will be held。was held / has been held は過去・完了で、まだ起きていない催しに合わない。holds は【能動態】で目的語もない。",
    "tense/文脈の時制"
   ],
   [
    "(2)",
    [
     "were sent",
     "sent",
     "will be sent",
     "are sending"
    ],
    "The invitations (2) ______ to our major clients last week",
    "ルール：物が主語なら【受動態】。招待状は『送られる』側で、last week（先週）なので過去の受動態 were sent。sent / are sending は【能動態】で『招待状が送った』になる。will be sent は未来で、last week と合わない。",
    "tense/受動態"
   ],
   [
    "(3)",
    [
     "We expect to hear from the rest by the end of this week.",
     "The Grand Plaza Hotel was fully renovated two years ago.",
     "Our coffee maker sales rose sharply during the last quarter.",
     "Journalists will not be allowed to attend the event this year."
    ],
    "many of them have already replied.",
    "前の文は『多くの顧客がもう返事をした』、後ろは『名簿を確認して』。残りの顧客の返事を待っているという文がつながる。ホテルの改装や売上の話は流れから外れる。記者は前の段落で『招待した』とあるので、参加できないという文は矛盾する。",
    "rd/文挿入"
   ],
   [
    "(4)",
    [
     "will be given",
     "will give",
     "were given",
     "have been given"
    ],
    "Your assignments will be announced at Friday's meeting.",
    "ルール：【数の一致】・態・時の3つを順に確かめる。Each member は単数、メンバーは役割を『与えられる』側で、担当は金曜に発表される＝まだ先。未来の受動態 will be given が正解。will give は【能動態】。were given / have been given は、もう与えられたことになり、次の文と矛盾する。",
    "tense/文脈の時制"
   ]
  ],
  "ja": {
   "text": "宛先：営業チーム\n差出人：ローラ・ベネット\n日付：5月6日\n件名：発表会\n\n新しいベクサ・コーヒーメーカーのための皆さんの尽力に感謝します。公式の発表会は来月6月4日にグランド・プラザ・ホテルで開かれます。記者数名を含む約200人の来賓を招待しています。\n\n招待状は先週主要な顧客に送られ、多くの方からすでに返事をいただきました。残りの方からも今週末までに返事があると見込んでいます。添付の来賓名簿を確認し、漏れている人がいれば知らせてください。\n\n営業チームの各メンバーには、発表会で特定の役割が与えられます。担当は金曜日の会議で発表します。\n\nローラ・ベネット\nマーケティング部長",
   "qs": [
    [
     "(1) に入るもの",
     "will be held（開かれる）"
    ],
    [
     "(2) に入るもの",
     "were sent（送られた）"
    ],
    [
     "(3) に入る文",
     "残りの方からも今週末までに返事があると見込んでいます。"
    ],
    [
     "(4) に入るもの",
     "will be given（与えられる）"
    ]
   ]
  }
 },
 {
  "type": "p6",
  "course": "w3",
  "genre": "お知らせ",
  "title": "駐車場の舗装工事",
  "text": "Notice to All Tenants\n\nThe parking lot behind Carlton Tower (1) ______ next week. Work will begin on Monday, October 7, and is expected to take five days. During this period, tenants (2) ______ to park in the public garage on Elm Street.\n\nParking fees at the garage (3) ______ by the building management, so please keep your receipts and submit them to the front office. (4) ______.\n\nWe apologize for any inconvenience and appreciate your patience.\n\nCarlton Tower Management Office",
  "qs": [
   [
    "(1)",
    [
     "will be repaved",
     "was repaved",
     "is repaving",
     "repaved"
    ],
    "The parking lot behind Carlton Tower (1) ______ next week.",
    "ルール：物が主語なら【受動態】、時は文中の語で決める。駐車場は『舗装される』側で next week（来週）なので will be repaved。was repaved は過去。is repaving / repaved は【能動態】で、『駐車場が舗装する』になる。",
    "tense/受動態"
   ],
   [
    "(2)",
    [
     "will be asked",
     "asked",
     "are asking",
     "had asked"
    ],
    "During this period, tenants (2) ______ to park in the public garage on Elm Street.",
    "ルール：人が主語でも『〜される』側なら【受動態】。入居者は『頼まれる』側で、工事期間（来週）の話なので will be asked。asked / are asking / had asked は【能動態】で、入居者が誰かに頼む意味になる。had asked は【過去完了】で時も合わない。",
    "tense/文脈の時制"
   ],
   [
    "(3)",
    [
     "will be covered",
     "will cover",
     "was covered",
     "has covered"
    ],
    "Parking fees at the garage (3) ______ by the building management",
    "ルール：主語の数・態・時をそろえる。主語 Parking fees は複数、料金は管理会社に『負担される』側（後ろに by がある）、話は来週の工事中のこと。will be covered が正解。will cover / has covered は【能動態】。was covered は単数の主語に合う形で、時も過去。",
    "tense/数の一致"
   ],
   [
    "(4)",
    [
     "The lot is scheduled to reopen on Saturday, October 12.",
     "The lot was reopened to tenants last Saturday, October 5.",
     "Our office moved to the ground floor of the tower in 2021.",
     "New tenants must sign their leases in person at our office."
    ],
    "Work will begin on Monday, October 7, and is expected to take five days.",
    "工事は10月7日（月）から5日間なので、終わるのは11日（金）。12日（土）に再開予定という文が自然につながる。was reopened ... last Saturday は過去形で、これから始まる工事と矛盾する（時制の引っかけ）。事務所の移転や賃貸契約の話は駐車場の案内と関係がない。",
    "rd/文挿入"
   ]
  ],
  "ja": {
   "text": "入居者の皆様へのお知らせ\n\nカールトン・タワー裏の駐車場は来週舗装工事が行われます。工事は10月7日（月）に始まり、5日間かかる見込みです。この期間中、入居者の皆様にはエルム通りの公営駐車場に停めていただくようお願いします。\n\n公営駐車場の料金はビル管理会社が負担しますので、領収書を保管し、管理事務所に提出してください。駐車場は10月12日（土）に再開する予定です。\n\nご不便をおかけしますことをお詫びし、ご理解に感謝します。\n\nカールトン・タワー管理事務所",
   "qs": [
    [
     "(1) に入るもの",
     "will be repaved（舗装される）"
    ],
    [
     "(2) に入るもの",
     "will be asked（頼まれる）"
    ],
    [
     "(3) に入るもの",
     "will be covered（負担される）"
    ],
    [
     "(4) に入る文",
     "駐車場は10月12日（土）に再開する予定です。"
    ]
   ]
  }
 },
 {
  "type": "p7",
  "course": "w4",
  "genre": "広告・メール",
  "title": "プリンターのレンタル",
  "docs": [
   [
    "広告",
    "Printwell Office Solutions\n\nRent a high-speed color printer for your office!\n\nPlan | Monthly fee | Pages included\nBasic | $45 | 1,000\nStandard | $70 | 3,000\nPremium | $110 | 8,000\n\nExtra pages are charged at 3 cents each. All plans include free delivery and installation. Repairs are free during the first year of a contract. Customers who sign a two-year contract receive their first month free."
   ],
   [
    "メール",
    "From: Daniel Wu\nTo: sales@printwell.com\nDate: September 2\nSubject: Printer rental\n\nHello,\n\nOur office of 15 people prints about 2,500 pages a month. Our current printer is old and breaks down often, and the repair costs have become a burden. I would like to rent one of your printers, and I am ready to commit for two years.\n\nCould someone visit our office next week to check where the printer should be placed? We are free any afternoon except Thursday.\n\nBest regards,\nDaniel Wu\nOffice Manager, Kenton Legal Services"
   ]
  ],
  "qs": [
   [
    "Why did Mr. Wu write the e-mail?",
    [
     "To arrange a printer rental",
     "To report a problem with a Printwell machine",
     "To ask how much a repair would cost",
     "To order paper for a printer"
    ],
    "I would like to rent one of your printers",
    "ルール：本文と同じ単語の選択肢ほど疑う。rent one of your printers を arrange a printer rental と言い換えたものが正解。repair や printer は本文にあるが、よく壊れるのは今使っている古い機械で、Printwell の機械だとは書かれていない。修理代を尋ねたり、用紙を注文したりもしていない。",
    "rd/目的"
   ],
   [
    "Which plan will Mr. Wu most likely choose?",
    [
     "The Standard plan",
     "The Basic plan",
     "The Premium plan",
     "A plan for 15 people"
    ],
    [
     "Our office of 15 people prints about 2,500 pages a month.",
     "Standard | $70 | 3,000"
    ],
    "ルール：数字はもう1つの文書と突き合わせる。月2,500枚なので、3,000枚まで含む Standard（月70ドル）で足りる。Basic は1,000枚までで、超えた1,500枚に1枚3セントかかり合計90ドルになるので割高。Premium は8,000枚で多すぎる。15人は社員の数で、人数で分けたプランはない。",
    "rd/照合"
   ],
   [
    "What will Kenton Legal Services most likely receive?",
    [
     "One month without a rental fee",
     "A lower price for extra pages",
     "A free repair for its old printer",
     "Two years of free deliveries"
    ],
    [
     "I am ready to commit for two years",
     "Customers who sign a two-year contract receive their first month free."
    ],
    "ルール：条件（もし〜なら）と、その条件に当てはまる人を別の文書から探す。広告に『2年契約なら最初の1か月無料』、メールに『2年契約するつもり』とあるので、1か月分の料金がかからない。two years や free や repair は本文の単語をそのまま使った引っかけで、追加ページの割引や古い機械の無料修理は書かれていない。",
    "rd/照合"
   ],
   [
    "What problem does Mr. Wu mention?",
    [
     "Fixing the current machine has become expensive.",
     "The office has run out of printing paper.",
     "The current printer cannot print in color.",
     "Some employees work only on Thursdays."
    ],
    "the repair costs have become a burden",
    "ルール：正解は言い換えで書かれる。the repair costs have become a burden（修理代が負担になっている）を Fixing the current machine has become expensive と言い換えている。紙切れやカラー印刷の話はない。Thursday は訪問できない日として出てくるだけで、社員の勤務日の話ではない。",
    "rd/詳細"
   ],
   [
    "When can a Printwell employee visit Mr. Wu's office?",
    [
     "On Tuesday afternoon",
     "On Thursday afternoon",
     "On Thursday morning",
     "On the morning of September 2"
    ],
    "We are free any afternoon except Thursday.",
    "ルール：except（〜を除いて）や not のような打ち消しの語を見落とさない。『木曜以外の午後なら空いている』ので、火曜の午後が当てはまる。Thursday afternoon はちょうど除かれた日。午前は空いているとは書かれていない。9月2日はメールの日付。",
    "rd/詳細"
   ]
  ],
  "ja": {
   "docs": [
    "プリントウェル・オフィス・ソリューションズ\n\n高速カラープリンターをオフィスにレンタルしませんか！\n\nプラン｜月額料金｜含まれる枚数\nベーシック｜45ドル｜1,000枚\nスタンダード｜70ドル｜3,000枚\nプレミアム｜110ドル｜8,000枚\n\n超えた分は1枚3セントです。どのプランも配送と設置は無料です。契約の最初の1年間は修理が無料です。2年契約をされたお客様は、最初の1か月が無料になります。",
    "差出人：ダニエル・ウー\n宛先：sales@printwell.com\n日付：9月2日\n件名：プリンターのレンタル\n\nこんにちは。\n\n当事務所は15人で、月に約2,500枚印刷します。今のプリンターは古くてよく故障し、修理代が負担になっています。御社のプリンターを1台レンタルしたく、2年間契約するつもりです。\n\nプリンターを置く場所を確認しに、来週どなたか事務所に来ていただけますか。木曜日以外の午後ならいつでも空いています。\n\nよろしくお願いします。\nダニエル・ウー\nケントン法律事務所 総務担当"
   ],
   "qs": [
    [
     "ウーさんはなぜメールを書いたのか。",
     "プリンターのレンタルを手配するため"
    ],
    [
     "ウーさんはどのプランを選ぶ可能性が高いか。",
     "スタンダード・プラン"
    ],
    [
     "ケントン法律事務所は何を受けられる可能性が高いか。",
     "レンタル料のかからない1か月"
    ],
    [
     "ウーさんはどんな問題を挙げているか。",
     "今の機械の修理にお金がかかるようになった。"
    ],
    [
     "プリントウェルの社員はいつウーさんの事務所を訪ねられるか。",
     "火曜日の午後"
    ]
   ]
  }
 },
 {
  "type": "p7",
  "course": "w4",
  "genre": "案内・メール",
  "title": "ビジネスセミナーの申し込み",
  "docs": [
   [
    "案内",
    "Riverside Business Forum: Spring Seminar Series\n\nAll seminars take place at the Riverside Library, Room 3, from 6:30 to 8:00 P.M.\n\nDate | Topic | Speaker\nApril 8 | Writing Effective Business E-mails | Mia Torres\nApril 15 | Managing Small Teams | Kevin Brandt\nApril 22 | Basics of Online Marketing | Aisha Nwosu\n\nEach seminar costs $25. Forum members attend at half price. Seats are limited to 40 people, so please register at least three days in advance. Recordings of the seminars are not available."
   ],
   [
    "メール",
    "From: Sophie Lam\nTo: info@riversideforum.org\nDate: April 10\nSubject: Seminar registration\n\nHello,\n\nI recently opened a small bakery, and I would like to attract more customers through social media. I became a forum member last month. Could you register me for the seminar that matches my goal? I will be traveling on April 15 and 16, but I am free the following week.\n\nAlso, a friend of mine who works at the library recommended the April 8 seminar, but I see that it has already taken place. Will a video of it be posted online?\n\nThank you,\nSophie Lam"
   ]
  ],
  "qs": [
   [
    "What is the purpose of the e-mail?",
    [
     "To sign up for an event",
     "To promote a newly opened bakery",
     "To apply for a job at a library",
     "To cancel a forum membership"
    ],
    "Could you register me for the seminar that matches my goal?",
    "ルール：本文と同じ単語の選択肢ほど疑う。register me for the seminar を sign up for an event と言い換えたものが正解。bakery や library は本文にあるが、パン屋の宣伝をしているのでも、図書館の仕事に応募しているのでもない。会員は先月なったばかりで、やめる話はない。",
    "rd/目的"
   ],
   [
    "Which seminar will Ms. Lam most likely attend?",
    [
     "Basics of Online Marketing",
     "Managing Small Teams",
     "Writing Effective Business E-mails",
     "Opening a Small Bakery"
    ],
    [
     "I would like to attract more customers through social media.",
     "April 22 | Basics of Online Marketing | Aisha Nwosu"
    ],
    "ルール：目的と予定の2つの条件で、もう1つの文書の表を絞り込む。目的は SNS で客を増やすことなので、オンライン・マーケティングの回。日付も4月22日で、旅行（15・16日）の翌週なので出られる。チームの管理は15日で旅行中。メールの書き方の回はもう終わった。パン屋の開業という回はない。",
    "rd/照合"
   ],
   [
    "How much will Ms. Lam most likely pay?",
    [
     "$12.50",
     "$25.00",
     "$50.00",
     "$40.00"
    ],
    [
     "I became a forum member last month.",
     "Forum members attend at half price."
    ],
    "ルール：料金は『誰なら割引か』を別の文書で確かめる。1回25ドルで、会員は半額。ラムさんは先月会員になったので12.50ドル。25ドルは割引を忘れた額、50ドルは2回分。40は席の数で、料金ではない。",
    "rd/照合"
   ],
   [
    "What is suggested about the April 8 seminar?",
    [
     "It cannot be watched later.",
     "It was led by a library employee.",
     "It was held in a different room.",
     "It was moved to April 22."
    ],
    [
     "Recordings of the seminars are not available.",
     "Will a video of it be posted online?"
    ],
    "ルール：質問と答えが別々の文書にあることがある。メールで『4月8日の回の動画は公開されるか』と尋ねているが、案内には『録画はない』とある。つまり後から見ることはできない。図書館で働いているのは友人で、講師ではない。部屋はすべて Room 3 で、日付の変更の話もない。",
    "rd/照合"
   ],
   [
    "In the e-mail, the word \"matches\" in paragraph 1 is closest in meaning to",
    [
     "suits",
     "lights",
     "competes with",
     "copies"
    ],
    "Could you register me for the seminar that matches my goal?",
    "ルール：同義語の問題は、辞書の意味ではなく文の中の意味で選ぶ。the seminar that matches my goal は『自分の目的に合うセミナー』なので suits（合う）。lights はマッチで火を付ける意味、competes with は試合（match）で競う意味からの引っかけ。copies は『同じものを作る』で合わない。",
    "rd/同義語"
   ]
  ],
  "ja": {
   "docs": [
    "リバーサイド・ビジネス・フォーラム：春のセミナー\n\nセミナーはすべてリバーサイド図書館の3号室で、午後6時30分から8時まで行います。\n\n日付｜テーマ｜講師\n4月8日｜伝わるビジネスメールの書き方｜ミア・トレス\n4月15日｜小さなチームの管理｜ケビン・ブラント\n4月22日｜オンライン・マーケティングの基本｜アイシャ・ヌウォス\n\n参加費は各回25ドルです。フォーラムの会員は半額で参加できます。席は40人までですので、3日前までに申し込んでください。セミナーの録画はありません。",
    "差出人：ソフィー・ラム\n宛先：info@riversideforum.org\n日付：4月10日\n件名：セミナーの申し込み\n\nこんにちは。\n\n最近小さなパン屋を開いたので、SNSを通じてもっとお客を集めたいと思っています。先月フォーラムの会員になりました。私の目的に合うセミナーに申し込んでいただけますか。4月15日と16日は旅行中ですが、その翌週は空いています。\n\nまた、図書館で働いている友人が4月8日のセミナーを勧めてくれたのですが、もう終わってしまったようです。その回の動画はネットに公開されますか。\n\nよろしくお願いします。\nソフィー・ラム"
   ],
   "qs": [
    [
     "メールの目的は何か。",
     "催しに申し込むこと"
    ],
    [
     "ラムさんはどのセミナーに出る可能性が高いか。",
     "オンライン・マーケティングの基本"
    ],
    [
     "ラムさんはいくら払う可能性が高いか。",
     "12.50ドル"
    ],
    [
     "4月8日のセミナーについて何が分かるか。",
     "後から見ることはできない。"
    ],
    [
     "メールの第1段落の matches に最も意味が近いのは",
     "suits（合う）"
    ]
   ]
  }
 },
 {
  "type": "p7",
  "course": "w4",
  "genre": "メール・メール",
  "title": "ホテルの予約の変更",
  "docs": [
   [
    "メール",
    "From: Harbor View Hotel\nTo: Kenji Mori\nDate: November 3\nSubject: Reservation confirmation\n\nDear Mr. Mori,\n\nThank you for choosing Harbor View Hotel. This e-mail confirms your reservation of one standard room for three nights, from November 20 to November 23. Breakfast is included in your rate. Check-in begins at 3:00 P.M., and check-out is at 11:00 A.M. Free airport shuttles leave the hotel every 30 minutes.\n\nIf you need to change your reservation, please do so at least 48 hours before your arrival date to avoid a fee.\n\nHarbor View Hotel Reservations"
   ],
   [
    "メール",
    "From: Kenji Mori\nTo: Harbor View Hotel\nDate: November 19\nSubject: Re: Reservation confirmation\n\nHello,\n\nMy meeting with a client has been moved up by one day, so I would like to arrive tonight instead of tomorrow. I understand that this may be difficult at such short notice. If no standard room is available tonight, a larger room would also be acceptable. My flight lands at 9:00 P.M.\n\nKenji Mori"
   ]
  ],
  "qs": [
   [
    "Why is Mr. Mori traveling?",
    [
     "To attend a business appointment",
     "To visit a friend who works at a hotel",
     "To take part in a flight training course",
     "To give a talk at an airport conference"
    ],
    "My meeting with a client has been moved up by one day",
    "ルール：本文と同じ単語の選択肢ほど疑う。meeting with a client（顧客との打ち合わせ）を business appointment と言い換えたものが正解。hotel・flight・airport は本文にある単語だが、友人を訪ねる、飛行訓練、空港での講演という話はどこにもない。",
    "rd/詳細"
   ],
   [
    "What is indicated about Mr. Mori's request?",
    [
     "It will probably result in an extra charge.",
     "It was sent 48 hours before his arrival.",
     "It asks for breakfast to be added to his rate.",
     "It was written by his client on his behalf."
    ],
    [
     "Date: November 19",
     "please do so at least 48 hours before your arrival date to avoid a fee."
    ],
    "ルール：日付は両方の文書で計算する。変更は到着の48時間前までなら無料。森さんのメールは11月19日で、到着を『今夜』に早めたいと書いている。48時間前を過ぎているので、料金がかかる可能性が高い。48 hours は本文の数字をそのまま使った引っかけ。朝食はもともと料金に含まれている。メールを書いたのは本人。",
    "rd/照合"
   ],
   [
    "What does Mr. Mori say he would accept?",
    [
     "A room of a different type",
     "A later check-out time",
     "A standard room without breakfast",
     "A ride on the airport shuttle"
    ],
    "a larger room would also be acceptable",
    "ルール：正解は言い換えで書かれる。a larger room would also be acceptable（もっと広い部屋でもよい）を A room of a different type と言い換えている。standard と breakfast は本文にある単語を使った引っかけで、朝食なしでよいとは書いていない。チェックアウトの延長やシャトルについては何も頼んでいない。",
    "rd/詳細"
   ],
   [
    "What is true about the original reservation?",
    [
     "It included a morning meal.",
     "It began on November 19.",
     "It was for a larger room.",
     "It was booked for two guests."
    ],
    "Breakfast is included in your rate.",
    "ルール：『最初の予約』と『変更の希望』を混ぜない。最初の予約は朝食付き（Breakfast を a morning meal と言い換え）。11月19日は変更後に希望した日で、最初は20日から。広い部屋も変更の希望の中の話。2人分という記述はない。",
    "rd/詳細"
   ],
   [
    "According to the first e-mail, how often do shuttles leave the hotel?",
    [
     "Twice an hour",
     "Once every three hours",
     "Only in the morning",
     "Once every 48 hours"
    ],
    "Free airport shuttles leave the hotel every 30 minutes.",
    "ルール：数字は単位ごと言い換えられる。every 30 minutes（30分ごと）は Twice an hour（1時間に2回）。three は3泊、48 は変更期限の数字で、本文の別の場所の数字を使った引っかけ。朝だけという記述もない。",
    "rd/詳細"
   ]
  ],
  "ja": {
   "docs": [
    "差出人：ハーバー・ビュー・ホテル\n宛先：森健二\n日付：11月3日\n件名：ご予約の確認\n\n森様\n\nハーバー・ビュー・ホテルをお選びいただきありがとうございます。このメールで、11月20日から23日までの3泊、スタンダードルーム1室のご予約を確認いたします。料金には朝食が含まれます。チェックインは午後3時から、チェックアウトは午前11時です。空港への無料シャトルは30分ごとにホテルを出発します。\n\nご予約の変更は、料金がかからないよう、ご到着日の48時間前までにお願いいたします。\n\nハーバー・ビュー・ホテル予約係",
    "差出人：森健二\n宛先：ハーバー・ビュー・ホテル\n日付：11月19日\n件名：Re: ご予約の確認\n\nこんにちは。\n\n顧客との打ち合わせが1日早まったので、明日ではなく今夜到着したいと思います。急なお願いなので難しいかもしれないことは承知しています。今夜スタンダードルームが空いていなければ、もっと広い部屋でも構いません。私の便は午後9時に着きます。\n\n森健二"
   ],
   "qs": [
    [
     "森さんはなぜ旅行しているのか。",
     "仕事の約束に出るため"
    ],
    [
     "森さんの依頼について何が示されているか。",
     "追加料金がかかる可能性が高い。"
    ],
    [
     "森さんは何なら受け入れると言っているか。",
     "別の種類の部屋"
    ],
    [
     "最初の予約について正しいものはどれか。",
     "朝食が付いていた。"
    ],
    [
     "最初のメールによると、シャトルはどのくらいの間隔でホテルを出るか。",
     "1時間に2回"
    ]
   ]
  }
 }
]);
