/**
 * おたすけアプリ (Emergency Assist PWA) - Main Application Logic
 * Pure Web Standard (ES2020+), Zero npm dependencies.
 */

'use strict';

// ==========================================================================
// 1. NATO Phonetic Code & Plus Code (Open Location Code) Logic
// ==========================================================================

const NATO_DICTIONARY = {
  'A': { en: 'Alpha', ja: 'あるふぁ' },
  'B': { en: 'Bravo', ja: 'ぶらぼー' },
  'C': { en: 'Charlie', ja: 'ちゃーりー' },
  'D': { en: 'Delta', ja: 'でるた' },
  'E': { en: 'Echo', ja: 'えこー' },
  'F': { en: 'Foxtrot', ja: 'ふぉっくすとろっと' },
  'G': { en: 'Golf', ja: 'ごるふ' },
  'H': { en: 'Hotel', ja: 'ほてる' },
  'I': { en: 'India', ja: 'いんでぃあ' },
  'J': { en: 'Juliet', ja: 'じゅりえっと' },
  'K': { en: 'Kilo', ja: 'きろ' },
  'L': { en: 'Lima', ja: 'りま' },
  'M': { en: 'Mike', ja: 'まいく' },
  'N': { en: 'November', ja: 'のべんばー' },
  'O': { en: 'Oscar', ja: 'おすかー' },
  'P': { en: 'Papa', ja: 'ぱぱ' },
  'Q': { en: 'Quebec', ja: 'けべっく' },
  'R': { en: 'Romeo', ja: 'ろめお' },
  'S': { en: 'Sierra', ja: 'しえら' },
  'T': { en: 'Tango', ja: 'たんご' },
  'U': { en: 'Uniform', ja: 'ゆにふぉーむ' },
  'V': { en: 'Victor', ja: 'びくたー' },
  'W': { en: 'Whiskey', ja: 'ういすきー' },
  'X': { en: 'X-ray', ja: 'えっくすれい' },
  'Y': { en: 'Yankee', ja: 'やんきー' },
  'Z': { en: 'Zulu', ja: 'ずーるー' },
  '0': { en: 'Zero', ja: 'れい' },
  '1': { en: 'One', ja: 'いち' },
  '2': { en: 'Two', ja: 'に' },
  '3': { en: 'Three', ja: 'さん' },
  '4': { en: 'Four', ja: 'よん' },
  '5': { en: 'Five', ja: 'ご' },
  '6': { en: 'Six', ja: 'ろく' },
  '7': { en: 'Seven', ja: 'なな' },
  '8': { en: 'Eight', ja: 'はち' },
  '9': { en: 'Nine', ja: 'きゅう' }
};

// Pure JS Open Location Code (Full Plus Code) Generator
const CODE_ALPHABET = '23456789CFGHJMPQRVWX';
const ENCODING_BASE = CODE_ALPHABET.length;

function computePlusCode(latitude, longitude) {
  let lat = Number(latitude);
  let lng = Number(longitude);
  
  if (isNaN(lat) || isNaN(lng)) return 'N/A';
  
  // Clip latitude
  lat = Math.max(-90, Math.min(90, lat));
  // Normalize longitude
  while (lng < -180) lng += 360;
  while (lng >= 180) lng -= 360;
  if (lat === 90) lat = lat - 0.000001;

  let latVal = lat + 90;
  let lngVal = lng + 180;
  let code = '';

  // Full 10-digit pair encoding (e.g. 8Q7XM972+8V)
  let latResolution = 20;
  let lngResolution = 20;

  for (let i = 0; i < 5; i++) {
    const latDigit = Math.floor(latVal / latResolution);
    const lngDigit = Math.floor(lngVal / lngResolution);
    
    latVal -= latDigit * latResolution;
    lngVal -= lngDigit * lngResolution;

    code += CODE_ALPHABET.charAt(latDigit);
    code += CODE_ALPHABET.charAt(lngDigit);

    if (i === 3) code += '+';

    latResolution /= ENCODING_BASE;
    lngResolution /= ENCODING_BASE;
  }

  return code;
}

function convertToNatoPhonetics(plusCodeStr, lang = 'ja') {
  if (!plusCodeStr || plusCodeStr === 'N/A') return '---';
  
  const chars = plusCodeStr.toUpperCase().split('');
  const result = [];

  for (const ch of chars) {
    if (ch === '+') {
      result.push(' [ ぷらす / Plus ] ');
    } else if (NATO_DICTIONARY[ch]) {
      const info = NATO_DICTIONARY[ch];
      result.push(`${ch}(${info[lang]})`);
    } else {
      result.push(ch);
    }
  }

  return result.join(' ');
}


// ==========================================================================
// 2. Multilingual Dictionary (Simple Japanese / Simple English)
// ==========================================================================

