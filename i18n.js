/* ============================================================
   All site copy (JA + EN) and launch config — Japan programme.
   Japanese is the default language. Line breaks in titles: \n.
   Anything not decided yet is shown as 「準備中」/ "Coming soon":
   leave the CONFIG value blank and the page shows that label.
   ============================================================ */

const I18N = {
  "ja": {
    "navSteps": "はじめ方",
    "navPay": "報酬",
    "navFaq": "よくある質問",
    "navCta": "無料で登録",

    "heroKicker": "AI開発のための家事撮影ワーク",
    "heroTitle": "あなたの家事が、\nロボットの先生に。",
    "heroEm": "ロボットの先生",
    "heroLede": "スマホを頭につけて、いつもの料理や片付けを撮るだけ。審査で承認された撮影1時間ごとに報酬をお支払いします。",
    "heroBadges": ["顔出しなし", "声なし", "経験不要", "登録無料", "おうちでOK"],
    "heroCta": "無料で登録する",
    "heroCta2": "はじめ方を見る",
    "heroNote": "18歳以上・日本在住の方が対象です。",
    "bubbleHero": "おうちのこと、\n教えてください！",

    "chores": ["料理", "皿洗い", "洗濯たたみ", "拭き掃除", "片付け", "アイロンがけ", "下ごしらえ", "手作業"],

    "whyKicker": "なぜ家事の動画？",
    "whyTitle": "未来のお手伝いロボットの\n教科書をつくる仕事です。",
    "whyBody": "ロボットやAIが家事を覚えるには、人の手の動きのお手本が必要です。あなたの目線で撮った「いつもの家事」が、そのまま学習データになります。",
    "bubbleWhy": "見て覚えるの、\nがんばります！",

    "perksTitle": "ここがうれしい",
    "perks": [
      { "t": "顔も声も出ません", "d": "映るのは目線の先の手元だけ。声も使いません。", "c": "sakura", "i": "mask" },
      { "t": "すきま時間に、おうちで", "d": "通勤なし。好きな時間に、いつもの家事をするだけ。", "c": "sun", "i": "home" },
      { "t": "スマホひとつで", "d": "撮影からアップロードまで、専用アプリMinuteで完結。", "c": "sky", "i": "phone" },
      { "t": "お金はかかりません", "d": "登録料・手数料・保証金は一切ありません。", "c": "mint", "i": "yen" }
    ],

    "stepsKicker": "はじめ方",
    "stepsTitle": "はじめるまで、あと5ステップ",
    "stepsBody": "ステップをタップすると詳しい説明が開きます。",
    "stepsDone": "完了",
    "stepsNext": "次へ",
    "steps": [
      { "t": "登録フォームに入力", "time": "1分", "d": "お名前とメールアドレス、お使いのスマホなどを入力します。電話番号と都道府県は任意です。", "cta": "登録フォームへ" },
      { "t": "LINEで友だち追加", "time": "30秒", "d": "登録が終わると、LINE公式アカウントのボタン（パソコンならQRコード）が表示されます。お仕事の案内や質問は、LINEの1対1トークで行います。" },
      { "t": "Minuteアプリを準備", "time": "5分", "d": "撮影に使うスマホにMinuteをインストールし、アカウントを作成（すでにお持ちの方はログイン）。招待コードを聞かれたら、下の組織コードを入力してください。", "org": "ログイン後に「{org}」と表示されれば準備完了です。" },
      { "t": "家事を撮ってアップロード", "time": "いつでも", "d": "アプリでタスクを選び、ヘッドマウントを付けていつもどおりに家事をします。撮影が終わったら、Wi-Fiにつないでその日のうちにアップロードしてください。" },
      { "t": "報酬を受け取る", "time": "月2回", "d": "審査で承認された撮影時間に応じて、毎月10日と25日ごろにお支払いします（予定）。承認状況はアプリでいつでも確認できます。" }
    ],
    "codeLabel": "組織コード",
    "copy": "コピー",
    "copied": "コピーしました！",
    "codeSoon": "準備中",
    "appVideoCap": "アプリの使い方（動画）",
    "storePlayTop": "GET IT ON",
    "storeAppTop": "Download on the",

    "tipsKicker": "撮影のコツ",
    "tipsTitle": "うまく撮れる、4つのポイント",
    "tipsBody": "承認されない動画の多くは、カメラの位置が原因です。撮影前にチェック！",
    "tips": [
      { "t": "おでこの高さに", "d": "目の高さに付けます。胸につけるタイプは使えません。" },
      { "t": "少し下向きに", "d": "作業中、両手がずっと画面に入る角度に。" },
      { "t": "スマホは横向き", "d": "縦向きの動画は承認されません。" },
      { "t": "最後まで付けたまま", "d": "途中で外したり、手に持ったりしないでね。" }
    ],
    "bubbleTips": "顔・郵便物・画面は\n映さないでね！",

    "exTitle": "OK例とNG例を見てみよう",
    "exTabGood": "OK例",
    "exTabBad": "NG例",
    "goodClips": ["衣類をたたむ", "食器を洗う", "アイロンがけ"],
    "badClips": ["意味のない動作", "わざとゆっくり", "暗すぎる"],
    "goodNote": "本当の家事を、ふだんのペースで。両手が映っていれば◎",
    "badNote": "演技・わざとゆっくり・暗い映像は、承認されません。",

    "phoneKicker": "対応スマホ",
    "phoneTitle": "あなたのスマホ、使えるかな？",
    "phoneBody": "撮影には対応機種が必要です。メーカーを選んでチェックしてみましょう。",
    "phoneBrands": { "iphone": "iPhone", "pixel": "Google Pixel", "galaxy": "Galaxy", "other": "その他" },
    "phoneModels": {
      "iphone": [["iPhone 12 / 13 / 14 / 15 / 16 / 17 シリーズ", true], ["iPhone 11 以前・SE", false]],
      "pixel": [["Pixel 6 以降", true], ["Pixel 5 以前", false]],
      "galaxy": [["Galaxy S21 以降", true], ["Galaxy S20 以前・Aシリーズ", false]],
      "other": [["その他のスマホ・タブレット", false]]
    },
    "phonePick": "機種を選んでください",
    "phoneYes": "やった！そのスマホで撮影できます。",
    "phoneNo": "ごめんなさい、その機種では撮影できません。",
    "phoneNoSub": "iPhone 12、Pixel 6、Galaxy S21 以降が必要です。",

    "payKicker": "報酬",
    "payTitle": "報酬は、月2回のお支払い",
    "payBody": "審査で承認された撮影1時間ごとに報酬をお支払いします。単価とお支払い方法は、決まり次第LINEとこのページでお知らせします。",
    "payRate": "1時間ごと",
    "payRateSub": "承認された撮影時間に応じて",
    "payRateSoon": "単価は準備中",
    "payFlow": ["撮影してアップロード", "スタッフが品質チェック", "承認された時間が報酬に"],
    "payCycles": [
      { "range": "1日〜15日の撮影分", "when": "同じ月の25日ごろ" },
      { "range": "16日〜月末の撮影分", "when": "翌月の10日ごろ" }
    ],
    "payToday": "今日（{today}）撮影した分は…",
    "payTodayWhen": "{date} ごろお支払い予定",
    "payNote": "最低支払額に届かなかった分も、なくならずに次回へ繰り越されます。",
    "mountTitle": "ヘッドマウントが必要です",
    "mountBody": "スマホを横向きにおでこへ固定する、スマホ用ヘッドマウントを使います（胸につけるタイプは不可）。ご自身でご用意ください。おすすめの商品はLINEでご案内します。",

    "faqKicker": "Q&A",
    "faqTitle": "よくある質問",
    "faq": [
      { "q": "どのスマホが必要ですか？", "a": "iPhone 12 以降、Google Pixel 6 以降、Samsung Galaxy S21 以降のいずれかが必要です。これより古い機種やタブレットは使用できません。" },
      { "q": "顔や声は映りますか？", "a": "映りません。撮影するのは目線から見た手元だけで、声も使いません。鏡に映った姿や家族の顔も入らないようにしてください。" },
      { "q": "どんな家事を撮影できますか？", "a": "料理、皿洗い、洗濯物たたみ、拭き掃除、片付けなど、ふだんの家事です。撮影するタスクはアプリに表示されます。" },
      { "q": "いくら稼げますか？", "a": "審査で承認された撮影1時間ごとに報酬をお支払いします。単価は準備中で、決まり次第お知らせします。" },
      { "q": "いつ支払われますか？", "a": "月2回の予定です。1日〜15日の撮影分は同じ月の25日ごろ、16日〜月末の撮影分は翌月10日ごろです。お支払い方法は準備中です。" },
      { "q": "経験は必要ですか？", "a": "必要ありません。このページの動画とコツを見れば始められます。わからないことはLINEで気軽に聞いてください。" },
      { "q": "家族と住んでいます。撮影してもいいですか？", "a": "はい。撮影することを同居の方に伝えて、了承を得てください。顔、郵便物、身分証、カード、スマホやPCの画面は映さないでください。" },
      { "q": "すでに他の会社でMinuteを使っています。", "a": "今のアカウント（同じメールアドレス）のまま、Awignの組織コードを追加してください。新しいアカウントは作らないでください。" },
      { "q": "承認されなかった動画はどうなりますか？", "a": "報酬の対象にはなりません。理由はLINEでお伝えします。ふつうのミスですぐに利用停止になることはありません。" },
      { "q": "税金はどうなりますか？", "a": "副業の収入は、金額によって確定申告が必要になる場合があります。詳しくはお住まいの地域の税務署にご確認ください。" },
      { "q": "お金を請求されることはありますか？", "a": "一切ありません。登録料・手数料・保証金はかかりません。Awignの名前でお金を求められたら支払わず、LINEでお知らせください。" }
    ],

    "endTitle": "さあ、いつもの家事から\nはじめよう。",
    "endBody": "登録は1分。そのあとLINEでお仕事をご案内します。",
    "bubbleEnd": "いっしょに\nがんばろう！",

    "footTag": "AI・ロボティクスのための一人称視点データ収集。日本プログラム。",
    "footProgram": "プログラム",
    "footCompany": "会社情報",
    "footSupport": "サポート",
    "fSteps": "はじめ方",
    "fTips": "撮影のコツ",
    "fPay": "報酬",
    "fQuestions": "よくある質問",
    "fJoin": "登録フォーム",
    "fOfficial": "プロジェクトページ",
    "fAbout": "Awign.com",
    "fPrivacy": "プライバシーポリシー",
    "fTerms": "利用規約",
    "footRights": "© 2026 Awign AI Operations. マイナビグループ. All rights reserved.",
    "mascotName": "見習いロボ アウィ"
  },

  "en": {
    "navSteps": "How to start",
    "navPay": "Pay",
    "navFaq": "FAQ",
    "navCta": "Sign up free",

    "heroKicker": "Household video work for AI",
    "heroTitle": "Your housework\nteaches robots.",
    "heroEm": "teaches robots",
    "heroLede": "Wear your phone on your head and record your usual cooking and tidying. You're paid for every hour of footage approved in review.",
    "heroBadges": ["No face", "No voice", "No experience", "Free to join", "From home"],
    "heroCta": "Sign up free",
    "heroCta2": "See how it works",
    "heroNote": "For people 18+ living in Japan.",
    "bubbleHero": "Please teach me\nyour chores!",

    "chores": ["Cooking", "Dishes", "Folding laundry", "Wiping", "Tidying", "Ironing", "Food prep", "Handwork"],

    "whyKicker": "Why housework videos?",
    "whyTitle": "You're making the textbook\nfor tomorrow's helper robots.",
    "whyBody": "Robots and AI learn chores by watching how human hands do them. Your everyday chores, filmed from your point of view, become their training data.",
    "bubbleWhy": "I learn by\nwatching!",

    "perksTitle": "Why people like it",
    "perks": [
      { "t": "No face, no voice", "d": "Only your hands are in frame. No audio needed.", "c": "sakura", "i": "mask" },
      { "t": "At home, in spare time", "d": "No commute. Do your usual chores whenever you like.", "c": "sun", "i": "home" },
      { "t": "Just your phone", "d": "Record and upload in one app, Minute.", "c": "sky", "i": "phone" },
      { "t": "It costs nothing", "d": "No sign-up fee, no charges, no deposit. Ever.", "c": "mint", "i": "yen" }
    ],

    "stepsKicker": "How to start",
    "stepsTitle": "Five steps to get started",
    "stepsBody": "Tap a step to see the details.",
    "stepsDone": "Done",
    "stepsNext": "Next",
    "steps": [
      { "t": "Fill in the sign-up form", "time": "1 min", "d": "Your name, email and which phone you use. Phone number and prefecture are optional.", "cta": "Open the form" },
      { "t": "Add us on LINE", "time": "30 sec", "d": "After you sign up you'll see our LINE Official Account button (a QR code on a computer). Work updates and questions happen in a 1:1 LINE chat." },
      { "t": "Set up the Minute app", "time": "5 min", "d": "Install Minute on the phone you'll record with and create an account (or log in). When it asks for an invite code, enter the organization code below.", "org": "You're ready when you see \"{org}\" after logging in." },
      { "t": "Record and upload", "time": "Anytime", "d": "Pick a task in the app, put on the head mount and do the chore as usual. Then connect to Wi-Fi and upload the same day." },
      { "t": "Get paid", "time": "Twice a month", "d": "You're paid for approved hours around the 10th and 25th of each month (planned). Check your approved time in the app any time." }
    ],
    "codeLabel": "Organization code",
    "copy": "Copy",
    "copied": "Copied!",
    "codeSoon": "Coming soon",
    "appVideoCap": "How to use the app (video)",
    "storePlayTop": "GET IT ON",
    "storeAppTop": "Download on the",

    "tipsKicker": "Recording tips",
    "tipsTitle": "Four tips for great footage",
    "tipsBody": "Most rejected videos come down to camera position. Check these before you record!",
    "tips": [
      { "t": "At forehead height", "d": "Wear it at eye level. Chest mounts don't work." },
      { "t": "Tilt it down a little", "d": "Keep both hands in frame the whole time." },
      { "t": "Phone sideways", "d": "Portrait (vertical) videos aren't approved." },
      { "t": "Keep it on", "d": "Don't take it off or hold the phone mid-task." }
    ],
    "bubbleTips": "No faces, mail\nor screens, please!",

    "exTitle": "See what's OK and what's not",
    "exTabGood": "OK",
    "exTabBad": "Not OK",
    "goodClips": ["Folding clothes", "Washing dishes", "Ironing"],
    "badClips": ["Pointless motion", "Deliberately slow", "Too dark"],
    "goodNote": "Real chores at your normal pace, with both hands in view.",
    "badNote": "Acting, going slow on purpose, or dark footage won't be approved.",

    "phoneKicker": "Supported phones",
    "phoneTitle": "Will your phone work?",
    "phoneBody": "Recording needs a supported phone. Pick your brand to check.",
    "phoneBrands": { "iphone": "iPhone", "pixel": "Google Pixel", "galaxy": "Galaxy", "other": "Other" },
    "phoneModels": {
      "iphone": [["iPhone 12 / 13 / 14 / 15 / 16 / 17 series", true], ["iPhone 11 or older, SE", false]],
      "pixel": [["Pixel 6 or newer", true], ["Pixel 5 or older", false]],
      "galaxy": [["Galaxy S21 or newer", true], ["Galaxy S20 or older, A series", false]],
      "other": [["Other phones and tablets", false]]
    },
    "phonePick": "Pick your model",
    "phoneYes": "Yay! You can record with that phone.",
    "phoneNo": "Sorry, that model can't be used.",
    "phoneNoSub": "You need an iPhone 12, Pixel 6 or Galaxy S21 or newer.",

    "payKicker": "Pay",
    "payTitle": "Paid twice a month",
    "payBody": "You're paid for every hour of footage approved in review. We'll announce the rate and payment method on LINE and here once they're set.",
    "payRate": "Per hour",
    "payRateSub": "of approved footage",
    "payRateSoon": "Rate coming soon",
    "payFlow": ["Record and upload", "Our team checks quality", "Approved time gets paid"],
    "payCycles": [
      { "range": "Recorded on the 1st–15th", "when": "around the 25th, same month" },
      { "range": "Recorded on the 16th–end", "when": "around the 10th, next month" }
    ],
    "payToday": "What you record today ({today})…",
    "payTodayWhen": "is paid around {date}",
    "payNote": "Anything under the minimum payout isn't lost. It rolls over to the next cycle.",
    "mountTitle": "You'll need a head mount",
    "mountBody": "A phone head mount holds your phone sideways on your forehead (chest mounts don't work). Please get your own. We'll recommend one on LINE.",

    "faqKicker": "Q&A",
    "faqTitle": "Questions",
    "faq": [
      { "q": "Which phone do I need?", "a": "An iPhone 12 or newer, Google Pixel 6 or newer, or Samsung Galaxy S21 or newer. Older models and tablets won't work." },
      { "q": "Will my face or voice be recorded?", "a": "No. You only film your hands from your point of view, with no audio. Keep mirrors and family members' faces out of frame too." },
      { "q": "What chores can I record?", "a": "Everyday chores like cooking, washing dishes, folding laundry, wiping and tidying. The app shows which tasks to record." },
      { "q": "How much can I earn?", "a": "You're paid for every hour of footage approved in review. The rate is coming soon." },
      { "q": "When do I get paid?", "a": "Twice a month (planned). Work from the 1st–15th is paid around the 25th; work from the 16th–end around the 10th of the next month. Payment method coming soon." },
      { "q": "Do I need experience?", "a": "No. The videos and tips on this page are all you need. Ask us anything on LINE." },
      { "q": "I live with family. Can I record?", "a": "Yes. Tell them you're recording and get their OK. Keep faces, mail, IDs, cards and phone or PC screens out of frame." },
      { "q": "I already use Minute with another company.", "a": "Keep your account (same email) and add Awign's organization code. Don't create a new account." },
      { "q": "What happens to videos that aren't approved?", "a": "They aren't paid. We'll tell you why on LINE. Normal mistakes won't get you suspended." },
      { "q": "What about tax?", "a": "Side income may need a tax return depending on the amount. Check with your local tax office." },
      { "q": "Will Awign ever ask me for money?", "a": "Never. There's no sign-up fee, charge or deposit. If anyone asks for money in Awign's name, don't pay and tell us on LINE." }
    ],

    "endTitle": "Start with the chores\nyou already do.",
    "endBody": "Sign-up takes a minute. Then we'll guide you on LINE.",
    "bubbleEnd": "Let's do\nthis together!",

    "footTag": "First-person data collection for AI and robotics. Japan programme.",
    "footProgram": "Programme",
    "footCompany": "Company",
    "footSupport": "Support",
    "fSteps": "How to start",
    "fTips": "Recording tips",
    "fPay": "Pay",
    "fQuestions": "FAQ",
    "fJoin": "Sign-up form",
    "fOfficial": "Project page",
    "fAbout": "Awign.com",
    "fPrivacy": "Privacy Policy",
    "fTerms": "Terms",
    "footRights": "© 2026 Awign AI Operations. Part of the Mynavi Group. All rights reserved.",
    "mascotName": "Awi, the apprentice robot"
  }
};

