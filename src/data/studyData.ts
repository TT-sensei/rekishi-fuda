import { CARD_BY_ID, CATEGORIES, ERAS } from './cards';
import { EXPANSION_FIGURE_STUDY_PROFILES, EXPANSION_RELATED_QUESTIONS } from './studyDataExpansion';

export interface FigureStudyProfile {
  /** 活躍した時代（詳細表記） */
  eraDetail: string;
  /** どんな人？ */
  whoIsIt: string;
  /** 主な功績・できごと（2〜3個） */
  achievements: string[];
  /** 歴史のポイント（小6中心＋中学接続・不確かな点は断定しない正確な記述） */
  historyPoint: string;
  /** 覚えよう（子どもが押さえる一言） */
  rememberLine: string;
  /** 初回獲得時の短い問いかけ */
  discoveryQuestion: string;
}

export interface RelatedStudyProfile {
  rememberLine: string;
  discoveryQuestion: string;
}

/**
 * 全60人物の統一カード解説マスターデータ（01卑弥呼〜60野口英世）
 * - 小学校6年生の歴史学習を中心に、中学校につながる正確な視点を加える
 * - 邪馬台国の場所、聖徳太子の事績、大仙古墳の被葬者、鎌倉幕府成立の年など、
 *   歴史上の不確かな点・議論がある点は断定せず正確に記述
 */