const I18N_TEXTS = {
  ja: {
    appTitle: "おたすけ アプリ α版",
    shareBtnText: "シェア",
    langBtnText: "English",
    testBanner: "てすと もーど（ダミー でんわばんごう）",
    hiraganaNoticeText: "こどもを ふくめて だれにでも つかいやすく するために ひらがなで ひょうき しています。",
    disclaimerTitle: "【だいじな おしらせ】",
    disclaimerText: "このアプリは たすけを よぶための どうぐです。ぜったいに たすかることを やくそくするものでは ありません。アプリの じょうほうは、まちがっていたり ふるくなっていたりする ばあいがあります。でんわばんごう・うけつけじかん・リンクは、こうしきサイトでも かくにんしてください。GPS・でんぱ・スマホの せっていによって、つかえない ばあいがあります。いのちが あぶないときは、アプリより さきに まわりの人に たすけを もとめたり、でんわを してください。",
    prankCallNotice: "きんきゅう でんわは、本当に たすけが ひつような ときに つかってください。いたずらや うその でんわは、たすけを まっている人の めいわくに なります。でんわを かけた人が だれかは、しらべることが できます。いたずらや うその でんわは、つみになる ことが あります。",
    callUseNotice: "本当に たすけが ひつような ときだけ でんわしてね。",
    callDesc: "ボタンを おすと でんわあぷりが ひらきます（はっしんは しゅどうで おこないます）。でんわばんごうや うけつけじかんは かわる ばあいがあります。",
    setupNoticeText: "いまのうちに 「きんきゅう れんらくさき」を とうろく しよう！",
    jumpToSetupBtn: "とうろく",
    homeHeading: "なにが おきましたか？",
    homeSubLead: "ボタンを おして たすけを よぼう",
    labelSea: "うみで ながされた",
    tagSea: "でんわ: 118",
    labelRiver: "かわ・いけで ながされた",
    tagRiver: "でんわ: 119",
    labelIncident: "けいさつ（じけん）",
    tagIncident: "でんわ: 110",
    labelAccident: "けいさつ（じこ）",
    tagAccident: "でんわ: 110",
    labelFire: "しょうぼう（かじ）",
    tagFire: "でんわ: 119",
    labelInjury: "しょうぼう（けが・びょうき）",
    tagInjury: "でんわ: 119",
    labelMountain: "やま・そとで まよった",
    tagMountain: "でんわ: 110 / 119",
    subServicesHeading: "まようとき・そうだん ダイヤル",
    labelSub8000: "こどもの いりょう・きゅうきゅう そうだん",
    tagSub8000: "でんわ: #8000",
    labelSub7119: "きゅうきゅうしゃに のるか まようとき",
    tagSub7119: "でんわ: #7119",
    labelSub9110: "けいさつへの そうだん",
    tagSub9110: "でんわ: #9110",
    labelSub188: "さぎ・あくとくしょうほう の そうだん",
    tagSub188: "でんわ: 188 (しょうひしゃホットライン)",
    tagSub188Advice: "ふりこんだら、ぎんこうと けいさつへ すぐ れんらく",
    labelSub189: "こどもの つらさ・ぎゃくたい",
    tagSub189: "でんわ: 189",
    labelSubMental: "こころの そうだん（いのちの でんわ）",
    tagSubMental: "でんわ: 0120-783-556（まいにち 16:00-21:00）",
    tagSubMentalAdvice: "IPでんわ: 03-6634-7830 / ほかの そうだんさきは 下をみてね",
    labelSubLiving: "せいかつ・おかね・お困りごとの そうだん",
    tagSubLiving: "でんわ: 0120-279-338 (よりそいホットライン)",
    labelSubSafetyLinks: "お役立ち あんぜん リンク集",
    tagSubSafetyLinks: "かいじょうほあんちょう・けいさつ・ぼうさい",
    safetyEduHeading: "🌊 うみ・かわに いくまえの だいじな じゅんび",
    eduTitleColdWater: "みずの なかで からだを ひやさない",
    eduBodyColdWater: "みずの なかでは、りくより からだの ねつが はやく うばわれます。さむい きせつや つめたい みずでは、ひつように おうじて ウェットスーツや ドライスーツを ただしく きて、ていたいおんしょうを よぼうしよう。",
    eduTitle1: "スマホの ぼうすい",
    eduBody1: "スマホはストラップつきのぼうすいケースにいれよう！",
    eduTitleRadarFloat: "レーダーシグナルフロート",
    eduBodyRadarFloat: "レーダーシグナルフロートという せいひんも あります。みずの うえで みつけてもらいやすくする ための どうぐです。つかいかたや せいのうを かくにんして、ひつようなら まえもって そなえておこう。",
    eduTitleRescueMirror: "レスキューミラー",
    eduBodyRescueMirror: "レスキューミラーという どうぐも あります。たいようの ひかりを はんしゃさせて、たすける ひとに ばしょを しらせる ために つかいます。つかいかたを れんしゅうして、ひつようなら まえもって そなえておこう。",
    eduTitle2: "⚠️ ライフジャケットは かならず つけよう！",
    eduBody2: "みずべに ちかづくときは、ライフジャケットを かならず つけてください！\n・「さくらマーク（Type A）」の ついた、チョッキがたを えらぼう。\n・うみで みつけやすい、きいろや オレンジなどの めだつ いろを えらぼう。\n・おとなも こどもも、からだに あった サイズを えらぼう。こどもは こども用サイズを えらぼう。\n・せつめいしょを よんで、ただしい つけかたを しよう。\n・めだつ いろだと、うみや かわで たすける ひとから みつけてもらいやすく なります。",
    eduTitle3: "ながされる波（りがんりゅう）",
    eduBody3: "・りがんりゅうは、とても つよい うみの ながれです。およぎが とくいな ひとでも、ながれに さからって きしへ もどるのは むずかしいです。\n・ながされたら、あわてずに ういて、きしと へいこう（よこ）に およいで、ながれから はなれよう。\n・うみや かわなどの みずべに いくときは、ライフジャケットを ただしく つけよう。",
    eduLink3Text: "りがんりゅうを くわしく しる（海上保安庁）",
    eduTitleClothingFloat: "ズボンで つくる かんたんな うきわ",
    eduBodyClothingFloat: "おぼれそうな とき、ズボンに くうきを いれて、うく ちからを たすける ほうほうが あります。ただし、かんたんな ほうほうで、ライフジャケットの かわりには なりません。",
    eduLinkClothingVideoText: "どうがで ほうほうを みる（えいご）",
    eduLinkClothingText: "もじで ほうほうを みる（警視庁）",
    eduTitle4: "たいふう・おおあめの とき",
    eduBody4: "たいふうや おおあめの ときは、きけん！ ぜったいに かわや うみを 見にいかない！",
    eduTitle5: "１ひとりで いかない",
    eduBody5: "うみや かわ、やまへは １ひとりで いかず、かぞくに 「どこへ いくか」を つたえておこう！",
    eduTitle6: "たちいりきんしを まもる",
    eduBody6: "・「たちいりきんし」や「はいってはいけない」と かいてある ばしょには、はいらない。\n・もじが よめない ときも、赤い まるに ななめの せんが ある ひょうしきなど、ずきごうを かくにんしよう。\n・たちいりきんしの ひょうしきは、くにや ばしょによって ちがうことが あるので、かならず そのばしょの かんばんや あんないに したがおう。",
    eduLink6Text: "たちいりきんしの ひょうしきを みる（国土交通省）",
    safetyEduMountainHeading: "⛰️ やまや スキーに いくまえの だいじな じゅんび",
    eduTitleMtn1: "とざん とどけ（やまの けいかく）",
    eduBodyMtn1: "「とざんとどけ」を かぞくや ポストに かならず だしておこう！ とざんようの アプリを つかって、やまの けいかくを つくり、とざんとどけを だすのも おすすめです。",
    eduTitleMtn2: "バッテリー・コード・ライト",
    eduBodyMtn2: "スマホの よびバッテリー、じゅうでんコード、ライトを もっていこう！",
    eduTitleMtn4: "みずと たべもの・あたたかいふく",
    eduBodyMtn4: "おおめに みずと チョコ、カッパと あたたかい ふくを もとう！",
    eduGpsTitle: "そうなんよう GPSきき",
    eduGpsBody: "やまで まよった ときに たすけを よべる GPSききも あります。まえもって そなえておくと、もっと あんしんです。",
    eduTitleMtn5: "くま たいさく（クマに ちゅうい）",
    eduBodyMtn5: "クマがいるので むやみに やまに入らない！「クマすず」や「スプレー」を もとう！",
    eduTitleMtn7: "じしん・あめの あと（やまくずれ）",
    eduBodyMtn7: "じしんや おおあめの あとは、やまくずれ・がけくずれの きけん！ やまに ちかづかない！",
    eduTitleMtn8: "バックカントリーは じゅんびを して あんぜんに",
    eduBodyMtn8: "・バックカントリーは、スキー場の コースの そとで、なだれや 木に ぶつかる、道に まようなどの きけんが あります。\n・スキー場が 「はいってはいけない」と きめている ばしょには、ぜったいに はいらないでください。\n・はいるときは、お天気や なだれの じょうほうを かくにんし、冬山の そうびや なかまと いっしょに 行動しましょう。天気が わるくなったら、すぐに 山から おりましょう。",
    eduLinkMtn8Text: "バックカントリーの ちゅうい（群馬県警）",
    pwaNoticeTitle: "📱 スマホの がめんに あぷりを おく ほうほう (PWA)",
    pwaNoticeDesc: "このあぷりは スマホの ホームがめんに アイコンを つくることができます。",
    pwaStepiPhone: "iPhone (Safari): がめんしたの 「共有ボタン（しかくと矢印）」を おして 「ホーム画面に追加」を えらびます。",
    pwaStepAndroid: "Android (Chrome): みぎうえの 「３つのてん（メニュー）」を おして 「ホーム画面に追加」 または 「アプリをインストール」を えらびます。",
    btnBackText: "もどる",
    speechBtnText: "おんせいでおしえる",
    guideHeading: "💡 まず やること",
    callHeading: "📞 でんわを かける",
    callDesc: "ボタンを おすと でんわあぷりが ひらきます（はっしんは しゅどうで おこないます）。でんわばんごうや うけつけじかんは かわる ばあいがあります。",
    locationHeading: "📍 いまの いち（GPS）",
    locationAccuracyNotice: "※ GPSで しらべた だいたいの いちです。GPSの せいどや しらべた じかんで、じっさいの いちと すこし ずれる ことが あります。",
    refreshGpsText: "いまの いちに こうしん",
    gpsLoadingText: "GPSで いちを さがしています...",
    plusCodeExplanationTitle: "ばしょを しらべる きごう（ぷらすこーど）とは？",
    plusCodeExplanationBody: "グーグルマップで ばしょを しらべる きごう（ぷらすこーど）です。\nこの きごうを グーグルマップで けんさくすると、ばしょを とくていできます。\nでんわでは「グーグルマップで ばしょを しらべる きごう（ぷらすこーど）は、つぎの とおりです」と いって、したの よみかたを つたえてね！",
    labelCoordinates: "いど・けいど:",
    labelPlusCode: "ばしょを しらべる きごう（ぷらすこーど・ぜんぶ）:",
    labelPhonetics: "でんわで つたえやすい よみかた（えいご・すうじ）:",
    labelMapUrl: "グーグルマップの りんく（2つの ほうほう）:",
    valMapUrlText: "いど・けいど の りんく",
    valMapPlusCodeUrlText: "ばしょを しらべる きごう（ぷらすこーど）の りんく",
    mapLinksNotice: "※ だいたいの いちです。GPSの せいどや しらべた じかんによって、すこし ずれる ばあいがあります。どちらの りんくも おなじ ばしょを しめしています。",
    sendHeading: "✉️ かぞくや 友だちに たすけを もとめる",
    sendDesc: "いまの ばしょと たすけを もとめる メッセージを LINEやメールでおくります",
    btnCopySosText: "メッセージと いまの いちを コピー",
    contactDevLink: "📝 開発者に メッセージをおくる (Contact Developer)",
    supportPageTitle: "📞 せいかつ・おかね・お困りごとの そうだん",
    supportPageIntro: "ひとりで かかえこまず、なやみに あった そうだんさきを えらんでください。でんわと Webサイトから そうだんできます。",
    supportBackText: "もどる",
    supportMentalTitle: "こころの そうだん・ほかの そうだんさき",
    supportMentalDesc: "いのちの でんわ：0120-783-556（まいにち 16:00-21:00、まいつき10かは あさ8:00から よくじつ あさ8:00まで）。IPでんわは 03-6634-7830（つうわりょうが かかります）。0570-783-556は あさ10:00から よる10:00までです。よりそいホットライン：0120-279-338（24じかん）。いのちSOS：0120-061-338（24じかん 365にち）。24じかん こどもSOSダイヤル：0120-0-78310（24じかん）。※ でんわの うけつけじかん、つながりやすさ、つうわりょうは かわる ばあいが あります。かけるまえに こうしきサイトで かくにんしてください。",
    supportLivingTitle: "生活全般・住まい・仕事・家計",
    supportLivingDesc: "生活に困っているとき、地域の相談窓口や支援制度を探します。",
    supportWelfareTitle: "せいかつほごの そうだん",
    supportWelfareDesc: "せいかつに こまっているときは、まず すんでいる ちいきの ふくしじむしょに そうだんしてください。日本共産党（にほんきょうさんとう）の ちほうぎいんなど、せいかつほごの そうだんに のってくれる ひとに そうだんすると、しんせいの しかたを おしえてもらったり、やくしょへの そうだんに つきそってもらえる ばあいがあります。しんせいが とおるかどうかは、せいかつの じょうきょうや きまりで きまります。この あぷりの さくしゃは、日本共産党を しじしている わけでは ありません。",
    supportWelfareJcpSiteText: "日本共産党 公式サイト（地方組織を探す）",
    supportWelfareJcpSearchText: "「生活保護 共産党 付き添い」で検索 ↗",
    supportYorisoiTitle: "よりそいホットライン",
    supportYorisoiDesc: "暮らしの困りごとや、話を聞いてほしいときの相談窓口です。",
    supportConsumerTitle: "さぎ・あくとくしょうほうの そうだん（188）",
    supportConsumerDesc: "悪質商法・契約・買い物などのトラブルを相談できます。",
    supportConsumerFraudGuide: "ぎんこうに おかねを ふりこんだ さぎの ときは、まず ふりこみに つかった じぶんの ぎんこうへ すぐに でんわして、「さぎで おかねを ふりこみました」と つたえよう。わかれば ふりこみさきの ぎんこうにも でんわしよう。けいさつにも できるだけ すぐ れんらくしてね。きんきゅうなら 110ばん、そうでなければ ちかくの けいさつしょか #9110へ。ふりこみの あかしや メッセージなどは けさずに のこそう。",
    supportLegalTitle: "法テラス（法律相談）",
    supportLegalDesc: "借金・消費者被害・家族や住まいなど、法的な困りごとを相談できます。",
    supportCallText: "電話する",
    supportWebText: "Webサイトを見る",
    supportNotice: "きんきゅうの きけんが あるときは、このページではなく 110・119・118 に でんわしてください。そうだんさきの でんわばんごうや うけつけじかんは かわる ばあいが あるため、こうしきサイトでも かくにんしてください。",
    supportLivingWebText: "Webサイトを見る",
    supportYorisoiCallText: "電話する",
    supportYorisoiWebText: "Webサイトを見る",
    supportConsumerCallText: "電話する",
    supportConsumerWebText: "Webサイトを見る",
    supportLegalCallText: "電話する",
    supportLegalWebText: "Webサイトを見る",
    eduTitleCarFlood: "水がたまった道・くるまの水没注意",
    eduBodyCarFlood: "・水がたまった道路（アンダーパスなど）に 車で 入らない！ 水をすいこんで エンジンが こわれ、車が 動かなくなります。\n・水が ふえると 水の力で ドアが 開かなくなり、車の中に とじこめられて 命を おとす きけんが あります。\n・もし 水に つかりはじめたら、でんきが 動くうちに すぐ 窓を あけて にげよう！ ドアが 開かないときは、まどを わる ハンマーを つかうか、水が 車の中に入って 外と同じくらいに なると ドアが 開くことが あります。",
    eduTitleRelocationQuake: "あぶない場所からの引越し・家のほきょう",
    eduBodyRelocationQuake: "・土砂崩れ（がけくずれ）や 津波（つなみ）、水が あふれる きけんが ある場所（ハザードマップの あぶない場所）からは、命を まもるために なるべく あんぜんな場所へ 引っ越す（住みかえる）ことが とても 大切です。\n・住んでいる 家が 地震で たおれないよう、市役所や 町役場の「家の たいしんほきょうの ほじょきん」を 調べて つかいましょう。",
    eduLinkHazardSearch: "「ハザードマップ」を検索する ↗",
    linkHazardTitle: "ハザードマップ（国交省・検索）",
    linkHazardDesc: "地域の洪水・土砂災害・津波・高潮の危険度がひと目で分かります。命を守るため、土砂崩れや津波の危険がある地域からはなるべく安全な地域へ引っ越すことが大切です。",
    linkHazardSearchText: "Googleで検索",
    linkQuakeRetrofitTitle: "住宅の耐震補強・補助金制度",
    linkQuakeRetrofitDesc: "地震による倒壊を防ぐため、多くの自治体で木造住宅などの耐震診断・耐震改修工事への補助金が用意されています。お住まいの自治体窓口や検索で確認してみましょう。",
    linkQuakeSearchText: "「耐震補強 補助金」を検索",
    linkCarFloodTitle: "冠水道路・車の水没危険と脱出法",
    linkCarFloodDesc: "自動車は水に浸かると故障して動かなくなる可能性があります。また、周囲の水圧でドアが開かなくなる場合があるため、水位が低いうちに窓から脱出するか、脱出用ハンマーを備えておきましょう。",
    linkCarFloodVideoText: "解説動画（YouTube）",
    linkNiteTitle: "製品評価技術基盤機構（NITE）公式動画",
    linkNiteDesc: "モバイルバッテリーの発火、家電製品の火災事故、カセットこんろの破裂など、身近な製品事故の再現映像や注意喚起動画（YouTube公式再生リスト）が確認できます。",
    catTitleNightSafety: "🌙 夜間・外出時の安全",
    linkNightWalkTitle: "夕方から夜間に出歩くときの注意",
    linkNightWalkDesc: "夕方から夜間にかけて出歩く際の安全上の注意点を確認できます（YouTube動画）。",
    linkNightWalkVideo1Text: "注意喚起動画①（YouTube）",
    linkNightWalkVideo2Text: "注意喚起動画②（YouTube）",
    hashDialNotice: "※Rakuten Link 等の通話アプリでは「#」が消える場合があります。その際は標準の電話アプリから「#」を付けて発信してください。",
    safetyLinksBackText: "もどる",
    safetyLinksPageTitle: "🔗 お役立ち あんぜん リンク集",
    safetyLinksPageIntro: "事故や災害を防ぐための情報や、いざというときに役立つ公式リンク集です。",
    catTitleWater: "🌊 海・川・水辺のあんぜん",
    linkWater1Title: "ウォーターセーフティガイド（海上保安庁）",
    linkWater1Desc: "ライフジャケットの正しい着用法や水難事故防止の基本情報。",
    linkWater2Title: "離岸流（りがんりゅう）の危険性と対策",
    linkWater2Desc: "沖に流されたときの対処法と流速の仕組みの解説。",
    linkWater3Title: "川の防災情報（国土交通省）",
    linkWater3Desc: "全国の河川の水位・雨量情報・ライブカメラ映像。",
    catTitleMountain: "⛰️ 山・登山・雪山のあんぜん",
    linkMountain1Title: "登山計画書・登山ポスト案内（警察庁）",
    linkMountain1Desc: "各都道府県警の登山届の提出先や山岳遭難防止対策。",
    linkMountain2Title: "バックカントリー事故防止ガイド",
    linkMountain2Desc: "コース外滑走の危険性と雪崩安全情報の確認方法。",
    linkMountain3Title: "クマ類の出没対応マニュアル（環境省）",
    linkMountain3Desc: "クマに出会わないための予防策と万一の遭遇時の行動指針。",
    catTitleDisaster: "🌪️ 防災・気象・地震情報",
    linkDisaster1Title: "気象庁 防災情報ポータル",
    linkDisaster1Desc: "警報・注意報、雨雲レーダー、キキクル（危険度分布）。",
    linkDisaster2Title: "東京防災（東京都）",
    linkDisaster2Desc: "日頃の備え、発災時の対処法、避難生活のノウハウ集。",
    linkBedShelterTitle: "防災ベッド・耐震シェルター",
    linkBedShelterDesc: "地震で天井が崩落しても命を守る「防災ベッド」や「耐震シェルター」があります。寝室に設置することで、就寝中の地震から身を守る効果が期待できます。",
    linkBedShelterSearchText: "「防災 ベッド シェルター」を検索 ↗",
    eduTitleLifeJacketMust: "🦺 ライフジャケットは かならず つけよう！（必須）",
    eduBodyLifeJacketMust: "⚠️ 水辺に近づくときは、ライフジャケットの着用が必須です！\n・「さくらマーク（Type A）」の ついた、チョッキがたを えらぼう。\n・うみで みつけやすい、きいろや オレンジなどの 目立つ色を えらぼう。\n・おとなも こどもも、からだに あった サイズを えらぼう。こどもは こども用サイズを えらぼう。\n・目立つ色だと、うみや かわで たすける人から みつけてもらいやすく なります。",
    eduTitleProhibitSign: "🚫 「禁止」のかんばんに ちゅうい！",
    eduBodyProhibitSign: "「禁止（きんし）」は「してはいけない（あぶないから ダメ）」という いみです。\n・「遊泳禁止（ゆうえいきんし）」＝ およいでは いけない！ おぼれる きけんが おおきい\n・「立入禁止（たちいりきんし）」＝ はいっては いけない！ おちたり、おおけがをする きけんが おおきい\nこの かんばんを みたら、そこは とても あぶない ばしょです。ぜったいに ちかづかず、あんぜんな ばしょへ すぐに にげてください。"
  },
  en: {
    appTitle: "Emergency Assist (Japan Only) Alpha",
    shareBtnText: "Share",
    langBtnText: "にほんご",
    testBanner: "TEST MODE (Dummy Phone Numbers)",
    hiraganaNoticeText: "Notice: Written in easy Japanese and English so that everyone including children can use it easily.",
    disclaimerTitle: "[FOR USE IN JAPAN ONLY]",
    disclaimerText: "⚠️ Notice: This app is designed FOR USE IN JAPAN ONLY (emergency numbers 118, 110 and 119 work in Japan). This app is only a tool to help you call for help and cannot guarantee rescue. Information may be incorrect or outdated. Check phone numbers, hours and links on official websites. GPS, mobile signal and device settings may affect availability. If you are in danger, call for help or emergency services directly first.",
    prankCallNotice: "Please use emergency numbers only when someone truly needs help. Prank or false calls can delay help for people in danger. Emergency calls can be traced, and prank or false calls may be punishable by law.",
    callUseNotice: "Please call only when someone truly needs help.",
    callDesc: "Tap a button to open the phone app (you must place the call yourself). Phone numbers and hours may change.",
    setupNoticeText: "Please add Emergency Contacts before going out!",
    jumpToSetupBtn: "Add Now",
    homeHeading: "What happened in Japan?",
    homeSubLead: "Tap a button to call for help (Valid in Japan)",
    labelSea: "Floating in Sea (Ocean)",
    tagSea: "Call: 118 (Japan Coast Guard)",
    labelRiver: "Floating in River / Lake",
    tagRiver: "Call: 119 (Japan Fire / Rescue)",
    labelIncident: "Police (Crime / Incident)",
    tagIncident: "Call: 110 (Japan Police)",
    labelAccident: "Police (Accident)",
    tagAccident: "Call: 110 (Japan Police)",
    labelFire: "Fire (Japan Fire Dept)",
    tagFire: "Call: 119 (Japan Fire Dept)",
    labelInjury: "Injury / Illness (Ambulance)",
    tagInjury: "Call: 119 (Japan Ambulance)",
    labelMountain: "Lost in Mountain or Wild",
    tagMountain: "Call: 110 / 119 (Japan)",
    subServicesHeading: "Help & Advice Helplines (Japan)",
    labelSub8000: "Child Medical Emergency Advice",
    tagSub8000: "Call: #8000",
    labelSub7119: "Ambulance Advice",
    tagSub7119: "Call: #7119",
    labelSub9110: "Police Non-Emergency",
    tagSub9110: "Call: #9110",
    labelSub188: "Consumer & Fraud Hotline",
    tagSub188: "Call: 188 (Consumer Hotline)",
    tagSub188Advice: "If you transferred money, contact your bank and the police immediately",
    labelSub189: "Child Protection Helpline",
    tagSub189: "Call: 189",
    labelSubMental: "Mental Health Helpline",
    tagSubMental: "Call: 0120-783-556 (daily 16:00-21:00)",
    tagSubMentalAdvice: "IP phone: 03-6634-7830 / See below for more support lines",
    labelSubLiving: "Life & Financial Support",
    tagSubLiving: "Call: 0120-279-338 (Yorisoi Hotline)",
    labelSubSafetyLinks: "Helpful Safety Links",
    tagSubSafetyLinks: "Coast Guard, Police, Disaster Info",
    safetyEduHeading: "🌊 Water Safety Before You Go",
    eduTitleColdWater: "Prevent Getting Too Cold in the Water",
    eduBodyColdWater: "Water can take heat from your body faster than air. In cold weather or cold water, wear a wetsuit or drysuit when appropriate, and use it correctly to help prevent hypothermia.",
    eduTitle1: "Waterproof Your Phone",
    eduBody1: "Put your smartphone in a waterproof case with a strap!",
    eduTitleRadarFloat: "Radar Signal Float",
    eduBodyRadarFloat: "Radar signal floats are also available. They are devices designed to make you easier to spot on the water. Check how they work and their performance, and prepare one in advance if needed.",
    eduTitleRescueMirror: "Rescue Mirror",
    eduBodyRescueMirror: "Rescue mirrors are also available. They reflect sunlight to help rescuers notice your location. Learn how to use one and prepare it in advance if needed.",
    eduTitle2: "⚠️ Always Wear a Life Jacket! (MUST)",
    eduBody2: "When approaching water, ALWAYS wear a life jacket!\n• Choose a vest-style life jacket with the Sakura Mark (Type A).\n• Choose a bright color, such as yellow or orange, so it is easier to spot in the sea or river.\n• Adults and children should choose the correct size for their body. Children should use a child-size vest.\n• Read the instruction manual and wear it correctly.\n• Bright colors make it easier for rescuers to find you.",
    eduTitle3: "Rip Current Safety",
    eduBody3: "• A rip current is a very strong flow of water. Even a very strong swimmer, like an Olympic swimmer, may not be able to swim against it.\n• If caught in one, stay calm, float first, and swim parallel to the shore to move out of the current.\n• Wear a properly fitted life jacket when going near the sea, rivers or other water.\n",
    eduLink3Text: "Learn more about rip currents (Japan Coast Guard)",
    eduTitleClothingFloat: "Make a Simple Float from Trousers",
    eduBodyClothingFloat: "In an emergency, putting air into trousers can provide extra help with floating. This is only a simple emergency method and is not a substitute for a life jacket.",
    eduLinkClothingVideoText: "Watch the video (English)",
    eduLinkClothingText: "Read the instructions (Tokyo Metropolitan Police)",
    eduTitle4: "Typhoon & Heavy Rain Alert",
    eduBody4: "DANGER! Never approach rivers or oceans during heavy rain or typhoons!",
    eduTitle5: "Never Go Alone",
    eduBody5: "Never go alone to sea, river or mountains. Tell family your location first!",
    eduTitle6: "Follow No-Entry Signs",
    eduBody6: "• Never enter places marked No Entry or other dangerous areas.\n• Even if you cannot read the words, look for symbols such as a red circle with a diagonal line.\n• Signs can differ by country and location, so follow the signs and instructions at that place.",
    eduLink6Text: "See no-entry symbols (MLIT Japan)",
    safetyEduMountainHeading: "⛰️ Mountain & Ski Safety Before You Go",
    eduTitleMtn1: "Submit Trek Plan",
    eduBodyMtn1: "Always leave your trekking plan with family or a trail box! You can also use a hiking app to make and submit your plan.",
    eduTitleMtn2: "Powerbank, Cable & Light",
    eduBodyMtn2: "Bring a spare battery, charging cable, and headlamp!",
    eduTitleMtn4: "Water, Snacks & Clothes",
    eduBodyMtn4: "Bring extra water, chocolate snacks, rainwear, and warm clothes!",
    eduGpsTitle: "Emergency GPS Device",
    eduGpsBody: "GPS devices that can help you call for help when lost in the mountains are also available. Preparing one in advance can give you extra peace of mind.",
    eduTitleMtn5: "Bear Safety Alert",
    eduBodyMtn5: "Do not enter mountains carelessly! Carry a bear bell or spray!",
    eduTitleMtn7: "Landslide Risk after Rain/Quake",
    eduBodyMtn7: "High landslide risk after earthquakes or heavy rain. Keep away!",
    eduTitleMtn8: "Backcountry Safety: Prepare First",
    eduBodyMtn8: "• Backcountry areas outside ski resorts involve risks such as avalanches, tree collisions and getting lost.\n• This is not a blanket ban, but never enter areas prohibited by the ski resort or local rules.\n• Before entering, check weather, avalanche information, route and your skills. Bring winter equipment, go with others, make a detailed plan and submit a hiking notification where required. Do not enter in bad weather, and descend promptly if conditions change.",
    eduLinkMtn8Text: "Backcountry safety guidance (Gunma Police)",
    pwaNoticeTitle: "📱 Add to Home Screen (PWA)",
    pwaNoticeDesc: "You can add this app icon to your smartphone home screen.",
    pwaStepiPhone: "iPhone (Safari): Tap Share button at bottom -> Add to Home Screen.",
    pwaStepAndroid: "Android (Chrome): Tap 3 dots menu top-right -> Add to Home screen.",
    btnBackText: "Back",
    speechBtnText: "Read Out Loud",
    guideHeading: "💡 What to do first",
    callHeading: "📞 Call Emergency Number (Japan)",
    callDesc: "Tap the button below to open the Phone app. Then press Call to connect. Phone numbers and hours may change.",
    locationHeading: "📍 Current Location in Japan (GPS)",
    locationAccuracyNotice: "※ This is an approximate location from GPS. It may differ slightly from the actual location because of GPS accuracy and the time it was measured.",
    refreshGpsText: "Update My Location",
    gpsLoadingText: "Locating with GPS...",
    plusCodeExplanationTitle: "What is a location code?",
    plusCodeExplanationBody: "A code that shows a place on Google Maps.\nSearch the location code in Google Maps to find the place.\nTell 110/119/118 operators: 'My Google Maps location code is XXX'.",
    labelCoordinates: "Lat / Lng:",
    labelPlusCode: "Location code (Full code):",
    labelPhonetics: "Phonetic Readout (Letters & Numbers):",
    labelMapUrl: "Google Maps Links (2 formats):",
    valMapUrlText: "Lat/Lng Map Link",
    valMapPlusCodeUrlText: "Location code map link",
    mapLinksNotice: "※ This is an approximate location. It may differ slightly because of GPS accuracy and the time it was measured. Both links point to the same location.",
    sendHeading: "✉️ Ask Family or Friends for Help",
    sendDesc: "Send your location & SOS message via LINE, email, or other apps",
    btnCopySosText: "Copy SOS Message & Location",
    contactDevLink: "📝 Contact Developer",
    supportPageTitle: "📞 Life, Money & Other Support",
    supportPageIntro: "You do not have to face problems alone. Choose a support service by topic, by phone or on the Web.",
    supportBackText: "Back",
    supportMentalTitle: "Mental Health and Other Support Lines",
    supportMentalDesc: "Inochi no Denwa: 0120-783-556 (daily 16:00-21:00; on the 10th of each month, 8:00 until 8:00 the next day). IP phones: 03-6634-7830 (charges apply). 0570-783-556 is available 10:00-22:00. Yorisoi Hotline: 0120-279-338 (24 hours). Inochi SOS: 0120-061-338 (24 hours, 365 days). 24-hour Child SOS Dial: 0120-0-78310 (24 hours). Phone hours, availability and charges may change. Check the official website before calling.",
    supportLivingTitle: "Life, Housing, Work & Household Finances",
    supportLivingDesc: "Find local consultation services and support programs for life difficulties.",
    supportWelfareTitle: "Public Assistance Consultation",
    supportWelfareDesc: "If you are having difficulty living, first contact the welfare office in your area. Local assembly members of the Japanese Communist Party and other support people may help explain the application process or accompany you to a consultation. Whether an application is approved depends on your circumstances and the rules. This app's creator does not endorse the Japanese Communist Party.",
    supportWelfareJcpSiteText: "Japanese Communist Party official site (find local offices)",
    supportWelfareJcpSearchText: "Search: 'Seikatsu-hogo JCP support' ↗",
    supportForeignersTitle: "Help for Foreigners in Japan",
    supportForeignersDesc: "If you are a foreign resident or visitor in Japan and need help with daily life, health, legal matters or emergencies, the following services provide multilingual support.",
    supportJhelpCallText: "Call Japan Helpline",
    supportJhelpWebText: "Japan Helpline website",
    supportJhelpNote: "Japan Helpline: 24-hour, multilingual support for foreigners in Japan. Free call from landline / mobile.",
    supportAmdaTitle: "Multilingual Medical Consultation (AMDA)",
    supportAmdaDesc: "AMDA International Medical Information Center provides multilingual medical consultation by phone. If you have a health concern but cannot communicate in Japanese, this service can help.",
    supportAmdaWebText: "AMDA website (hours & numbers)",
    supportYorisoiTitle: "Yorisoi Hotline",
    supportYorisoiDesc: "A consultation service for daily problems or when you need someone to listen.",
    supportConsumerTitle: "Scam and Consumer Hotline (188)",
    supportConsumerDesc: "Consult about scams, contracts, shopping and other consumer problems.",
    supportConsumerFraudGuide: "If you sent money to a scammer by bank transfer, call your own bank immediately and say, 'I sent money because of a scam.' If you know the receiving bank, call it too. Contact the police as soon as possible: call 110 in an emergency, or your local police station or #9110 otherwise. Keep receipts, messages and other evidence.",
    supportLegalTitle: "Houterasu (Legal Support)",
    supportLegalDesc: "Consult about debt, consumer harm, family, housing and other legal problems.",
    supportCallText: "Call",
    supportWebText: "Open website",
    supportNotice: "If you are in immediate danger, call 110, 119 or 118 instead of using this page. Phone numbers and hours may change, so check official websites too.",
    supportLivingWebText: "Open website",
    supportYorisoiCallText: "Call",
    supportYorisoiWebText: "Open website",
    supportConsumerCallText: "Call",
    supportConsumerWebText: "Open website",
    supportLegalCallText: "Call",
    supportLegalWebText: "Open website",
    safetyLinksBackText: "Back",
    safetyLinksPageTitle: "🔗 Useful Safety Links",
    safetyLinksPageIntro: "Official links and information to help prevent accidents and disasters, and stay safe in emergencies.",
    catTitleWater: "🌊 Sea, River & Water Safety",
    linkWater1Title: "Water Safety Guide (Japan Coast Guard)",
    linkWater1Desc: "Proper life jacket use and basic water accident prevention.",
    linkWater2Title: "Rip Current Risks & Countermeasures",
    linkWater2Desc: "How to escape if swept offshore and how rip currents work.",
    linkWater3Title: "River Disaster Information (MLIT)",
    linkWater3Desc: "Nationwide river water levels, rainfall data, and live camera feeds.",
    catTitleMountain: "⛰️ Mountain, Hiking & Snow Safety",
    linkMountain1Title: "Mountain Climbing Plan & Post Guide (NPA)",
    linkMountain1Desc: "Where to submit climbing plans by prefecture and mountain rescue prevention.",
    linkMountain2Title: "Backcountry Accident Prevention Guide",
    linkMountain2Desc: "Risks of off-piste skiing and how to check avalanche safety info.",
    linkMountain3Title: "Bear Encounter Response Manual (MOE)",
    linkMountain3Desc: "Preventive measures and action guidelines if you encounter a bear.",
    catTitleDisaster: "🌪️ Disaster, Weather & Earthquake Info",
    linkDisaster1Title: "JMA Disaster Prevention Portal",
    linkDisaster1Desc: "Weather warnings, advisories, rain radar, and Kikikuru risk maps.",
    linkDisaster2Title: "Tokyo Bosai (Tokyo Metropolitan Gov.)",
    linkDisaster2Desc: "Daily preparedness, disaster response, and evacuation shelter know-how.",
    eduTitleCarFlood: "Flooded Roads & Car Submersion Risk",
    eduBodyCarFlood: "• Do not drive into flooded roads (underpasses, etc.)! Water intake will stall the engine and trap the car.\n• Rising water pressure will make doors impossible to open, creating a fatal trapping risk.\n• If the car begins to submerge, open windows immediately while electric power still works! If doors won't open, use an emergency window hammer or wait until water fills the cabin to equalize pressure.",
    eduTitleRelocationQuake: "Relocating from Hazard Zones & Seismic Retrofit",
    eduBodyRelocationQuake: "• To protect your life, it is crucial to relocate from areas prone to landslides, tsunamis, or severe floods (designated on Hazard Maps) to safer ground.\n• Check your local government subsidies for earthquake-resistant retrofitting to prevent house collapse.",
    eduLinkHazardSearch: "Search 'Hazard Map' ↗",
    linkHazardTitle: "Hazard Maps (MLIT Portal & Search)",
    linkHazardDesc: "Check risks of flood, landslide, tsunami, and storm surge. Moving to safer areas away from landslide and tsunami zones is essential to protect lives.",
    linkHazardSearchText: "Search on Google",
    linkQuakeRetrofitTitle: "Seismic Retrofit Subsidies",
    linkQuakeRetrofitDesc: "Many local municipalities provide financial subsidies for seismic diagnosis and renovation. Consult your local municipal office or search online.",
    linkQuakeSearchText: "Search Retrofit Subsidies",
    linkCarFloodTitle: "Flooded Roads & Vehicle Submersion",
    linkCarFloodDesc: "If a vehicle is submerged in water, it may break down and stop working. Surrounding water pressure can also prevent the doors from opening. Escape through a window while the water level is still low, or keep a window-breaker hammer on hand.",
    linkCarFloodVideoText: "Safety Video (YouTube)",
    linkNiteTitle: "NITE Safety Videos (Official YouTube)",
    linkNiteDesc: "Watch authoritative accident reproduction videos and safety alerts on power banks, lithium-ion batteries, household electronics, and gas stoves on NITE's official YouTube channel.",
    linkBedShelterTitle: "Disaster Prevention Beds & Seismic Shelters",
    linkBedShelterDesc: "Even if full-house seismic retrofitting is difficult, installing a disaster prevention bed or room-level seismic shelter can protect your life while sleeping. Some municipalities offer subsidies.",
    linkBedShelterSearchText: "Search \"Disaster Bed Shelter\"",
    catTitleNightSafety: "🌙 Night & Outdoor Safety",
    linkNightWalkTitle: "Precautions for Walking from Evening to Night",
    linkNightWalkDesc: "Watch safety precautions for walking outdoors from evening through night (YouTube videos).",
    linkNightWalkVideo1Text: "Safety Video 1 (YouTube)",
    linkNightWalkVideo2Text: "Safety Video 2 (YouTube)",
    hashDialNotice: "*Some calling apps (e.g., Rakuten Link) may drop the \"#\" symbol. If this happens, please dial with \"#\" using your phone's default calling app.",
    eduTitleProhibitSign: "🚫 Watch Out for Signs with 「禁止」 (Prohibited)!",
    eduBodyProhibitSign: "「禁止」 (KINSHI) means \"PROHIBITED / DO NOT DO\".\n• 「遊泳禁止」 (Yūei Kinshi) = NO SWIMMING (Severe drowning hazard!)\n• 「立入禁止」 (Tachiiri Kinshi) = NO ENTRY / KEEP OUT (Risk of falls or fatal injury)\nIf you see this red symbol or sign, it means the area is extremely dangerous. Do not enter, and leave immediately to a safe place."
  }
};

