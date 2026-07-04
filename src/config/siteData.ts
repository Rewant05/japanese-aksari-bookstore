export const siteData = {
  name: "頁ノ灯",
  romanizedName: "Page no Akari",
  tagline: "一冊の本から、静かな時間がはじまる。",
  description: "頁ノ灯は、文学、旅、暮らし、写真集、小さな出版社の本を紹介する、架空の独立書店と読書サロンのウェブサイトです。",
  storeName: "頁ノ灯 独立書店",
  address: "東京都杉並区西荻北3-18-6 頁ノ灯ビル 1F",
  email: "hello@page-akari.jp",
  businessHours: "12:00〜20:00 / 火曜休み",
  socialLinks: {
    instagram: "https://instagram.com/page.akari"
  },
  disclaimer: "掲載している書籍情報、催し、営業時間、参加情報は架空または編集上の情報を含みます。実際の来店・参加・購入を検討する際は、各店舗・出版社・公式情報をご確認ください。",
  aboutFictionalDisclaimer: "当サイトは架空の独立書店と読書サロンのウェブサイトコンセプトであり、実在の書店、出版社、決済サービスを代表するものではありません。",

  navLinks: [
    { label: "私たちについて", path: "/about" },
    { label: "本棚", path: "/books" },
    { label: "読書サロン", path: "/salon" },
    { label: "催し", path: "/events" },
    { label: "お問い合わせ", path: "/contact" }
  ],

  footerLinks: [
    { label: "私たちについて", path: "/about" },
    { label: "本棚", path: "/books" },
    { label: "読書サロン", path: "/salon" },
    { label: "催し", path: "/events" },
    { label: "お問い合わせ", path: "/contact" },
    { label: "プライバシーポリシー", path: "/privacy" },
    { label: "利用規約", path: "/terms" }
  ],

  books: [
    {
      id: "b1",
      title: "雨の日に読む短編集",
      category: "文学",
      author: "水無月 清夏",
      readingMood: "静寂",
      recommendedTime: "雨の午後に",
      description: "ポツポツと降る雨音のように、静かで心地よい物語が詰まった短編集。日常の些細な出来事が、まるで魔法のように特別に感じられます。",
      staffNote: "コーヒーを淹れてから読み始めたい一冊です。"
    },
    {
      id: "b2",
      title: "知らない町の歩き方",
      category: "旅の本",
      author: "風間 旅人",
      readingMood: "好奇心",
      recommendedTime: "休日の朝に",
      description: "地図を持たずに、気の向くままに歩く。路地裏の猫、見知らぬ看板、古い喫茶店。旅の醍醐味が詰まったフォトエッセイ。",
      staffNote: "次の休みは、少し遠出をしたくなります。"
    },
    {
      id: "b3",
      title: "台所から考える暮らし",
      category: "暮らし",
      author: "日和 暮らし",
      readingMood: "穏やか",
      recommendedTime: "夕食の準備前に",
      description: "毎日の食事を作る場所だからこそ、少しだけ丁寧に。道具の選び方や、季節の保存食作りなど、暮らしを豊かにするヒント。",
      staffNote: "お鍋のコトコト煮える音を聞きながら読みたくなります。"
    },
    {
      id: "b4",
      title: "光と影の写真帖",
      category: "写真集",
      author: "影山 瞬",
      readingMood: "ノスタルジー",
      recommendedTime: "夜更けに",
      description: "白黒写真の奥深さ。光があるからこそ生まれる影の美しさ。日常の切り取り方が秀逸な写真集。",
      staffNote: "言葉がなくても、多くのことを語りかけてくるような写真集です。"
    },
    {
      id: "b5",
      title: "夜にひらく詩の本",
      category: "詩集",
      author: "月代 紡",
      readingMood: "思索",
      recommendedTime: "眠る前に",
      description: "一日の終わりに、そっとページをめくる。心に寄り添い、静かに溶け込んでいくような、優しくも力強い言葉たち。",
      staffNote: "ベッドサイドに置いておきたい一冊。"
    },
    {
      id: "b6",
      title: "小さな出版社の静かな一冊",
      category: "小さな出版社",
      author: "木漏れ日書房",
      readingMood: "発見",
      recommendedTime: "じっくりと時間を取れる日に",
      description: "手触りの良い紙、美しい装丁。内容だけでなく、本という「物」としての魅力にも溢れた、こだわりの一冊。",
      staffNote: "贈り物にもぴったりな、美しい装丁です。"
    }
  ],

  salonSections: [
    {
      id: "s1",
      title: "静かな読書席",
      duration: "時間制限なし",
      mood: "集中・静寂",
      audience: "一人で深く本に向き合いたい方",
      whatToExpect: "言葉を交わさず、ひたすらに活字を追う時間。琥珀色のランプの灯りのもと、誰にも邪魔されない読書没入体験を提供します。",
      etiquette: "私語厳禁。PCのタイピング音などもご遠慮いただいております。"
    },
    {
      id: "s2",
      title: "月例読書会",
      duration: "約2時間",
      mood: "対話・共有",
      audience: "本を通じた対話を楽しみたい方",
      whatToExpect: "毎月設定されるテーマ本を読み合い、感想や解釈を語り合います。異なる視点に触れることで、一冊の本が何倍にも豊かになります。",
      etiquette: "他者の解釈を否定せず、耳を傾けることを大切にしてください。"
    },
    {
      id: "s3",
      title: "はじめての読書会",
      duration: "約1.5時間",
      mood: "気軽・交流",
      audience: "読書会に参加したことがない方",
      whatToExpect: "短い短編などをその場で読み、ゆるやかに感想を話す会です。事前準備は不要で、気軽に参加できます。",
      etiquette: "正解はありません。感じたことをそのまま言葉にしてみてください。"
    },
    {
      id: "s4",
      title: "ひとりで読む時間",
      duration: "予約制",
      mood: "孤独・リセット",
      audience: "日常から離れたい方",
      whatToExpect: "営業時間外の朝や夜に、少人数限定で店内の席を開放します。自分だけの特別な時間を過ごすことができます。",
      etiquette: "静かな空間の維持にご協力をお願いします。"
    },
    {
      id: "s5",
      title: "店主の選書相談",
      duration: "約30分",
      mood: "発見・出会い",
      audience: "次に読む本に迷っている方",
      whatToExpect: "最近の気分や好みを伺い、店主が3冊ほど本を提案します。思いがけない本との出会いが待っているかもしれません。",
      etiquette: "必ずしも購入する必要はありません。"
    }
  ],

  events: [
    {
      id: "e1",
      title: "夜の短編読書会",
      date: "毎月第2金曜日 19:30〜",
      duration: "約2時間",
      theme: "短い物語の中に広がる世界",
      capacity: "8名",
      participationStyle: "事前予約制（お問い合わせフォームより）",
      disclaimer: "※架空のイベントです。実際の開催はございません。"
    },
    {
      id: "e2",
      title: "旅の本を囲む週末",
      date: "今週末 土日限定",
      duration: "終日",
      theme: "まだ見ぬ風景へ",
      capacity: "制限なし",
      participationStyle: "自由参加",
      disclaimer: "※架空のイベントです。実際の開催はございません。"
    },
    {
      id: "e3",
      title: "小さな出版社フェア",
      date: "来月1日より1ヶ月間",
      duration: "営業時間内",
      theme: "手触りのある本たち",
      capacity: "制限なし",
      participationStyle: "自由参加",
      disclaimer: "※架空のイベントです。実際の開催はございません。"
    },
    {
      id: "e4",
      title: "写真集をめくる午後",
      date: "不定期開催",
      duration: "約1.5時間",
      theme: "言葉のない対話",
      capacity: "5名",
      participationStyle: "事前予約制（お問い合わせフォームより）",
      disclaimer: "※架空のイベントです。実際の開催はございません。"
    },
    {
      id: "e5",
      title: "詩を声に出して読む会",
      date: "毎月最終日曜日 10:00〜",
      duration: "約1時間",
      theme: "音としての言葉",
      capacity: "6名",
      participationStyle: "事前予約制（お問い合わせフォームより）",
      disclaimer: "※架空のイベントです。実際の開催はございません。"
    }
  ]
};