const BASE_FIGURE_STUDY_PROFILES: Record<string, FigureStudyProfile> = {
  fig_himiko: {
    eraDetail: '弥生時代（3世紀ごろ）',
    whoIsIt:
      '多くのクニが争っていた弥生時代後期に、30あまりのクニをまとめた邪馬台国の女王です。祭祀や占いの力で人々を導いたと伝えられています。',
    achievements: [
      '中国の「魏」に使いを送り、皇帝から「親魏倭王」の称号と銅鏡を贈られた',
      '争いが続いていたクニグニをまとめ、邪馬台国を中心としたまとまりを築いた',
      '当時の日本（倭）の暮らしが中国の歴史書『魏志倭人伝』に記録された',
    ],
    historyPoint:
      '邪馬台国が九州にあったのか近畿（畿内）にあったのかは、現在も研究が続いており確定していません。また、志賀島で見つかった「漢委奴国王」の金印は卑弥呼より前の時代（奴国）のもので、勾玉も弥生時代の文化を示す重要資料としてあわせて学びます。',
    rememberLine: '邪馬台国の女王・卑弥呼は、魏と交流して『魏志倭人伝』に記された！',
    discoveryQuestion: '卑弥呼は、なぜ遠く離れた中国の「魏」へ使いを送ったのだろう？',
  },
  fig_shotoku: {
    eraDetail: '飛鳥時代（6世紀末〜7世紀初め）',
    whoIsIt:
      '推古天皇の摂政として政治を進めた皇族（厩戸王）です。大陸の進んだ制度や仏教を取り入れ、天皇を中心とする国づくりの土台を築いたとされます。',
    achievements: [
      '家柄だけでなく才能や功績で位を定める「冠位十二階」を定めたとされる',
      '役人の心構えを示した「十七条の憲法」を制定したと伝えられる',
      '小野妹子ら「遣隋使」を隋へ派遣し、法隆寺などの飛鳥文化を育んだ',
    ],
    historyPoint:
      '『日本書紀』に記された聖徳太子の事績（十七条の憲法や法隆寺建立の経緯など）には後世の伝承も含まれるとする研究もあり、現在では「厩戸王（聖徳太子）」として慎重に学ばれます。',
    rememberLine: '聖徳太子は、冠位十二階・十七条の憲法・遣隋使で飛鳥の国づくりを進めた！',
    discoveryQuestion: '聖徳太子が「冠位十二階」で家柄ではなく能力を重視したのはなぜだろう？',
  },
  fig_nakanooe: {
    eraDetail: '飛鳥時代（7世紀中ごろ）',
    whoIsIt:
      'のちに天智天皇となった皇子です。強い力を持っていた豪族・蘇我氏を倒し、天皇を中心とする律令国家づくりへの改革を推し進めました。',
    achievements: [
      '中臣鎌足らと協力して蘇我入鹿を倒し、「大化の改新」（645年）を始めた',
      '豪族の土地と人々を国家のものとする「公地公民」の考え方を進めた',
      '「白村江の戦い」の敗戦後、九州の防衛強化や戸籍づくりを進めた',
    ],
    historyPoint:
      '大化の改新で始まった改革は一度で完成したわけではなく、白村江の戦い（663年）の危機を経て、律令に基づく中央集権国家へと段階的に整えられていきました。',
    rememberLine: '中大兄皇子は、中臣鎌足と大化の改新を進め、天皇中心の国づくりを開いた！',
    discoveryQuestion: '中大兄皇子は、なぜ豪族の土地を国のものにする「公地公民」を目指したのだろう？',
  },
  fig_shomu: {
    eraDetail: '奈良時代（8世紀中ごろ）',
    whoIsIt:
      '疫病や飢饉、政治の混乱が続いた奈良時代に、仏教の力によって国を安定させようとした天皇です。',
    achievements: [
      '全国各地に「国分寺・国分尼寺」を建てるよう命じた',
      '都の平城京に「東大寺」を建て、「奈良の大仏」を造立した',
      '国際色豊かな宝物を納めた「正倉院」など、天平文化を花開かせた',
    ],
    historyPoint:
      '大仏造立には莫大な費用と人手が必要だったため、民衆から厚い信頼を得ていた僧・行基の協力を得て全国から支援を集めました。歴史テーマ「奈良の仏教と国づくり」でも二人は深くつながっています。',
    rememberLine: '聖武天皇は、仏教の力で国を守るため東大寺と奈良の大仏を造った！',
    discoveryQuestion: '聖武天皇は、なぜ大変な労力をかけて奈良の大仏を造ったのだろう？',
  },
  fig_gyoki: {
    eraDetail: '奈良時代（8世紀前半〜中ごろ）',
    whoIsIt:
      '寺の中だけでなく町や村に出て人々に仏教を説き、暮らしを助ける社会事業を行った僧です。',
    achievements: [
      '農業を支える「ため池」や、川を渡るための「橋」を各地に造った',
      '旅人が休める施設（布施屋）を整備し、民衆の生活を支えた',
      '聖武天皇に招かれ、東大寺の「奈良の大仏」造立に民衆の協力を集めた',
    ],
    historyPoint:
      'はじめは朝廷から布教を制限されていましたが、民衆の強い支持と土木事業の功績が認められ、のちに日本初の大僧正として大仏造立の責任者の一人となりました。',
    rememberLine: '行基は、ため池や橋づくりで人々を助け、奈良の大仏造立にも力を尽くした！',
    discoveryQuestion: '行基が聖武天皇から大仏造立の協力を求められたのはなぜだろう？',
  },
  fig_ganjin: {
    eraDetail: '奈良時代（8世紀中ごろ）',
    whoIsIt:
      '正しい仏教の決まり（戒律）を日本へ伝えるため、中国（唐）から命がけで海を渡ってきた高僧です。',
    achievements: [
      '5度の渡航失敗と失明の苦難を乗り越え、6度目の航海で来日を果たした',
      '正式な僧となるための決まり「戒律」を伝え、東大寺に戒壇を設けた',
      '奈良に「唐招提寺」を建立し、弟子たちによって「鑑真和上坐像」が造られた',
    ],
    historyPoint:
      '鑑真は仏教だけでなく、薬学・建築・彫刻など当時の最先端だった唐の文化も日本へもたらしました。国宝の「鑑真和上坐像」は、失明しても穏やかな表情を保つ姿を今に伝えています。',
    rememberLine: '鑑真は、苦難を乗り越えて来日し、戒律と唐招提寺を残した！',
    discoveryQuestion: '鑑真は、なぜ何度も失敗しながらも日本へ渡ろうとし続けたのだろう？',
  },
  fig_michinaga: {
    eraDetail: '平安時代中期（10世紀末〜11世紀初め）',
    whoIsIt:
      '藤原氏の全盛期を築いた平安時代の有力貴族です。朝廷の政治の実権を握り、華やかな貴族文化を花開かせました。',
    achievements: [
      '娘たちを天皇のきさきにし、「摂関政治」の絶頂期を築いた',
      '自らの栄華を満月にたとえた有名な和歌「この世をば…」を詠んだ',
      '娘・彰子に紫式部ら優れた女房を仕えさせ、平安宮廷の文化を育てた',
    ],
    historyPoint:
      '藤原氏が力を握れたのは、天皇の外祖父（母方の祖父）として幼い天皇を補佐する「摂政」や、成人後の「関白」を代々務めたためです。中大兄皇子と協力した中臣鎌足が藤原氏の祖にあたります。',
    rememberLine: '藤原道長は、摂関政治の頂点に立ち、平安貴族の文化を花開かせた！',
    discoveryQuestion: '藤原道長は、どうやって天皇のそばで強い政治の力を握ったのだろう？',
  },
  fig_murasaki: {
    eraDetail: '平安時代中期（11世紀初め）',
    whoIsIt:
      '藤原道長の娘・彰子に仕えた宮廷の女房で、日本文学を代表する長編物語を著した作家です。',
    achievements: [
      '日本独自の「かな文字」を用い、全54帖の『源氏物語』を著した',
      '宮廷の儀式や同時代の女房たちの様子を『紫式部日記』に記録した',
      '唐の文化を日本風に取り入れた「国風文化」の文学を代表する存在となった',
    ],
    historyPoint:
      '遣唐使の停止後、日本の気候や感性に合った「国風文化」が花開きました。かな文字の発達により、細やかな心の動き（もののあはれ）を日本語で豊かに表現できるようになりました。',
    rememberLine: '紫式部は、かな文字で『源氏物語』を書き、国風文化を代表した！',
    discoveryQuestion: '紫式部が漢字だけでなく「かな文字」で物語を書いたことで何が変わったのだろう？',
  },
  fig_seishonagon: {
    eraDetail: '平安時代中期（10世紀末〜11世紀初め）',
    whoIsIt:
      '一条天皇の皇后・定子に仕えた女房で、鋭い観察眼と機知に富んだ文章で知られる随筆家です。',
    achievements: [
      '「春はあけぼの」で有名な日本三大随筆のひとつ『枕草子』を著した',
      '日常の美しさや面白さを見出す「をかし」の美意識を表現した',
      '紫式部と並び、かな文字による平安宮廷文学の黄金期を築いた',
    ],
    historyPoint:
      '紫式部の『源氏物語』がしみじみとした感情「もののあはれ」を描くのに対し、清少納言の『枕草子』は明るく知的な美意識「をかし」が特徴です。二人は歴史テーマ「国風文化と平安文学」でつながります。',
    rememberLine: '清少納言は、「をかし」の美意識で随筆『枕草子』を著した！',
    discoveryQuestion: '『枕草子』の「をかし」は、『源氏物語』の雰囲気とどう違うのだろう？',
  },
  fig_yoritomo: {
    eraDetail: '平安時代末期〜鎌倉時代初め（12世紀末）',
    whoIsIt:
      '源平の合戦で平氏を滅ぼし、日本で初めて本格的な武士の政権（鎌倉幕府）を開いた武将です。',
    achievements: [
      '鎌倉に本拠を置き、御家人を統率する「侍所」などを整えて「鎌倉幕府」を開いた',
      '全国に「守護・地頭」を置き、土地と治安を管理する仕組みを作った',
      '将軍と「御家人」の間で「御恩と奉公」の主従関係を築いた',
    ],
    historyPoint:
      '鎌倉幕府の成立年は、守護・地頭の設置が認められた1185年とする見方と、頼朝が征夷大将軍に任じられた1192年とする見方などがあり、段階的に成立したと考えられています。',
    rememberLine: '源頼朝は、鎌倉幕府を開き、守護・地頭と御家人で武士の世を築いた！',
    discoveryQuestion: '源頼朝は、なぜ京都ではなく鎌倉に幕府を開いたのだろう？',
  },
  fig_tokimune: {
    eraDetail: '鎌倉時代後期（13世紀後半）',
    whoIsIt:
      '鎌倉幕府の8代執権（政治のリーダー）として、元（モンゴル帝国）の襲来から国を守った武将です。',
    achievements: [
      '文永の役（1274年）・弘安の役（1281年）の二度の「元寇」で防衛を指揮した',
      '九州の御家人に命じて「博多湾の防塁」を築き、元軍の上陸を阻んだ',
      '戦いの様子は御家人・竹崎季長の『蒙古襲来絵詞』に描かれて伝えられた',
    ],
    historyPoint:
      '元寇は退けましたが、新しい領地を得られなかったため御家人へ十分な恩賞を与えられず、御家人の暮らしが苦しくなって「御恩と奉公」の仕組みが揺らぎ始めました。',
    rememberLine: '北条時宗は、執権として博多湾の防塁を築き、二度の元寇から国を守った！',
    discoveryQuestion: '元寇のあと、勝ったはずの鎌倉幕府の力が弱まっていったのはなぜだろう？',
  },
  fig_yoshimitsu: {
    eraDetail: '室町時代前期（14世紀末〜15世紀初め）',
    whoIsIt:
      '室町幕府の3代将軍です。南北朝の争いを終わらせて幕府の全盛期を築き、貿易と文化を栄えさせました。',
    achievements: [
      '約60年続いた南北朝の対立を統一し、室町幕府の力を最も高めた',
      '「勘合」という証明書を用いた「日明貿易」を始め、大きな利益を得た',
      '京都に「金閣」を建て、公家と武家の文化が融合した「北山文化」を育んだ',
    ],
    historyPoint:
      '日明貿易で「勘合」が使われたのは、当時東アジアの海で活動していた海賊（倭寇）と正式な貿易船を見分けるためでした。この貿易船にはのちに画僧・雪舟も乗り込みました。',
    rememberLine: '足利義満は、日明貿易で栄え、金閣に象徴される北山文化を築いた！',
    discoveryQuestion: '足利義満が日明貿易で「勘合」という割り印を使ったのはなぜだろう？',
  },
  fig_sesshu: {
    eraDetail: '室町時代（15世紀後半）',
    whoIsIt:
      '室町時代に活躍した禅僧・画家です。墨の濃淡だけで自然を描く水墨画を、日本独自の芸術へと大成しました。',
    achievements: [
      '日明貿易の遣明船で中国（明）へ渡り、本場の水墨画と山水画を学んだ',
      '日本の実際の風景を力強く描いた国宝『天橋立図』を残した',
      '『四季山水図』などの名作により、室町文化を代表する画家となった',
    ],
    historyPoint:
      '雪舟は中国の画法をそのまま真似るのではなく、自分の目で見た日本の山や海を力強い輪郭線と余白で表現しました。足利義満が始めた日明貿易の交流が、雪舟の渡航にもつながっています。',
    rememberLine: '雪舟は、明で学んだ水墨画を大成し、『天橋立図』などの傑作を残した！',
    discoveryQuestion: '雪舟の描いた水墨画は、色を使わずにどうやって山や霧の奥行きを表したのだろう？',
  },
  fig_nobunaga: {
    eraDetail: '戦国・安土桃山時代（16世紀後半）',
    whoIsIt:
      '新しい発想と戦術で戦国時代の秩序を塗り替え、天下統一への道を大きく切り開いた武将です。',
    achievements: [
      '「長篠の戦い」で大量の「鉄砲」と馬防柵を活かし、戦術を大きく変えた',
      '自由な商売を認める「楽市・楽座」を進め、城下町の商業を活発にした',
      '本格的な天守を備えた豪華な「安土城」を琵琶湖畔に築いた',
    ],
    historyPoint:
      '織田信長は室町幕府を事実上終わらせ、天下統一目前の1582年に本能寺の変で倒れました。その後を豊臣秀吉、さらに徳川家康が継ぎ、戦国時代から江戸時代へと歴史がつながっていきます。',
    rememberLine: '織田信長は、鉄砲の活用と楽市・楽座で天下統一の道を切り開いた！',
    discoveryQuestion: '織田信長が「楽市・楽座」で商売の決まりを自由にした狙いは何だろう？',
  },
  fig_hideyoshi: {
    eraDetail: '安土桃山時代（16世紀末）',
    whoIsIt:
      '織田信長のあとを継ぎ、100年以上続いた戦国時代を終わらせて日本全国を統一した武将です。',
    achievements: [
      '全国共通の基準で土地と収穫量を調べる「太閤検地」を実施した',
      '農民から武器を取り上げる「刀狩」を行い、武士と農民の身分を分けた（兵農分離）',
      '天下統一の拠点「大阪城」を築いた一方、晩年には「朝鮮出兵」を行った',
    ],
    historyPoint:
      '太閤検地で田畑の面積と石高（米の収穫量）を確定し、刀狩で農民の一揆を防いだことで、のちの江戸時代にも続く「兵農分離」の社会構造が整いました。',
    rememberLine: '豊臣秀吉は、全国を統一し、太閤検地と刀狩で兵農分離を進めた！',
    discoveryQuestion: '豊臣秀吉が「太閤検地」と「刀狩」をセットで行ったのはなぜだろう？',
  },
  fig_ieyasu: {
    eraDetail: '安土桃山・江戸時代初め（17世紀初め）',
    whoIsIt:
      '戦国時代に終止符を打ち、約260年間も平和が続く江戸幕府を開いた初代将軍です。',
    achievements: [
      '1600年の「関ヶ原の戦い」に勝利し、全国の支配権を握った',
      '1603年に征夷大将軍となり、「江戸幕府」を開いた',
      '「大坂の陣」で豊臣氏を滅ぼし、戦乱のない世を実現した（死後は日光東照宮にまつられた）',
    ],
    historyPoint:
      '家康は全国の大名を親藩・譜代・外様に分けて配置し、武家諸法度の基礎を作るなど、長く安定した政治が続く仕組みを整えました。孫の徳川家光がこの体制をさらに完成させます。',
    rememberLine: '徳川家康は、関ヶ原の戦いに勝ち、約260年続く江戸幕府を開いた！',
    discoveryQuestion: '徳川家康が開いた江戸幕府は、なぜ260年以上も長く続いたのだろう？',
  },
  fig_iemitsu: {
    eraDetail: '江戸時代前期（17世紀前半）',
    whoIsIt:
      '江戸幕府の3代将軍です。祖父・家康が築いた幕府の仕組みを制度として完成させました。',
    achievements: [
      '全国の大名に江戸と領地を往復させる「参勤交代」を制度化した',
      'キリスト教を禁じ、貿易を長崎などに限る「鎖国政策」を完成させた',
      '祖父・家康をまつる「日光東照宮」を豪華な姿へと大改築した',
    ],
    historyPoint:
      '江戸幕府の支配を支えた「五人組」は、家光個人の思いつきではなく江戸幕府全体で整えられた村・町の連帯責任制度です。また、鎖国中も長崎・対馬・薩摩・松前の「4つの口」で対外交流は続いていました。',
    rememberLine: '徳川家光は、参勤交代と鎖国政策で江戸幕府の支配を完成させた！',
    discoveryQuestion: '徳川家光が全国の大名に「参勤交代」を義務づけたのはなぜだろう？',
  },
  fig_basho: {
    eraDetail: '江戸時代前期（17世紀後半）',
    whoIsIt:
      '江戸時代の元禄文化を代表する俳人です。旅笠をかぶって全国を歩き、自然や人生を五・七・五に詠みました。',
    achievements: [
      '東北・北陸を巡った紀行文の傑作『奥の細道』を著した',
      'ことば遊びの要素が強かった俳諧・発句（のちの「俳句」）を高い芸術へ高めた',
      '「古池や…」や「閑さや…」など、今も親しまれる数々の名句を残した',
    ],
    historyPoint:
      '江戸幕府による長い平和と、参勤交代などで整った街道・宿場の発展があったからこそ、松尾芭蕉のような旅の文学や町人中心の「元禄文化」が大きく栄えました。',
    rememberLine: '松尾芭蕉は、全国を旅して『奥の細道』を書き、俳句を芸術に高めた！',
    discoveryQuestion: '松尾芭蕉は、なぜ安全な江戸を離れて長い旅に出たのだろう？',
  },
  fig_genpaku: {
    eraDetail: '江戸時代中期（18世紀後半）',
    whoIsIt:
      '江戸時代にオランダ語の医学書を日本語へ翻訳し、西洋科学への道を開いた医師・蘭学者です。',
    achievements: [
      '「前野良沢」らと協力し、『ターヘル・アナトミア』を『解体新書』として出版した',
      '実際の解剖図の正確さを確かめ、実証的な科学の大切さを示した',
      'オランダ語を通して西洋の学問を学ぶ「蘭学」が広がるきっかけを作った',
    ],
    historyPoint:
      '翻訳の現場ではオランダ語に詳しかった前野良沢が中心的な役割を果たしました。歴史テーマ「江戸時代の学問と測量」や直接リンクで、玄白・前野良沢・解体新書は深くつながっています。',
    rememberLine: '杉田玄白は、前野良沢らと『解体新書』を翻訳し、蘭学を広げた！',
    discoveryQuestion: '辞書もほとんどない時代に、杉田玄白たちはどうやってオランダ語を訳したのだろう？',
  },
  fig_ino: {
    eraDetail: '江戸時代後期（19世紀初め）',
    whoIsIt:
      '50歳を過ぎてから天文学と測量を学び、日本中を自分の足で歩いて精密な日本地図を作り上げた測量家です。',
    achievements: [
      '象限儀などの「測量器具」を携え、蝦夷地から全国を歩いて測量した',
      '17年の歳月をかけて正確な日本地図「伊能図」（大日本沿海輿地全図）のもとを完成させた',
      '蘭学や天文学の知識を実地調査に活かし、日本の科学技術の高さを示した',
    ],
    historyPoint:
      '伊能忠敬は地図の完成を待たずに亡くなりましたが、弟子たちが作業を引き継いで1821年に完成させました。のちに外国船が来た際も、その正確さに西洋人が驚いたと伝えられます。',
    rememberLine: '伊能忠敬は、全国を歩いて測量し、精密な日本地図「伊能図」を作った！',
    discoveryQuestion: '伊能忠敬は、飛行機も衛星もない江戸時代にどうやって正確な日本地図を描けたのだろう？',
  },
  fig_perry: {
    eraDetail: '江戸時代末期・幕末（1853〜1854年）',
    whoIsIt:
      'アメリカ東インド艦隊を率いて日本へ来航し、長く続いた鎖国が終わるきっかけを作った海軍提督です。',
    achievements: [
      '1853年に蒸気軍艦「黒船」4隻を率いて浦賀沖へ来航し、開国を求めた',
      '翌1854年に江戸幕府と「日米和親条約」を結んだ',
      '下田・函館の2港が開かれ、日本が世界と再びつながる「開国」の転機となった',
    ],
    historyPoint:
      '日米和親条約は薪や水の供給などを定めた条約であり、本格的な貿易を始めたのは4年後（1858年）の日米修好通商条約です。黒船来航は、幕末の動乱と明治維新の出発点となりました。',
    rememberLine: 'ペリーは、黒船で浦賀に来航し、日米和親条約で日本の開国を促した！',
    discoveryQuestion: 'ペリーの乗ってきた「黒船」を見て、江戸幕府や人々が驚いたのはなぜだろう？',
  },
  fig_ryoma: {
    eraDetail: '幕末（1860年代）',
    whoIsIt:
      '土佐藩を離れて全国を駆け巡り、藩の枠を超えて新しい日本の姿を描いた幕末の志士です。',
    achievements: [
      '長崎で海運や貿易を行う「亀山社中（のちの海援隊）」を設立した',
      '対立していた薩摩藩と長州藩の「薩長同盟」（1866年）を仲介した',
      '幕府が政権を朝廷に返す「大政奉還」の実現に向けた構想を示した',
    ],
    historyPoint:
      '龍馬は武力衝突を避けながら新しい議会政治を作る構想（船中八策として知られる案など）を練りましたが、大政奉還の直後に京都で暗殺され、明治の世を見ることはできませんでした。',
    rememberLine: '坂本龍馬は、薩長同盟を仲介し、亀山社中や大政奉還で維新へ道を開いた！',
    discoveryQuestion: '坂本龍馬は、なぜ仲の悪かった薩摩藩と長州藩を結びつけようとしたのだろう？',
  },
  fig_ito: {
    eraDetail: '明治時代（19世紀後半）',
    whoIsIt:
      '明治政府の中心として欧米の制度を学び、日本の近代国家の仕組みと憲法を整えた政治家です。',
    achievements: [
      '1885年に「内閣制度」を創設し、日本の初代内閣総理大臣に就任した',
      '欧米の憲法を調査し、1889年発布の「大日本帝国憲法」の制定を主導した',
      '1890年の「国会開設」（第1回帝国議会）を実現し、立憲政治を始めた',
    ],
    historyPoint:
      '伊藤博文は明治初期の「岩倉使節団」にも副使として参加し、欧米の政治や産業を視察しました。その経験をもとに、内閣制度・憲法・国会という近代国家の柱を作り上げました。',
    rememberLine: '伊藤博文は、初代内閣総理大臣となり、大日本帝国憲法の制定を進めた！',
    discoveryQuestion: '明治政府が急いで「憲法」と「国会」を作ろうとしたのはなぜだろう？',
  },
  fig_fukuzawa: {
    eraDetail: '幕末〜明治時代（19世紀後半）',
    whoIsIt:
      '西洋の知識や新しい考え方をわかりやすく紹介し、教育と言論で日本の近代化を引っ張った思想家・教育者です。',
    achievements: [
      '「天は人の上に人を造らず」で始まる『学問のすゝめ』を著した',
      '近代日本を担う人材を育てるため「慶應義塾」を創設した',
      '蘭学や英学の学びを活かし、人々の平等と「文明開化」を広めた',
    ],
    historyPoint:
      '福沢諭吉は江戸幕府の遣米使節（咸臨丸）や遣欧使節に随行して欧米を視察しましたが、明治政府の「岩倉使節団」には参加していません。政府の役人にならず、民間の立場から教育と啓蒙に尽くしました。',
    rememberLine: '福沢諭吉は、『学問のすゝめ』と慶應義塾で、学びと平等の大切さを説いた！',
    discoveryQuestion: '福沢諭吉は、『学問のすゝめ』でなぜ「学ぶこと」が一番大切だと伝えたのだろう？',
  },
};

