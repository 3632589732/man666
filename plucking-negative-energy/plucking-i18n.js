// Korean source → English, Japanese, Simplified Chinese, Traditional Chinese.
const PluckLanguage = (() => {
  const messages = {
    "오만원": ["50,000 won", "五万ウォン", "五万韩元", "五萬韓元"],
    "부정적인 생각 뽑기": ["Plucking Out Negative Thoughts", "ネガティブな思考を引っこ抜く", "拔掉负面念头", "拔掉負面念頭"],
    "부정적인 생각을 한 가닥씩 뽑아 주는 ASMR 게임": ["An ASMR game about plucking out negative thoughts, one strand at a time.", "ネガティブな思考を一本ずつ引き抜くASMRゲーム。", "一根一根拔掉负面念头的 ASMR 游戏。", "一根一根拔掉負面念頭的 ASMR 遊戲。"],
    "부정적인 생각 뽑기 · Plucking Out Negative Thoughts — 마이크 앞에서 렌즈를 향해 핀셋을 내민 진행자": ["Plucking Out Negative Thoughts — the host reaches toward the lens with tweezers beside a microphone.", "ネガティブな思考を引っこ抜く ― マイクの前でレンズにピンセットを向ける配信者。", "拔掉负面念头——主播在麦克风前，朝镜头伸出镊子。", "拔掉負面念頭——主播在麥克風前，朝鏡頭伸出鑷子。"],
    "언어": ["Language", "言語", "语言", "語言"],
    "브라우저 언어": ["Browser language", "ブラウザーの言語", "跟随浏览器", "跟隨瀏覽器"],
    "돌려 보기": ["Rotate the view", "視点を回す", "转动视角", "轉動視角"],
    "다시 열기": ["Reload", "開き直す", "重新打开", "重新開啟"],
    "도구 구입": ["Tool shop", "道具を買う", "购买工具", "購買工具"],
    "구입하기": ["Buy", "買う", "购买", "購買"],
    "기록 지우기": ["Erase progress", "記録を消す", "清除进度", "清除進度"],
    "기록을 지울까요?": ["Erase your progress?", "記録を消しますか？", "清除游戏进度？", "清除遊戲進度？"],
    "번 돈과 산 도구가 모두 없어지고 처음부터 시작해요.": ["Your earnings and purchased tools will be cleared. You’ll start from scratch.", "稼いだお金と買った道具がすべて消え、最初からになります。", "赚到的钱和买过的工具都会清空，游戏将从头开始。", "賺到的錢和買過的工具都會清空，遊戲將從頭開始。"],
    "그대로 두기": ["Keep progress", "残しておく", "保留进度", "保留進度"],
    "지우기": ["Erase", "消す", "清除", "清除"],
    "소리 켜고 끄기": ["Toggle sound", "音のオン・オフ", "切换声音", "切換聲音"],
    "혐규오락실": ["Hyeomgyu Arcade", "ヒョムギュのゲームセンター", "Hyeomgyu 游戏厅", "Hyeomgyu 遊戲廳"],
    "준비 중": ["Getting ready", "準備中", "准备中", "準備中"],
    "시작하기": ["Start", "はじめる", "开始", "開始"],
    "이어서 하기": ["Continue", "つづきから", "继续", "繼續"],
    "핀셋": ["Tweezers", "ピンセット", "镊子", "鑷子"],
    "집게": ["Tongs", "トング", "夹子", "夾子"],
    "테이프": ["Tape", "テープ", "胶带", "膠帶"],
    "목장갑": ["Glove", "軍手", "棉线手套", "棉線手套"],
    "갈퀴": ["Rake", "熊手", "耙子", "耙子"],
    "면도칼": ["Razor", "かみそり", "剃刀", "剃刀"],
    "돈뭉치": ["Cash", "札束", "钱捆", "錢捆"],
    "한 번에 한 가닥": ["One strand at a time.", "一本ずつ抜く。", "一次拔一根。", "一次拔一根。"],
    "한 번에 여러 가닥": ["Pull several strands at once.", "何本かまとめて抜く。", "一次拔好几根。", "一次拔好幾根。"],
    "넓게 한 움큼": ["Peel off a whole patch.", "広い範囲をごっそり。", "一贴揭走一大片。", "一貼揭走一大片。"],
    "손으로 크게 쥐어뜯기": ["Grab a fistful and yank.", "手でわしづかみにしてむしる。", "用手抓住一大把扯下来。", "用手抓住一大把扯下來。"],
    "한쪽을 통째로 긁어 뽑기": ["Rake out a whole side.", "片側を丸ごとかき取る。", "把一侧整片耙下来。", "把一側整片耙下來。"],
    "눈썹 위를 한 번에 날리기": ["Take everything above the brows off in one swipe.", "眉から上をひと振りで飛ばす。", "一刀削掉眉毛以上的部分。", "一刀削掉眉毛以上的部分。"],
    "한 사람에게 쥐여 주기": ["Press a wad of cash into one guest’s hand.", "ひとりの手に札束を握らせる。", "把一捆钱塞进一位客人手里。", "把一捆錢塞進一位客人手裡。"],
    "번 돈으로 새 도구를 살 수 있어요": ["Spend your earnings on new tools.", "稼いだお金で新しい道具が買えます。", "赚到的钱可以用来买新工具。", "賺到的錢可以用來買新工具。"],
    "오른쪽 동그라미를 밀어서 돌려 보세요": ["Drag the circle on the right to rotate the view.", "右の丸をドラッグして視点を回してみて。", "拖动右侧圆圈转动视角。", "拖動右側圓圈轉動視角。"],
    "눈썹 위를 가로로 쭉 그으세요": ["Swipe straight across above the eyebrows.", "眉の上を横にすっとなぞって。", "在眉毛上方横着划过去。", "在眉毛上方橫著划過去。"],
    "{tool}{particle} 먼저 사야 해요": ["Buy {tool} first.", "先に「{tool}」を買ってください。", "请先买{tool}。", "請先買{tool}。"],
    "{amount} 더 필요해요": ["You need {amount} more.", "あと{amount}必要です。", "还差{amount}。", "還差{amount}。"],
    "지금까지 {count}명": ["Guests served: {count}", "これまでに{count}人", "已接待{count}人", "已接待{count}人"],
    "도구 {count}개": ["Tools bought: {count}", "購入した道具 {count}個", "已购工具：{count}件", "已購工具：{count}件"],
    "너무 세게 당기면 끊어져요": ["Pull too hard and it snaps.", "強く引きすぎると切れます。", "拉得太用力会断。", "拉得太用力會斷。"],
    "얼굴을 누르면 쥐여 줘요": ["Tap their face to hand them the cash.", "顔をタップして札束を渡します。", "点客人的脸，把钱塞给对方。", "點客人的臉，把錢塞給對方。"],
    "조금 더 길게 당겨 보세요": ["Keep pulling a little farther.", "もう少し長く引っ張って。", "再往外拉一点。", "再往外拉一點。"],
    "남은 가닥이 있어요": ["There are still a few strands left.", "まだ抜き残しがあります。", "还剩几根没拔。", "還剩幾根沒拔。"],
    "머리카락을 집어서 당기세요": ["Grab a hair and pull.", "髪をつまんで引っ張って。", "夹住头发，往外拉。", "夾住頭髮，往外拉。"],
    "남은 털이 있어요": ["There are still fine hairs left.", "まだ産毛が残っています。", "还有细毛没拔。", "還有細毛沒拔。"],
    "남은 솜털을 집어서 당기세요": ["Grab the remaining fuzz and pull.", "残った産毛をつまんで引っ張って。", "夹住剩下的绒毛往外拉。", "夾住剩下的絨毛往外拉。"],
    "알림 37개": ["37 notifications", "通知37件", "37条通知", "37條通知"],
    "빈부격차에 대한 불만": ["The gap between rich and poor", "広がる貧富の差への不満", "对贫富差距的不满", "對貧富差距的不滿"],
    "집값에 대한 분노": ["Anger over house prices", "住宅価格への怒り", "对高房价的愤怒", "對高房價的憤怒"],
    "월세 걱정": ["How will I pay rent?", "家賃の心配", "担心交不起房租", "擔心交不起房租"],
    "전세사기에 대한 분노": ["Anger over rental deposit scams", "チョンセ保証金詐欺への怒り", "对全租房押金诈骗的愤怒", "對全租房押金詐騙的憤怒"],
    "최저임금으로는 못 산다는 생각": ["Minimum wage won’t pay the bills", "最低賃金じゃ暮らせない", "靠最低工资根本活不下去", "靠最低工資根本活不下去"],
    "비정규직 차별에 대한 불만": ["Temps get treated differently", "非正規雇用への差別に不満", "对非正式员工受歧视的不满", "對非正式員工受歧視的不滿"],
    "산업재해 사망에 대한 분노": ["Fury over deaths on the job", "労災死への怒り", "对工伤死亡的愤怒", "對工傷死亡的憤怒"],
    "위험의 외주화": ["Outsourcing the danger", "危険の外注化", "把危险外包出去", "把危險外包出去"],
    "하청의 하청 구조에 대한 의문": ["Why subcontract a subcontract?", "下請けの下請けって何だろう", "为什么要层层转包", "為什麼要層層轉包"],
    "장시간 노동에 대한 불만": ["Anger over long hours", "長時間労働への不満", "对长时间劳动的不满", "對長時間勞動的不滿"],
    "야간 노동자의 건강 걱정": ["What night shifts do to our health", "夜勤の人の健康が心配", "担心夜班工人的健康", "擔心夜班工人的健康"],
    "직장 내 괴롭힘": ["Workplace bullying", "職場のいじめ", "职场霸凌", "職場霸凌"],
    "갑질에 대한 분노": ["Anger at people abusing their power", "立場をかさに着る人への怒り", "对仗势欺人的愤怒", "對仗勢欺人的憤怒"],
    "퇴근 후 업무 연락에 대한 불만": ["Work messages after hours", "退勤後も届く仕事の連絡", "下班了还要回工作消息", "下班了還要回工作訊息"],
    "배달·택배 노동자 처우": ["How couriers are treated", "配達員の待遇", "外卖员和快递员的待遇", "外賣員和快遞員的待遇"],
    "청년 일자리 부족": ["Too few jobs for young people", "若者の働き口が足りない", "年轻人缺少工作机会", "年輕人缺少工作機會"],
    "노인 빈곤": ["Poverty in old age", "高齢者の貧困", "老年贫困", "老年貧困"],
    "연금 고갈 걱정": ["Will the pension fund run dry?", "年金が底をつく心配", "担心养老金耗尽", "擔心養老金耗盡"],
    "수도권 집중에 대한 불만": ["Everything’s centered on Seoul", "何もかも首都圏に集中する不満", "什么都挤在首都圈", "什麼都擠在首都圈"],
    "지방 소멸 걱정": ["Towns slowly emptying out", "地方が消えていく不安", "担心小城镇逐渐消亡", "擔心小城鎮逐漸消亡"],
    "학벌 차별": ["Judged by the school I went to", "学歴で差別されること", "因学历出身被歧视", "因學歷出身被歧視"],
    "입시 경쟁에 대한 회의": ["What’s the point of the exam race?", "受験競争って何のため？", "升学竞争到底为了什么", "升學競爭到底為了什麼"],
    "사교육비 부담": ["The cost of private tutoring", "塾代の負担", "补习费的压力", "補習費的壓力"],
    "저출생 대책에 대한 의문": ["Doubts about birth-rate policies", "少子化対策への疑問", "对低生育率对策的疑问", "對低生育率對策的疑問"],
    "육아휴직 눈치": ["The looks I get for taking parental leave", "育休を取るのに気を遣う", "休育儿假还得看人脸色", "休育兒假還得看人臉色"],
    "돌봄 노동의 가치": ["What care work is worth", "ケア労働の価値", "照护劳动的价值", "照護勞動的價值"],
    "경력 단절": ["A career cut short", "キャリアの中断", "职业生涯中断", "職業生涯中斷"],
    "성별 임금 격차": ["The gender pay gap", "男女の賃金格差", "性别薪酬差距", "性別薪酬差距"],
    "장애인 이동권": ["Disabled people’s right to get around", "障害のある人の移動の権利", "残障人士的出行权", "殘障人士的出行權"],
    "이주노동자 처우": ["How migrant workers are treated", "移住労働者の待遇", "外来劳工的待遇", "外來勞工的待遇"],
    "기후위기에 대한 불안": ["Anxiety over the climate crisis", "気候危機への不安", "对气候危机的焦虑", "對氣候危機的焦慮"],
    "미세먼지 걱정": ["Worry about fine dust in the air", "大気中の微小粒子が心配", "担心空气里的细颗粒物", "擔心空氣裡的細顆粒物"],
    "동물 학대에 대한 분노": ["Anger over animal cruelty", "動物虐待への怒り", "对虐待动物的愤怒", "對虐待動物的憤怒"],
    "자영업자 줄폐업 걱정": ["Small shops closing one after another", "個人商店が次々に閉まる不安", "担心小店一家接一家倒闭", "擔心小店一家接一家倒閉"],
    "불공정 채용에 대한 분노": ["Anger over rigged hiring", "不公平な採用への怒り", "对招聘不公的愤怒", "對招聘不公的憤怒"],
    "세금이 어디 쓰이는지에 대한 의문": ["Where do our taxes go?", "税金はどこに消えるの？", "税款到底花到哪儿了", "稅款到底花到哪兒了"],
    "과도한 규제에 대한 불만": ["Frustration with excessive rules", "過剰な規制への不満", "对过度监管的不满", "對過度監管的不滿"],
    "정치에 대한 불신": ["Distrust of politicians", "政治への不信", "不信任政治", "不信任政治"],
    "언론에 대한 불신": ["Distrust of the media", "報道への不信", "不信任媒体", "不信任媒體"],
    "혐오 표현에 대한 문제 제기": ["Calling out hate speech", "ヘイトスピーチに異を唱える", "对仇恨言论提出质疑", "對仇恨言論提出質疑"],
    "아동 학대": ["Child abuse", "児童虐待", "虐待儿童", "虐待兒童"],
    "학교 폭력": ["Violence at school", "学校での暴力", "校园暴力", "校園暴力"],
    "교권 침해": ["Teachers’ authority under attack", "教師の権限が侵されること", "教师权益受侵害", "教師權益受侵害"],
    "군대 내 부조리": ["Abuse in the military", "軍隊の理不尽なしごき", "军队里的霸凌陋习", "軍隊裡的霸凌陋習"],
    "고독사": ["Dying alone", "孤独死", "孤独死", "孤獨死"],
    "지방 의료 공백": ["Towns left without doctors", "地方の医療空白", "地方医疗资源短缺", "地方醫療資源短缺"],
    "응급실 뺑뺑이에 대한 분노": ["Turned away by ER after ER", "救急のたらい回しへの怒り", "对急诊互相推诿的愤怒", "對急診互相推諉的憤怒"],
    "정신건강 치료비 부담": ["The cost of mental health care", "心の治療にかかる費用", "心理治疗费用的压力", "心理治療費用的壓力"],
    "학자금 대출 부담": ["The weight of student loans", "奨学金返済の重荷", "助学贷款的负担", "助學貸款的負擔"],
    "가계부채 걱정": ["Worry about household debt", "家計の借金が心配", "担心家庭负债", "擔心家庭負債"],
    "물가에 대한 불만": ["Everything costs too much", "物価高への不満", "什么都太贵了", "什麼都太貴了"],
    "반지하·고시원 주거 문제": ["Life in basement flats and tiny rented rooms", "半地下や考試院の住環境", "半地下室和考试院的居住问题", "半地下室和考試院的居住問題"],
    "청년 고립": ["Young people living in isolation", "孤立する若者", "年轻人陷入孤立", "年輕人陷入孤立"],
    "노동조합 할 권리": ["The right to unionize", "労働組合をつくる権利", "组织工会的权利", "組織工會的權利"],
    "감정노동자 보호": ["Protecting workers paid to smile", "感情労働者の保護", "保护从事情绪劳动的人", "保護從事情緒勞動的人"],
    "디지털 성범죄 처벌 수위": ["Penalties for digital sex crimes", "デジタル性犯罪への刑罰の重さ", "网络性犯罪的处罚力度", "網路性犯罪的處罰力度"],
    "재벌 세습에 대한 의문": ["Why do chaebols pass from parent to child?", "財閥の世襲への疑問", "为什么财阀能代代相传", "為什麼財閥能代代相傳"],
    "부동산 투기에 대한 분노": ["Anger over property speculation", "不動産投機への怒り", "对炒房的愤怒", "對炒房的憤怒"],
    "나는 쓸모없는 인간이다": ["I’m useless.", "自分は役立たずだ", "我是个没用的人", "我是個沒用的人"],
    "다 귀찮다": ["Everything feels like a chore.", "何もかも面倒だ", "什么都嫌麻烦", "什麼都嫌麻煩"],
    "내일 출근하기 싫다": ["I don’t want to go to work tomorrow.", "明日、仕事行きたくない", "明天不想上班", "明天不想上班"],
    "알람 다섯 번째 끄는 중": ["Hitting snooze for the fifth time.", "アラームを止めるの、これで5回目", "第五次按掉闹钟", "第五次按掉鬧鐘"],
    "아무도 날 안 좋아한다": ["Nobody likes me.", "誰も私のこと好きじゃない", "没人喜欢我", "沒人喜歡我"],
    "이번 생은 망했다": ["This life’s a write-off.", "今世はもうダメだ", "这辈子算是完了", "這輩子算是完了"],
    "오늘도 야식 시킬 것 같다": ["I’ll order late-night food again.", "今日も夜食を頼みそう", "今晚估计又要点夜宵", "今晚估計又要點夜宵"],
    "통장 잔고 보기 무섭다": ["Too scared to check my balance.", "口座残高を見るのが怖い", "不敢看账户余额", "不敢看賬戶餘額"],
    "다들 나보다 잘 산다": ["Everyone’s doing better than me.", "みんな私よりうまくやってる", "大家都过得比我好", "大家都過得比我好"],
    "운동은 내일부터": ["I’ll start exercising tomorrow.", "運動は明日から", "明天再开始锻炼", "明天再開始鍛鍊"],
    "씻기 귀찮다": ["Can’t be bothered to shower.", "お風呂が面倒", "懒得洗澡", "懶得洗澡"],
    "답장하기 싫다": ["I don’t feel like replying.", "返信したくない", "不想回消息", "不想回訊息"],
    "저 사람이 날 싫어하는 것 같다": ["I think they hate me.", "あの人、私のこと嫌いかも", "那个人好像讨厌我", "那個人好像討厭我"],
    "아까 한 말 곱씹는 중": ["Replaying what I said earlier.", "さっきの一言を反芻してる", "还在反复琢磨刚才那句话", "還在反覆琢磨剛才那句話"],
    "그때 왜 그랬을까": ["Why did I do that?", "なんであんなことしたんだろう", "当时为什么要那样", "當時為什麼要那樣"],
    "해 봤자 안 될 거다": ["It won’t work even if I try.", "どうせやっても無理だ", "试了也没用", "試了也沒用"],
    "연락 올 사람이 없다": ["Nobody’s going to text me.", "連絡をくれる人がいない", "没人会给我发消息", "沒人會給我發訊息"],
    "주말 내내 누워만 있었다": ["Spent the whole weekend in bed.", "週末ずっと寝転がってた", "整个周末都躺着", "整個週末都躺著"],
    "방 청소 언제 하지": ["When will I clean my room?", "いつ部屋を片づけよう", "什么时候才会收拾房间", "什麼時候才會收拾房間"],
    "카드값 걱정": ["Dreading the credit card bill.", "カードの請求が心配", "担心信用卡账单", "擔心信用卡賬單"],
    "다 내 잘못이다": ["It’s all my fault.", "全部自分のせいだ", "全都是我的错", "全都是我的錯"],
    "나만 뒤처졌다": ["I’m the only one falling behind.", "自分だけ出遅れた", "只有我掉队了", "只有我掉隊了"],
    "자기 전에 휴대폰 세 시간": ["Three hours on my phone before bed.", "寝る前のスマホ、3時間", "睡前刷手机三小时", "睡前刷手機三小時"],
    "약속 취소하고 싶다": ["I want to cancel my plans.", "約束をキャンセルしたい", "想把约给推了", "想把約給推了"],
    "남들 눈에 내가 어떻게 보일까": ["How do I look to everyone else?", "人からどう見えてるんだろう", "别人怎么看我", "別人怎麼看我"],
    "누가 나 대신 살아 줬으면": ["Wish someone could live my life for me.", "誰か代わりに生きてほしい", "真想有人替我活", "真想有人替我活"],
    "오늘도 할 말을 못 했다": ["Once again, I didn’t speak up.", "今日も言いたいことが言えなかった", "今天又没把想说的话说出口", "今天又沒把想說的話說出口"],
    "지르고 후회할 쇼핑": ["Another buy I’ll regret.", "また衝動買いして後悔しそう", "买完肯定又后悔", "買完肯定又後悔"],
    "상사 욕": ["Cursing my boss.", "上司の悪口", "骂老板", "罵老闆"],
    "다 때려치우고 싶다": ["I want to quit everything.", "全部投げ出したい", "真想全都不干了", "真想全都不幹了"],
    "아침에 눈 뜨기 싫다": ["I don’t want to wake up in the morning.", "朝、目を開けたくない", "早上不想睁眼", "早上不想睜眼"],
    "무기력": ["Listlessness", "無気力", "提不起劲", "提不起勁"],
    "열등감": ["Feeling inferior", "劣等感", "自卑", "自卑"],
    "질투": ["Jealousy", "嫉妬", "嫉妒", "嫉妒"],
    "자기혐오": ["Self-loathing", "自己嫌悪", "自我厌恶", "自我厭惡"],
    "사는 게 재미없다": ["Life feels dull.", "生きててもつまらない", "活着好没意思", "活著好沒意思"],
    "또 미뤘다": ["Put it off again.", "また先延ばしした", "又拖到以后了", "又拖到以後了"],
    "거울 보기 싫다": ["I hate looking in the mirror.", "鏡を見たくない", "不想照镜子", "不想照鏡子"],
    "내 편이 없다": ["No one’s on my side.", "味方がいない", "没人站在我这边", "沒人站在我這邊"],
    "나 같은 걸 누가 써 주나": ["Who would hire someone like me?", "私なんか誰が雇ってくれるの", "谁会雇我这种人", "誰會僱我這種人"],
    "사람 만나기 무섭다": ["I’m scared to see people.", "人に会うのが怖い", "害怕见人", "害怕見人"],
    "빨래가 산더미": ["A mountain of laundry.", "洗濯物が山積み", "衣服堆成山", "衣服堆成山"],
    "잠이 안 온다": ["I can’t sleep.", "眠れない", "睡不着", "睡不著"],
    "의심하는 마음": ["The ability to doubt", "疑う心", "质疑之心", "質疑之心"],
    "질문하는 습관": ["The habit of asking questions", "問いかける習慣", "提问的习惯", "提問的習慣"],
    "분노할 줄 아는 마음": ["The capacity for anger", "怒ることのできる心", "懂得愤怒的心", "懂得憤怒的心"],
    "남의 아픔을 느끼는 마음": ["Feeling someone else’s pain", "人の痛みを感じる心", "感受他人痛苦的心", "感受他人痛苦的心"],
    "부끄러움을 아는 마음": ["A sense of shame", "恥を知る心", "知耻之心", "知恥之心"],
    "상상력": ["Imagination", "想像力", "想象力", "想象力"],
    "비판적 사고": ["Critical thinking", "批判的思考", "批判性思维", "批判性思維"],
    "연대감": ["Solidarity", "連帯感", "团结意识", "團結意識"],
    "잊지 않는 기억력": ["The ability to remember", "忘れずにいる力", "不轻易遗忘的能力", "不輕易遺忘的能力"],
    "\"아니요\"라고 말하는 힘": ["The power to say no", "「いいえ」と言う力", "说“不”的勇气", "說“不”的勇氣"],
    "판단력": ["Judgment", "判断力", "判断力", "判斷力"],
    "호기심": ["Curiosity", "好奇心", "好奇心", "好奇心"],
    "나만의 취향": ["My own taste", "自分だけの好み", "我自己的喜好", "我自己的喜好"],
    "고집": ["Stubbornness", "頑固さ", "倔强", "倔強"],
    "유머 감각": ["A sense of humor", "ユーモアのセンス", "幽默感", "幽默感"],
    "꿈": ["Dreams", "夢", "梦想", "夢想"]
  };

  const languages = ['ko', 'en', 'ja', 'zh-Hans', 'zh-Hant'];
  const storageKey = 'pluck.language';
  const select = document.getElementById('languageSelect');
  const query = new URL(location.href).searchParams;
  const valid = value => value === 'auto' || languages.includes(value);

  function readPreference() {
    if (valid(query.get('lang'))) return query.get('lang');
    try {
      const saved = localStorage.getItem(storageKey);
      if (valid(saved)) return saved;
    } catch { /* Storage may be unavailable in private or embedded sessions. */ }
    return 'auto';
  }

  function resolve(preference) {
    if (preference !== 'auto') return preference;
    for (const tag of [...(navigator.languages || []), navigator.language]) {
      try {
        const locale = new Intl.Locale(tag);
        if (locale.language === 'zh') return locale.maximize().script === 'Hant' ? 'zh-Hant' : 'zh-Hans';
        if (languages.includes(locale.language)) return locale.language;
      } catch { /* Check the next preferred language. */ }
    }
    return 'ko';
  }

  const preference = readPreference();
  const language = resolve(preference);
  const column = languages.indexOf(language) - 1;
  function text(source, values) {
    const pattern = messages[source]?.[column] ?? source;
    return values ? pattern.replace(/\{(\w+)\}/g, (_, name) => values[name]) : pattern;
  }

  // The Korean source text is also the message key. Only translate authored UI.
  document.documentElement.lang = language;
  if (language !== 'ko') {
    for (const el of document.querySelectorAll('[data-i18n]')) {
      const source = Array.from(el.childNodes, node => node.nodeName === 'BR' ? ' ' : node.textContent).join('');
      el.textContent = text(source);
    }
  }
  for (const attr of ['aria-label', 'title', 'content']) {
    for (const el of document.querySelectorAll('[data-i18n-' + attr + ']')) {
      el.setAttribute(attr, text(el.getAttribute(attr)));
    }
  }
  document.getElementById('languageName').textContent = select.querySelector('[value="' + language + '"]').textContent;
  select.value = preference;

  select.addEventListener('change', () => {
    const next = select.value;
    if (!valid(next)) return;
    const url = new URL(location.href);
    try {
      if (next === 'auto') localStorage.removeItem(storageKey);
      else localStorage.setItem(storageKey, next);
      url.searchParams.delete('lang');
    } catch { url.searchParams.set('lang', next); }
    history.replaceState(history.state, '', url);
    // The title is the only picker. A new locale gets its own pre-rendered 3D notes.
    if (resolve(next) !== language) location.reload();
  });

  const numbers = new Intl.NumberFormat(language);
  const compact = new Intl.NumberFormat(language, { notation: 'compact', maximumFractionDigits: 1 });
  function won(value) {
    return language === 'ko' ? numbers.format(value) + '원' : '₩' + numbers.format(value);
  }
  function shortWon(value) {
    if (language !== 'ko') return '₩' + compact.format(value);
    return value >= 10000 && value % 10000 === 0 ? numbers.format(value / 10000) + '만원' : won(value);
  }
  document.getElementById('moneyN').textContent = won(0);
  return { language, text, won, shortWon, numbers };
})();