/* ============================================================
   Launch config — blank values show as 「準備中」 / "Coming soon".
   ============================================================ */

const CONFIG = {
  PLAY_STORE_URL: "https://play.google.com/store/apps/details?id=com.bakerdata.minute",
  PLAY_STORE_HL: { ja: "ja", en: "en" },
  APP_STORE_URL: "https://apps.apple.com/app/id6760918280",
  PHONES: ["iPhone 12+", "Pixel 6+", "Galaxy S21+"],
  OFFICIAL_PAGE_URL: "https://www.awign.com/business/data-annotation/robotech-egocentric",
  ABOUT_URL: "https://www.awign.com/",

  // Japan organization code (from the Fusion team). Blank = 準備中.
  ORG_CODE: "4P2F6RJE",
  ORG_NAME: "Awign - Residential - Japan",

  // LINE Official Account add-friend link (https://lin.ee/...). Blank = 準備中.
  COMMUNITY_URL: "https://line.me/R/ti/p/@775evhxu",
  LINE_ID: "@775evhxu",

  /* Registration form (join.html) → Google Sheet via Apps Script.
     Paste the Web App URL ending in /exec. Every LINE button opens join.html
     first; while this is blank join.html runs in preview mode (nothing saved). */
  FORM_ENDPOINT: "https://script.google.com/macros/s/AKfycbwcQOiuLPpsVXaKkQGz8yIK5h8YlZTpVQdl0n_RlauSf2m3gSwvtR15ZQWzSVBCptiy/exec",
  CONTACT_EMAIL: "aditya.vikram@awign.com",
  CONTACT_PHONE: "+91 85819 54010",

  // Blank values hide the icon.
  SOCIAL: {
    instagram: "",
    facebook: "",
    twitter: "",
  },

  /* Payout options for Japan. Empty list = 準備中.
     Example: { name: "銀行振込", preferred: true } */
  PAY_ACCOUNTS: [],

  /* Self-hosted MP4s. Japanese-subtitled main videos are coming;
     until then both languages use the English recordings. */
  VIDEO: {
    hero: {
      ja: "assets/video/main/training-en.mp4",
      en: "assets/video/main/training-en.mp4",
    },
    app: {
      ja: "assets/video/main/minute-en.mp4",
      en: "assets/video/main/minute-en.mp4",
    },
    good: [
      "assets/video/good/1-clothes-folding.mp4",
      "assets/video/good/2-cleaning-utensils.mp4",
      "assets/video/good/3-ironing-clothes.mp4",
    ],
    bad: [
      "assets/video/bad/1-not-a-meaningful-task.mp4",
      "assets/video/bad/2-intentionally-slow.mp4",
      "assets/video/bad/3-poor-lighting.mp4",
    ],
  },

  ANALYTICS_ENDPOINT: "",
};