const CATEGORY_GUIDES = {
  sea: {
    ja: {
      title: "うみで ながされた",
      guide: "1. まず うくものを つかもう！（リュックや ペットボトル）\n2. スマホを ぬらさないように しよう！\n3. きしに まっすぐ もどろうと しない！ まず ういて、きしと へいこう（よこ）に ゆっくり およごう！",
      speechText: "うみで ながされたとき。まず うくものを つかんでください。スマホを ぬらさないでください。きしに まっすぐ もどろうと しないでください。まず ういて、きしと へいこうに ゆっくり およいでください。"
    },
    en: {
      title: "Floating in Sea (Ocean)",
      guide: "1. Hold onto anything that floats (Backpack, Plastic bottle)\n2. Keep your phone dry!\n3. Don't swim straight back to shore! Float first, then swim slowly parallel to the shore!",
      speechText: "If you are pulled out by a rip current, do not swim straight back to shore. Float first, then swim slowly parallel to the shore."
    }
  },
  river: {
    ja: {
      title: "かわ・いけで ながされた",
      guide: "1. むりにおよがず、ういたまま たすけを まとう！（あおむけで うく）\n2. スマホを ぬらさないように しよう！\n3. ランドセルや リュックを だきかかえよう！\n4. しょうぼう・すいなんきゅうじょ（119ばん）に たすけを よぼう！",
      speechText: "かわや いけで ながされたとき。むりにおよがず ういたまま まってください。スマホを ぬらさないように してください。１１９ばんに でんわします。"
    },
    en: {
      title: "Floating in River / Lake",
      guide: "1. Don't fight the current! Float on your back (face-up, like floating)\n2. Keep your phone dry!\n3. Hold your backpack tightly!\n4. Call Fire & Water Rescue (119)!",
      speechText: "If you are swept away in a river or lake, float on your back. Keep your phone dry and call 119 for rescue."
    }
  },
  incident: {
    ja: {
      title: "けいさつ（じけん）",
      guide: "1. あんぜんな ばしょへ にげよう！\n2. おおきな こえで たすけを よぼう！\n3. でんわで 「じけん」が おきたと つたえよう！",
      speechText: "けいさつに でんわします。まず あんぜんな ばしょに にげてください。じけんが おきたと つたえてください。"
    },
    en: {
      title: "Police (Crime / Incident)",
      guide: "1. Move to a safe place immediately!\n2. Shout out loud for help!\n3. Tell police that a crime or incident has occurred!",
      speechText: "Calling police. Please move to a safe place and tell them that a crime or incident has occurred."
    }
  },
  accident: {
    ja: {
      title: "けいさつ（じこ）",
      guide: "1. あんぜんな ばしょへ いどうしよう！\n2. けがを している人が いたら、うごかさず たすけを よぼう！\n3. でんわで 「じこ」が おきた ばしょを つたえよう！",
      speechText: "けいさつに でんわします。あんぜんな ばしょに いどうして、じこが おきた ばしょを つたえてください。"
    },
    en: {
      title: "Police (Accident)",
      guide: "1. Move to a safe place!\n2. If someone is hurt, do not move them and call for help!\n3. Tell police where the accident happened!",
      speechText: "Calling police. Move to a safe place and tell them where the accident happened."
    }
  },
  fire: {
    ja: {
      title: "しょうぼう（かじ）",
      guide: "1. 「かじだー！」と おおきな こえで さけぼう！\n2. けむりを すわないように、ひくい しせいで にげよう！\n3. あんぜんな ばしょから 119ばんに でんわしよう！",
      speechText: "しょうぼうに でんわします。かじだと おおきな こえで つたえて、けむりを すわないように にげてください。"
    },
    en: {
      title: "Fire (Japan Fire Dept)",
      guide: "1. Shout FIRE loudly!\n2. Stay low to avoid smoke and get outside!\n3. From a safe place, call 119!",
      speechText: "Calling the fire department. Shout fire, stay low to avoid smoke, and get outside."
    }
  },
  injury: {
    ja: {
      title: "しょうぼう（けが・びょうき）",
      guide: "1. あわてずに、あんぜんな ばしょで たすけを よぼう！\n2. けがを している人を、むりに うごかさない！\n3. 119ばんに でんわして、けがや びょうきの じょうたいを つたえよう！",
      speechText: "きゅうきゅうしゃを よびます。あわてずに、けがを している人を むりに うごかさないでください。"
    },
    en: {
      title: "Injury / Illness (Ambulance)",
      guide: "1. Stay calm and call for help from a safe place!\n2. Do not move an injured person unnecessarily!\n3. Call 119 and explain the injury or illness!",
      speechText: "Calling an ambulance. Stay calm and do not move an injured person unnecessarily."
    }
  },
  mountain: {
    ja: {
      title: "やま・そとで まよった",
      guide: "1. むやみに うごきまわらない！\n2. バッテリーを せつやくしよう！\n3. あたたかくして たすけを まとう！",
      speechText: "やまで まよったとき。むやみに うごかないでください。あたたかくして まってください。"
    },
    en: {
      title: "Lost in Mountain or Wild",
      guide: "1. Stop walking around!\n2. Save your phone battery!\n3. Keep warm and wait for help!",
      speechText: "Lost in mountain. Stay where you are and save phone battery."
    }
  }
};


