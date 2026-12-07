/* Part 7 複数の文書（2つ・3つ）。docs: [[文書の種類, 本文], …]。qs: [設問, [正解, 誤り, 誤り, 誤り], 根拠（どれかの文書にそのまま含まれる文字列。照らし合わせる設問は文字列のリスト）, 解説, 項目タグ]。ja: {docs: [文書ごとの訳], qs: [[設問の訳, 正解の訳]]} */
window.READING = (window.READING || []).concat([
{
 "type": "p7",
 "genre": "ウェブページ・メール",
 "title": "研修会場の予約",
 "docs": [
  ["ウェブページ", "Lakeview Conference Center: Meeting Rooms\n\nRoom | Capacity | Half day | Full day\nBirch Room | 12 people | $180 | $300\nCedar Room | 30 people | $350 | $600\nMaple Hall | 80 people | $700 | $1,200\n\nAll rooms include a projector and free Wi-Fi. Catering is available for groups of 20 or more. Bookings made at least 30 days in advance receive a 10 percent discount. Cancellations must be made at least seven days before the event for a full refund."],
  ["メール", "From: Grace Okafor\nTo: bookings@lakeviewcc.com\nDate: March 3\nSubject: Room reservation for April 15\n\nHello,\n\nI would like to reserve a room for a full-day sales training session on April 15. We expect 25 employees to attend. Our budget is limited, so we would prefer the least expensive room that fits our group. We would also like lunch to be served at noon.\n\nOne of our presenters will be showing videos, so please confirm that the room has a projector. Could you also send me a map showing where visitors can park?\n\nThank you,\nGrace Okafor\nBrightline Media"]
 ],
 "qs": [
  ["What is the purpose of the e-mail?", ["To book a space for an event", "To cancel a reservation", "To ask about job openings", "To complain about a service"], "I would like to reserve a room for a full-day sales training session on April 15.", "メールの最初で『4月15日の研修のために部屋を予約したい』と書いている。reserve a room を book a space と言い換えた選択肢が正解。キャンセルの話ではない（キャンセルの決まりはウェブページにあるだけ）。求人や苦情の話も出てこない。", "rd/目的"],
  ["Which room will Ms. Okafor most likely reserve?", ["The Cedar Room", "The Birch Room", "Maple Hall", "Conference Room B"], ["We expect 25 employees to attend.", "Our budget is limited, so we would prefer the least expensive room that fits our group.", "Cedar Room | 30 people | $350 | $600"], "2つの文書を照らし合わせる問題。メールでは参加者が25人で『人数が入るいちばん安い部屋がよい』と書いている。表を見ると、Birch Room は12人までで入らない。25人が入るのは Cedar Room（30人）と Maple Hall（80人）で、安いのは Cedar Room。Conference Room B はこの文書に出てこない。", "rd/照合"],
  ["How much will Brightline Media most likely pay for the room?", ["$540", "$600", "$315", "$350"], ["Date: March 3", "Cedar Room | 30 people | $350 | $600", "Bookings made at least 30 days in advance receive a 10 percent discount."], "部屋は Cedar Room、研修は1日なので基本料金は $600。メールは3月3日に送られ、研修は4月15日なので30日以上前の予約になり、10%引きになる。$600 の10%引きで $540。$600 は割引を忘れた額。$350 は半日の料金で、$315 はその10%引き。", "rd/照合"],
  ["What is indicated about the training session?", ["Lunch can be provided for the participants.", "It will last half a day.", "It will be held outdoors.", "It is open to members of the public as well as staff."], ["Catering is available for groups of 20 or more.", "We would also like lunch to be served at noon."], "ウェブページに『20人以上なら食事の手配ができる』とあり、研修は25人なので昼食を頼める。研修は full-day（1日）で、half a day ではない。屋外や一般公開の話は出てこない。", "rd/照合"],
  ["What does Ms. Okafor ask the conference center to send?", ["Directions to a parking area", "A list of presenters", "A refund for a previous booking", "Information about extra projectors"], "Could you also send me a map showing where visitors can park?", "メールの最後で『駐車できる場所の地図を送ってほしい』と頼んでいる。a map showing where visitors can park を Directions to a parking area と言い換えている。プロジェクターについては『あるか確認してほしい』と頼んだだけで、追加の情報を求めてはいない。発表者の一覧や返金の話はない。", "rd/詳細"]
 ],
 "ja": {
  "docs": [
   "レイクビュー会議センター：会議室\n\n部屋｜定員｜半日｜1日\nバーチ・ルーム｜12人｜180ドル｜300ドル\nシダー・ルーム｜30人｜350ドル｜600ドル\nメイプル・ホール｜80人｜700ドル｜1,200ドル\n\nどの部屋にもプロジェクターと無料Wi-Fiが付いています。20人以上の団体は、食事の手配ができます。30日以上前のご予約は10%引きになります。全額の返金には、催しの7日前までにキャンセルしてください。",
   "差出人：グレース・オカフォー\n宛先：bookings@lakeviewcc.com\n日付：3月3日\n件名：4月15日の部屋の予約\n\nこんにちは。\n\n4月15日の1日がかりの営業研修のために、部屋を予約したいと思います。社員25人が参加する予定です。予算が限られているので、人数が入るいちばん安い部屋を希望します。正午に昼食も出していただきたいです。\n\n発表者の1人が動画を見せるので、部屋にプロジェクターがあるか確認してください。また、来訪者が車を停められる場所の地図も送っていただけますか？\n\nよろしくお願いします。\nグレース・オカフォー\nブライトライン・メディア"
  ],
  "qs": [
   ["メールの目的は何か。", "催しのための場所を予約すること"],
   ["オカフォーさんはどの部屋を予約する可能性が高いか。", "シダー・ルーム"],
   ["ブライトライン・メディアは部屋代にいくら払う可能性が高いか。", "540ドル"],
   ["研修について何が示されているか。", "参加者に昼食を出せる。"],
   ["オカフォーさんは会議センターに何を送るよう頼んでいるか。", "駐車場への道案内"]
  ]
 }
},
{
 "type": "p7",
 "genre": "告知・メール",
 "title": "健康週間の申し込み",
 "docs": [
  ["告知", "Hartwell Insurance: Wellness Week (May 12 to 16)\n\nMonday: Healthy cooking demonstration, cafeteria, 12:00 to 1:00 P.M.\nTuesday: Free blood pressure checks, Room 210, 9:00 A.M. to 3:00 P.M.\nWednesday: Lunchtime yoga class, rooftop garden, 12:15 to 1:00 P.M.\nThursday: Talk on managing stress, auditorium, 4:00 to 5:00 P.M.\nFriday: Walking challenge awards, main lobby, 3:30 P.M.\n\nAll activities are free. Space in the yoga class is limited to 25 people, so please sign up with Lena Fischer in Human Resources by May 8. If it rains, the yoga class will be moved to Conference Room B."],
  ["メール", "To: Lena Fischer\nFrom: Daniel Cho\nDate: May 6\nSubject: Wellness Week\n\nHi Lena,\n\nI'd like to sign up for the yoga class. I've never tried yoga before, so I hope that's not a problem. Should I bring my own mat, or will mats be provided?\n\nAlso, I'm very interested in the talk on stress, but I have a client meeting across town that afternoon until 4:30. Will a recording of the talk be available afterward?\n\nThanks,\nDaniel"]
 ],
 "qs": [
  ["What is the purpose of the notice?", ["To describe a series of activities for employees", "To announce the opening of a new gym", "To ask staff to lead a class", "To explain a change to the company's health insurance plans"], "Hartwell Insurance: Wellness Week (May 12 to 16)", "告知は『健康週間』の月曜から金曜までの催しを一覧にしたもの。a series of activities（一連の催し）が正解。ジムの開業、講師の募集、保険プランの変更の話は出てこない。会社名に Insurance が入っているのにつられないこと。", "rd/目的"],
  ["According to the notice, what will happen if the weather is bad?", ["An activity will be held indoors.", "An event will be canceled.", "The awards will be given on Monday.", "The cafeteria will close early."], "If it rains, the yoga class will be moved to Conference Room B.", "『雨ならヨガは会議室Bに移る』とある。屋上から会議室へ移るので held indoors（屋内で行う）が正解。中止になるとは書かれていない。表彰は金曜、食堂の閉店の話はない。", "rd/詳細"],
  ["On what day does Mr. Cho have a client meeting?", ["Thursday", "Monday", "Wednesday", "Friday"], ["I'm very interested in the talk on stress, but I have a client meeting across town that afternoon until 4:30.", "Thursday: Talk on managing stress, auditorium, 4:00 to 5:00 P.M."], "照らし合わせる問題。メールでは『ストレスの講演の日の午後に顧客との会議がある』と書いている。告知を見ると、ストレスの講演は木曜日。メールに曜日は出てこないので、2つの文書を合わせて答える。", "rd/照合"],
  ["What does Mr. Cho ask about?", ["Whether equipment will be supplied", "Where the yoga class will be held", "How much the activities cost", "Who will give the talk"], "Should I bring my own mat, or will mats be provided?", "『マットは自分で持っていくのか、用意されるのか』と尋ねている。mats を equipment（用具）と言い換えている。場所と費用は告知に書いてあり、尋ねていない。講演者の名前も尋ねていない。", "rd/詳細"],
  ["What is suggested about Mr. Cho's request to join the yoga class?", ["It was made before the sign-up deadline.", "It was sent to the wrong department.", "It came too late to be accepted.", "It included a request for a private lesson."], ["please sign up with Lena Fischer in Human Resources by May 8", "Date: May 6"], "告知では『5月8日までに人事部のフィッシャーさんに申し込む』とある。メールは5月6日にフィッシャーさん宛てに送られているので、締め切り前で、宛先も正しい。too late や wrong department は逆。個人レッスンは頼んでいない。", "rd/照合"]
 ],
 "ja": {
  "docs": [
   "ハートウェル保険：健康週間（5月12日〜16日）\n\n月曜：健康的な料理の実演、社員食堂、午後12時〜1時\n火曜：無料の血圧測定、210号室、午前9時〜午後3時\n水曜：昼休みのヨガ教室、屋上庭園、午後12時15分〜1時\n木曜：ストレスへの対処についての講演、講堂、午後4時〜5時\n金曜：ウォーキング・チャレンジの表彰、正面ロビー、午後3時30分\n\nすべての催しは無料です。ヨガ教室は25人までなので、5月8日までに人事部のレナ・フィッシャーに申し込んでください。雨の場合、ヨガ教室は会議室Bに移ります。",
   "宛先：レナ・フィッシャー\n差出人：ダニエル・チョ\n日付：5月6日\n件名：健康週間\n\nレナさん\n\nヨガ教室に申し込みたいです。ヨガは一度もやったことがないのですが、問題ないとよいのですが。マットは自分で持っていくべきですか、それとも用意されますか？\n\nそれから、ストレスについての講演にとても興味があるのですが、その日の午後は4時30分まで町の反対側で顧客との会議があります。あとで講演の録画を見られますか？\n\nよろしく。\nダニエル"
  ],
  "qs": [
   ["告知の目的は何か。", "社員向けの一連の催しを説明すること"],
   ["告知によると、天気が悪いと何が起きるか。", "催しが屋内で行われる。"],
   ["チョさんは何曜日に顧客との会議があるか。", "木曜日"],
   ["チョさんは何について尋ねているか。", "用具が用意されるかどうか"],
   ["ヨガ教室に参加したいというチョさんの申し込みについて何がわかるか。", "申し込みの締め切り前に出された。"]
  ]
 }
},
{
 "type": "p7",
 "genre": "求人広告・メール・メール",
 "title": "イベント担当者の採用",
 "docs": [
  ["求人広告", "Position Available: Event Coordinator\n\nRiverside Hotel Group is looking for an event coordinator to plan conferences and weddings at our downtown hotel. Responsibilities include meeting with clients, preparing budgets, and managing a team of six staff members.\n\nRequirements:\n- At least three years of experience in event planning\n- Excellent communication skills\n- Ability to work some evenings and weekends\nKnowledge of Spanish is a plus.\n\nTo apply, send a résumé and cover letter to hr@riversidehotels.com by June 20."],
  ["メール", "To: hr@riversidehotels.com\nFrom: Priya Nair\nDate: June 14\nSubject: Event coordinator position\n\nDear Hiring Manager,\n\nI am writing to apply for the event coordinator position advertised on your Web site. For the past five years, I have organized corporate conferences for Atlas Travel, where I currently lead a team of four. I grew up in Madrid, so I speak Spanish fluently.\n\nI am available to work flexible hours, including weekends. My résumé is attached.\n\nSincerely,\nPriya Nair"],
  ["メール", "To: Priya Nair\nFrom: Tomas Weber, Riverside Hotel Group\nDate: June 24\nSubject: Interview\n\nDear Ms. Nair,\n\nThank you for your application. We would like to invite you to an interview on July 2 at 10:00 A.M. at our downtown hotel. You will meet with me and with Carla Diaz, our sales director. The interview will last about an hour, and part of it will be conducted in Spanish, as many of our wedding clients come from Latin America.\n\nPlease reply by June 27 to confirm that this time works for you.\n\nBest regards,\nTomas Weber\nHuman Resources Manager"]
 ],
 "qs": [
  ["What is NOT mentioned as a responsibility of the position?", ["Hiring new employees", "Meeting with clients", "Preparing budgets", "Managing a team"], "Responsibilities include meeting with clients, preparing budgets, and managing a team of six staff members.", "NOT問題は、書かれているものを1つずつ消していく。仕事内容は『顧客との打ち合わせ』『予算づくり』『6人のチームの管理』の3つ。新しい社員を採用する（Hiring new employees）は書かれていない。", "rd/NOT問題"],
  ["How does Ms. Nair meet one of the requirements for the position?", ["She has more than three years of relevant experience.", "She has worked at a hotel in Madrid.", "She has managed a team of six people.", "She has a university degree in communication and marketing."], ["At least three years of experience in event planning", "For the past five years, I have organized corporate conferences for Atlas Travel"], "照らし合わせる問題。広告の条件は『イベント企画の経験3年以上』。ナイルさんは『5年間、会議を企画してきた』ので条件を満たす。Madrid は育った場所で、ホテルで働いたとは書いていない。率いているのは4人のチームで、6人は求人のチームの人数。学位の話はない。", "rd/照合"],
  ["What is indicated about Ms. Nair?", ["She currently supervises other employees.", "She works for a hotel group.", "She now lives in Madrid.", "She applied for the position after the deadline."], "where I currently lead a team of four", "『今、4人のチームを率いている』とあるので、ほかの社員を監督している。勤め先は旅行会社の Atlas Travel で、ホテルではない。Madrid は育った場所。応募は6月14日で、締め切りの6月20日より前。", "rd/詳細"],
  ["What is suggested about Ms. Nair's Spanish skills?", ["They will be checked during her interview.", "She learned Spanish at Atlas Travel.", "They are required for the position.", "She plans to take a Spanish course."], ["I grew up in Madrid, so I speak Spanish fluently.", "part of it will be conducted in Spanish"], "照らし合わせる問題。ナイルさんは『スペイン語を流暢に話せる』と書き、面接の案内には『面接の一部はスペイン語で行う』とある。つまり面接でスペイン語の力が確かめられる。広告ではスペイン語は a plus（あれば有利）で、required（必須）ではない。この言い換えのひっかけに注意。", "rd/照合"],
  ["What is Ms. Nair asked to do?", ["Confirm that she can attend at a certain time", "Send another copy of her résumé and her references", "Meet Ms. Diaz on June 27", "Call the hotel by June 20"], "Please reply by June 27 to confirm that this time works for you.", "面接の案内の最後で『6月27日までに、この時間で大丈夫か返信してほしい』と頼んでいる。履歴書の再送は頼まれていない。ディアスさんと会うのは7月2日の面接で、6月27日は返信の締め切り。6月20日は応募の締め切り。", "rd/詳細"]
 ],
 "ja": {
  "docs": [
   "募集：イベント担当者\n\nリバーサイド・ホテル・グループは、中心街のホテルで会議や結婚式を企画するイベント担当者を募集しています。仕事内容は、顧客との打ち合わせ、予算の作成、6人のスタッフのチームの管理です。\n\n条件：\n・イベント企画の経験3年以上\n・すぐれたコミュニケーション能力\n・ときどき夜間や週末に働けること\nスペイン語ができれば有利です。\n\n応募するには、6月20日までに履歴書と添え状を hr@riversidehotels.com に送ってください。",
   "宛先：hr@riversidehotels.com\n差出人：プリヤ・ナイル\n日付：6月14日\n件名：イベント担当者の職\n\n採用ご担当者様\n\n貴社のウェブサイトに掲載されたイベント担当者の職に応募いたします。私はこの5年間、アトラス・トラベルで企業の会議を企画してきました。今はそこで4人のチームを率いています。マドリードで育ったので、スペイン語を流暢に話せます。\n\n週末を含め、柔軟な時間に働けます。履歴書を添付します。\n\nよろしくお願いいたします。\nプリヤ・ナイル",
   "宛先：プリヤ・ナイル\n差出人：トマス・ウェーバー（リバーサイド・ホテル・グループ）\n日付：6月24日\n件名：面接\n\nナイル様\n\nご応募ありがとうございます。7月2日午前10時に、中心街のホテルでの面接にお越しいただきたいと思います。私と、営業部長のカーラ・ディアスがお会いします。面接は1時間ほどで、結婚式のお客様の多くが中南米から来られるため、一部はスペイン語で行います。\n\nこの時間でご都合がよいか、6月27日までにご返信ください。\n\nよろしくお願いいたします。\nトマス・ウェーバー\n人事部長"
  ],
  "qs": [
   ["この職の仕事として述べられていないものはどれか。", "新しい社員を採用すること"],
   ["ナイルさんは、この職の条件の1つをどのように満たしているか。", "関連する経験が3年以上ある。"],
   ["ナイルさんについて何が示されているか。", "今、ほかの社員を監督している。"],
   ["ナイルさんのスペイン語の力について何がわかるか。", "面接で確かめられる。"],
   ["ナイルさんは何をするよう頼まれているか。", "決められた時間に来られるか確認すること"]
  ]
 }
},
{
 "type": "p7",
 "genre": "注文確認・メール・メール",
 "title": "事務用品の注文と不足",
 "docs": [
  ["注文確認", "Greenleaf Office Supply: Order Confirmation\nOrder number: 58213\nOrder date: October 3\nCustomer: Marcus Lee, Pinewood Dental Clinic\n\nItem | Quantity | Price\nPrinter paper (box of 10 packs) | 4 | $120.00\nBlack ink cartridges | 6 | $90.00\nDesk organizers | 2 | $36.00\nStandard shipping (5 to 7 business days) | | $0.00\nTotal | | $246.00\n\nOrders over $200 qualify for free standard shipping."],
  ["メール", "From: Greenleaf Office Supply\nTo: Marcus Lee\nDate: October 5\nSubject: Your order has shipped\n\nDear Mr. Lee,\n\nPart of your order 58213 has shipped. The printer paper and ink cartridges are on their way and should arrive by October 12. Unfortunately, the desk organizers are currently out of stock. They will be sent separately as soon as they arrive at our warehouse, which we expect to be around October 20. You will not be charged any additional shipping fee for the second delivery.\n\nWe apologize for the inconvenience."],
  ["メール", "From: Marcus Lee\nTo: customerservice@greenleafsupply.com\nDate: October 13\nSubject: Order 58213\n\nHello,\n\nI received a box from you yesterday. However, it contained only four ink cartridges instead of the number I ordered. The printer paper was all there.\n\nWe use a lot of ink at our clinic, so please send the missing cartridges together with the rest of my order. Alternatively, if that would cause a delay, you may refund the cost of the missing items.\n\nRegards,\nMarcus Lee"]
 ],
 "qs": [
  ["Why was Mr. Lee not charged for shipping?", ["His order was over a certain amount.", "He picked up the items himself.", "He used a discount code.", "His first order was delayed."], ["Orders over $200 qualify for free standard shipping.", "Total | | $246.00"], "注文確認の最後に『200ドルを超える注文は通常配送が無料』とあり、合計は246ドル。だから送料が0ドルになっている。自分で受け取った、割引コードを使った、という話はない。2回目の配送が無料なのは在庫切れのためで、最初の送料が無料の理由ではない。", "rd/詳細"],
  ["What is indicated about the desk organizers?", ["They were not available when the order shipped.", "They were damaged during delivery.", "They cost more than the printer paper in the order.", "They were removed from the order."], "Unfortunately, the desk organizers are currently out of stock.", "発送のお知らせに『デスク整理用品は今、在庫切れ』とある。not available と言い換えた選択肢が正解。壊れたとは書いていない。値段は36ドルで、紙の120ドルより安い。注文から外されたのではなく、あとで別に送られる。", "rd/詳細"],
  ["When did Mr. Lee most likely receive the first package?", ["On October 12", "On October 5", "On October 13", "On October 20"], ["should arrive by October 12", "Date: October 13", "I received a box from you yesterday."], "照らし合わせる問題。リーさんのメールは10月13日付けで『昨日、箱を受け取った』と書いているので、受け取ったのは10月12日。発送のお知らせの『10月12日までに届く』とも合う。10月5日は発送の日、10月20日は整理用品が倉庫に届く見込みの日。", "rd/照合"],
  ["How many ink cartridges are missing from Mr. Lee's order?", ["Two", "Four", "Six", "Ten"], ["Black ink cartridges | 6 | $90.00", "it contained only four ink cartridges instead of the number I ordered"], "照らし合わせる問題。注文確認ではインクを6個注文している。リーさんのメールでは4個しか入っていなかったので、足りないのは2個。Four は届いた数、Six は注文した数。Ten は紙の1箱の中のパック数で、関係ない。", "rd/照合"],
  ["What does Mr. Lee request?", ["That the missing items be shipped with the desk organizers", "That his whole order be canceled", "That the printer paper be replaced", "That he receive a discount on his next order to make up for the delay"], ["They will be sent separately as soon as they arrive at our warehouse", "please send the missing cartridges together with the rest of my order"], "照らし合わせる問題。リーさんは『足りないインクを、残りの注文と一緒に送ってほしい』と頼んでいる。残りの注文とは、発送のお知らせで『あとで別に送る』とされたデスク整理用品のこと。紙は全部届いていて、取り替えは頼んでいない。返金は遅れる場合の代わりの案で、次回の割引ではない。", "rd/照合"]
 ],
 "ja": {
  "docs": [
   "グリーンリーフ事務用品：注文確認\n注文番号：58213\n注文日：10月3日\nお客様：マーカス・リー（パインウッド歯科医院）\n\n品目｜数量｜価格\nコピー用紙（10パック入りの箱）｜4｜120.00ドル\n黒インクカートリッジ｜6｜90.00ドル\nデスク整理用品｜2｜36.00ドル\n通常配送（5〜7営業日）｜｜0.00ドル\n合計｜｜246.00ドル\n\n200ドルを超えるご注文は、通常配送が無料になります。",
   "差出人：グリーンリーフ事務用品\n宛先：マーカス・リー\n日付：10月5日\n件名：ご注文の品を発送しました\n\nリー様\n\nご注文58213の一部を発送しました。コピー用紙とインクカートリッジは配送中で、10月12日までに届く予定です。あいにく、デスク整理用品は現在在庫切れです。倉庫に入りしだい別に発送します。入荷は10月20日ごろの見込みです。2回目の配送に追加の送料はかかりません。\n\nご不便をおかけして申し訳ありません。",
   "差出人：マーカス・リー\n宛先：customerservice@greenleafsupply.com\n日付：10月13日\n件名：注文58213\n\nこんにちは。\n\n昨日、そちらから箱を受け取りました。ですが、インクカートリッジが注文した数ではなく4個しか入っていませんでした。コピー用紙は全部ありました。\n\n当医院ではインクをたくさん使うので、足りないカートリッジは残りの注文と一緒に送ってください。それで遅れが出るようなら、足りない分の代金を返金していただいてもかまいません。\n\nよろしくお願いします。\nマーカス・リー"
  ],
  "qs": [
   ["リーさんはなぜ送料を請求されなかったのか。", "注文が一定の金額を超えていたから。"],
   ["デスク整理用品について何が示されているか。", "注文の品が発送されたとき、在庫がなかった。"],
   ["リーさんが最初の荷物を受け取ったのはおそらくいつか。", "10月12日"],
   ["リーさんの注文で、インクカートリッジはいくつ足りないか。", "2個"],
   ["リーさんは何を頼んでいるか。", "足りない品をデスク整理用品と一緒に送ること"]
  ]
 }
},
{
 "type": "p7",
 "genre": "記事・ウェブページ・メール",
 "title": "フードフェスティバルの料理実演",
 "docs": [
  ["記事", "Clayton Food Festival Returns\n\nCLAYTON (August 2) — The Clayton Food Festival will return to Harbor Park on the weekend of September 6 and 7. Last year's event drew more than 15,000 visitors, and organizers expect an even larger crowd this year.\n\nMore than 40 local restaurants and farms will sell food at the festival. New this year is a cooking stage, where well-known chefs will give free demonstrations throughout the weekend. \"We wanted to give visitors a chance to learn from professionals,\" said organizer Helen Park.\n\nAdmission is $5 for adults. Children under 12 enter free."],
  ["ウェブページ", "Cooking Stage Schedule\n\nSaturday, September 6\n11:00 A.M.: Fresh pasta with Chef Luca Romano (Romano's Kitchen)\n2:00 P.M.: Summer salads with Chef Amy Chen (Green Table)\n\nSunday, September 7\n11:00 A.M.: Grilling seafood with Chef Omar Haddad (Harbor Grill)\n2:00 P.M.: Baking bread with Chef Nina Kowalski (Oak Street Bakery)\n\nSeating is first come, first served. Each demonstration lasts 45 minutes."],
  ["メール", "To: Helen Park\nFrom: Simon Ortiz\nDate: September 9\nSubject: Thank you\n\nDear Ms. Park,\n\nMy family and I had a wonderful time at the festival on Sunday. My two children, ages 8 and 10, especially enjoyed the bread-making demonstration, and they have already tried the recipe at home.\n\nMy only suggestion is to add more seating at the cooking stage. We arrived ten minutes before the morning demonstration began, but all the seats were already taken, so we had to stand.\n\nBest regards,\nSimon Ortiz"]
 ],
 "qs": [
  ["What is the article mainly about?", ["An upcoming community event", "The opening of a new restaurant", "A change in park regulations", "The results of a cooking contest"], "The Clayton Food Festival will return to Harbor Park on the weekend of September 6 and 7.", "記事は8月2日付けで、9月に開かれるフードフェスティバルを紹介している。upcoming（近く行われる）community event が正解。新しいレストランの開店や公園の規則の話ではない。料理の実演はあるが、コンテストの結果ではない。", "rd/目的"],
  ["What is new at the festival this year?", ["Free lessons from professional cooks", "Lower admission prices", "A larger number of food sellers", "A new location"], "New this year is a cooking stage, where well-known chefs will give free demonstrations throughout the weekend.", "New this year（今年の新しいもの）の文に、有名シェフによる無料の実演とある。demonstrations を lessons、chefs を professional cooks と言い換えている。入場料が下がった、出店が増えた、とは書いていない。会場は return to Harbor Park で、前と同じ場所。", "rd/詳細"],
  ["Whose demonstration did Mr. Ortiz's children especially enjoy?", ["Nina Kowalski's", "Luca Romano's", "Amy Chen's", "Omar Haddad's"], ["especially enjoyed the bread-making demonstration", "Baking bread with Chef Nina Kowalski (Oak Street Bakery)"], "照らし合わせる問題。メールでは子どもたちが『パン作りの実演』を気に入ったとある。予定表でパン作りを担当するのは、日曜午後2時のニーナ・コワルスキさん。", "rd/照合"],
  ["Which demonstration did Mr. Ortiz's family most likely have to watch standing?", ["Grilling seafood", "Fresh pasta", "Summer salads", "Baking bread"], ["My family and I had a wonderful time at the festival on Sunday.", "We arrived ten minutes before the morning demonstration began", "11:00 A.M.: Grilling seafood with Chef Omar Haddad (Harbor Grill)"], "照らし合わせる問題。一家が来たのは日曜日で、立って見たのは『朝の実演』。予定表で日曜の朝（午前11時）は魚介のグリル。パスタも午前11時だが、土曜日。パン作りは日曜の午後。", "rd/照合"],
  ["What is true about Mr. Ortiz's children?", ["They did not have to pay for admission.", "They took part in a cooking contest.", "They visited the festival on both days.", "They are students of Chef Kowalski."], ["Children under 12 enter free.", "My two children, ages 8 and 10"], "照らし合わせる問題。記事に『12歳未満の子どもは入場無料』とあり、子どもは8歳と10歳なので、入場料はかからなかった。来たのは日曜だけ。コンテストへの参加や、シェフの教え子だという話はない。", "rd/照合"]
 ],
 "ja": {
  "docs": [
   "クレイトン・フードフェスティバルが帰ってくる\n\nクレイトン（8月2日）：クレイトン・フードフェスティバルが、9月6日と7日の週末にハーバー公園で再び開かれる。昨年は1万5千人を超える来場者があり、主催者は今年はさらに多くの人出を見込んでいる。\n\n地元のレストランや農場40以上が、会場で食べ物を売る。今年新しく加わるのは料理ステージで、週末を通して有名なシェフが無料で実演を行う。「来場者にプロから学ぶ機会を提供したかったのです」と主催者のヘレン・パーク氏は話した。\n\n入場料は大人5ドル。12歳未満の子どもは無料。",
   "料理ステージの予定\n\n9月6日（土）\n午前11時：ルカ・ロマーノ シェフ（ロマーノズ・キッチン）による生パスタ\n午後2時：エイミー・チェン シェフ（グリーン・テーブル）による夏のサラダ\n\n9月7日（日）\n午前11時：オマール・ハダッド シェフ（ハーバー・グリル）による魚介のグリル\n午後2時：ニーナ・コワルスキ シェフ（オーク・ストリート・ベーカリー）によるパン作り\n\n席は先着順です。実演はそれぞれ45分です。",
   "宛先：ヘレン・パーク\n差出人：サイモン・オルティス\n日付：9月9日\n件名：お礼\n\nパーク様\n\n日曜日、家族とフェスティバルでとても楽しい時間を過ごしました。8歳と10歳の2人の子どもは特にパン作りの実演を気に入って、もう家でそのレシピを試しました。\n\n1つだけ提案があるとすれば、料理ステージの席を増やすことです。朝の実演が始まる10分前に着いたのですが、席はもう全部埋まっていて、立って見ることになりました。\n\nよろしくお願いいたします。\nサイモン・オルティス"
  ],
  "qs": [
   ["記事は主に何についてのものか。", "近く行われる地域の催し"],
   ["今年のフェスティバルで新しいものは何か。", "プロの料理人による無料の講習"],
   ["オルティスさんの子どもたちが特に楽しんだのは誰の実演か。", "ニーナ・コワルスキさんの実演"],
   ["オルティスさんの一家が立って見なければならなかったのは、おそらくどの実演か。", "魚介のグリル"],
   ["オルティスさんの子どもたちについて正しいものはどれか。", "入場料を払う必要がなかった。"]
  ]
 }
},
{
 "type": "p7",
 "genre": "請求書・メール",
 "title": "ホテルの請求書の誤り",
 "docs": [
  [
   "請求書",
   "Seaside Grand Hotel\nGuest: Anita Shah\nRoom: 512\nCheck-in: June 3\nCheck-out: June 6\n\nDescription | Amount\nRoom (3 nights at $150) | $450.00\nRoom service, June 4 | $32.00\nParking (3 nights at $20) | $60.00\nLate checkout fee | $40.00\nTotal | $582.00\n\nThank you for staying with us. Please contact the front desk at frontdesk@seasidegrand.com with any questions about your bill."
  ],
  [
   "メール",
   "To: frontdesk@seasidegrand.com\nFrom: Anita Shah\nDate: June 9\nSubject: Question about my bill\n\nHello,\n\nI stayed at your hotel from June 3 to June 6 for a conference and enjoyed my visit very much. However, I noticed two problems with my bill.\n\nFirst, I took a taxi from the airport and did not bring a car, so I should not have been charged for parking. Second, when I checked in, the front desk manager, Mr. Burns, told me that I could check out at 1:00 P.M. at no extra cost because of my conference schedule.\n\nPlease correct these charges and send me a new bill.\n\nThank you,\nAnita Shah"
  ]
 ],
 "qs": [
  [
   "Why did Ms. Shah stay at the hotel?",
   [
    "To attend a conference",
    "To visit family members",
    "To interview for a job",
    "To take a vacation"
   ],
   "I stayed at your hotel from June 3 to June 6 for a conference",
   "メールの最初に『会議のために6月3日から6日まで泊まった』とある。家族の訪問、面接、休暇の話は出てこない。",
   "rd/詳細"
  ],
  [
   "What will Ms. Shah's bill most likely total after it is corrected?",
   [
    "$482.00",
    "$522.00",
    "$542.00",
    "$450.00"
   ],
   [
    "Parking (3 nights at $20) | $60.00",
    "Late checkout fee | $40.00",
    "I should not have been charged for parking",
    "I could check out at 1:00 P.M. at no extra cost"
   ],
   "照らし合わせる問題。シャーさんが問題にしているのは駐車料金（60ドル）と、無料のはずだった遅いチェックアウトの料金（40ドル）の2つ。合計582ドルから100ドルを引いて482ドル。522ドルは駐車料金だけ、542ドルはチェックアウトの料金だけを引いた額。450ドルは部屋代だけで、シャーさんが問題にしていないルームサービスまで引いてしまっている。",
   "rd/照合"
  ],
  [
   "What is indicated about Ms. Shah?",
   [
    "She did not drive to the hotel.",
    "She stayed in two different rooms.",
    "She ate dinner at the hotel restaurant.",
    "She checked out on June 9."
   ],
   "I took a taxi from the airport and did not bring a car",
   "『空港からタクシーで来て、車は持ってこなかった』とある。did not bring a car を did not drive と言い換えている。部屋は512号室の1つだけ。ホテルのレストランの話はない（ルームサービスはある）。6月9日はメールを書いた日で、チェックアウトは6月6日。",
   "rd/詳細"
  ],
  [
   "What does Ms. Shah ask the hotel to do?",
   [
    "Send her a revised bill",
    "Refund her taxi fare",
    "Upgrade her room on her next visit",
    "Contact the conference organizers"
   ],
   "Please correct these charges and send me a new bill.",
   "最後に『料金を直して、新しい請求書を送ってほしい』と頼んでいる。a new bill を a revised bill（直した請求書）と言い換えている。タクシー代の返金、次回の部屋のグレードアップ、会議の主催者への連絡は頼んでいない。",
   "rd/詳細"
  ],
  [
   "What is suggested about Mr. Burns?",
   [
    "He made an arrangement that the bill does not reflect.",
    "He prepared Ms. Shah's bill.",
    "He works for the conference organizers.",
    "He drove Ms. Shah from the airport to the hotel on her first day."
   ],
   [
    "told me that I could check out at 1:00 P.M. at no extra cost",
    "Late checkout fee | $40.00"
   ],
   "照らし合わせる問題。バーンズさんは『午後1時のチェックアウトを追加料金なしで』と約束したのに、請求書には遅いチェックアウトの料金40ドルが入っている。つまり、彼の取り決めが請求書に反映されていない。請求書を作ったのが彼だとは書いていない。彼はホテルのフロントの責任者。空港からはタクシーで来ている。",
   "rd/照合"
  ]
 ],
 "ja": {
  "docs": [
   "シーサイド・グランドホテル\nお客様：アニタ・シャー\n部屋：512\nチェックイン：6月3日\nチェックアウト：6月6日\n\n内容｜金額\n部屋（1泊150ドル×3泊）｜450.00ドル\nルームサービス（6月4日）｜32.00ドル\n駐車場（1泊20ドル×3泊）｜60.00ドル\n遅いチェックアウトの料金｜40.00ドル\n合計｜582.00ドル\n\nご宿泊ありがとうございました。請求書についてご質問があれば、フロント（frontdesk@seasidegrand.com）までご連絡ください。",
   "宛先：frontdesk@seasidegrand.com\n差出人：アニタ・シャー\n日付：6月9日\n件名：請求書についての質問\n\nこんにちは。\n\n会議のため、6月3日から6日までそちらのホテルに泊まり、とても快適に過ごしました。ですが、請求書に2つ問題があることに気づきました。\n\n1つ目に、私は空港からタクシーで行き、車は持っていかなかったので、駐車料金を請求されるはずがありません。2つ目に、チェックインのとき、フロントの責任者のバーンズさんが、会議の予定に合わせて、午後1時に追加料金なしでチェックアウトしてよいと言ってくださいました。\n\nこれらの料金を直して、新しい請求書を送ってください。\n\nよろしくお願いします。\nアニタ・シャー"
  ],
  "qs": [
   [
    "シャーさんはなぜホテルに泊まったのか。",
    "会議に出席するため"
   ],
   [
    "直したあと、シャーさんの請求書の合計はおそらくいくらになるか。",
    "482.00ドル"
   ],
   [
    "シャーさんについて何が示されているか。",
    "ホテルに車で来なかった。"
   ],
   [
    "シャーさんはホテルに何をするよう頼んでいるか。",
    "直した請求書を送ること"
   ],
   [
    "バーンズさんについて何がわかるか。",
    "請求書に反映されていない取り決めをした。"
   ]
  ]
 }
},
{
 "type": "p7",
 "genre": "レビュー・メール",
 "title": "浄水フィルターのレビュー",
 "docs": [
  [
   "ウェブページ",
   "Customer Reviews: AquaPure 300 Water Filter\n\nPosted by Kenji Mori, February 12\nRating: 2 out of 5\n\nI bought the AquaPure 300 last month because the box said each filter lasts six months. However, after only six weeks, the water started tasting strange again, and the indicator light turned red. I also had trouble attaching the filter to my kitchen faucet, and the instructions were not very clear. The water tasted great at first, so I'm disappointed. I would like to know whether I received a faulty filter."
  ],
  [
   "メール",
   "To: Kenji Mori\nFrom: Laura Brennan, AquaPure Customer Care\nDate: February 14\nSubject: Your review\n\nDear Mr. Mori,\n\nThank you for your review of the AquaPure 300. I'm sorry that your filter stopped working so soon. The six-month period is based on average household use of about 8 liters a day, so a filter may need to be replaced earlier in homes that use more water. Even so, six weeks is unusually short, so your filter may have been faulty.\n\nWe will send you two replacement filters free of charge. We have also posted a video on our Web site that shows how to attach the filter step by step.\n\nSincerely,\nLaura Brennan"
  ]
 ],
 "qs": [
  [
   "What is Mr. Mori's main complaint?",
   [
    "A product did not last as long as expected.",
    "A delivery arrived late.",
    "A product was more expensive than advertised.",
    "A store refused to accept a return."
   ],
   "after only six weeks, the water started tasting strange again",
   "箱には『フィルターは6か月もつ』とあったのに、6週間で水の味がおかしくなった、というのが中心の不満。配達の遅れ、値段、返品を断られた話は出てこない。",
   "rd/詳細"
  ],
  [
   "What is NOT mentioned in Mr. Mori's review?",
   [
    "The price of the filter",
    "The taste of the water",
    "An indicator light",
    "The product's instructions"
   ],
   "However, after only six weeks, the water started tasting strange again, and the indicator light turned red.",
   "NOT問題。レビューには、水の味、ランプが赤くなったこと、説明書がわかりにくいことが書かれている。フィルターの値段は書かれていない。",
   "rd/NOT問題"
  ],
  [
   "According to Ms. Brennan, why might a filter need to be replaced early?",
   [
    "A household uses more water than average.",
    "It is stored in a warm place for a long time.",
    "It is attached incorrectly.",
    "It is washed with soap."
   ],
   "so a filter may need to be replaced earlier in homes that use more water",
   "ブレナンさんは『6か月は1日約8リットルの平均的な使い方が前提なので、水をたくさん使う家庭では早めの交換が必要になることがある』と説明している。保管場所や石けんの話はない。取り付けの難しさはモリさんのレビューにあるが、早く使えなくなる理由としては書かれていない。",
   "rd/詳細"
  ],
  [
   "How does AquaPure respond to Mr. Mori's difficulty with installation?",
   [
    "By providing an instructional video",
    "By sending a technician to his home",
    "By giving him a new faucet",
    "By rewriting the product's instructions"
   ],
   [
    "I also had trouble attaching the filter to my kitchen faucet",
    "We have also posted a video on our Web site that shows how to attach the filter step by step."
   ],
   "照らし合わせる問題。レビューの『蛇口にフィルターを取り付けるのに苦労した』に対して、メールでは『取り付け方を順に見せる動画をウェブサイトに載せた』と答えている。技術者の派遣、新しい蛇口、説明書の書き直しの話はない。",
   "rd/照合"
  ],
  [
   "Which of Mr. Mori's questions does Ms. Brennan answer?",
   [
    "Whether his filter was defective",
    "Where he can buy more filters",
    "How much replacement filters cost",
    "Why the indicator light turns red"
   ],
   [
    "I would like to know whether I received a faulty filter.",
    "so your filter may have been faulty"
   ],
   "照らし合わせる問題。レビューの最後の『不良品のフィルターを受け取ったのか知りたい』に対し、メールで『6週間は短すぎるので、不良品だった可能性がある』と答えている。faulty を defective と言い換えている。購入場所や値段は尋ねていない。交換用は無料で送られる。",
   "rd/照合"
  ]
 ],
 "ja": {
  "docs": [
   "お客様のレビュー：アクアピュア300 浄水フィルター\n\n投稿者：モリ・ケンジ（2月12日）\n評価：5点中2点\n\n箱に『フィルター1つで6か月もつ』と書いてあったので、先月アクアピュア300を買いました。ところが、たった6週間で水の味がまたおかしくなり、表示ランプが赤くなりました。キッチンの蛇口にフィルターを取り付けるのにも苦労し、説明書もあまりわかりやすくありませんでした。最初は水がとてもおいしかったので、残念です。不良品のフィルターを受け取ったのかどうか知りたいです。",
   "宛先：モリ・ケンジ\n差出人：ローラ・ブレナン（アクアピュア お客様サポート）\n日付：2月14日\n件名：レビューについて\n\nモリ様\n\nアクアピュア300のレビューをありがとうございます。フィルターがこんなに早く使えなくなってしまい、申し訳ありません。6か月という期間は、1日約8リットルという平均的な家庭での使用量をもとにしているため、水をたくさん使うご家庭では早めの交換が必要になることがあります。それでも、6週間は短すぎますので、お使いのフィルターは不良品だった可能性があります。\n\n交換用のフィルターを2つ、無料でお送りします。また、フィルターの取り付け方を順を追って見せる動画を、当社のウェブサイトに載せました。\n\nよろしくお願いいたします。\nローラ・ブレナン"
  ],
  "qs": [
   [
    "モリさんの主な不満は何か。",
    "製品が思っていたより長くもたなかった。"
   ],
   [
    "モリさんのレビューで述べられていないものはどれか。",
    "フィルターの値段"
   ],
   [
    "ブレナンさんによると、なぜフィルターを早く交換する必要が出ることがあるのか。",
    "家庭で平均より多くの水を使う。"
   ],
   [
    "アクアピュアは、取り付けについてのモリさんの苦労にどう対応しているか。",
    "使い方の動画を用意することで"
   ],
   [
    "ブレナンさんは、モリさんのどの疑問に答えているか。",
    "フィルターが不良品だったかどうか"
   ]
  ]
 }
},
{
 "type": "p7",
 "genre": "告知・申込書・メール",
 "title": "地域アートの助成金",
 "docs": [
  [
   "告知",
   "Westbrook Arts Council: Community Art Grants\n\nThe Westbrook Arts Council is accepting applications for its spring community art grants. Grants of up to $3,000 are available for projects that bring art to public spaces in Westbrook, such as murals, sculptures, and outdoor performances.\n\nApplicants must live in Westbrook. Projects must be completed by October 31. Applications are due on March 15, and winners will be announced on April 10.\n\nApplication forms are available at www.westbrookarts.org."
  ],
  [
   "申込書",
   "Community Art Grant Application\n\nName: Felix Moreau\nAddress: 48 Elm Street, Westbrook\nProject title: Faces of Main Street\nAmount requested: $2,500\nDescription: I plan to paint a mural on the outside wall of the Main Street Library showing portraits of longtime local business owners. I have already received permission from the library's director. Volunteers from Westbrook High School's art club will help with the painting.\nExpected completion date: August 30\nDate submitted: March 12"
  ],
  [
   "メール",
   "To: Felix Moreau\nFrom: Dana Whitfield, Westbrook Arts Council\nDate: April 10\nSubject: Your grant application\n\nDear Mr. Moreau,\n\nCongratulations! The council has selected your project for a community art grant. Because we received a large number of strong applications this year, we are able to offer you $2,000 rather than the full amount you requested.\n\nPlease attend an orientation meeting for grant winners on April 24 at 6:00 P.M. at the council office. At the meeting, we will explain how to report your expenses.\n\nBest regards,\nDana Whitfield"
  ]
 ],
 "qs": [
  [
   "What is the purpose of the notice?",
   [
    "To invite applications for funding",
    "To announce the winners of a contest",
    "To recruit volunteers for an art project",
    "To advertise an outdoor performance"
   ],
   "The Westbrook Arts Council is accepting applications for its spring community art grants.",
   "告知の最初で『春の地域アート助成金の申し込みを受け付けている』と書いている。grants を funding（資金）と言い換えた選択肢が正解。受賞者の発表は4月10日の予定で、告知の目的ではない。ボランティアの募集や公演の宣伝ではない。",
   "rd/目的"
  ],
  [
   "How does Mr. Moreau meet a requirement for the grant?",
   [
    "He is a resident of Westbrook.",
    "He is a member of an art club.",
    "He has painted murals before.",
    "He works at the Main Street Library."
   ],
   [
    "Applicants must live in Westbrook.",
    "Address: 48 Elm Street, Westbrook"
   ],
   "照らし合わせる問題。告知の条件は『ウェストブルックに住んでいること』。申込書の住所はウェストブルックなので条件を満たす。美術部は手伝う高校生のもので、本人ではない。前に壁画を描いた経験や、図書館で働いているとは書いていない（図書館長からは許可をもらっただけ）。",
   "rd/照合"
  ],
  [
   "What is indicated about the mural?",
   [
    "Students will help create it.",
    "It will be painted inside the library.",
    "It will be completed in October.",
    "It was suggested by the library's director."
   ],
   "Volunteers from Westbrook High School's art club will help with the painting.",
   "『高校の美術部のボランティアが描くのを手伝う』とある。壁画は図書館の外壁（outside wall）に描く。完成予定は8月30日で、10月31日は助成金の期限。図書館長は許可を出しただけで、提案したのではない。",
   "rd/詳細"
  ],
  [
   "How much less money will Mr. Moreau receive than he requested?",
   [
    "$500",
    "$1,000",
    "$2,000",
    "$3,000"
   ],
   [
    "Amount requested: $2,500",
    "we are able to offer you $2,000 rather than the full amount you requested"
   ],
   "照らし合わせる問題。申込書で求めた額は2,500ドル、メールで出せると言われたのは2,000ドル。差は500ドル。2,000ドルはもらえる額、3,000ドルは助成金の上限。",
   "rd/照合"
  ],
  [
   "What is true about Mr. Moreau's application?",
   [
    "It was submitted three days before the deadline.",
    "It was submitted after March 15.",
    "It requested the largest grant that the program offers.",
    "It was rejected at first."
   ],
   [
    "Applications are due on March 15",
    "Date submitted: March 12"
   ],
   "照らし合わせる問題。締め切りは3月15日で、申込書の提出日は3月12日なので、3日前に出している。求めた額は2,500ドルで、上限の3,000ドルではない。最初に断られたという話はなく、選ばれている。",
   "rd/照合"
  ]
 ],
 "ja": {
  "docs": [
   "ウェストブルック芸術協議会：地域アート助成金\n\nウェストブルック芸術協議会は、春の地域アート助成金の申し込みを受け付けています。壁画、彫刻、屋外の公演など、ウェストブルックの公共の場所にアートを持ち込む企画に、最大3,000ドルの助成金を出します。\n\n申込者はウェストブルックに住んでいる必要があります。企画は10月31日までに完了しなければなりません。申し込みの締め切りは3月15日で、選ばれた企画は4月10日に発表します。\n\n申込書は www.westbrookarts.org で手に入ります。",
   "地域アート助成金 申込書\n\n氏名：フェリックス・モロー\n住所：ウェストブルック、エルム通り48番地\n企画名：メイン通りの顔\n希望額：2,500ドル\n内容：メイン通り図書館の外壁に、長年地元で商売をしている人たちの肖像の壁画を描く予定です。図書館長からはすでに許可をもらっています。ウェストブルック高校の美術部のボランティアが、描くのを手伝ってくれます。\n完成予定日：8月30日\n提出日：3月12日",
   "宛先：フェリックス・モロー\n差出人：ダナ・ホイットフィールド（ウェストブルック芸術協議会）\n日付：4月10日\n件名：助成金の申し込みについて\n\nモロー様\n\nおめでとうございます！協議会は、あなたの企画を地域アート助成金の対象に選びました。今年はすぐれた申し込みがとても多かったため、ご希望の全額ではなく、2,000ドルをお出しすることになります。\n\n4月24日午後6時に協議会の事務所で行う、選ばれた方向けの説明会にご出席ください。説明会では、費用の報告の仕方をご説明します。\n\nよろしくお願いいたします。\nダナ・ホイットフィールド"
  ],
  "qs": [
   [
    "告知の目的は何か。",
    "資金の申し込みを呼びかけること"
   ],
   [
    "モローさんは、助成金の条件をどのように満たしているか。",
    "ウェストブルックの住民である。"
   ],
   [
    "壁画について何が示されているか。",
    "学生が制作を手伝う。"
   ],
   [
    "モローさんがもらう金額は、希望額よりいくら少ないか。",
    "500ドル"
   ],
   [
    "モローさんの申し込みについて正しいものはどれか。",
    "締め切りの3日前に提出された。"
   ]
  ]
 }
},
{
 "type": "p7",
 "genre": "旅程表・メール・メール",
 "title": "出張の予定の組み直し",
 "docs": [
  [
   "旅程表",
   "Travel Itinerary: Mei Lin, Kestrel Software\n\nMonday, October 6\n7:40 A.M. Depart Seattle (Flight NA 214)\n10:55 A.M. Arrive San Francisco\n2:00 P.M. Meeting with Orion Bank, 400 Market Street\n\nTuesday, October 7\n9:00 A.M. Product demonstration at Bayview Medical Group\n6:30 P.M. Dinner with the Bayview team, Harbor House Restaurant\n\nWednesday, October 8\n4:15 P.M. Depart San Francisco (Flight NA 389)\n6:20 P.M. Arrive Seattle\n\nHotel: Union Square Inn (nights of October 6 and 7)"
  ],
  [
   "メール",
   "To: Mei Lin\nFrom: Robert Haines, Orion Bank\nDate: October 2\nSubject: Monday's meeting\n\nDear Ms. Lin,\n\nI'm afraid something urgent has come up, and I will be out of the office all day on Monday. Would it be possible to meet on Wednesday morning instead? Any time before noon would work for me. I apologize for the short notice.\n\nBest regards,\nRobert Haines"
  ],
  [
   "メール",
   "To: Grace Patel\nFrom: Mei Lin\nDate: October 2\nSubject: Change to my trip\n\nHi Grace,\n\nMy Monday meeting in San Francisco has been moved to Wednesday at 10:00 A.M. Since I'll have Monday afternoon free, could you change my flight so that I leave Seattle later that day? That would give me time to finish some work in the office first. My return flight on Wednesday can stay the same.\n\nThanks,\nMei"
  ]
 ],
 "qs": [
  [
   "Why did Mr. Haines write to Ms. Lin?",
   [
    "To ask to reschedule a meeting",
    "To confirm a hotel reservation",
    "To request a product demonstration",
    "To invite her to a dinner"
   ],
   "Would it be possible to meet on Wednesday morning instead?",
   "急用で月曜は不在になるので『代わりに水曜の朝に会えないか』と頼んでいる。会う日を変えたい（reschedule）が正解。ホテル、製品の実演、夕食は、旅程表には出てくるが、ヘインズさんのメールの目的ではない。",
   "rd/目的"
  ],
  [
   "Where will Ms. Lin most likely be at 10:00 A.M. on Wednesday?",
   [
    "At 400 Market Street",
    "At Bayview Medical Group",
    "At Harbor House Restaurant",
    "At the Seattle airport"
   ],
   [
    "2:00 P.M. Meeting with Orion Bank, 400 Market Street",
    "My Monday meeting in San Francisco has been moved to Wednesday at 10:00 A.M."
   ],
   "照らし合わせる問題。リンさんのメールでは、月曜の会議が水曜の午前10時に移った。旅程表を見ると、その会議はオリオン銀行との会議で、場所はマーケット通り400番地。Bayview は火曜の実演、Harbor House は火曜の夕食。水曜の飛行機は午後4時15分。",
   "rd/照合"
  ],
  [
   "What is true about the new meeting time?",
   [
    "It is in the morning, as Mr. Haines requested.",
    "It conflicts with a product demonstration.",
    "It was chosen by Ms. Patel.",
    "It is after Ms. Lin's return flight."
   ],
   [
    "Any time before noon would work for me.",
    "has been moved to Wednesday at 10:00 A.M."
   ],
   "照らし合わせる問題。ヘインズさんは『正午より前ならいつでもよい』と書き、新しい時間は水曜の午前10時なので、その希望に合っている。実演は火曜なので重ならない。時間を決めたのはパテルさんではない。帰りの便は水曜の午後4時15分で、会議のあと。",
   "rd/照合"
  ],
  [
   "What does Ms. Lin ask Ms. Patel to do?",
   [
    "Change her departure flight",
    "Cancel her hotel reservation",
    "Contact Mr. Haines",
    "Change her return flight"
   ],
   "could you change my flight so that I leave Seattle later that day?",
   "『月曜にシアトルを出る便を、その日の遅い便に変えてほしい』と頼んでいる。行きの便（departure flight）の変更。帰りの便は『そのままでよい』と書いているので、Change her return flight は逆。ホテルの取り消しや、ヘインズさんへの連絡は頼んでいない。",
   "rd/詳細"
  ],
  [
   "Which flight will most likely be changed?",
   [
    "Flight NA 214",
    "Flight NA 389",
    "Both of her flights",
    "A flight on Tuesday"
   ],
   [
    "7:40 A.M. Depart Seattle (Flight NA 214)",
    "could you change my flight so that I leave Seattle later that day?"
   ],
   "照らし合わせる問題。リンさんが変えたいのは月曜にシアトルを出る便。旅程表では、それは午前7時40分発の NA 214 便。NA 389 は水曜の帰りの便で、変えない。火曜には便がない。",
   "rd/照合"
  ]
 ],
 "ja": {
  "docs": [
   "旅程表：メイ・リン（ケストレル・ソフトウェア）\n\n10月6日（月）\n午前7時40分 シアトル発（NA 214便）\n午前10時55分 サンフランシスコ着\n午後2時 オリオン銀行との会議（マーケット通り400番地）\n\n10月7日（火）\n午前9時 ベイビュー医療グループで製品の実演\n午後6時30分 ベイビューのチームとの夕食（ハーバー・ハウス・レストラン）\n\n10月8日（水）\n午後4時15分 サンフランシスコ発（NA 389便）\n午後6時20分 シアトル着\n\nホテル：ユニオン・スクエア・イン（10月6日・7日泊）",
   "宛先：メイ・リン\n差出人：ロバート・ヘインズ（オリオン銀行）\n日付：10月2日\n件名：月曜日の会議\n\nリン様\n\nあいにく急な用事ができ、月曜日は一日中会社にいません。代わりに水曜日の朝にお会いすることはできるでしょうか？正午より前なら何時でもかまいません。直前のご連絡になり申し訳ありません。\n\nよろしくお願いいたします。\nロバート・ヘインズ",
   "宛先：グレース・パテル\n差出人：メイ・リン\n日付：10月2日\n件名：出張の変更\n\nグレースさん\n\nサンフランシスコでの月曜の会議が、水曜の午前10時に移りました。月曜の午後が空くので、その日シアトルを遅く出る便に変えてもらえますか？そうすれば、先に会社で仕事を片付ける時間ができます。水曜の帰りの便はそのままで大丈夫です。\n\nよろしく。\nメイ"
  ],
  "qs": [
   [
    "ヘインズさんはなぜリンさんに連絡したのか。",
    "会議の日時の変更を頼むため"
   ],
   [
    "リンさんは水曜の午前10時に、おそらくどこにいるか。",
    "マーケット通り400番地"
   ],
   [
    "新しい会議の時間について正しいものはどれか。",
    "ヘインズさんの希望どおり午前中である。"
   ],
   [
    "リンさんはパテルさんに何を頼んでいるか。",
    "行きの便を変えること"
   ],
   [
    "どの便が変更される可能性が高いか。",
    "NA 214便"
   ]
  ]
 }
},
{
 "type": "p7",
 "genre": "メモ・予定表・メール",
 "title": "顧客管理システムの研修",
 "docs": [
  [
   "メモ",
   "To: All Sales Staff\nFrom: Heather Quinn, Operations Director\nDate: January 8\nSubject: New customer database\n\nOn February 3, we will replace our current customer database with a new system called ClientBase. All sales staff are required to attend one two-hour training session before that date. Sessions will be held in Training Room A. Please register for a session through the company intranet by January 20.\n\nStaff who work at our Lakeside branch may attend a session online instead."
  ],
  [
   "予定表",
   "ClientBase Training Sessions\n\nSession 1: Tuesday, January 21, 9:00 to 11:00 A.M.\nSession 2: Thursday, January 23, 1:00 to 3:00 P.M.\nSession 3: Monday, January 27, 9:00 to 11:00 A.M. (online only)\nSession 4: Wednesday, January 29, 2:00 to 4:00 P.M.\n\nEach session is limited to 15 participants. Session 2 is now full."
  ],
  [
   "メール",
   "To: Heather Quinn\nFrom: Ivan Petrov\nDate: January 17\nSubject: ClientBase training\n\nHi Heather,\n\nI'd like to sign up for a ClientBase training session, but I'll be visiting clients in Denver from January 20 to 24. I work at the main office, so I understand that I can't join the online session. Is it all right if I attend a session after I return? Also, will the training materials be available to review afterward?\n\nThanks,\nIvan"
  ]
 ],
 "qs": [
  [
   "What is the purpose of the memo?",
   [
    "To announce required training",
    "To introduce a new sales director",
    "To ask staff to test a product",
    "To explain a change in office hours"
   ],
   "All sales staff are required to attend one two-hour training session before that date.",
   "新しい顧客データベースへの切り替えに合わせて『営業部員は全員、研修に出ることが必要』と知らせている。are required to attend ... training を required training（必須の研修）とまとめた選択肢が正解。新しい部長の紹介、製品のテスト、勤務時間の変更の話ではない。",
   "rd/目的"
  ],
  [
   "What is indicated about employees at the Lakeside branch?",
   [
    "They may take the training remotely.",
    "They must attend two sessions.",
    "They will start using ClientBase early.",
    "They work in Training Room A."
   ],
   "Staff who work at our Lakeside branch may attend a session online instead.",
   "メモの最後に『レイクサイド支店の社員は、代わりにオンラインで受けてもよい』とある。online を remotely（離れた場所から）と言い換えている。2回出る、早く使い始める、という話はない。研修室Aは研修の会場。",
   "rd/詳細"
  ],
  [
   "Which session will Mr. Petrov most likely attend?",
   [
    "Session 4",
    "Session 1",
    "Session 2",
    "Session 3"
   ],
   [
    "I'll be visiting clients in Denver from January 20 to 24",
    "I understand that I can't join the online session",
    "Session 4: Wednesday, January 29, 2:00 to 4:00 P.M."
   ],
   "照らし合わせる問題。ペトロフさんは1月20日から24日までデンバーにいるので、21日の第1回と23日の第2回には出られない（第2回は満員でもある）。本社勤務でオンラインの研修には出られないので、オンラインだけの第3回も無理。残るのは1月29日の第4回。",
   "rd/照合"
  ],
  [
   "What is true about Mr. Petrov?",
   [
    "He contacted Ms. Quinn before the registration deadline.",
    "He works at the Lakeside branch.",
    "He has already used ClientBase.",
    "He will lead one of the training sessions for his branch's new staff."
   ],
   [
    "Please register for a session through the company intranet by January 20.",
    "Date: January 17"
   ],
   "照らし合わせる問題。申し込みの締め切りは1月20日で、ペトロフさんのメールは1月17日なので、締め切り前に連絡している。本人は『本社で働いている』と書いているので、レイクサイド支店ではない。ClientBase を使ったことがある、研修の講師をする、という話はない。",
   "rd/照合"
  ],
  [
   "What does Mr. Petrov ask about?",
   [
    "Whether training materials will be available later",
    "How long each session lasts",
    "Where Training Room A is located and how to get there",
    "Who will teach the sessions"
   ],
   "will the training materials be available to review afterward?",
   "メールの最後で『研修の資料は、あとで見直せるようになるか』と尋ねている。研修の長さ（2時間）はメモに書いてあり、尋ねていない。研修室の場所や講師については尋ねていない。",
   "rd/詳細"
  ]
 ],
 "ja": {
  "docs": [
   "宛先：営業部員各位\n差出人：ヘザー・クイン（業務部長）\n日付：1月8日\n件名：新しい顧客データベース\n\n2月3日に、今の顧客データベースを ClientBase という新しいシステムに切り替えます。営業部員は全員、それまでに2時間の研修を1回受けることが必要です。研修は研修室Aで行います。1月20日までに、社内イントラネットから研修に申し込んでください。\n\nレイクサイド支店で働く社員は、代わりにオンラインで研修を受けてもかまいません。",
   "ClientBase 研修の日程\n\n第1回：1月21日（火）午前9時〜11時\n第2回：1月23日（木）午後1時〜3時\n第3回：1月27日（月）午前9時〜11時（オンラインのみ）\n第4回：1月29日（水）午後2時〜4時\n\n各回の定員は15人です。第2回は満員になりました。",
   "宛先：ヘザー・クイン\n差出人：イワン・ペトロフ\n日付：1月17日\n件名：ClientBase の研修\n\nヘザーさん\n\nClientBase の研修に申し込みたいのですが、1月20日から24日まで、顧客を訪ねてデンバーに行きます。私は本社勤務なので、オンラインの研修には出られないと理解しています。戻ってからの回に出てもよいでしょうか？それから、研修の資料はあとで見直せるようになりますか？\n\nよろしくお願いします。\nイワン"
  ],
  "qs": [
   [
    "メモの目的は何か。",
    "必須の研修を知らせること"
   ],
   [
    "レイクサイド支店の社員について何が示されているか。",
    "研修を離れた場所から受けてもよい。"
   ],
   [
    "ペトロフさんはおそらくどの回に出るか。",
    "第4回"
   ],
   [
    "ペトロフさんについて正しいものはどれか。",
    "申し込みの締め切り前にクインさんに連絡した。"
   ],
   [
    "ペトロフさんは何について尋ねているか。",
    "研修の資料があとで見られるかどうか"
   ]
  ]
 }
}
]);