export const FIGURE_STUDY_PROFILES: Record<string, FigureStudyProfile> = {
  ...BASE_FIGURE_STUDY_PROFILES,
  ...EXPANSION_FIGURE_STUDY_PROFILES,
};

export function getRelatedStudyProfile(cardId: string): RelatedStudyProfile {
  const card = CARD_BY_ID[cardId];
  if (!card) {
    return {
      rememberLine: '歴史のつながりを知ると、時代の流れが見えてくる！',
      discoveryQuestion: 'この歴史資料は、どんな時代のどんな人物とつながっているのだろう？',
    };
  }

  const linkedFigures = card.linkedIds
    .map((id) => CARD_BY_ID[id])
    .filter((c) => c && c.kind === 'figure')
    .map((c) => c!.name);

  const figText = linkedFigures.length > 0 ? linkedFigures.join('・') : ERAS[card.era].name;
  const catName = card.category ? CATEGORIES[card.category].name : '歴史資料';

  const customQuestions: Record<string, string> = {
    rel_todaiji: '東大寺は、聖武天皇だけでなく行基や運慶ともどのようにつながっているのだろう？',
    rel_daibutsu: '奈良の大仏を造るために、全国からどんな人々が協力したのだろう？',
    rel_kanamoji: 'かな文字が生まれたことで、平安時代の文学はどう変わったのだろう？',
    rel_kamakurabakufu: '源頼朝が開いた鎌倉幕府は、北条政子や北条時宗の時代にどう受け継がれたのだろう？',
    rel_toshogu: '日光東照宮は、徳川家康と徳川家光の二人とどう関わっているのだろう？',
    rel_sakoku: '鎖国政策は、なぜ200年以上続いたあとに終わりを迎えたのだろう？',
    rel_magatama: '勾玉は卑弥呼の持ち物と決まっているわけではないのに、なぜ一緒に学ぶのだろう？',
    rel_ganjinzo: '鑑真和上坐像の穏やかな表情から、どんな思いが伝わってくるだろう？',
    rel_samuraidokoro: '鎌倉幕府の「侍所」は、武士たちの社会でどんな役割を果たしたのだろう？',
    rel_goningumi: '五人組は、江戸幕府が村や町を治めるためにどんな仕組みとして機能したのだろう？',
    rel_kaitai: '『解体新書』の出版は、江戸時代の学問にどんな変化をもたらしたのだろう？',
    ...EXPANSION_RELATED_QUESTIONS,
  };

  return {
    rememberLine: `${card.name}（${catName}）は、${figText}の時代と「${card.learningAxis}」でつながる！`,
    discoveryQuestion:
      customQuestions[cardId] ??
      `「${card.name}」は、${figText}の活躍や当時の暮らしとどのようにつながっているのだろう？`,
  };
}