// ==========================================================================
// 3. Application State & Single Source of Truth
// ==========================================================================

const state = {
  currentLang: 'ja',
  config: null,
  currentCategory: null,
  currentLocation: {
    lat: null,
    lng: null,
    plusCode: null,
    phonetics: null,
    mapUrl: null,
    mapPlusCodeUrl: null,
    error: null
  },
  version: '1.40.0'
};


// ==========================================================================
// 4. Initialization & Setup
// ==========================================================================

document.addEventListener('DOMContentLoaded', async () => {
  await loadConfig();
  await checkAppVersion();
  initEventListeners();
  updateUiLanguage();
  registerServiceWorker();
  
  // URL履歴初期化 (SPAのブラウザバック対応)
  history.replaceState({ page: 'home' }, '', '');
});

async function loadConfig() {
  try {
    const res = await fetch('config.json?t=' + Date.now());
    state.config = await res.json();
    
    // テストモード警告表示
    const banner = document.getElementById('testModeBanner');
    if (state.config.isTestMode) {
      banner.classList.remove('hidden');
    } else {
      banner.classList.add('hidden');
    }
    
    renderExternalLinks();
  } catch (err) {
    console.error('Failed to load config.json:', err);
    state.config = {
      isTestMode: false,
      testPhoneNumber: '000-0000-0000',
      realPhoneNumbers: {
        sea: "118",
        police: "110",
        fire: "119",
        ambulance_advice: "#7119",
        child_medical_advice: "#8000",
        police_advice: "#9110",
        child_protection: "189",
        consumer_hotline: "188",
        mental_health: "0570-783-556",
        living_support: "0120-279-338"
      }
    };
  }
}

