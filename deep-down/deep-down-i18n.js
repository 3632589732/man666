// Korean source → English, Japanese, Simplified Chinese, Traditional Chinese.
const DeepDownLanguage = (() => {
  const messages = {
    "SNACK": ["SNACK", "スナック", "零食", "零食"],
    "NEW": ["NEW", "新発売", "新品", "新品"],
    "표토": ["Topsoil", "表土", "表土", "表土"],
    "점토": ["Clay", "粘土", "黏土", "黏土"],
    "자갈": ["Gravel", "砂利", "砾石", "礫石"],
    "사암": ["Sandstone", "砂岩", "砂岩", "砂岩"],
    "석회암": ["Limestone", "石灰岩", "石灰岩", "石灰岩"],
    "암반": ["Bedrock", "岩盤", "基岩", "基岩"],
    "맨손": ["Bare hands", "素手", "双手", "雙手"],
    "나뭇가지": ["Twig", "木の枝", "树枝", "樹枝"],
    "뾰족한 돌": ["Sharp stone", "とがった石", "尖石", "尖石"],
    "돌곡괭이": ["Stone pickaxe", "石のつるはし", "石镐", "石鎬"],
    "새우맛": ["Shrimp", "えび味", "鲜虾味", "鮮蝦味"],
    "감자칩": ["Potato chips", "ポテトチップス", "薯片", "薯片"],
    "양파맛 링": ["Onion rings", "オニオンリング", "洋葱圈", "洋蔥圈"],
    "초코 과자": ["Choco bites", "チョコスナック", "巧克力脆", "巧克力脆"],
    "케첩": ["Ketchup", "ケチャップ", "番茄酱", "番茄醬"],
    "파란 페트병 뚜껑": ["Blue plastic bottle cap", "青いペットボトルのふた", "蓝色塑料瓶盖", "藍色塑膠瓶蓋"],
    "빨간 페트병 뚜껑": ["Red plastic bottle cap", "赤いペットボトルのふた", "红色塑料瓶盖", "紅色塑膠瓶蓋"],
    "빵 끈": ["Bread bag tie", "パン袋の留め具", "面包袋扎丝", "麵包袋扎絲"],
    "고무줄": ["Rubber band", "輪ゴム", "橡皮筋", "橡皮筋"],
    "아이스크림 막대": ["Ice pop stick", "アイスの棒", "冰棒棍", "冰棒棍"],
    "사탕 껍질": ["Candy wrapper", "あめの包み紙", "糖纸", "糖紙"],
    "구부러진 빨대": ["Bent drinking straw", "折れ曲がったストロー", "弯折的吸管", "彎折的吸管"],
    "영수증": ["Receipt", "レシート", "购物小票", "購物收據"],
    "새우맛 과자 봉지": ["Shrimp snack bag", "えびせんの袋", "虾条袋", "蝦條袋"],
    "요구르트병": ["Yogurt drink bottle", "乳酸菌飲料の空き容器", "酸奶饮料瓶", "優酪乳飲料瓶"],
    "일회용 숟가락": ["Disposable spoon", "使い捨てのスプーン", "一次性勺子", "免洗湯匙"],
    "나무젓가락 한 짝": ["Single wooden chopstick", "割り箸の片方", "一根木筷子", "一根木筷子"],
    "병뚜껑": ["Metal bottle cap", "王冠", "金属瓶盖", "金屬瓶蓋"],
    "캔 따개": ["Can pull tab", "缶のプルタブ", "易拉罐拉环", "飲料罐拉環"],
    "초록 페트병 뚜껑": ["Green plastic bottle cap", "緑のペットボトルのふた", "绿色塑料瓶盖", "綠色塑膠瓶蓋"],
    "볼펜 뚜껑": ["Pen cap", "ボールペンのキャップ", "圆珠笔帽", "原子筆蓋"],
    "케첩 봉지": ["Ketchup packet", "ケチャップの小袋", "番茄酱小包", "番茄醬小包"],
    "감자칩 봉지": ["Potato chip bag", "ポテトチップスの袋", "薯片袋", "洋芋片袋"],
    "양파맛 링 봉지": ["Onion ring snack bag", "オニオンリング菓子の袋", "洋葱圈零食袋", "洋蔥圈零食袋"],
    "다 쓴 건전지": ["Dead battery", "使い切った乾電池", "没电的电池", "沒電的電池"],
    "일회용 라이터": ["Disposable lighter", "使い捨てライター", "一次性打火机", "拋棄式打火機"],
    "단추": ["Button", "ボタン", "纽扣", "紐扣"],
    "머리끈": ["Hair tie", "髪ゴム", "扎头发的皮筋", "髮圈"],
    "장난감 블록 한 조각": ["Toy brick", "おもちゃのブロックひとつ", "一块玩具积木", "一塊玩具積木"],
    "구슬": ["Marble", "ビー玉", "玻璃弹珠", "玻璃彈珠"],
    "부러진 빗": ["Broken comb", "折れたくし", "断裂的梳子", "斷裂的梳子"],
    "금색 페트병 뚜껑": ["Gold plastic bottle cap", "金色のペットボトルのふた", "金色塑料瓶盖", "金色塑膠瓶蓋"],
    "인형 눈알": ["Doll’s eye", "人形の目玉", "玩偶的眼珠", "玩偶的眼珠"],
    "양말 한 짝": ["Single sock", "片方だけの靴下", "一只袜子", "一隻襪子"],
    "열쇠 없는 열쇠고리": ["Key ring with no keys", "鍵のないキーホルダー", "没有钥匙的钥匙圈", "沒有鑰匙的鑰匙圈"],
    "CD 조각": ["CD fragment", "CDのかけら", "光盘碎片", "光碟碎片"],
    "빈 뽑기 캡슐": ["Empty toy capsule", "空のガチャカプセル", "空扭蛋壳", "空扭蛋殼"],
    "코팅된 네잎클로버": ["Laminated four-leaf clover", "ラミネートされた四つ葉のクローバー", "塑封的四叶草", "護貝的四葉草"],
    "하트 모양 돌멩이": ["Heart-shaped pebble", "ハート形の小石", "心形小石子", "心形小石子"],
    "깨진 손거울 조각": ["Shard of a hand mirror", "割れた手鏡のかけら", "小手镜碎片", "小手鏡碎片"],
    "반쯤 녹은 향초": ["Half-melted scented candle", "半分溶けたアロマキャンドル", "融了一半的香薰蜡烛", "融了一半的香氛蠟燭"],
    "밑줄 친 책 한 장": ["Book page with a line underlined", "線が引いてある本の一ページ", "一张画了下划线的书页", "一張畫了底線的書頁"],
    "야광 별 스티커": ["Glow-in-the-dark star sticker", "暗闇で光る星のシール", "夜光星星贴纸", "夜光星星貼紙"],
    "깨진 토기 조각": ["Earthenware shard", "割れた土器のかけら", "碎陶片", "碎陶片"],
    "생선 뼈": ["Fish bone", "魚の骨", "鱼骨", "魚骨"],
    "엽전": ["Old coin with a square hole", "四角い穴のあいた古銭", "方孔钱", "方孔錢"],
    "사기 조각": ["Porcelain shard", "磁器のかけら", "碎瓷片", "碎瓷片"],
    "담배꽁초": ["Cigarette butt", "たばこの吸い殻", "烟头", "菸蒂"],
    "녹슨 못": ["Rusty nail", "さびた釘", "生锈的钉子", "生鏽的釘子"],
    "유리병 조각": ["Glass bottle shard", "ガラス瓶のかけら", "玻璃瓶碎片", "玻璃瓶碎片"],
    "흰 페트병 뚜껑": ["White plastic bottle cap", "白いペットボトルのふた", "白色塑料瓶盖", "白色塑膠瓶蓋"],
    "초코 과자 봉지": ["Chocolate snack bag", "チョコスナックの袋", "巧克力零食袋", "巧克力零食袋"],
    "빨대": ["Drinking straw", "ストロー", "吸管", "吸管"],
    "작은 부품": ["Small component", "小さな部品", "小零件", "小零件"],
    "칩": ["Chip", "チップ", "芯片", "晶片"],
    "점토층을 팔 수 있다.": ["It can dig through clay.", "粘土の層を掘れる。", "可以挖开黏土层。", "可以挖開黏土層。"],
    "자갈층을 팔 수 있다.": ["It can dig through gravel.", "砂利の層を掘れる。", "可以挖开砾石层。", "可以挖開礫石層。"],
    "사암과 석회암을 팔 수 있다.": ["It can dig through sandstone and limestone.", "砂岩と石灰岩を掘れる。", "可以挖开砂岩和石灰岩。", "可以挖開砂岩和石灰岩。"],
    "흔함": ["Common", "よくある", "常见", "常見"],
    "드묾": ["Uncommon", "珍しい", "少见", "少見"],
    "희귀": ["Rare", "めったにない", "稀有", "稀有"],
    "아무도 안 볼 때 쓰레기를 바닥에 버린다.": ["I drop litter when nobody’s looking.", "誰も見ていないと、ごみをそのへんに捨てる。", "没人看见的时候，我会随手把垃圾扔在地上。", "沒人看見的時候，我會隨手把垃圾扔在地上。"],
    "엘리베이터에 누가 뛰어오면 닫힘 버튼을 누른다.": ["When someone runs for the elevator, I press the close button.", "エレベーターに誰かが駆けてくると、閉じるボタンを押す。", "有人跑来赶电梯，我就按关门键。", "有人跑來趕電梯，我就按關門鍵。"],
    "화장실에서 손을 안 씻고 나올 때가 있다.": ["Sometimes I leave the restroom without washing my hands.", "トイレで手を洗わずに出ることがある。", "有时候上完厕所我不洗手就出来了。", "有時候上完廁所我不洗手就出來了。"],
    "바닥에 떨어진 걸 주워 먹고 아무 일 없던 척한다.": ["I eat food I’ve dropped on the floor and act like nothing happened.", "床に落ちたものを拾って食べて、何事もなかった顔をする。", "吃的掉在地上，我会捡起来吃掉，再装作什么都没发生。", "吃的掉在地上，我會撿起來吃掉，再裝作什麼都沒發生。"],
    "코를 파서 의자 밑에 붙인다.": ["I pick my nose and wipe it under my chair.", "鼻をほじって、椅子の裏につける。", "我抠完鼻子，把鼻屎抹在椅子底下。", "我摳完鼻子，把鼻屎抹在椅子底下。"],
    "남의 집 화장실 수납장을 열어 본다.": ["I open the bathroom cabinets in other people’s homes.", "よその家で洗面所の棚を開けてみる。", "我会打开别人家卫生间的柜子看一眼。", "我會開啟別人家衛生間的櫃子看一眼。"],
    "방귀를 뀌고 옆 사람을 쳐다본다.": ["I fart and look at the person next to me.", "おならをして、隣の人を見る。", "放了屁，我就看一眼旁边的人。", "放了屁，我就看一眼旁邊的人。"],
    "친구가 자리를 비우면 휴대폰 화면을 훔쳐본다.": ["When a friend steps away, I peek at their phone screen.", "友だちが席を外すと、その子のスマホの画面をのぞく。", "朋友一走开，我就偷看对方的手机屏幕。", "朋友一走開，我就偷看對方的手機螢幕。"],
    "귀를 파고 손가락 냄새를 맡는다.": ["I pick my ear and then sniff my finger.", "耳をほじったあと、指のにおいをかぐ。", "我掏完耳朵会闻一下手指。", "我掏完耳朵會聞一下手指。"],
    "벗은 양말 냄새를 한 번 맡고 빨래통에 넣는다.": ["I sniff my socks once before I toss them in the laundry.", "脱いだ靴下は、一度においをかいでから洗濯かごに入れる。", "脱下来的袜子，我会先闻一下再扔进洗衣篮。", "脫下來的襪子，我會先聞一下再扔進洗衣籃。"],
    "공용 냉장고에서 남의 것을 한 입 먹은 적이 있다.": ["I’ve taken a bite of someone else’s food from a shared fridge.", "共用の冷蔵庫にあった人のものを、一口食べたことがある。", "我吃过一口别人放在公用冰箱里的东西。", "我吃過一口別人放在公用冰箱裡的東西。"],
    "거스름돈을 더 받고 그냥 나왔다.": ["They gave me too much change. I just walked away.", "お釣りを多くもらって、そのまま店を出た。", "人家多找了我钱，我直接走了。", "人家多找了我錢，我直接走了。"],
    "길에 침을 뱉고 주위를 둘러본다.": ["I spit on the street, then look around.", "道につばを吐いてから、あたりを見回す。", "我往路上吐口痰，再看看周围有没有人。", "我往路上吐口痰，再看看周圍有沒有人。"],
    "분리수거가 귀찮으면 일반 쓰레기에 섞어 버린다.": ["When I can’t be bothered to sort the recycling, I put it in the trash.", "分別が面倒だと、普通のごみに混ぜて捨てる。", "懒得分类的时候，我就把可回收物混进普通垃圾。", "懶得分類的時候，我就把可回收物混進普通垃圾。"],
    "남이 넘어지면 일단 웃음이 나온다.": ["When someone trips, my first reaction is to laugh.", "誰かが転ぶと、まず笑ってしまう。", "别人一摔跤，我的第一反应就是笑。", "別人一摔跤，我的第一反應就是笑。"],
    "친구가 잘 안 풀리면 조금 안심이 된다.": ["I feel a little relieved when things go badly for a friend.", "友だちがうまくいってないと、少しほっとする。", "朋友过得不顺，我会稍稍松口气。", "朋友過得不順，我會稍稍鬆口氣。"],
    "헤어진 사람 계정을 부계정으로 들어가 본다.": ["I use a second account to look up my ex.", "別れた相手のアカウントを裏アカで見にいく。", "我用小号去看前任的账号。", "我用小號去看前任的賬號。"],
    "축의금 낸 액수를 적어 둔다.": ["I keep track of how much I give at weddings.", "自分が包んだご祝儀の額をメモしておく。", "我把每次随的份子钱都记下来。", "我把每次包的禮金金額都記下來。"],
    "아는 사람이 보이면 휴대폰을 꺼내 못 본 척한다.": ["When I spot someone I know, I take out my phone and pretend I didn’t see them.", "知り合いを見かけると、スマホを出して気づかなかったふりをする。", "看见熟人，我就掏出手机，假装没看见。", "看見熟人，我就掏出手機，假裝沒看見。"],
    "읽지 않은 책을 읽은 척한다.": ["I pretend I’ve read books I haven’t.", "読んでいない本を、読んだふりをする。", "没读过的书，我也会装作读过。", "沒讀過的書，我也會裝作讀過。"],
    "단체 사진에서 내 얼굴만 확인한다.": ["In group photos, I only check my own face.", "集合写真では自分の顔だけ確認する。", "看合照时，我只看自己的脸。", "看合照時，我只看自己的臉。"],
    "남의 프로필 사진을 확대해서 본다.": ["I zoom in on other people’s profile pictures.", "人のプロフィール写真を拡大して見る。", "我会把别人的头像放大了看。", "我會把別人的頭像放大了看。"],
    "자리를 양보하기 싫어서 자는 척한다.": ["I pretend to be asleep so I don’t have to give up my seat.", "席を譲りたくなくて、寝たふりをする。", "不想让座，我就装睡。", "不想讓座，我就裝睡。"],
    "뒷담화에 맞장구쳐 놓고 나는 안 했다고 생각한다.": ["I nod along when people gossip, then tell myself I didn’t join in.", "陰口に相づちを打っておいて、自分は言ってないと思っている。", "别人说坏话我跟着附和，回头却觉得自己没说。", "別人說壞話我跟著附和，回頭卻覺得自己沒說。"],
    "부고를 들으면 가야 하는 사이인지부터 따진다.": ["When I hear someone has died, I first work out if we were close enough for me to go.", "訃報を聞くと、まず自分は葬儀に行くほどの仲か考える。", "听到谁去世了，我先盘算我们的交情够不够我去一趟。", "聽到誰去世了，我先盤算我們的交情夠不夠我去一趟。"],
    "선물 받은 걸 다른 사람에게 다시 선물한다.": ["I pass gifts I’ve been given on to other people.", "もらったプレゼントを別の人に贈る。", "别人送我的礼物，我会转手送人。", "別人送我的禮物，我會轉手送人。"],
    "친한 사람이 잘되면 축하하면서 배가 아프다.": ["When someone close to me does well, I congratulate them and feel jealous.", "親しい人がうまくいくと、おめでとうと言いながら内心妬んでいる。", "亲近的人有了好事，我嘴上道喜，心里却泛酸。", "親近的人有了好事，我嘴上道喜，心裡卻泛酸。"],
    "누가 아프다고 하면 얼마나 귀찮아질지부터 생각한다.": ["When someone says they’re sick, I first think about how much trouble it’ll be for me.", "誰かが具合が悪いと言うと、まず自分にどれだけ手間がかかるか考える。", "别人说自己病了，我先想这会给我添多少麻烦。", "別人說自己病了，我先想這會給我添多少麻煩。"],
    "남이 망한 이야기를 일부러 찾아 읽는다.": ["I go looking for stories about other people’s failures.", "人が失敗した話を、わざわざ探して読む。", "我会特意找别人栽跟头的故事来看。", "我會特意找別人栽跟頭的故事來看。"],
    "사과하면서 속으로는 내가 맞다고 생각한다.": ["Even as I apologize, I still think I’m right.", "謝りながらも、心の中では自分が正しいと思っている。", "道着歉，我心里还觉得自己是对的。", "道著歉，我心裡還覺得自己是對的。"],
    "누가 깨뜨리고 갔다.": ["Someone broke it and walked away.", "誰かが割って、そのまま行った。", "有人把它打碎就走了。", "有人把它打碎就走了。"],
    "누가 발라 먹고 던졌다.": ["Someone picked it clean and tossed it.", "誰かが身をほぐして食べて、投げ捨てた。", "有人把肉剔干净吃了，随手一扔。", "有人把肉剔乾淨吃了，隨手一扔。"],
    "누가 흘린 줄도 모르고 갔다.": ["Someone dropped it without even noticing.", "誰かが落としたことにも気づかずに行った。", "有人掉了东西，毫无察觉地走了。", "有人掉了東西，毫無察覺地走了。"],
    "누가 깨고 발로 밀어 넣었다.": ["Someone broke it and nudged it in with their foot.", "誰かが割って、足で奥へ押し込んだ。", "有人打碎了它，用脚把它拨了进去。", "有人打碎了它，用腳把它撥了進去。"],
    "누가 피우다 튕겼다.": ["Someone took a drag and flicked it away.", "誰かが吸いかけを指ではじいた。", "有人抽了几口，随手弹了出去。", "有人抽了幾口，隨手彈了出去。"],
    "누가 박다 흘렸다.": ["Someone dropped it while hammering.", "誰かが打ちつける途中で落とした。", "有人钉钉子时掉了一颗。", "有人釘釘子時掉了一顆。"],
    "누가 마시고 깼다.": ["Someone drank from it, then broke it.", "誰かが飲んで、瓶を割った。", "有人喝完就把瓶子打碎了。", "有人喝完就把瓶子打碎了。"],
    "누가 따서 던졌다.": ["Someone twisted it off and tossed it.", "誰かがふたを開けて投げた。", "有人拧下来，随手一扔。", "有人擰下來，隨手一扔。"],
    "누가 걸어가며 먹고 놓았다.": ["Someone ate as they walked and left it behind.", "誰かが歩きながら食べて、置いていった。", "有人边走边吃，把它留在了身后。", "有人邊走邊吃，把它留在了身後。"],
    "누가 다 쓰고 뱉었다.": ["Someone was done with it and spat it out.", "誰かが使い終えて、口から吐き出した。", "有人用完，就把它从嘴里吐了出来。", "有人用完，就把它從嘴裡吐了出來。"],
    "위에서 뭘 고치다 떨어뜨렸다.": ["Someone up above dropped it while fixing something.", "上で誰かが何かを直していて落とした。", "上面有人修东西时失手掉下来的。", "上面有人修東西時失手掉下來的。"],
    "위에서는 이제 안 쓰는 것.": ["They don’t use this up there anymore.", "上ではもう使わなくなったもの。", "上面已经用不着这东西了。", "上面已經用不著這東西了。"],
    "나는 생각보다 예민한 사람이다.": ["I’m more sensitive than I thought.", "自分で思っていたより、私は繊細だ。", "我比自己以为的更敏感。", "我比自己以為的更敏感。"],
    "나는 혼자 있어야 충전되는 사람이다.": ["I need to be alone to recharge.", "私はひとりにならないと元気が戻らない。", "我得独处才能缓过劲来。", "我得獨處才能緩過勁來。"],
    "나는 비 오는 날을 좋아하는 사람이었다.": ["I used to love rainy days.", "そういえば、私は雨の日が好きだった。", "我以前是喜欢雨天的。", "我以前是喜歡雨天的。"],
    "나는 남들보다 감정이 깊은 편이다.": ["I tend to feel things more deeply than other people.", "私は人よりも物事を深く感じるほうだ。", "我好像比别人更容易动感情。", "我好像比別人更容易動感情。"],
    "그때 화가 났던 건 사실 서운해서였다.": ["I was angry then because my feelings were hurt.", "あのとき怒ったのは、本当は寂しかったからだ。", "那时我生气，其实是因为心里委屈。", "那時我生氣，其實是因為心裡委屈。"],
    "나는 늘 인정받고 싶었던 것 같다.": ["I think I’ve always wanted someone to recognize my worth.", "私はずっと、誰かに認めてほしかったんだと思う。", "我好像一直都想得到别人的认可。", "我好像一直都想得到別人的認可。"],
    "내가 사람을 피하는 건 상처받기 싫어서다.": ["I avoid people because I don’t want to get hurt.", "人を避けるのは、傷つきたくないからだ。", "我躲着别人，是因为怕受伤。", "我躲著別人，是因為怕受傷。"],
    "나는 너무 착해서 늘 손해를 본다.": ["I’m too nice, and I always end up losing out.", "私はお人よしすぎて、いつも損をする。", "我就是太好说话，所以总吃亏。", "我就是太好說話，所以總吃虧。"],
    "결국 모든 건 어린 시절에서 시작됐다.": ["In the end, it all started in childhood.", "結局、すべては子どものころに始まった。", "说到底，一切都始于童年。", "說到底，一切都始於童年。"],
    "내 안에는 아직 울고 있는 아이가 있다.": ["There’s a child inside me who’s still crying.", "私の中には、まだ泣いている子どもがいる。", "我心里还有一个在哭的孩子。", "我心裡還有一個在哭的孩子。"],
    "나는 나를 사랑하는 법을 몰랐다.": ["I didn’t know how to love myself.", "私は自分の愛しかたを知らなかった。", "我以前不知道怎么爱自己。", "我以前不知道怎麼愛自己。"],
    "이제야 나를 조금 알 것 같다.": ["I think I’m finally starting to understand myself a little.", "ようやく少し、自分のことがわかってきた気がする。", "我好像到现在才懂了自己一点。", "我好像到現在才懂了自己一點。"],
    "위로하면서 속으로는 나는 저 정도는 아니라고 생각한다.": ["When I comfort someone, part of me thinks at least I’m not that bad.", "人を慰めながら、心の中では自分はここまでじゃないと思っている。", "安慰别人的时候，我心里想着，起码我没到那地步。", "安慰別人的時候，我心裡想著，起碼我沒到那地步。"],
    "고맙다는 말을 못 들으면 해 준 걸 계속 기억한다.": ["If someone doesn’t thank me, I keep remembering what I did for them.", "お礼を言われないと、してあげたことをずっと覚えている。", "要是没听见一声谢谢，我就会一直记着自己帮过什么忙。", "要是沒聽見一聲謝謝，我就會一直記著自己幫過什麼忙。"],
    "흙에 손이 안 닿는다. 발밑을 내려다보세요.": ["The ground is out of reach. Look down at your feet.", "地面に手が届かない。足元を見下ろそう。", "够不到泥土。低头看看脚下。", "夠不到泥土。低頭看看腳下。"],
    "더는 파지지 않는다.": ["You can’t dig any farther.", "これ以上は掘れない。", "挖不动了。", "挖不動了。"],
    "맨손으로는 안 파진다. 근처에 나뭇가지가 박혀 있다.": ["Your hands can’t break through. There’s a twig sticking out nearby.", "素手では掘れない。近くに木の枝が刺さっている。", "徒手挖不动。附近的土里插着一根树枝。", "徒手挖不動。附近的土裡插著一根樹枝。"],
    "나뭇가지로는 안 파진다. 점토 속에 돌이 묻혀 있다.": ["The twig can’t break through. There’s a stone buried in the clay.", "木の枝では掘れない。粘土の中に石が埋まっている。", "树枝挖不动了。黏土里埋着一块石头。", "樹枝挖不動了。黏土裡埋著一塊石頭。"],
    "주머니가 가득 찼다.": ["Your pouch is full.", "袋がいっぱいだ。", "口袋满了。", "口袋滿了。"],
    "움집에서 돌과 나뭇가지를 묶을 수 있다.": ["In the hut, you can tie the stone to the twig.", "竪穴住居の中で、石と木の枝を結び合わせられる。", "在小屋里可以把石头绑到树枝上。", "在小屋裡可以把石頭綁到樹枝上。"],
    "화면을 클릭하면 마우스로 둘러볼 수 있습니다": ["Click the screen to look around with the mouse.", "画面をクリックすると、マウスで見回せます。", "点击画面即可用鼠标环顾四周。", "點選畫面即可用滑鼠環顧四周。"],
    "마당 흙을 내려다보고 마우스 왼쪽을 누르고 있으면 팝니다": ["Look down at the yard and hold the left mouse button to dig.", "庭の土を見下ろして、マウスの左ボタンを押し続けると掘れます。", "低头看向院里的泥土，按住鼠标左键挖掘。", "低頭看向院裡的泥土，按住滑鼠左鍵挖掘。"],
    " + {0}개": [" + {0}", " ＋{0}個", " + {0} 件", " + {0} 件"],
    "아래 목록에서 붙일 조각을 먼저 골라주세요.": ["Choose a piece from the list below first.", "まず下の一覧から取りつけるパーツを選んでください。", "先从下方列表选一个要装上的零件。", "先從下方列表選一個要裝上的零件。"],
    "마지막 조각을 뗐어요. 집에 다시 놓여 있어요.": ["Last piece removed. It’s back in the hut.", "最後のパーツを外しました。小屋に戻してあります。", "已取下最后一个零件，放回小屋里了。", "已取下最後一個零件，放回小屋裡了。"],
    "집에 놓인 다른 물건을 눌러 선택하세요.": ["Tap another object in the hut to select it.", "小屋に置いた別のものをタップして選んでください。", "轻点小屋里的另一件物品来选择。", "輕點小屋裡的另一件物品來選擇。"],
    "집에 놓인 다른 물건을 클릭해 선택하세요.": ["Click another object in the hut to select it.", "小屋に置いた別のものをクリックして選んでください。", "点击小屋里的另一件物品来选择。", "點選小屋裡的另一件物品來選擇。"],
    "붙였어요! 「떼기」로 되돌릴 수 있어요.": ["Attached! Use “Detach” to remove the last piece.", "取りつけました。「外す」で最後のパーツを外せます。", "装好了！点“拆下”可以取下最后一个零件。", "裝好了！點“拆下”可以取下最後一個零件。"],
    "더 붙이기": ["Add another", "さらに付ける", "继续拼接", "繼續拼接"],
    "붙이기": ["Attach", "付ける", "拼接", "拼接"],
    "「붙이기」에서 조각을 고르고,\n이 물건의 원하는 자리에 붙일 수 있어요.": ["Choose “Attach” to pick a piece, then place it anywhere on this object.", "「付ける」でパーツを選び、この物の好きな場所に取りつけられます。", "点“拼接”选一个零件，再把它装到这件物品上你喜欢的位置。", "點“拼接”選一個零件，再把它裝到這件物品上你喜歡的位置。"],
    "붙일 낱개 물건이 없어요. 마지막 조각을 떼거나\n집에 다른 물건을 더 놓아 주세요.": ["No loose pieces left. Detach the last piece or put another object in the hut.", "単独のパーツがありません。最後のパーツを外すか、小屋に別のものを置いてください。", "没有单独的零件了。拆下最后一个零件，或在小屋里再放一件物品。", "沒有單獨的零件了。拆下最後一個零件，或在小屋裡再放一件物品。"],
    "붙일 물건이 하나 더 필요해요.\n집에 물건을 하나 더 놓은 뒤 다시 눌러주세요.": ["You need one more object. Put another one in the hut, then try again.", "もうひとつ物が必要です。小屋に別のものを置いてから、もう一度押してください。", "还需要一件物品。先在小屋里再放一件，然后再试。", "還需要一件物品。先在小屋裡再放一件，然後再試。"],
    "「더 붙이기」로 조각을 더 붙일 수 있어요.\n「떼기」로 하나씩 되돌릴 수 있어요.": ["Use “Add another” to keep building. “Detach” removes one piece at a time.", "「さらに付ける」でパーツを追加できます。「外す」でひとつずつ戻せます。", "点“继续拼接”可以添加零件。点“拆下”可逐个取下。", "點“繼續拼接”可以新增零件。點“拆下”可逐個取下。"],
    "바탕: ": ["Base: ", "土台：", "主体：", "主體："],
    "드래그로 돌려보기 · 톡 눌러 위치 선택": ["Drag to rotate · Tap to pick a spot", "ドラッグで回転 · タップで位置を選択", "拖动旋转 · 轻点选位置", "拖動旋轉 · 輕點選位置"],
    "드래그로 돌려보기 · 클릭으로 위치 선택": ["Drag to rotate · Click to pick a spot", "ドラッグで回転 · クリックで位置を選択", "拖动旋转 · 点击选位置", "拖動旋轉 · 點選選位置"],
    "2. 붙일 조각을 고르세요": ["2. Choose a piece", "2. パーツを選ぶ", "2. 选择零件", "2. 選擇零件"],
    "3. 미리보기를 보고 붙여주세요": ["3. Check the preview and attach", "3. 位置を確認して取りつける", "3. 确认预览后拼接", "3. 確認預覽後拼接"],
    "3. 물건에서 붙일 자리를 누르세요": ["3. Pick a spot on the object", "3. 取りつける位置を選ぶ", "3. 在物品上选个位置", "3. 在物品上選個位置"],
    "아래 목록에서 조각 하나를 고르세요.\n집에 놓은 낱개 물건들이에요.": ["Choose a loose object from the list below. These are the objects you’ve placed in the hut.", "下の一覧からパーツを選んでください。小屋に置いた、まだ何にも付いていないものです。", "从下方列表里选一个零件。这些都是你放在小屋里、还没拼接的物品。", "從下方列表裡選一個零件。這些都是你放在小屋裡、還沒拼接的物品。"],
    "반투명한 조각은 아직 미리보기예요.\n다른 자리를 눌러 바꾸거나 「붙이기」를 누르세요.": ["The translucent piece is a preview. Pick another spot to move it, or choose “Attach”.", "半透明のパーツはプレビューです。別の場所を選ぶか、「付ける」で確定してください。", "半透明零件是预览。可以换个位置，或点“拼接”固定下来。", "半透明零件是預覽。可以換個位置，或點“拼接”固定下來。"],
    "큰 물건의 표면을 손가락으로 톡 눌러주세요.\n드래그하면 뒷면도 돌려볼 수 있어요.": ["Tap the surface of the larger object. Drag to turn it over and see the back.", "大きい物の表面をタップしてください。ドラッグすると裏側も見られます。", "轻点较大物品的表面。拖动旋转就能看到背面。", "輕點較大物品的表面。拖動旋轉就能看到背面。"],
    "큰 물건의 표면을 클릭해 주세요.\n드래그하면 뒷면도 돌려볼 수 있어요.": ["Click the surface of the larger object. Drag to turn it over and see the back.", "大きい物の表面をクリックしてください。ドラッグすると裏側も見られます。", "点击较大物品的表面。拖动旋转就能看到背面。", "點選較大物品的表面。拖動旋轉就能看到背面。"],
    "선택한 조각: ": ["Selected piece: ", "選んだパーツ：", "已选零件：", "已選零件："],
    "붙일 조각": ["Pieces", "パーツ", "可选零件", "可選零件"],
    " · 옆으로 밀어서 더 보기": [" · Swipe for more", " · 横にスライドして続きを表示", " · 左右滑动查看更多", " · 左右滑動檢視更多"],
    "큰 물건의 표면을 눌러주세요.\n드래그로 돌리면 다른 면을 고를 수 있어요.": ["Choose a spot on the larger object. Drag to turn it and reach another side.", "大きい物の表面を選んでください。ドラッグで回すと別の面を選べます。", "在较大物品的表面选个位置。拖动旋转可选择另一面。", "在較大物品的表面選個位置。拖動旋轉可選擇另一面。"],
    "불러오는 중…": ["Loading…", "読み込み中…", "正在读取…", "正在讀取…"],
    "저장된 진행 상황을 불러오지 못했어요. 새로고침한 뒤 다시 시도해 주세요.": ["Couldn’t load your saved game. Refresh the page and try again.", "セーブデータを読み込めませんでした。ページを再読み込みしてから、もう一度お試しください。", "无法载入游戏进度。请刷新页面后重试。", "無法載入遊戲進度。請重新整理頁面後重試。"],
    "이어하기": ["Continue", "つづきから", "继续游戏", "繼續遊戲"],
    "마당 흙을 보고 「파기」를 꾹 누르세요": ["Look at the soil in the yard and hold “Dig”.", "庭の土に目を向けて、「掘る」を長押ししてください。", "看向院里的泥土，按住“挖掘”。", "看向院裡的泥土，按住“挖掘”。"],
    "올라가기": ["Climb up", "上に登る", "爬上去", "爬上去"],
    "놓기": ["Put down", "置く", "放下", "放下"],
    "놓은 물건을 누르면 돌려 볼 수 있습니다": ["Tap an object you’ve set down to turn it over.", "置いた物をタップすると、回して見られます。", "轻点放下的物品，就能转动查看。", "輕點放下的物品，就能轉動檢視。"],
    "놓은 물건을 클릭하면 돌려 볼 수 있습니다": ["Click an object you’ve set down to turn it over.", "置いた物をクリックすると、回して見られます。", "点击放下的物品，就能转动查看。", "點選放下的物品，就能轉動檢視。"],
    "다른 탭에서 진행 상황이 바뀌어 이 탭의 자동 저장을 멈췄어요.": ["Your progress changed in another tab. Autosave is paused in this tab.", "別のタブで進行状況が変わったため、このタブの自動保存を停止しました。", "进度已在另一个标签页中更改，本页已暂停自动保存。", "進度已在另一個標籤頁中更改，本頁已暫停自動儲存。"],
    "이 브라우저에서는 자동 저장을 사용할 수 없어요.": ["Autosave is unavailable in this browser.", "このブラウザでは自動保存できません。", "此浏览器无法自动保存。", "此瀏覽器無法自動儲存。"],
    "저장된 진행 상황을 읽지 못했어요.": ["Couldn’t read your saved game.", "セーブデータを読み取れませんでした。", "无法读取已保存的进度。", "無法讀取已儲存的進度。"],
    "새로 시작": ["New game", "はじめから", "新游戏", "新遊戲"],
    "시작": ["Start", "はじめる", "开始", "開始"],
    "진행 상황을 저장하지 못했어요. 브라우저의 저장 공간을 확인해 주세요.": ["Couldn’t save your progress. Check your browser’s storage space.", "保存できませんでした。ブラウザの空き容量を確認してください。", "无法保存进度。请检查浏览器的存储空间。", "無法儲存進度。請檢查瀏覽器的儲存空間。"],
    "저장된 진행을 지우고 처음부터 시작할까요?": ["Erase your saved progress and start over?", "セーブデータを消して、はじめから遊びますか？", "要清除已保存的进度并重新开始吗？", "要清除已儲存的進度並重新開始嗎？"],
    "저장된 진행을 지우지 못했어요.": ["Couldn’t erase your saved progress.", "セーブデータを消せませんでした。", "无法清除已保存的进度。", "無法清除已儲存的進度。"],
    "침잠하기": ["Sinking Deeper", "深く沈んでいく", "沉入深处", "沉入深處"],
    "언어": ["Language", "言語", "语言", "語言"],
    "자동": ["Automatic", "自動", "自动", "自動"],
    "파기": ["Dig", "掘る", "挖掘", "挖掘"],
    "1 바탕": ["1 Base", "1 土台", "1 主体", "1 主體"],
    "2 조각": ["2 Piece", "2 パーツ", "2 零件", "2 零件"],
    "3 위치·붙이기": ["3 Place & attach", "3 位置・取付", "3 定位并拼接", "3 定位並拼接"],
    "미리보기 · 아직 안 붙였어요": ["Preview · not attached yet", "プレビュー · まだ付いていません", "预览 · 尚未拼接", "預覽 · 尚未拼接"],
    "다른 물건 선택": ["Choose another object", "別の物を選ぶ", "选择其他物品", "選擇其他物品"],
    "떼기": ["Detach", "外す", "拆下", "拆下"],
    "돌리기": ["Rotate", "回す", "旋转", "旋轉"],
    "기울이기": ["Tilt", "傾ける", "倾斜", "傾斜"],
    "취소": ["Cancel", "やめる", "取消", "取消"],
    "닫기": ["Close", "閉じる", "关闭", "關閉"],
    "처음부터": ["Start over", "はじめから", "重新开始", "重新開始"],
    "혐규오락실 — 다른 게임 하러 가기": ["Hyeomgyu Arcade — play other games", "ヒョムギュのゲームセンター — ほかのゲームで遊ぶ", "Hyeomgyu 游戏厅 — 玩其他游戏", "Hyeomgyu 遊戲廳 — 玩其他遊戲"],
    "혐규오락실": ["Hyeomgyu Arcade", "ヒョムギュのゲームセンター", "Hyeomgyu 游戏厅", "Hyeomgyu 遊戲廳"],
    "움집 앞 흙바닥에 놓인 돌멩이와 나뭇가지": ["A stone and a twig on the ground outside a pit house", "竪穴住居の前の地面にある小石と木の枝", "半地穴式小屋前，泥地上放着一块石头和一根树枝", "半地穴式小屋前，泥地上放著一塊石頭和一根樹枝"],
    "PC: WASD 이동 · 마우스로 둘러보기 · 왼쪽 버튼 누르고 있으면 파기": ["PC: Move with WASD · Look with the mouse · Hold the left button to dig", "PC：WASDで移動 · マウスで見回す · 左ボタン長押しで掘る", "电脑：WASD 移动 · 鼠标环顾四周 · 按住左键挖掘", "電腦：WASD 移動 · 滑鼠環顧四周 · 按住左鍵挖掘"],
    "폰: 왼쪽 화면 어디서든 드래그해 이동 · 오른쪽 화면으로 둘러보기": ["Phone: Drag anywhere on the left to move · Drag on the right to look around", "スマホ：画面の左側をドラッグして移動 · 右側をドラッグして見回す", "手机：拖动屏幕左侧移动 · 拖动右侧环顾四周", "手機：拖動螢幕左側移動 · 拖動右側環顧四周"]
  };

  const languages = ['ko', 'en', 'ja', 'zh-Hans', 'zh-Hant'];
  const storageKey = 'deep-down.language';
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


  document.documentElement.lang = language;
  for (const el of document.querySelectorAll('[data-i18n]')) {
    el.textContent = text(el.textContent);
  }
  for (const attr of ['aria-label', 'title', 'content']) {
    for (const el of document.querySelectorAll('[data-i18n-' + attr + ']')) {
      el.setAttribute(attr, text(el.getAttribute(attr)));
    }
  }

  const heading = document.querySelector('#title .sink');
  const title = text('침잠하기');
  heading.setAttribute('aria-label', title);
  if (language !== 'ko') {
    const characters = Array.from(title);
    heading.replaceChildren(...characters.map((char, index) => {
      const span = document.createElement('span');
      const depth = index / (characters.length - 1);
      span.textContent = char === ' ' ? '\u00a0' : char;
      span.style.transform = 'translateY(' + 0.6 * depth + 'em) rotate(' + (index % 2 ? 2 : -2) + 'deg)';
      span.style.color = ['#ffd34d', '#ffb347', '#e8873a', '#c9652c'][Math.round(3 * depth)];
      return span;
    }));
  }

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
    // Object labels are baked into textures when the title scene is initialized.
    if (resolve(next) !== language) location.reload();
  });

  return { text };
})();