const DEFAULT_SUB_ERA_BY_ERA: Record<string, number> = {
  ancient: 2,
  nara_heian: 4,
  kamakura_muromachi: 6,
  sengoku_edo: 9,
  meiji: 11,
};

function parseSubEraFromDetail(eraDetail: string | undefined, fallbackEra: string): number {
  const s = eraDetail ?? '';
  if (s.includes('弥生')) return 0;
  if (s.includes('古墳')) return 1;
  if (s.includes('飛鳥')) return 2;
  if (s.includes('奈良')) return 3;
  if (s.includes('平安')) return 4;
  if (s.includes('鎌倉')) return 5;
  if (s.includes('南北朝') || s.includes('室町')) return 6;
  if (s.includes('幕末')) return 10;
  if (s.includes('明治')) return 11;
  if (s.includes('戦国')) return 7;
  if (s.includes('安土桃山')) return 8;
  if (s.includes('江戸')) return 9;
  return DEFAULT_SUB_ERA_BY_ERA[fallbackEra] ?? 99;
}

const CHRONO_RANK_CACHE = new Map<string, number>();

/**
 * Returns a deterministic chronological rank (oldest era -> newest era):
 * 弥生 -> 古墳 -> 飛鳥 -> 奈良 -> 平安 -> 鎌倉 -> 室町 -> 戦国 -> 安土桃山 -> 江戸 -> 幕末 -> 明治
 * Respects the 5-era grouping (ERAS[card.era].order) and refines within each era.
 */