async function checkAppVersion() {
  try {
    const res = await fetch('version.json?t=' + Date.now());
    const data = await res.json();
    if (data.version && data.version !== state.version) {
      if (sessionStorage.getItem('reloaded_version') === data.version) {
        return;
      }
      sessionStorage.setItem('reloaded_version', data.version);
      console.log(`New version detected: ${data.version}`);
      // キャッシュクリアしてリロードを促す
      if ('serviceWorker' in navigator) {
        const registrations = await navigator.serviceWorker.getRegistrations();
        for (let registration of registrations) {
          await registration.unregister();
        }
      }
      window.location.reload(true);
    }
  } catch (e) {
    // オフライン等の場合は無視
  }
}

function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(err => {
      console.warn('SW Registration failed:', err);
    });
  }
}


// ==========================================================================
// 5. DOM Renderers & Event Listeners
// ==========================================================================

function updateUiLanguage() {
  const lang = state.currentLang;
  const i18n = I18N_TEXTS[lang];

  // Update plain text elements by ID safely
  for (const [id, text] of Object.entries(i18n)) {
    const el = document.getElementById(id);
    if (el) {
      if (el.tagName === 'INPUT' || el.tagName === 'SELECT') {
        // placeholder or values handled separately
      } else {
        el.textContent = text;
      }
    }
  }

  // Update common button texts with class
  document.querySelectorAll('.btnWebText').forEach(el => {
    el.textContent = i18n.supportWebText || (lang === 'ja' ? 'Webサイトを見る' : 'Open website');
  });

  // Reload external links for current language
  renderExternalLinks();

  // If in detail view, update guide texts
  if (state.currentCategory) {
    showDetailView(state.currentCategory);
  }

  // Show/hide elements by data-lang-only attribute
  document.querySelectorAll('[data-lang-only]').forEach(el => {
    el.style.display = (el.dataset.langOnly === lang) ? '' : 'none';
  });
}

