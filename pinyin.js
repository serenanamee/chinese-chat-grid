// 拼音轉換 helper：封裝 pinyin-pro，提供「中文 + 上方帶聲調拼音」的 HTML 產生器。
// 所有畫面上的中文（主題、問題、標題、筆記預覽）都應該透過 ZhPinyin.renderMarkup() 顯示，
// 不要各自呼叫 pinyin-pro 或手刻 ruby HTML，避免拼音規則各地不一致。
//
// 為什麼自己組 ruby HTML，而不是直接用 pinyin-pro 內建的 html()：
// pinyin-pro 的 html() 對「非中文片段」（英文、標點、使用者輸入的任意文字）不會做 HTML escape，
// 若直接把使用者在筆記欄輸入的文字餵給它並塞進 innerHTML，會有 XSS 風險。
// 這裡固定用 pinyin-pro 的 pinyin() 陣列模式（只取純中文片段做逐字比對），
// 其餘片段一律走 escapeHtml 再輸出，確保任何使用者輸入都安全。

(function (global) {
  const HAN_RUN = /[㐀-䶿一-鿿]+/;
  const HAN_OR_NOT = /[㐀-䶿一-鿿]+|[^㐀-䶿一-鿿]+/g;

  let initialized = false;

  // 固定題庫／常見詞的人工校正：pinyin-pro 內建字典在這些詞上的預設讀音不符合現代口語，
  // 詳細原因見 vendor/VENDOR.md。用 customPinyin 全域覆寫一次，畫面上所有出現這些詞的地方
  // （題庫、學生自己打的筆記）都會套用校正後的讀音。
  const PINYIN_CORRECTIONS = {
    "什麼": "shén me",
    "怎麼": "zěn me",
    "這麼": "zhè me",
    "那麼": "nà me",
    "多麼": "duō me",
    "嗎": "ma",
    "還是": "hái shì",
    "為什麼": "wèi shén me",
    "因為": "yīn wèi",
    "銀行": "yín háng",
    // pinyin-pro 對單字「於」的預設讀音是 wū，但本專案所有用法都是介詞「在／從」的意思
    // （畢業於、將於、屬於、優於……），這個意思一律讀 yú，不會讀 wū。
    "於": "yú",
    // 「行銷」單獨查沒問題，但句子裡若前面接著「知道」（知道 + 行銷部），
    // pinyin-pro 的斷詞會貪婪比對到「道行」這個固定詞（dào heng，指法力／功力），
    // 導致「行」被讀成 heng。加進 customPinyin 字典後，「行銷」比對優先度會提高，
    // 斷詞就會正確切成「知道」＋「行銷部」，不會被「道行」搶走。
    "行銷": "xíng xiāo",
    // 「嚇」套件預設讀成 hè（辭典正音，用於恐嚇、恫嚇等正式詞），但本專案的用法
    // 都是「嚇一跳」這種日常口語「受到驚嚇」的意思，現代口語一律讀 xià。
    "嚇": "xià",
    // 「還」套件預設讀成 huán（歸還、償還），但本專案的用法都是副詞「還／也／仍然」
    // 的意思（還以為、還需要、還有、還是、還沒……），這個意思一律讀 hái。
    "還": "hái",
    // 「車」套件預設讀成 jū（象棋的「車」、古文用法），但本專案的用法都是車輛的意思
    // （公車、機車、腳踏車、電動車、車用晶片……），現代口語一律讀 chē。
    "車": "chē",
    // 「搶」套件預設讀成 qiāng（「搶風」古音），口語搶票／搶著付錢都是第三聲 qiǎng
    "搶": "qiǎng",
    // 「著」套件預設讀成 zhù；課文裡幾乎都是動態助詞（指著／接著／跟著），整字校正為輕聲 zhe，
    // 讀 zhù（著名／著作／顯著）與 zháo（著迷）的詞另外列出，不受整字校正影響
    "著": "zhe",
    "著迷": "zháo mí",
    "著名": "zhù míng",
    "著作": "zhù zuò",
    "顯著": "xiǎn zhù",
    // 「長」套件預設讀 cháng；職稱、長輩、成長／長大這類「年紀大、領導、變大」的意思要讀 zhǎng。
    // 不整字校正（長期／很長／長壽仍是 cháng），只列出讀 zhǎng 的詞
    "長輩": "zhǎng bèi",
    "董事長": "dǒng shì zhǎng",
    "執行長": "zhí xíng zhǎng",
    "部長": "bù zhǎng",
    "處長": "chǔ zhǎng",
    "課長": "kè zhǎng",
    "組長": "zǔ zhǎng",
    "店長": "diàn zhǎng",
    "校長": "xiào zhǎng",
    "院長": "yuàn zhǎng",
    "社長": "shè zhǎng",
    "市長": "shì zhǎng",
    "班長": "bān zhǎng",
    "家長": "jiā zhǎng",
    "學長": "xué zhǎng",
    "長官": "zhǎng guān",
    "成長": "chéng zhǎng",
    "增長": "zēng zhǎng",
    "生長": "shēng zhǎng",
    "長大": "zhǎng dà",
    // 以下是 2026-10 新增閒聊／韓流／商業主題時逐句抽查出的讀音錯誤：
    // 「們」套件預設讀 mén，但詞尾「我們／你們／粉絲們」一律讀輕聲 men。
    "們": "men",
    // 繁體中文的「只」只當副詞（量詞是「隻」），一律讀 zhǐ，套件預設的 zhī 是量詞讀音。
    "只": "zhǐ",
    // 「幾」套件預設讀 jī，但「好幾天／幾個／近幾年」都是 jǐ；只有「幾乎」讀 jī。
    "幾": "jǐ",
    "幾乎": "jī hū",
    // 「間」套件常讀成 jiàn（時間 shí jiàn、期間 qī jiàn），本專案的用法都是 jiān。
    "間": "jiān",
    // 「為」表示「替／因為」時讀 wèi；「作為／成為／報價為」的 wéi 維持套件預設。
    "為了": "wèi le",
    "為您": "wèi nín",
    // 「調整／調高」的「調」讀 tiáo，不是「調查／調動」的 diào。
    "調高": "tiáo gāo",
    "調整": "tiáo zhěng",
    "調早": "tiáo zǎo",
    "調晚": "tiáo wǎn",
    "數量": "shù liàng",
    "加量": "jiā liàng",
    // 「應」在「反應／供應／應付／應援」讀 yìng，不是「應該」的 yīng。
    "反應": "fǎn yìng",
    "供應": "gōng yìng",
    "應付": "yìng fù",
    "應援": "yìng yuán",
    "鞋子": "xié zi",
    "會計": "kuài jì",
    "不少": "bù shǎo",
    "鏡子": "jìng zi",
    "腫得": "zhǒng de",
    // 結構助詞「得／地」讀輕聲，套件預設常讀成 dé／dì。
    "說得": "shuō de",
    "看得懂": "kàn de dǒng",
    "變得": "biàn de",
    "賣得": "mài de",
    "整齊地": "zhěng qí de",
    "週一": "zhōu yī",
    // 口語語氣詞：讀輕聲（套件預設 ǎi／wō／lā）。
    "欸": "ei",
    "喔": "o",
    "啦": "la",
    // 「當機」（電腦／系統死機）的「當」讀第四聲 dàng，套件預設讀成 dāng。
    "當機": "dàng jī",
    // 「分期付款／每期」的「期」讀第二聲 qí，套件預設讀成 qī。
    "分期付款": "fēn qí fù kuǎn",
    "每期": "měi qí",
    // 「〇〇量」表示數量時讀 liàng（套件在這幾個詞讀成動詞「測量」的 liáng）。
    // 不整字校正，因為「量體溫／也要量」的動詞用法仍讀 liáng。
    "耗電量": "hào diàn liàng",
    "訂單量": "dìng dān liàng",
    "訂購量": "dìng gòu liàng",
    "應徵": "yìng zhēng",
    "興趣": "xìng qù",
    "覺得": "jué de",
    "記得": "jì de",
    "看得出來": "kàn de chū lái",
    // 「假」表示放假、休假時讀第四聲 jià，套件在這幾個詞讀成「真假」的 jiǎ。
    // 不整字校正，因為「真的假的／假票」仍讀 jiǎ。
    "颱風假": "tái fēng jià",
    "請假": "qǐng jià",
    "連假": "lián jià",
    "帶薪假": "dài xīn jià",
    "假日": "jià rì",
    "一天的假": "yì tiān de jià",
    // 2026-12 全站逐字抽查補的校正：
    // 套件把這幾個字的預設讀音標錯（頻 bīn、麗 lí、徵 zhǐ、亞 yā），整字校正。
    "頻": "pín",
    "麗": "lì",
    "高麗": "gāo lí",
    "徵": "zhēng",
    "亞": "yà",
    // 「誰」台灣口語與教育部辭典首選 shéi
    "誰": "shéi",
    // 「劃」規劃／企劃／計劃都讀 huà；只有划船義的「劃船」讀 huá
    "劃": "huà",
    "劃船": "huá chuán",
    "唉": "āi",
    "當作": "dàng zuò",
    "給予": "jǐ yǔ",
    "電量": "diàn liàng",
    "協調": "xié tiáo",
    "上調": "shàng tiáo",
    "調降": "tiáo jiàng",
    "調漲": "tiáo zhǎng",
    "散貨": "sǎn huò",
    "自傳": "zì zhuàn",
    "行業": "háng yè",
    "部分": "bù fèn",
    "做得": "zuò de",
    "炒得": "chǎo de",
    "看得到": "kàn de dào",
    "看得出": "kàn de chū",
    "拍得": "pāi de",
    "客氣地": "kè qì de",
    "正式地": "zhèng shì de",
    "言順地": "yán shùn de",
    "持續地": "chí xù de",
    "懶懶地": "lǎn lǎn de",
    "熱情地": "rè qíng de",
    "舒服地": "shū fú de",
    "仔細": "zǐ xì",
    "仔細地": "zǐ xì de",
    "輕鬆地": "qīng sōng de",
    "熱心地": "rè xīn de",
    "穿得": "chuān de",
    // 「穿著」當名詞（衣著打扮）讀 chuān zhuó；當動詞「穿著外套」仍讀 chuān zhe，所以只校正名詞用法的句子。
    "穿著很正式": "chuān zhuó hěn zhèng shì",
    "過得": "guò de",
    // 「節目的／項目的／題目的」會被斷成「目的 mù dì」，這裡的「的」是助詞 de
    "節目的": "jié mù de",
    "項目的": "xiàng mù de",
    "題目的": "tí mù de",
    // 「乾」在繁體中文是乾燥／餅乾的 gān（乾坤的 qián 用不到）
    "乾": "gān",
    // 「看中場表演」會被斷成「看中 kàn zhòng」
    "中場": "zhōng chǎng",
    "單子": "dān zi",
    "一下子": "yí xià zi",
  };

  function init() {
    if (initialized) return;
    if (!global.pinyinPro || typeof global.pinyinPro.customPinyin !== "function") {
      throw new Error("pinyin-pro 尚未載入，請確認 vendor/pinyin-pro.min.js 有在此檔案之前被引入");
    }
    global.pinyinPro.customPinyin(PINYIN_CORRECTIONS);
    initialized = true;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // 把一段純中文（不含英數標點）轉成多個 <ruby> 區塊，每個字各自獨立一個 <ruby>，
  // 而不是共用一個 <ruby> 塞很多個 <rt>。
  // 為什麼要每字一個 <ruby>：多字共用一個 <ruby>、裡面塞多個 <rt> 時，沒有明確的 <rb> 告訴瀏覽器
  // 「這個 <rt> 對應哪個字」，瀏覽器只能用內建規則去猜配對，猜錯的時候相鄰兩個字的拼音會黏在一起、
  // 中間沒有間隔（例如「站門」曾經渲染成 zhànmén 黏成一串，即使拼音資料本身是對的）。
  // 每個字各自一個 <ruby> 之後，配對永遠是一對一、不會有歧義，瀏覽器排版時每個 <ruby> 也會各自
  // 保留足夠寬度容納自己的拼音，相鄰字的拼音就不會互相覆蓋。
  function hanRunToRuby(run) {
    const pinyinArr = global.pinyinPro.pinyin(run, { type: "array" });
    const chars = Array.from(run);
    let out = "";
    for (let i = 0; i < chars.length; i++) {
      const py = pinyinArr[i] || "";
      out += "<ruby>" + escapeHtml(chars[i]) + "<rt>" + escapeHtml(py) + "</rt></ruby>";
    }
    return out;
  }

  // 產生「視覺上中文字＋上方拼音，但螢幕閱讀器只唸一次原始文字」的 HTML 片段。
  // 換行（\n）保留原樣，交給呼叫端用 white-space: pre-wrap 顯示，避免拼音跟文字分開換行。
  function buildVisualHtml(text) {
    if (!text) return "";
    const segments = text.match(HAN_OR_NOT) || [];
    let html = "";
    for (const seg of segments) {
      if (HAN_RUN.test(seg)) {
        html += hanRunToRuby(seg);
      } else {
        html += escapeHtml(seg);
      }
    }
    return html;
  }

  // 對外主要 API：回傳可直接塞進 innerHTML 的完整標記（含無障礙處理）。
  function renderMarkup(text) {
    init();
    const safeText = text == null ? "" : text;
    // 完全不含中文字（例如純數字進度「2 / 5」）就不需要 ruby／sr-only 雙層結構，
    // 直接輸出跳脫後的文字即可，避免多一層看不見但仍會被 innerText／複製貼上讀到的重複文字。
    if (!HAN_RUN.test(safeText)) {
      return escapeHtml(safeText);
    }
    const visual = buildVisualHtml(safeText);
    const plain = escapeHtml(safeText);
    // 視覺版本（ruby 拼音）對輔助科技隱藏，另外提供純文字版本給螢幕閱讀器唸一次，
    // 避免同一句話因為 <rt> 內容被重複朗讀兩次。
    return (
      '<span class="zh-ruby-visual" aria-hidden="true">' + visual + "</span>" +
      '<span class="sr-only">' + plain + "</span>"
    );
  }

  // 純文字拼音（不含 HTML），用於 aria-label 等需要一整串拼音字串的情境。
  function toPlainPinyin(text) {
    init();
    if (!text) return "";
    // nonZh: 'consecutive' 讓連續的非中文字元（英文單字、emoji）保持完整，
    // 不會被拆成一個字母一個字母（預設行為在混合中英文時會把英文字母拆散）。
    return global.pinyinPro.pinyin(text, { nonZh: "consecutive" });
  }

  function debounce(fn, wait) {
    let timer = null;
    return function debounced(...args) {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), wait);
    };
  }

  const ZhPinyin = { init, renderMarkup, toPlainPinyin, escapeHtml, debounce };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = ZhPinyin;
  } else {
    global.ZhPinyin = ZhPinyin;
  }
})(typeof window !== "undefined" ? window : global);