export function getCardChronologicalRank(cardId: string): number {
  const cached = CHRONO_RANK_CACHE.get(cardId);
  if (cached !== undefined) return cached;

  const card = CARD_BY_ID[cardId];
  if (!card) return 9999;

  const eraOrder = ERAS[card.era]?.order ?? 9;
  let subEra = DEFAULT_SUB_ERA_BY_ERA[card.era] ?? 99;

  if (card.kind === 'figure') {
    subEra = parseSubEraFromDetail(FIGURE_STUDY_PROFILES[card.id]?.eraDetail, card.era);
  } else {
    // Infer fine-grained sub-era from linked figures in the same era (earliest linked figure)
    const sameEraLinkedSubs: number[] = [];
    const anyLinkedSubs: number[] = [];
    for (const lid of card.linkedIds) {
      const target = CARD_BY_ID[lid];
      if (!target || target.kind !== 'figure') continue;
      const tSub = parseSubEraFromDetail(FIGURE_STUDY_PROFILES[target.id]?.eraDetail, target.era);
      anyLinkedSubs.push(tSub);
      if (target.era === card.era) {
        sameEraLinkedSubs.push(tSub);
      }
    }
    if (sameEraLinkedSubs.length > 0) {
      subEra = Math.min(...sameEraLinkedSubs);
    } else if (anyLinkedSubs.length > 0) {
      subEra = Math.min(...anyLinkedSubs);
    }
  }

  const rank = eraOrder * 20 + subEra;
  CHRONO_RANK_CACHE.set(cardId, rank);
  return rank;
}