function renderExternalLinks() {
  const listEl = document.getElementById('extLinksList');
  if (!listEl || !state.config || !state.config.preventionLinks) return;

  listEl.textContent = ''; // Clear securely

  state.config.preventionLinks.forEach(link => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = link.url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = state.currentLang === 'ja' ? link.title_ja : link.title_en;
    li.appendChild(a);
    listEl.appendChild(li);
  });
}


// ==========================================================================
// 6. Navigation & View Handlers
// ==========================================================================

function clearCurrentLocation() {
  state.currentLocation = {
    lat: null,
    lng: null,
    plusCode: null,
    phonetics: null,
    mapUrl: null,
    mapPlusCodeUrl: null,
    error: null
  };
  const valCoords = document.getElementById('valCoordinates');
  const valPlus = document.getElementById('valPlusCode');
  const valPhonetics = document.getElementById('valPhonetics');
  const resBox = document.getElementById('locationResultBox');
  const statusEl = document.getElementById('locationStatus');
  if (valCoords) valCoords.textContent = '---';
  if (valPlus) valPlus.textContent = '---';
  if (valPhonetics) valPhonetics.textContent = '---';
  if (resBox) resBox.classList.add('hidden');
  if (statusEl) statusEl.classList.remove('hidden');
}

function showHomeView() {
  state.currentCategory = null;
  clearCurrentLocation();
  document.getElementById('viewHome').classList.remove('hidden');
  document.getElementById('viewDetail').classList.add('hidden');
  document.getElementById('viewSupport').classList.add('hidden');
  document.getElementById('viewSafetyLinks').classList.add('hidden');
}

function showSupportView(focusId = null) {
  state.currentCategory = null;
  clearCurrentLocation();
  document.getElementById('viewHome').classList.add('hidden');
  document.getElementById('viewDetail').classList.add('hidden');
  document.getElementById('viewSupport').classList.remove('hidden');
  document.getElementById('viewSafetyLinks').classList.add('hidden');
  updateUiLanguage();
  history.pushState({ page: 'support', focusId }, '', '');
  if (focusId) {
    setTimeout(() => {
      document.getElementById(focusId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 0);
  }
}

function showSafetyLinksView() {
  state.currentCategory = null;
  clearCurrentLocation();
  document.getElementById('viewHome').classList.add('hidden');
  document.getElementById('viewDetail').classList.add('hidden');
  document.getElementById('viewSupport').classList.add('hidden');
  document.getElementById('viewSafetyLinks').classList.remove('hidden');
  updateUiLanguage();
  history.pushState({ page: 'safety_links' }, '', '');
}

function showDetailView(categoryKey) {
  state.currentCategory = categoryKey;
  document.getElementById('viewHome').classList.add('hidden');
  document.getElementById('viewDetail').classList.remove('hidden');
  document.getElementById('viewSupport').classList.add('hidden');
  document.getElementById('viewSafetyLinks').classList.add('hidden');

  const catData = CATEGORY_GUIDES[categoryKey];
  const lang = state.currentLang;
  
  if (catData) {
    document.getElementById('detailCategoryTitle').textContent = catData[lang].title;
    document.getElementById('guideContentText').textContent = catData[lang].guide;
  }

  // カテゴリ別: 電話番号・ボタンラベル・ボタン色クラスの定義
  const CALL_CONFIG = {
    sea: {
      num1: state.config.isTestMode ? state.config.testPhoneNumber : state.config.realPhoneNumbers?.sea,
      label1_ja: 'に でんわ（かいじょうほあんちょう 118）',
      label1_en: 'Call (118 Coast Guard)',
      colorClass: 'btn-call-sea',
      num2: null
    },
    river: {
      num1: state.config.isTestMode ? state.config.testPhoneNumber : state.config.realPhoneNumbers?.fire,
      label1_ja: 'に でんわ（しょうぼう・すいなんきゅうじょ 119）',
      label1_en: 'Call (119 Fire & Water Rescue)',
      colorClass: 'btn-call-river',
      num2: null
    },
    fire: {
      num1: state.config.isTestMode ? state.config.testPhoneNumber : state.config.realPhoneNumbers?.fire,
      label1_ja: 'に でんわ（しょうぼう・かじ 119）',
      label1_en: 'Call (119 Fire Department)',
      colorClass: 'btn-call-fire',
      num2: null
    },
    injury: {
      num1: state.config.isTestMode ? state.config.testPhoneNumber : state.config.realPhoneNumbers?.fire,
      label1_ja: 'に でんわ（きゅうきゅうしゃ 119）',
      label1_en: 'Call (119 Ambulance)',
      colorClass: 'btn-call-fire',
      num2: null
    },
    incident: {
      num1: state.config.isTestMode ? state.config.testPhoneNumber : state.config.realPhoneNumbers?.police,
      label1_ja: 'に でんわ（けいさつ・じけん 110）',
      label1_en: 'Call (110 Police)',
      colorClass: 'btn-call-police',
      num2: null
    },
    accident: {
      num1: state.config.isTestMode ? state.config.testPhoneNumber : state.config.realPhoneNumbers?.police,
      label1_ja: 'に でんわ（けいさつ・じこ 110）',
      label1_en: 'Call (110 Police)',
      colorClass: 'btn-call-police',
      num2: null
    },
    mountain: {
      num1: state.config.isTestMode ? state.config.testPhoneNumber : state.config.realPhoneNumbers?.police,
      label1_ja: 'に でんわ（けいさつ・さんがくけいびたい 110）',
      label1_en: 'Call (110 Police / Mountain Rescue)',
      colorClass: 'btn-call-mountain',
      num2: state.config.isTestMode ? state.config.testPhoneNumber : state.config.realPhoneNumbers?.fire,
      label2_ja: 'に でんわ（しょうぼう・きゅうきゅう 119）',
      label2_en: 'Call (119 Fire & Ambulance)'
    }
  };

  const cfg = CALL_CONFIG[categoryKey] || CALL_CONFIG.incident;

  // ---- 1つ目のボタン: ラベルと色クラスを設定 ----
  const btnExecuteCall = document.getElementById('btnExecuteCall');
  const callBtnText = document.getElementById('callButtonNumberText');

  if (btnExecuteCall) {
    const COLOR_CLASSES = ['btn-call-sea', 'btn-call-river', 'btn-call-fire', 'btn-call-police', 'btn-call-mountain'];
    COLOR_CLASSES.forEach(cls => btnExecuteCall.classList.remove(cls));
    btnExecuteCall.classList.add(cfg.colorClass);
    btnExecuteCall.onclick = () => {
      window.location.href = `tel:${cfg.num1}`;
    };
  }
  if (callBtnText) {
    callBtnText.textContent = `${cfg.num1} ${lang === 'ja' ? cfg.label1_ja : cfg.label1_en}`;
  }

  // ---- 2つ目のボタン: 山カテゴリのみ表示（消防119番） ----
  const btnExecuteCallSub = document.getElementById('btnExecuteCallSub');
  const callBtnSubText = document.getElementById('callButtonSubNumberText');

  if (cfg.num2) {
    if (callBtnSubText) {
      callBtnSubText.textContent = `${cfg.num2} ${lang === 'ja' ? cfg.label2_ja : cfg.label2_en}`;
    }
    if (btnExecuteCallSub) {
      btnExecuteCallSub.classList.remove('hidden');
      btnExecuteCallSub.onclick = () => {
        window.location.href = `tel:${cfg.num2}`;
      };
    }
  } else {
    if (btnExecuteCallSub) {
      btnExecuteCallSub.classList.add('hidden');
    }
  }

  // 位置情報取得＆描画
  fetchLocation();

  // 履歴追加 (戻るボタン対応)
  history.pushState({ page: 'detail', category: categoryKey }, '', '');
}


// ==========================================================================
// 7. Location & GPS Logic
// ==========================================================================

function fetchLocation() {
  const statusEl = document.getElementById('locationStatus');
  const resultBox = document.getElementById('locationResultBox');
  const loadingText = document.getElementById('gpsLoadingText');

  statusEl.classList.remove('hidden');
  resultBox.classList.add('hidden');
  if (loadingText) loadingText.textContent = I18N_TEXTS[state.currentLang].gpsLoadingText;

  if (!navigator.geolocation) {
    statusEl.textContent = state.currentLang === 'ja' 
      ? '※お使いの端末はGPSに対応していません' 
      : '※GPS not supported by device';
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const lat = pos.coords.latitude.toFixed(6);
      const lng = pos.coords.longitude.toFixed(6);
      const plusCode = computePlusCode(pos.coords.latitude, pos.coords.longitude);
      const phonetics = convertToNatoPhonetics(plusCode, state.currentLang);
      const mapUrl = `https://maps.google.com/?q=${lat},${lng}`;
      const mapPlusCodeUrl = `https://maps.google.com/?q=${encodeURIComponent(plusCode)}`;

      state.currentLocation = { lat, lng, plusCode, phonetics, mapUrl, mapPlusCodeUrl, error: null };

      // Update UI safely
      document.getElementById('valCoordinates').textContent = `${lat}, ${lng}`;
      document.getElementById('valPlusCode').textContent = plusCode;
      document.getElementById('valPhonetics').textContent = phonetics;

      const mapLinkEl = document.getElementById('valMapUrl');
      if (mapLinkEl) {
        mapLinkEl.textContent = `📍 ${I18N_TEXTS[state.currentLang].valMapUrlText} (${lat}, ${lng})`;
        mapLinkEl.href = mapUrl;
      }

      const mapPlusCodeLinkEl = document.getElementById('valMapPlusCodeUrl');
      if (mapPlusCodeLinkEl) {
        mapPlusCodeLinkEl.textContent = `📌 ${I18N_TEXTS[state.currentLang].valMapPlusCodeUrlText} (${plusCode})`;
        mapPlusCodeLinkEl.href = mapPlusCodeUrl;
      }

      statusEl.classList.add('hidden');
      resultBox.classList.remove('hidden');
    },
    (err) => {
      console.warn('GPS Error:', err);
      statusEl.textContent = state.currentLang === 'ja' 
        ? '※GPSで いちを しらべられませんでした。めじるしになる ばしょや たてものの なまえを でんわで つたえてください。'
        : '※Failed to get GPS location. Please tell your landmarks verbally.';
      state.currentLocation.error = err.message;
    },
    { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
  );
}


// ==========================================================================
// 8. SOS Message Sharing & Speech
// ==========================================================================

function buildSosMessage() {
  const lang = state.currentLang;
  const loc = state.currentLocation;
  const catKey = state.currentCategory;
  const cat = catKey ? CATEGORY_GUIDES[catKey][lang].title : (lang === 'ja' ? '緊急要請' : 'Emergency');

  // カテゴリーごとの通報先電話番号マッピング
  const REPORT_PHONE = {
    sea:      '118', // 海上保安庁
    river:    '119', // 消防・水難救助
    incident: '110', // 警察（事件）
    accident: '110', // 警察（事故）
    fire:     '119', // 消防（火事）
    injury:   '119', // 救急車（けが・病気）
    mountain: '110', // 警察（山岳救助）
  };
  const REPORT_PHONE_LABEL = {
    sea:      { ja: '118（かいじょうほあんちょう）', en: '118 (Japan Coast Guard)' },
    river:    { ja: '119（しょうぼう・すいなんきゅうじょ）', en: '119 (Fire & Water Rescue)' },
    incident: { ja: '110（けいさつ・じけん）', en: '110 (Police - Crime / Incident)' },
    accident: { ja: '110（けいさつ・じこ）', en: '110 (Police - Accident)' },
    fire:     { ja: '119（しょうぼう・かじ）', en: '119 (Fire Department)' },
    injury:   { ja: '119（きゅうきゅうしゃ）', en: '119 (Ambulance)' },
    mountain: { ja: '110（けいさつ・さんがくきゅうじょ）', en: '110 (Police / Mountain Rescue)' }
  };
  const phone = catKey && REPORT_PHONE[catKey]
    ? REPORT_PHONE[catKey]
    : (lang === 'ja' ? '110 / 119' : '110 / 119');
  const phoneLabel = catKey && REPORT_PHONE_LABEL[catKey]
    ? REPORT_PHONE_LABEL[catKey][lang]
    : (lang === 'ja' ? '110 / 119' : '110 / 119');

  // ---- 日本語メッセージ ----
  if (lang === 'ja') {
    let msg = `【救助要請/SOS】${cat}\n※ このメッセージは、こどもにも よめるように ひらがなで かいてあります。\nたすけてください！`;

    // 通報先電話番号
    msg += `\n\n📞 このでんわばんごうに つうほうしてください：${phoneLabel}`;
    msg += `\n※ でんわで つたえる ないようは、したのほうに かいてあります。`;

    // 場所情報
    if (loc.lat && loc.lng) {
      msg += `\n\n📍 あいてのひとの いまの ばしょ：\n`;
      msg += `※ GPSで しらべた だいたいの いちです。GPSの せいどや しらべた じかんによって、じっさいの いちと すこし ずれる ばあいが あります。\n`;

      // ばしょを しらべる きごう（上）
      if (loc.plusCode && loc.plusCode !== 'N/A') {
        msg += `\nばしょを しらべる きごう（ぷらすこーど）: ${loc.plusCode}`;
        msg += `\n※ ばしょを しらべる きごう（ぷらすこーど）とは：グーグルマップで ばしょを ピンポイントに しめす きごうです。この きごうを グーグルマップで けんさくすると、ばしょを とくていできます。`;
        if (loc.phonetics) {
          msg += `\n（よみかた：${loc.phonetics}）`;
        }
        msg += `\n\nちず（ばしょを しらべる きごう・ぷらすこーど）：\n${loc.mapPlusCodeUrl}`;
      }

      // 緯度経度（下）
      msg += `\n\nいどと けいど: ${loc.lat}, ${loc.lng}`;
      msg += `\n\nちず（いどと けいど）：\n${loc.mapUrl}`;
    }

    // 電話口で告げるべき内容
    msg += `\n\n📢 でんわで つたえること：`;
    msg += `\n・「${cat}」が おきています`;
    if (loc.plusCode && loc.plusCode !== 'N/A' && loc.lat && loc.lng) {
        msg += `\n・「グーグルマップで ばしょを しらべる きごう（ぷらすこーど）は、つぎの とおりです」`;
      msg += `\n\n【だいじ：でんわで つたえる よみかた】`;
      msg += `\n📣 ${loc.phonetics || loc.plusCode}`;
      msg += `\n↑ この よみかたを でんわで つたえてね`;
    } else {
      msg += `\n・いまいる ばしょの とくちょう（たてもの・どうろのなまえなど）`;
    }
    msg += `\n・じぶんの なまえ・でんわばんごう`;

    return msg;

  // ---- English message ----
  } else {
    let msg = `[SOS / Rescue Request] ${cat}\n※ This message is written in simple Japanese so children can read it.\nPlease help!`;

    // Report phone
    msg += `\n\n📞 Please call this number: ${phoneLabel}`;
    msg += `\n※ The information to tell the operator is written below.`;

    // Location
    if (loc.lat && loc.lng) {
      msg += `\n\n📍 Sender's Current Location:\n`;
      msg += `※ This is an approximate location from GPS. It may differ slightly from the actual location because of GPS accuracy and the time it was measured.\n`;

      // Plus Code (top)
      if (loc.plusCode && loc.plusCode !== 'N/A') {
        msg += `\nLocation code: ${loc.plusCode}`;
        msg += `\n* A location code shows a place on Google Maps. Search the location code in Google Maps to find the place.`;
        if (loc.phonetics) {
          msg += `\n(Phonetic: ${loc.phonetics})`;
        }
        msg += `\n\nMap (Location code):\n${loc.mapPlusCodeUrl}`;
      }

      // Lat/Lng (bottom)
      msg += `\n\nLat/Lng: ${loc.lat}, ${loc.lng}`;
      msg += `\n\nMap (Lat/Lng):\n${loc.mapUrl}`;
    }

    // What to say on the phone
    msg += `\n\n📢 Tell the operator:`;
    msg += `\n- "${cat}" has occurred`;
    if (loc.plusCode && loc.plusCode !== 'N/A' && loc.lat && loc.lng) {
      msg += `\n- "My Google Maps location code is ${loc.plusCode}"`;
      msg += `\n\n【IMPORTANT: PHONETIC READOUT】`;
      msg += `\n📣 ${loc.phonetics || loc.plusCode}`;
      msg += `\n↑ Please tell the operator using this readout`;
    } else {
      msg += `\n- Description of your location (building name, road name, etc.)`;
    }
    msg += `\n- Your name & phone number`;

    return msg;
  }
}

async function shareEmergencyMessage() {
  const msg = buildSosMessage();
  const loc = state.currentLocation;
  const shareData = {
    title: state.currentLang === 'ja' ? '【救助要請/SOS】' : '[SOS / Rescue Request]',
    text: msg,
    url: loc.mapUrl || window.location.href
  };

  if (navigator.share) {
    try {
      await navigator.share(shareData);
    } catch (e) {
      // ユーザーキャンセル等の場合は何もしない
    }
  } else {
    // Web Share非対応環境ではクリップボードコピーを実行
    copyEmergencyMessage();
  }
}

async function copyEmergencyMessage() {
  const msg = buildSosMessage();
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(msg);
    } else {
      const textarea = document.createElement('textarea');
      textarea.value = msg;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    alert(state.currentLang === 'ja'
      ? '📋 SOSメッセージと場所をコピーしました！ LINEやメールに貼り付けて送ってください。'
      : '📋 Copied SOS message & location to clipboard! Paste and send via your messaging app.');
  } catch (err) {
    alert(msg);
  }
}

function readGuideOutLoud() {
  const speech = window.speechSynthesis;
  const Utterance = window.SpeechSynthesisUtterance;

  if (!speech || typeof Utterance !== 'function') {
    alert(state.currentLang === 'ja'
      ? 'このブラウザは おんせい案内に たいおうしていません。'
      : 'This browser does not support voice guidance.');
    return;
  }

  const catKey = state.currentCategory;
  const guide = catKey && CATEGORY_GUIDES[catKey]?.[state.currentLang];
  if (!guide?.speechText) {
    alert(state.currentLang === 'ja'
      ? 'おんせいで つたえる ないようが みつかりません。'
      : 'No voice guidance is available for this category.');
    return;
  }

  const speechButton = document.getElementById('btnSpeechGuide');
  const speechButtonText = document.getElementById('speechBtnText');
  const defaultButtonText = state.currentLang === 'ja' ? 'おんせいでおしえる' : 'Voice guidance';
  const speakingButtonText = state.currentLang === 'ja' ? 'よみあげています...' : 'Reading aloud...';

  const utterance = new Utterance(guide.speechText);
  utterance.lang = state.currentLang === 'ja' ? 'ja-JP' : 'en-US';
  utterance.rate = 0.9;
  utterance.onstart = () => {
    speechButton?.classList.add('is-speaking');
    if (speechButtonText) speechButtonText.textContent = speakingButtonText;
  };
  utterance.onend = () => {
    speechButton?.classList.remove('is-speaking');
    if (speechButtonText) speechButtonText.textContent = defaultButtonText;
  };
  utterance.onerror = (event) => {
    console.warn('Speech synthesis error:', event.error);
    speechButton?.classList.remove('is-speaking');
    if (speechButtonText) speechButtonText.textContent = defaultButtonText;
    alert(state.currentLang === 'ja'
      ? 'おんせいを さいせいできませんでした。もういちど おしてください。'
      : 'Voice guidance could not be played. Please try again.');
  };

  // Mobile browsers may need the current speech to be cancelled before replaying.
  speech.cancel();
  speech.speak(utterance);
}


// ==========================================================================
// 9. Event Initialization
// ==========================================================================

function initEventListeners() {
  // アプリタイトルクリックでトップ（ホーム画面）に戻る
  const appTitleEl = document.getElementById('appTitle');
  if (appTitleEl) {
    appTitleEl.style.cursor = 'pointer';
    appTitleEl.addEventListener('click', showHomeView);
  }

  // アプリ共有（シェア）ボタン
  document.getElementById('shareAppBtn')?.addEventListener('click', async () => {
    const shareData = {
      title: state.currentLang === 'ja' ? 'おたすけ アプリ α版' : 'Emergency Assist Japan Alpha',
      text: state.currentLang === 'ja' ? 'きんきゅう時の たすけを よぶ アプリ (Emergency Assist Japan)' : 'Emergency Help App for Japan',
      url: window.location.href.split('#')[0].split('?')[0]
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        // ユーザーキャンセル等は無視
      }
    } else if (navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(shareData.url);
        alert(state.currentLang === 'ja' 
          ? 'アプリのURLをコピーしました！ LINEやメールで家族や友達に送ってね。' 
          : 'App URL copied to clipboard!');
      } catch (err) {
        alert(shareData.url);
      }
    } else {
      alert(shareData.url);
    }
  });

  // 言語切り替えボタン
  document.getElementById('langToggleBtn')?.addEventListener('click', () => {
    state.currentLang = state.currentLang === 'ja' ? 'en' : 'ja';
    updateUiLanguage();
  });

  // カテゴリ選択ボタン (緊急時ボタン)
  const categoryBtns = document.querySelectorAll('.emergency-card');
  categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-category');
      showDetailView(cat);
    });
  });

  // 戻るボタン
  document.getElementById('btnBackToSupport')?.addEventListener('click', () => {
    showHomeView();
    history.pushState({ page: 'home' }, '', '');
  });

  document.getElementById('btnBackFromSafetyLinks')?.addEventListener('click', () => {
    showHomeView();
    history.pushState({ page: 'home' }, '', '');
  });

  document.getElementById('btnBackToHome')?.addEventListener('click', () => {
    showHomeView();
    history.pushState({ page: 'home' }, '', '');
  });

  // 音声読み上げボタン
  document.getElementById('btnSpeechGuide')?.addEventListener('click', readGuideOutLoud);

  // GPS更新ボタン
  document.getElementById('btnRefreshGps')?.addEventListener('click', fetchLocation);

  // SOSメッセージ コピーボタン
  document.getElementById('btnCopySos')?.addEventListener('click', copyEmergencyMessage);

  // 相談ボタンは、まず詳しい説明ページへ移動し、そこから電話できるようにする
  document.getElementById('btnSub188')?.addEventListener('click', () => showSupportView('supportConsumerTitle'));
  document.getElementById('btnSubMental')?.addEventListener('click', () => showSupportView('supportMentalTitle'));
  bindSubServiceCall('btnSub8000', 'child_medical_advice');
  bindSubServiceCall('btnSub7119', 'ambulance_advice');
  bindSubServiceCall('btnSub9110', 'police_advice');
  bindSubServiceCall('btnSub189', 'child_protection');
  document.getElementById('btnSubLiving')?.addEventListener('click', showSupportView);
  document.getElementById('btnSubSafetyLinks')?.addEventListener('click', showSafetyLinksView);

  // ブラウザの戻るボタン（popstate）対応
  window.addEventListener('popstate', (e) => {
    if (e.state && e.state.page === 'detail' && e.state.category) {
      showDetailView(e.state.category);
    } else if (e.state && e.state.page === 'support') {
      showSupportView();
    } else if (e.state && e.state.page === 'safety_links') {
      showSafetyLinksView();
    } else {
      showHomeView();
    }
  });
}

function bindSubServiceCall(elementId, configKey) {
  const btn = document.getElementById(elementId);
  btn?.addEventListener('click', () => {
    const num = (state.config && state.config.isTestMode) 
      ? state.config.testPhoneNumber 
      : (state.config?.realPhoneNumbers?.[configKey] || '110');
    const encodedNum = String(num).replace(/#/g, '%23');
    window.location.href = `tel:${encodedNum}`;
  });
}
