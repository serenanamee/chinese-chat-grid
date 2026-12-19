// 範例文章：商務中文情境短文，依主題情境分類，供「範例文章」下拉選單載入。
// 純資料檔，內容皆為虛構情境，不含真實個資。
// 「新聞讀報」類別是模仿財經新聞的寫作風格（標題＋導言＋引述）自寫的練習文章，
// 公司／人物名稱皆虛構，不是真實報導的摘錄或改寫，避免誤導學生當成真實新聞引用。
//
// 每篇文章附 vocab：從該篇文章原文挑出的生字（word 必須是文章原文中真的出現的字詞，
// 由 test/logic.test.js 檢查），meaning 是簡明中文解釋，examples 是兩句另外新寫的範例句子
// （不是抄文章裡的句子，讓學生看到這個詞在不同情境下能怎麼用）。拼音一律由 pinyin.js
// 在畫面渲染時即時產生，這裡不重複存拼音。

const SAMPLES = [
  {
    id: "inquiry",
    category: "書信往來",
    label: "詢價信",
    labelEn: "Price Inquiry Letter",
    text:
      "王經理您好，\n\n感謝貴公司上週提供的產品型錄。我們對其中的無線藍牙耳機系列很感興趣，想請教目前的批發價格與最小訂購量。若貴公司能提供樣品，我們會盡快安排測試，並回覆合作意願。\n\n期待您的回覆，謝謝！\n\n李小美 敬上",
    vocab: [
      {
        word: "型錄",
        meaning: "介紹產品內容與價格的印刷品或網頁。",
        meaningEn: "catalog; a printed booklet or web page showing products and prices",
        examples: ["業務員寄來了最新一期的產品型錄。", "這份型錄詳細介紹了每一款產品的規格與價格。"],
      },
      {
        word: "批發",
        meaning: "大量進貨，以較低價格銷售給零售商。",
        meaningEn: "wholesale; buying in bulk and selling to retailers at a lower price",
        examples: ["這家工廠只接受批發訂單，不賣散貨。", "批發價通常比零售價便宜很多。"],
      },
      {
        word: "訂購量",
        meaning: "一次訂購的數量。",
        meaningEn: "order quantity; the amount ordered at one time",
        examples: ["訂購量越大，通常單價就會越低。", "我們公司每個月的訂購量大約是五百件。"],
      },
      {
        word: "樣品",
        meaning: "用來試用或檢查品質的少量產品。",
        meaningEn: "sample; a small amount of a product used for testing or checking quality",
        examples: ["請先寄樣品給我們，確認品質後再下大單。", "展示會上，廠商準備了許多樣品讓客人試用。"],
      },
    ],
  },
  {
    id: "order-confirm",
    category: "書信往來",
    label: "訂單確認信",
    labelEn: "Order Confirmation Letter",
    text:
      "陳小姐您好，\n\n感謝您於本月十號提交的採購單，內容為藍牙耳機兩百組，單價新台幣三百五十元，總金額七萬元整。我們已安排生產，預計十個工作天內出貨，並會提供貨運追蹤編號。若數量或交期有任何調整，請隨時與我們聯繫。\n\n祝 商祺\n業務部 林小姐",
    vocab: [
      {
        word: "採購單",
        meaning: "買方用來下訂單的正式文件。",
        meaningEn: "purchase order; the formal document a buyer uses to place an order",
        examples: ["請將採購單填寫清楚後傳真給我們。", "財務部要核對採購單上的金額才能付款。"],
      },
      {
        word: "單價",
        meaning: "每一件商品的價格。",
        meaningEn: "unit price; the price of each item",
        examples: ["這批貨的單價比上次便宜了一成。", "單價會依訂購數量不同而有所調整。"],
      },
      {
        word: "出貨",
        meaning: "把貨物寄出、交付給買方。",
        meaningEn: "to ship; to send out goods and deliver them to the buyer",
        examples: ["訂單確認後，我們三天內就會出貨。", "因為原料短缺，這批訂單的出貨時間延後了。"],
      },
      {
        word: "追蹤編號",
        meaning: "用來查詢貨物運送進度的編號。",
        meaningEn: "tracking number; a number used to check a shipment's delivery status",
        examples: ["貨運公司會提供追蹤編號，方便查詢包裹位置。", "請保留追蹤編號，以便日後查詢貨況。"],
      },
    ],
  },
  {
    id: "complaint-reply",
    category: "書信往來",
    label: "客訴回覆信",
    labelEn: "Reply to a Customer Complaint",
    text:
      "張先生您好，\n\n非常抱歉這次的訂單延誤造成您的不便。我們已確認問題出在物流公司的分揀作業，目前貨品已重新安排出貨，預計三天內送達，並將額外贈送運費折扣券作為補償。若到貨後仍有品質問題，歡迎隨時與我們的客服團隊聯繫，我們會盡快處理。\n\n客服部 敬上",
    vocab: [
      {
        word: "延誤",
        meaning: "沒有準時完成，比預定時間晚。",
        meaningEn: "delay; not finished on time, later than scheduled",
        examples: ["因為天氣不好，班機延誤了兩個小時。", "工程延誤讓整個專案的時程往後推遲。"],
      },
      {
        word: "分揀",
        meaning: "把貨物依照類別或地區分開整理。",
        meaningEn: "sorting; separating goods by type or destination",
        examples: ["倉庫人員正在分揀今天要出貨的包裹。", "分揀作業出錯，導致貨品送錯地址。"],
      },
      {
        word: "補償",
        meaning: "因造成損失而給予的彌補。",
        meaningEn: "compensation; something given to make up for a loss",
        examples: ["航空公司提供了餐券作為班機延誤的補償。", "若商品有瑕疵，我們會提供合理的補償方案。"],
      },
      {
        word: "客服團隊",
        meaning: "負責處理客戶問題與需求的部門。",
        meaningEn: "customer service team; the department that handles customers' questions and needs",
        examples: ["有任何問題都可以聯絡我們的客服團隊。", "客服團隊每天上午九點到晚上六點提供服務。"],
      },
    ],
  },
  {
    id: "shipping-delay",
    category: "書信往來",
    label: "出貨延遲通知信",
    labelEn: "Shipping Delay Notice",
    text:
      "陳經理您好，\n\n非常抱歉通知您，貴公司訂購的五百台無線藍牙耳機，原定本月十五日出貨，因上游零件供應商缺料，出貨日期將延後一週，預計二十二日寄出。\n\n為了表達歉意，我們將負擔這批貨的運費，並在下一張訂單提供百分之三的折扣。若這次延誤影響貴公司的銷售計畫，請隨時與我聯繫，我們會盡力協助調整。\n\n造成不便，敬請見諒。\n\n林志明 敬上",
    vocab: [
      {
        word: "缺料",
        meaning: "缺少生產需要的材料或零件。",
        meaningEn: "material shortage; lacking the materials or parts needed for production",
        examples: ["這個月工廠嚴重缺料，生產線只好先停下來。", "為了避免缺料，採購部提早下了訂單。"],
      },
      {
        word: "延後",
        meaning: "把時間往後移，比原本預定的晚。",
        meaningEn: "to postpone; to move to a later time than planned",
        examples: ["因為颱風，明天的活動延後到下週舉行。", "報告的截止日期可以延後兩天嗎？"],
      },
      {
        word: "負擔",
        meaning: "承擔（費用、責任等）。",
        meaningEn: "to bear (a cost or responsibility); to cover",
        examples: ["這次的維修費用由廠商負擔。", "公司會負擔員工出差的住宿費。"],
      },
      {
        word: "見諒",
        meaning: "請對方原諒，書信中常用的客氣說法。",
        meaningEn: "please forgive us; a polite apology often used in letters",
        examples: ["回信晚了，還請見諒。", "如有招待不周的地方，請多多見諒。"],
      },
    ],
  },
  {
    id: "meeting",
    category: "會議與簡報",
    label: "會議通知",
    labelEn: "Meeting Notice",
    text:
      "各位同事好，\n\n下週三上午十點，將於三樓會議室召開第四季業績檢討會議，請各部門主管準備上季銷售報告與下季目標提案。會議預計進行九十分鐘，請準時出席；若有特殊狀況需要請假，請提前告知人資部門。",
    vocab: [
      {
        word: "業績檢討",
        meaning: "檢視一段期間的銷售或工作成果。",
        meaningEn: "performance review; reviewing sales or work results over a period",
        examples: ["每個月底公司都會召開業績檢討會議。", "業績檢討時，主管特別關心退貨率上升的原因。"],
      },
      {
        word: "主管",
        meaning: "負責帶領部門或團隊的上級。",
        meaningEn: "supervisor; manager; the person who leads a department or team",
        examples: ["這件事要先問過部門主管才能決定。", "新進員工要向直屬主管報告工作進度。"],
      },
      {
        word: "提案",
        meaning: "提出的計畫或建議。",
        meaningEn: "proposal; a plan or suggestion put forward",
        examples: ["他在會議上提出了一份新的行銷提案。", "這份提案還需要修改預算細節才能通過。"],
      },
      {
        word: "請假",
        meaning: "向公司申請暫時不上班。",
        meaningEn: "to take leave; to ask the company for time off",
        examples: ["他因為生病，跟主管請假一天。", "請假申請最好提前三天送出，方便主管安排工作。"],
      },
    ],
  },
  {
    id: "presentation-open",
    category: "會議與簡報",
    label: "簡報開場白",
    labelEn: "Presentation Opening",
    text:
      "各位長官、各位同仁，大家早安。今天很榮幸能向各位介紹我們團隊過去三個月開發的新產品。這次簡報會分成三個部分：市場分析、產品特色，以及未來的銷售計畫。整體大約需要二十分鐘，最後會保留十分鐘讓大家提問，謝謝大家撥空參加。",
    vocab: [
      {
        word: "榮幸",
        meaning: "感到光榮、很開心能有這個機會。",
        meaningEn: "honored; pleased and proud to have the opportunity",
        examples: ["很榮幸能邀請您來參加這場活動。", "能夠代表公司出席這場典禮，我感到非常榮幸。"],
      },
      {
        word: "市場分析",
        meaning: "研究市場現況與趨勢的分析。",
        meaningEn: "market analysis; research on current market conditions and trends",
        examples: ["這份報告包含完整的市場分析數據。", "進軍新市場前，公司先做了一份詳細的市場分析。"],
      },
      {
        word: "特色",
        meaning: "與眾不同、值得注意的優點。",
        meaningEn: "distinctive feature; a special strength worth noting",
        examples: ["這款產品最大的特色是續航力很長。", "每個地區的分店都保留了一些當地特色。"],
      },
      {
        word: "提問",
        meaning: "提出問題。",
        meaningEn: "to ask a question",
        examples: ["簡報結束後，歡迎大家自由提問。", "他在會議中提問，想了解交期能不能提前。"],
      },
    ],
  },
  {
    id: "meeting-minutes",
    category: "會議與簡報",
    label: "會議紀錄",
    labelEn: "Meeting Minutes",
    text:
      "主旨：十月份行銷會議紀錄\n\n時間：十月十五日下午兩點\n出席：陳經理、林專員、王專員\n\n一、新品上市時程：確定於十一月一日正式上市，林專員負責統籌記者會。\n二、廣告預算：本季預算調高百分之十，主要投放在社群平台。\n三、待辦事項：王專員須在下週三前提交競品分析報告。\n\n下次會議訂於十月二十九日，請各位準時出席。",
    vocab: [
      {
        word: "出席",
        meaning: "參加會議或活動。",
        meaningEn: "to attend (a meeting or event)",
        examples: ["這次股東大會有超過一百人出席。", "因為臨時出差，他無法出席明天的會議。"],
      },
      {
        word: "統籌",
        meaning: "全面規劃、安排並協調一件事情。",
        meaningEn: "to coordinate overall; to plan, arrange and oversee as a whole",
        examples: ["這次的年會由人資部統籌。", "她負責統籌整個展覽的大小事。"],
      },
      {
        word: "預算",
        meaning: "事先估計並計畫好的花費金額。",
        meaningEn: "budget; the amount of money planned for spending in advance",
        examples: ["這個專案的預算已經超支了。", "我們要在預算之內完成裝修。"],
      },
      {
        word: "待辦事項",
        meaning: "還沒完成、需要去做的工作清單。",
        meaningEn: "to-do items; a list of tasks still to be done",
        examples: ["每天上班第一件事就是確認待辦事項。", "他把待辦事項寫在便利貼上。"],
      },
    ],
  },
  {
    id: "video-meeting-host",
    category: "會議與簡報",
    label: "視訊會議主持",
    labelEn: "Hosting a Video Meeting",
    text:
      "大家早安，我是今天會議的主持人張雅婷。開始之前，先提醒幾件事：沒有發言的時候，請把麥克風設成靜音；如果網路不穩，可以先關掉鏡頭。\n\n今天的議程有三項：第一，上個月的銷售數字；第二，新產品的上市時程；第三，客戶回饋。每一項大約十五分鐘。\n\n有問題的話，可以直接在聊天室留言，或使用舉手功能，我會依序請大家發言。如果沒有問題，我們就開始吧。",
    vocab: [
      {
        word: "主持人",
        meaning: "負責帶領會議或活動進行的人。",
        meaningEn: "host; moderator; the person who leads a meeting or event",
        examples: ["今年尾牙的主持人是業務部的小王。", "主持人請每位來賓先做簡單的自我介紹。"],
      },
      {
        word: "靜音",
        meaning: "把聲音關掉，讓裝置不發出聲音。",
        meaningEn: "mute; to turn off the sound",
        examples: ["看電影的時候，請把手機設成靜音。", "他忘了關掉靜音，大家都聽不到他說話。"],
      },
      {
        word: "議程",
        meaning: "會議中要討論的項目和順序。",
        meaningEn: "agenda; the items and order to be discussed at a meeting",
        examples: ["請在會議前一天把議程寄給所有與會者。", "因為時間不夠，議程的最後一項改到下次討論。"],
      },
      {
        word: "依序",
        meaning: "按照順序，一個接一個。",
        meaningEn: "in order; one after another",
        examples: ["請大家依序排隊，不要插隊。", "面試者會依序進入會議室。"],
      },
    ],
  },
  {
    id: "first-meeting",
    category: "商務社交",
    label: "初次見面寒暄",
    labelEn: "Small Talk at a First Meeting",
    text:
      "您好，很高興認識您，我是永成貿易的業務代表，姓王。這是我的名片，請多多指教。聽說貴公司最近在拓展東南亞市場，我們公司在越南和泰國都有穩定的供應鏈，如果有機會，希望未來能有合作的可能。",
    vocab: [
      {
        word: "業務代表",
        meaning: "代表公司負責銷售與對外聯繫的人員。",
        meaningEn: "sales representative; a person who handles sales and outside contacts for a company",
        examples: ["這位是我們公司的業務代表，負責這個區域的客戶。", "業務代表每週都要回報拜訪客戶的進度。"],
      },
      {
        word: "名片",
        meaning: "印有姓名、職稱、聯絡方式的小卡片。",
        meaningEn: "business card; a small card with name, job title and contact details",
        examples: ["初次見面時，交換名片是常見的商業禮儀。", "他把客戶的名片仔細收進資料夾裡。"],
      },
      {
        word: "指教",
        meaning: "客氣地請對方給予指導或建議。",
        meaningEn: "please give me your advice (a polite expression when meeting someone)",
        examples: ["這是我第一次負責這個專案，還請多多指教。", "如果有做得不好的地方，歡迎大家不吝指教。"],
      },
      {
        word: "供應鏈",
        meaning: "從原料、生產到銷售的整個流程與相關廠商。",
        meaningEn: "supply chain; the whole process and companies from raw materials to production to sales",
        examples: ["疫情期間，很多公司的供應鏈都受到影響。", "這家企業正在評估分散供應鏈的可能性。"],
      },
    ],
  },
  {
    id: "business-meal",
    category: "商務社交",
    label: "商務餐敘邀約",
    labelEn: "Business Meal Invitation",
    text:
      "李總您好，感謝您這次特地來台北出差。不知道您明天晚上是否方便一起用餐？我們已經預訂了公司附近的餐廳，想藉這個機會更了解貴公司對這次合作案的想法，也讓雙方團隊多一點交流的時間，期待您的回覆。",
    vocab: [
      {
        word: "出差",
        meaning: "因工作需要暫時到外地。",
        meaningEn: "business trip; to travel elsewhere for work",
        examples: ["他下週要去日本出差三天。", "出差期間的餐費可以憑收據向公司報銷。"],
      },
      {
        word: "預訂",
        meaning: "事先訂好座位、房間或商品。",
        meaningEn: "to reserve; to book (a table, room or product) in advance",
        examples: ["週末的餐廳很熱門，記得提前預訂。", "我們已經幫貴賓預訂了機場接送服務。"],
      },
      {
        word: "合作案",
        meaning: "雙方或多方共同進行的合作計畫。",
        meaningEn: "joint project; a cooperation plan between two or more parties",
        examples: ["這個合作案已經談了三個月，快要簽約了。", "雙方對這個合作案的細節還有一些歧見。"],
      },
      {
        word: "交流",
        meaning: "互相溝通、分享意見或經驗。",
        meaningEn: "to exchange; to communicate and share ideas or experience",
        examples: ["這場活動讓兩家公司的團隊有更多交流的機會。", "兩位主管私下交流了不少產業趨勢的看法。"],
      },
    ],
  },
  {
    id: "trade-show",
    category: "商務社交",
    label: "展覽攤位交流",
    labelEn: "Chatting at a Trade Show Booth",
    text:
      "A：您好，歡迎參觀我們的攤位！請問您對哪一類產品比較有興趣？\nB：我在找適合辦公室用的空氣清淨機，你們這款看起來很輕巧。\nA：是的，這是我們今年的新款，體積比上一代小三成，耗電量也更低。這是我的名片，上面有我的聯絡方式。\nB：謝謝，這是我的名片。我們公司在台中有十幾家門市，可能會需要大量採購。\nA：太好了！展覽結束後，我再寄詳細的規格和報價給您，也歡迎您來我們工廠參觀。",
    vocab: [
      {
        word: "攤位",
        meaning: "展覽或市場裡，用來展示、販賣商品的位置。",
        meaningEn: "booth; stall; a spot at an exhibition or market for showing or selling goods",
        examples: ["夜市裡的每個攤位都擠滿了人。", "我們公司今年在電腦展租了兩個攤位。"],
      },
      {
        word: "輕巧",
        meaning: "重量輕、體積小，方便攜帶。",
        meaningEn: "light and compact; easy to carry",
        examples: ["這台筆電很輕巧，出差帶著很方便。", "老人家喜歡輕巧好拿的雨傘。"],
      },
      {
        word: "耗電量",
        meaning: "使用電器時消耗的電量。",
        meaningEn: "power consumption; the amount of electricity an appliance uses",
        examples: ["冷氣開一整天，耗電量非常驚人。", "新款冰箱的耗電量比舊款少了一半。"],
      },
      {
        word: "門市",
        meaning: "直接面對顧客、販賣商品的店面。",
        meaningEn: "retail store; a shop that sells directly to customers",
        examples: ["這家手機品牌在全台有兩百多家門市。", "如果商品有問題，可以拿到門市換貨。"],
      },
    ],
  },
  {
    id: "negotiation",
    category: "談判與電話",
    label: "電話議價對話",
    labelEn: "Price Negotiation by Phone",
    text:
      "A：您好，我是永成貿易的陳經理，想跟您討論這次訂單的報價。\nB：陳經理您好，請說，我們很樂意配合。\nA：如果訂購數量提高到一千件，貴公司是否能給我們百分之五的折扣？\nB：這個部分我需要跟主管確認，明天上班前給您答覆，方便嗎？\nA：沒問題，謝謝您的協助。",
    vocab: [
      {
        word: "報價",
        meaning: "提出的價格。",
        meaningEn: "price quote; the price offered",
        examples: ["請貴公司提供最新的報價單給我們參考。", "對方的報價比我們預期的高出不少。"],
      },
      {
        word: "折扣",
        meaning: "從原價中減去的優惠。",
        meaningEn: "discount; an amount taken off the original price",
        examples: ["訂購滿一千件可以享有九折折扣。", "老客戶下單通常會有額外的折扣優惠。"],
      },
      {
        word: "訂購數量",
        meaning: "一次購買的數量。",
        meaningEn: "order quantity; the amount bought at one time",
        examples: ["訂購數量越多，通常價格會越優惠。", "這次訂購數量比上一季少了兩成。"],
      },
      {
        word: "確認",
        meaning: "再次核對，確定沒有問題。",
        meaningEn: "to confirm; to double-check that there is no problem",
        examples: ["出貨前請再確認一次訂單內容。", "請先確認交期，再簽署這份合約。"],
      },
    ],
  },
  {
    id: "phone-complaint",
    category: "談判與電話",
    label: "電話客訴處理",
    labelEn: "Handling a Phone Complaint",
    text:
      "客服：您好，這裡是客服中心，敝姓張，很高興為您服務。\n客戶：你好，我上週訂的咖啡機到現在還沒收到，已經超過約定的到貨日了。\n客服：非常抱歉造成您的不便，方便提供您的訂單編號嗎？我馬上為您查詢。\n客戶：編號是 A12345。\n客服：謝謝您。系統顯示貨品因為物流延誤，目前還在倉庫。我們會在明天優先出貨，並補償您一張兩百元的折價券。\n客戶：好，那請你們務必準時，不然我只能申請退款了。\n客服：了解，我們一定會處理好，再次向您致歉。",
    vocab: [
      {
        word: "敝姓",
        meaning: "自我介紹時謙稱自己的姓，常用在電話或正式場合。",
        meaningEn: "my surname is... (humble way to give your surname, used on the phone or formally)",
        examples: ["您好，敝姓王，是這次活動的負責人。", "打電話給客戶時，可以先說「敝姓林」介紹自己。"],
      },
      {
        word: "物流",
        meaning: "把貨物從工廠或倉庫送到客戶手上的整個過程。",
        meaningEn: "logistics; the whole process of storing, packing and delivering goods to customers",
        examples: ["這家公司的物流很快，隔天就能到貨。", "颱風造成物流延誤，很多包裹都晚到。"],
      },
      {
        word: "補償",
        meaning: "因為造成對方損失，而用金錢或其他方式彌補。",
        meaningEn: "compensation; something given to make up for a loss",
        examples: ["航空公司提供餐券，作為班機延誤的補償。", "公司決定補償受影響的客戶。"],
      },
      {
        word: "致歉",
        meaning: "正式地表達歉意。",
        meaningEn: "to apologize formally",
        examples: ["董事長公開向消費者致歉。", "對於這次的疏失，公司已經發信向客戶致歉。"],
      },
    ],
  },
  {
    id: "contract-negotiation",
    category: "談判與電話",
    label: "合約條款協商",
    labelEn: "Negotiating Contract Terms",
    text:
      "A：周律師您好，關於合約草稿，我們有兩個地方想再討論。\nB：請說。\nA：第一是付款條件。合約上寫交貨後三十天內付款，我們希望能改成六十天。\nB：六十天有點長，我們最多只能接受四十五天。\nA：好，四十五天可以。第二是違約金，目前是合約總金額的百分之二十，比例有點高，能不能降到百分之十？\nB：這部分我需要跟主管確認，明天下午之前回覆您。\nA：沒問題，那我們等您的消息。",
    vocab: [
      {
        word: "草稿",
        meaning: "還沒定案、之後可能再修改的初步版本。",
        meaningEn: "draft; a first version that is not final and may be revised",
        examples: ["這只是草稿，內容還會再修改。", "請先把演講稿的草稿寄給我看看。"],
      },
      {
        word: "付款條件",
        meaning: "合約中規定什麼時候、用什麼方式付錢。",
        meaningEn: "payment terms; when and how payment is to be made under a contract",
        examples: ["每家供應商的付款條件都不太一樣。", "簽約前一定要看清楚付款條件。"],
      },
      {
        word: "違約金",
        meaning: "沒有遵守合約時，必須賠給對方的錢。",
        meaningEn: "penalty for breach of contract; money paid to the other party for not following the contract",
        examples: ["如果提前解約，必須支付一筆違約金。", "雙方對違約金的金額一直談不攏。"],
      },
      {
        word: "比例",
        meaning: "一部分在整體中所占的多少。",
        meaningEn: "proportion; ratio; how much a part makes up of the whole",
        examples: ["我們班上男生和女生的比例差不多。", "公司今年提高了研發費用的比例。"],
      },
    ],
  },
  {
    id: "pm-progress",
    category: "專案管理",
    label: "專案進度回報",
    labelEn: "Project Progress Report",
    text:
      "各位主管好，\n\n以下是官網改版專案本週的進度：\n\n一、設計稿已完成百分之九十，預計週五交付工程師。\n二、後台系統測試發現三個錯誤，已交給工程團隊修正中。\n三、因為廠商延遲提供素材，上線日期可能延後一週，我們正在評估影響範圍。\n\n若有任何問題，歡迎隨時與我聯絡。\n\n專案經理 張志明",
    vocab: [
      {
        word: "改版",
        meaning: "修改原本的設計或內容，推出新的版本。",
        meaningEn: "redesign; new version; to revise the original design or content and release a new version",
        examples: ["這個 App 改版以後，介面變得更好用了。", "雜誌下個月要改版，封面風格會完全不同。"],
      },
      {
        word: "交付",
        meaning: "把完成的工作或產品交給對方。",
        meaningEn: "to deliver; to hand over finished work or products",
        examples: ["工廠承諾月底前交付全部的貨。", "這份報告要在週一前交付客戶。"],
      },
      {
        word: "延後",
        meaning: "把原定的時間往後延。",
        meaningEn: "to postpone; to move to a later time than planned",
        examples: ["因為天氣不好，活動延後到下週舉行。", "會議延後半小時開始。"],
      },
      {
        word: "評估",
        meaning: "仔細分析、判斷一件事情的價值或影響。",
        meaningEn: "to evaluate; to carefully analyze the value or impact of something",
        examples: ["公司正在評估要不要開設新的分店。", "投資之前要先評估風險。"],
      },
    ],
  },
  {
    id: "pm-cross-dept",
    category: "專案管理",
    label: "跨部門協調信",
    labelEn: "Cross-Department Coordination Letter",
    text:
      "業務部林經理您好，\n\n關於下個月的大型展覽，行銷部需要業務部提供三位同仁支援現場接待。由於展覽期間正好是業務部的結算週，我們理解人力可能比較吃緊，因此希望先跟您討論排班方式，例如每人只支援半天。\n\n如果方便，想約您這週四下午開個短會，一起確認分工細節。再麻煩您撥空回覆，謝謝！\n\n行銷部 陳怡君",
    vocab: [
      {
        word: "支援",
        meaning: "提供人力或資源去幫忙。",
        meaningEn: "to support; to provide people or resources to help",
        examples: ["門市人手不足，總公司派了兩個人去支援。", "如果需要技術支援，請撥打客服專線。"],
      },
      {
        word: "吃緊",
        meaning: "形容人力、資金等資源很緊張、不夠用。",
        meaningEn: "tight; strained (staffing, funds or other resources are not enough)",
        examples: ["年底訂單太多，工廠人力非常吃緊。", "公司最近資金吃緊，暫停招募新人。"],
      },
      {
        word: "分工",
        meaning: "把工作分配給不同的人負責。",
        meaningEn: "division of labor; to divide work so different people are responsible for different parts",
        examples: ["這個小組分工很清楚，每個人都知道自己的任務。", "大家先討論分工，再開始做簡報。"],
      },
      {
        word: "撥空",
        meaning: "在忙碌中特地抽出時間。",
        meaningEn: "to make time; to take time out of a busy schedule",
        examples: ["感謝您百忙之中撥空參加。", "老闆撥空跟每位新人聊了一下。"],
      },
    ],
  },
  {
    id: "pm-kickoff",
    category: "專案管理",
    label: "專案啟動會議",
    labelEn: "Project Kickoff Meeting",
    text:
      "各位好，今天是官網改版專案的啟動會議。這個專案預計十二週完成，目標是讓手機版網頁的開啟速度快一倍，並把線上訂單的轉換率提高百分之二十。\n\n分工方面，設計部負責新版畫面，工程部負責前後端開發，行銷部負責準備新的商品文案。每週三上午十點固定開進度會議，如果遇到困難，請盡早提出，不要等到最後一刻。\n\n專案的所有文件都會放在共用雲端資料夾，請大家今天下班前確認自己有沒有存取權限。",
    vocab: [
      {
        word: "啟動",
        meaning: "開始進行（計畫、專案、制度等）。",
        meaningEn: "to launch; to kick off (a plan, project or system)",
        examples: ["新的會員制度下個月正式啟動。", "政府啟動了一項補助中小企業的計畫。"],
      },
      {
        word: "改版",
        meaning: "改變原本的設計或內容，推出新版本。",
        meaningEn: "redesign; new version; to revise the original design or content and release a new version",
        examples: ["這本雜誌改版以後，版面看起來清爽多了。", "App 改版後，很多使用者反映找不到原本的功能。"],
      },
      {
        word: "分工",
        meaning: "把工作分給不同的人各自負責。",
        meaningEn: "division of labor; to divide work so different people are responsible for different parts",
        examples: ["大家分工合作，很快就把會場布置好了。", "這次的報告我們三個人分工，每人負責一個段落。"],
      },
      {
        word: "權限",
        meaning: "可以使用、查看或修改某些資料的資格。",
        meaningEn: "access rights; permission to use, view or edit certain data",
        examples: ["新進員工還沒有系統的登入權限。", "只有主管有權限修改這份檔案。"],
      },
    ],
  },
  {
    id: "mkt-live-collab",
    category: "行銷與電商",
    label: "直播帶貨合作邀約",
    labelEn: "Livestream Sales Collaboration Invitation",
    text:
      "李小姐您好，\n\n我是好日子生活用品的行銷專員陳思妤。我們很欣賞您在直播中真誠分享產品的風格，想邀請您合作一場新品保溫杯的直播帶貨。\n\n合作方式為銷售分潤，另外也會提供專屬折扣碼給您的粉絲。我們會先寄送樣品，讓您在直播前試用。\n\n如果您有興趣，歡迎回信告訴我們您方便的檔期，我們再安排詳細的合作內容。\n\n陳思妤 敬上",
    vocab: [
      {
        word: "帶貨",
        meaning: "網紅或名人透過直播、貼文推薦商品，帶動銷售。",
        meaningEn: "influencer selling; when influencers promote products via livestreams or posts to drive sales",
        examples: ["這位網紅很會帶貨，推薦的東西常常賣光。", "現在很多品牌都找藝人直播帶貨。"],
      },
      {
        word: "分潤",
        meaning: "依照銷售成果，按比例分配利潤。",
        meaningEn: "profit sharing; splitting profits by an agreed percentage based on sales",
        examples: ["雙方約定用七比三的比例分潤。", "這個合作採取分潤方式，賣得越多賺越多。"],
      },
      {
        word: "折扣碼",
        meaning: "結帳時輸入就能享有優惠的一組代碼。",
        meaningEn: "discount code; a code entered at checkout to get a discount",
        examples: ["結帳時輸入折扣碼就可以打九折。", "這組折扣碼只能用到月底。"],
      },
      {
        word: "檔期",
        meaning: "預定進行活動、演出或促銷的一段時間。",
        meaningEn: "slot; scheduled period for an event, performance or promotion",
        examples: ["這位藝人的檔期已經排到明年了。", "百貨公司週年慶是很重要的促銷檔期。"],
      },
    ],
  },
  {
    id: "mkt-double11",
    category: "行銷與電商",
    label: "雙十一促銷企劃",
    labelEn: "Double 11 Promotion Plan",
    text:
      "主旨：雙十一促銷活動企劃\n\n今年雙十一，我們預計推出全館滿千折百和限時搶購兩種活動。根據去年的數據，晚上八點到十點是下單的高峰，因此限時搶購會安排在這個時段。\n\n為了提高轉換率，我們會在活動前三天發送提醒通知，並加碼社群抽獎，吸引新會員加入。客服部也需要事先增加人力，以應付大量的訂單與退換貨詢問。",
    vocab: [
      {
        word: "滿千折百",
        meaning: "購物滿一千元就折一百元的促銷方式。",
        meaningEn: "NT$100 off every NT$1,000 spent; a common promotion",
        examples: ["這家百貨公司週末有滿千折百的活動。", "為了湊滿千折百，我又多買了一件衣服。"],
      },
      {
        word: "高峰",
        meaning: "數量或程度最多、最高的時候。",
        meaningEn: "peak; the time when quantity or level is highest",
        examples: ["下班時間是捷運人潮的高峰。", "暑假是旅遊業的高峰期。"],
      },
      {
        word: "轉換率",
        meaning: "看到廣告或進入網站的人當中，真的完成購買的比例。",
        meaningEn: "conversion rate; the percentage of people who see an ad or visit a site and actually buy",
        examples: ["網站改版之後，轉換率提高了兩成。", "行銷團隊每週都會追蹤廣告的轉換率。"],
      },
      {
        word: "加碼",
        meaning: "在原本的條件上，再增加優惠或投入。",
        meaningEn: "to add more; to increase an offer or investment on top of the original",
        examples: ["店家今天加碼送贈品。", "政府宣布加碼發放消費券。"],
      },
    ],
  },
  {
    id: "mkt-review-reply",
    category: "行銷與電商",
    label: "網路評論回覆",
    labelEn: "Replying to Online Reviews",
    text:
      "顧客評論：「東西還不錯，但是等了一個多禮拜才收到，包裝也有點破損，有點失望。」\n\n店家回覆：「您好，非常感謝您的購買與寶貴意見！讓您等待這麼久，真的很抱歉。最近適逢週年慶，訂單量大增，倉庫出貨比平常慢。關於包裝破損的問題，我們已經請物流夥伴加強保護，之後也會改用更厚的紙箱。如果商品本身有任何損壞，歡迎私訊我們，我們會立即為您換貨。期待您再次光臨！」",
    vocab: [
      {
        word: "破損",
        meaning: "東西有破洞、裂開或壞掉的地方。",
        meaningEn: "damage; a hole, crack or broken part",
        examples: ["收到包裹時，發現盒子的角落有破損。", "如果書本有破損，可以要求退換。"],
      },
      {
        word: "適逢",
        meaning: "剛好碰上（某個時間或事件），書面用語。",
        meaningEn: "to coincide with; to happen to fall on (a time or event); formal written style",
        examples: ["我們到日本旅遊時，適逢櫻花盛開。", "今年適逢公司成立十週年，老闆特別發了紅包。"],
      },
      {
        word: "物流",
        meaning: "商品的倉儲、包裝、運送等流程。",
        meaningEn: "logistics; the whole process of storing, packing and delivering goods to customers",
        examples: ["電商能不能成功，很大一部分靠物流的速度。", "這家物流公司保證隔天送達。"],
      },
      {
        word: "私訊",
        meaning: "在社群平台上私下傳訊息給對方。",
        meaningEn: "private message; DM; to message someone privately on social media",
        examples: ["有問題的話，可以直接私訊我。", "他在網路上私訊店家，詢問商品有沒有現貨。"],
      },
    ],
  },
  {
    id: "fin-quotation",
    category: "財務與報價",
    label: "報價單說明信",
    labelEn: "Quotation Explanation Letter",
    text:
      "張經理您好，\n\n附件是貴公司詢問的辦公椅報價單，請您參考。本次報價為每張新台幣兩千八百元，含稅含運，訂購五十張以上可享九五折優惠。\n\n報價的有效期限為三十天，付款條件為月結三十天。若需要調整規格或數量，我們可以再重新估價。\n\n如有任何疑問，歡迎來電洽詢。\n\n業務部 黃建宏",
    vocab: [
      {
        word: "報價單",
        meaning: "列出商品價格、數量與交易條件的文件。",
        meaningEn: "quotation; a document listing prices, quantities and terms of sale",
        examples: ["請先提供報價單，我們內部比較後再決定。", "這份報價單少列了運費。"],
      },
      {
        word: "含稅",
        meaning: "價格已經包含稅金。",
        meaningEn: "tax included; the price already includes tax",
        examples: ["這個價格是含稅的，不用另外付稅。", "請問這個報價是含稅還是未稅？"],
      },
      {
        word: "有效期限",
        meaning: "某個條件或文件可以使用的最後期限。",
        meaningEn: "validity period; expiry date; the last date a condition or document can be used",
        examples: ["這張優惠券的有效期限到年底。", "護照的有效期限快到了，要記得換新。"],
      },
      {
        word: "月結",
        meaning: "每個月統一結算一次款項的付款方式。",
        meaningEn: "monthly settlement; paying all bills once a month",
        examples: ["我們跟供應商採用月結六十天的方式付款。", "新客戶通常不能月結，要先付現。"],
      },
    ],
  },
  {
    id: "fin-payment-reminder",
    category: "財務與報價",
    label: "催款提醒信",
    labelEn: "Payment Reminder Letter",
    text:
      "林小姐您好，\n\n貴公司八月份的貨款新台幣十二萬元，原訂在九月三十日付款，但目前系統尚未收到款項，想確認是否有作業上的延誤？\n\n如果已經匯款，再麻煩提供匯款單據，方便我們對帳；若有任何困難，也歡迎與我們討論分期的方式。\n\n造成您的困擾，敬請見諒，謝謝您的協助。\n\n財務部 吳佳玲",
    vocab: [
      {
        word: "貨款",
        meaning: "購買貨物應該支付的款項。",
        meaningEn: "payment for goods",
        examples: ["客戶已經付清上個月的貨款。", "這筆貨款預計下週入帳。"],
      },
      {
        word: "匯款",
        meaning: "透過銀行把錢轉給別人。",
        meaningEn: "bank transfer; to send money through a bank",
        examples: ["我已經匯款了，請查收。", "出國留學的學費要透過銀行匯款。"],
      },
      {
        word: "對帳",
        meaning: "核對雙方的帳目，確認金額是否一致。",
        meaningEn: "to reconcile accounts; to check both sides' records to make sure the amounts match",
        examples: ["會計每個月底都要跟廠商對帳。", "對帳的時候發現少了一筆收入。"],
      },
      {
        word: "見諒",
        meaning: "請對方原諒（客氣用語）。",
        meaningEn: "please forgive us; a polite apology often used in letters",
        examples: ["回覆比較晚，還請見諒。", "如果有不周到的地方，請多多見諒。"],
      },
    ],
  },
  {
    id: "fin-budget",
    category: "財務與報價",
    label: "年度預算申請",
    labelEn: "Annual Budget Request",
    text:
      "陳協理您好，\n\n以下是行銷部明年度的預算申請，總金額為新台幣四百二十萬元，比今年增加百分之十五。\n\n增加的部分主要用在兩方面：第一，社群廣告的投放，因為今年社群廣告帶來的營收占總營收的三成，效果最好；第二，與網紅的合作費用。另外，我們把實體展覽的預算從八十萬元刪減到五十萬元，因為參展的效益逐年下降。\n\n詳細的支出明細與預估效益請見附件，如有任何問題，歡迎隨時指教。\n\n行銷部 吳佳穎 敬上",
    vocab: [
      {
        word: "投放",
        meaning: "把廣告放到電視、網路等媒體上播出。",
        meaningEn: "to run (ads); to place ads on TV, online or other media",
        examples: ["這家公司每年在網路廣告的投放金額超過一千萬。", "廣告投放的對象主要是二十到三十五歲的女性。"],
      },
      {
        word: "刪減",
        meaning: "把數量、內容減少。",
        meaningEn: "to cut; to reduce amount or content",
        examples: ["因為經費不足，活動的規模被刪減了一半。", "這篇報告太長了，請刪減到兩頁以內。"],
      },
      {
        word: "效益",
        meaning: "做一件事所帶來的效果和好處。",
        meaningEn: "benefit; return; the results and advantages something brings",
        examples: ["這項投資的效益要三年後才看得出來。", "我們要評估每一筆支出的效益。"],
      },
      {
        word: "明細",
        meaning: "把每一個項目詳細列出來的清單。",
        meaningEn: "itemized list; detailed breakdown",
        examples: ["請把這個月的消費明細列印出來。", "銀行每個月都會寄信用卡明細給我。"],
      },
    ],
  },
  {
    id: "job-application",
    category: "求職與人資",
    label: "求職自我推薦信",
    labelEn: "Job Application Cover Letter",
    text:
      "貴公司您好，\n\n我在貴公司官網看到業務助理的職缺，對這個職位非常感興趣。我畢業於企業管理系，曾在兩家貿易公司實習，負責客戶聯繫與訂單處理，具備基本的商用英文與中文書信寫作能力。附件是我的履歷，希望有機會能與您進一步面談，謝謝您撥冗閱讀。",
    vocab: [
      {
        word: "職缺",
        meaning: "公司開放招募、還沒有人填補的職位。",
        meaningEn: "job opening; a position the company is hiring for",
        examples: ["這家公司最近釋出好幾個業務職缺。", "這個職缺要求三年以上的相關工作經驗。"],
      },
      {
        word: "企業管理",
        meaning: "研究企業經營與管理方法的學科。",
        meaningEn: "business administration; the study of how businesses are run and managed",
        examples: ["她大學主修企業管理。", "企業管理課程通常會教到財務、行銷與人力資源。"],
      },
      {
        word: "實習",
        meaning: "在正式就業前，先到公司實際學習工作。",
        meaningEn: "internship; to learn on the job at a company before formal employment",
        examples: ["他大三暑假在銀行實習了兩個月。", "這家公司每年都會開放大學生申請實習。"],
      },
      {
        word: "履歷",
        meaning: "記錄個人學歷、經歷的文件，用來求職。",
        meaningEn: "résumé; CV; a document listing education and experience for job hunting",
        examples: ["投遞履歷後，記得追蹤面試通知。", "履歷上最好清楚列出過去的工作成果。"],
      },
    ],
  },
  {
    id: "business-trip",
    category: "求職與人資",
    label: "出差申請單",
    labelEn: "Business Trip Request Form",
    text:
      "申請人：黃至豪\n部門：業務部\n出差地點：上海\n出差日期：十一月十二日至十一月十五日\n出差事由：拜訪客戶、洽談明年度合作合約\n交通方式：搭乘飛機往返\n備註：出差期間手機保持暢通，若有緊急事務請直接聯繫。",
    vocab: [
      {
        word: "申請人",
        meaning: "提出申請的人。",
        meaningEn: "applicant; the person submitting an application",
        examples: ["這份表格請由申請人本人簽名。", "申請人需要附上護照影本才能辦理簽證。"],
      },
      {
        word: "事由",
        meaning: "事情的原因或目的。",
        meaningEn: "reason; purpose (of a request)",
        examples: ["請假單上要清楚寫明請假事由。", "報帳單上必須填寫每一筆支出的事由。"],
      },
      {
        word: "洽談",
        meaning: "與對方商量、討論事情。",
        meaningEn: "to discuss; to negotiate; to talk things over with the other party",
        examples: ["雙方代表明天將見面洽談合約細節。", "這次出差主要是要洽談明年度的合作條件。"],
      },
      {
        word: "暢通",
        meaning: "保持通暢、沒有阻礙。",
        meaningEn: "unobstructed; open and reachable (e.g. phone line kept open)",
        examples: ["出差期間，請保持手機暢通以便聯繫。", "緊急聯絡電話全天保持暢通。"],
      },
    ],
  },
  {
    id: "hr-interview-invite",
    category: "求職與人資",
    label: "面試邀約通知",
    labelEn: "Interview Invitation",
    text:
      "黃先生您好，\n\n感謝您應徵本公司「資深業務專員」一職。經過書面審查，我們很高興邀請您參加第一階段面試，相關資訊如下：\n\n時間：十一月五日（星期三）下午兩點\n地點：台北市信義區松仁路一百號十二樓\n面試方式：與業務部經理面談，約一小時\n\n當天請攜帶身分證件及作品集，並提早十分鐘到櫃檯報到。若時間無法配合，請在十月三十一日前回信告知，我們會另外安排。\n\n人力資源部 蔡宜君 敬上",
    vocab: [
      {
        word: "應徵",
        meaning: "看到徵人消息後，去申請那份工作。",
        meaningEn: "to apply for a job",
        examples: ["她上個月去應徵了一家科技公司的工程師。", "這個職缺有超過一百個人應徵。"],
      },
      {
        word: "書面審查",
        meaning: "根據履歷、自傳等文件做的評選。",
        meaningEn: "document screening; evaluation based on résumé, autobiography and other documents",
        examples: ["通過書面審查的人，才能進入面試。", "研究所的入學考試包含書面審查和口試。"],
      },
      {
        word: "攜帶",
        meaning: "隨身帶著。",
        meaningEn: "to carry; to bring along",
        examples: ["搭飛機時不能攜帶太多液體。", "考試那天請記得攜帶准考證。"],
      },
      {
        word: "報到",
        meaning: "到指定的地方表示自己已經到了，辦理手續。",
        meaningEn: "to check in; to report for duty; to register on arrival",
        examples: ["新進員工請在早上九點到人資部報到。", "飯店的報到時間是下午三點以後。"],
      },
    ],
  },
  {
    id: "comm-leave-handover",
    category: "職場溝通",
    label: "請假交接信",
    labelEn: "Leave Handover Email",
    text:
      "各位同事好，\n\n我下週一到週五請特休，十一月十日回到公司。請假這段時間，手上的工作交接如下：\n\n一、客戶永成公司的報價單已經寄出，若客戶回覆，請郭小姐協助追蹤。\n二、每週例行的銷售報表，由陳先生代理製作。\n三、緊急事項請打我的手機，但我人在國外，回覆可能會比較慢。\n\n相關檔案都放在共用資料夾的「交接」裡。麻煩大家了，謝謝！\n\n謝佩珊",
    vocab: [
      {
        word: "特休",
        meaning: "特別休假，依年資每年可以請的帶薪假。",
        meaningEn: "annual paid leave; paid vacation days based on years of service",
        examples: ["我想用今年剩下的特休去日本玩。", "公司規定特休要在年底前休完。"],
      },
      {
        word: "交接",
        meaning: "把手上的工作和資料移交給別人。",
        meaningEn: "handover; to hand over work and files to someone else",
        examples: ["他離職前花了兩天跟新人交接工作。", "護理師換班時一定要做好交接。"],
      },
      {
        word: "追蹤",
        meaning: "持續注意事情的發展，直到處理完畢。",
        meaningEn: "to follow up; to keep track of something until it is resolved",
        examples: ["這件客訴我會持續追蹤，直到問題解決。", "醫生要他三個月後回診追蹤。"],
      },
      {
        word: "例行",
        meaning: "按照規定固定要做的。",
        meaningEn: "routine; regularly done as a rule",
        examples: ["每週一早上有例行的部門會議。", "這只是例行檢查，不用太緊張。"],
      },
    ],
  },
  {
    id: "comm-suggest-to-boss",
    category: "職場溝通",
    label: "向主管提出建議",
    labelEn: "Making a Suggestion to Your Manager",
    text:
      "A：經理，請問您現在方便嗎？我想跟您討論一下週會的形式。\nB：好啊，你說。\nA：我發現每次週會都開兩個小時，但是很多報告其實跟大部分同事沒有直接關係。我在想，能不能改成每人先在共用文件上寫好進度，開會時只討論需要決定的事情？\nB：這個想法不錯。不過有些同事不習慣寫文件，你覺得要怎麼推動？\nA：我們可以先試行一個月，我來準備一個簡單的範本，大家照著填就好。一個月後再看看效果。\nB：好，那你下週先跟大家說明，就從下個月開始試行吧。",
    vocab: [
      {
        word: "形式",
        meaning: "事情進行的方式或樣子。",
        meaningEn: "format; form; the way something is done",
        examples: ["今年的尾牙改成自助餐的形式。", "考試的形式從紙本改成線上作答。"],
      },
      {
        word: "推動",
        meaning: "努力讓計畫或制度開始進行。",
        meaningEn: "to promote; to push forward (a plan or system)",
        examples: ["政府正在積極推動綠色能源。", "要推動新制度，需要先說服各部門主管。"],
      },
      {
        word: "試行",
        meaning: "正式實施前，先試著做一段時間。",
        meaningEn: "trial run; to try something out for a period before full implementation",
        examples: ["新的打卡系統先在台北分公司試行。", "這個辦法試行三個月後，再決定要不要繼續。"],
      },
      {
        word: "範本",
        meaning: "可以照著寫或照著做的樣本。",
        meaningEn: "template; a sample to follow",
        examples: ["我把合約範本寄給你參考。", "網路上可以找到很多履歷的範本。"],
      },
    ],
  },
  {
    id: "news-earnings",
    category: "新聞讀報",
    label: "財經新聞：企業營收創新高",
    labelEn: "Finance News: Record-High Company Revenue",
    text:
      "本土半導體廠第三季營收創新高，法人喊上調評等\n\n（台北訊）國內半導體封裝廠「大立科技」今日公布第三季財報，合併營收達新台幣四十二億元，年增百分之十八，創下單季新高。公司表示，成長主要來自車用晶片訂單增加，以及東南亞新產能開出。法人分析師指出，若第四季訂單維持穩定，全年營收有機會挑戰新高紀錄，多家券商已上調評等至「買進」。",
    vocab: [
      {
        word: "封裝廠",
        meaning: "負責把晶片加工、封裝成成品的工廠。",
        meaningEn: "packaging plant; a factory that packages chips into finished products",
        examples: ["這家封裝廠主要生產車用晶片。", "封裝廠的訂單多寡，反映了整體半導體景氣。"],
      },
      {
        word: "合併營收",
        meaning: "把集團旗下所有公司的營收加總計算。",
        meaningEn: "consolidated revenue; the total revenue of all companies in a group",
        examples: ["這家公司公布的合併營收創下歷史新高。", "集團旗下多家子公司的合併營收持續成長。"],
      },
      {
        word: "年增",
        meaning: "跟去年同一時期相比成長的幅度。",
        meaningEn: "year-over-year growth; the increase compared with the same period last year",
        examples: ["這季營收年增百分之十，表現亮眼。", "出口金額年增兩成，優於市場預期。"],
      },
      {
        word: "法人",
        meaning: "指機構投資人或專業分析機構。",
        meaningEn: "institutional investors; investment institutions or professional analysts",
        examples: ["多家法人看好這家公司下季的表現。", "法人普遍認為，這波成長動能可以延續到明年。"],
      },
    ],
  },
  {
    id: "news-industry",
    category: "新聞讀報",
    label: "產業新聞：電動巴士汰換潮",
    labelEn: "Industry News: The Electric Bus Replacement Wave",
    text:
      "電動巴士訂單成長，公車業者加速汰換老舊車隊\n\n（台中訊）為配合政府淨零排放政策，多家客運業者近期陸續加碼採購電動巴士。業者表示，電動巴士雖然採購成本較傳統柴油車高出三成，但長期維護與燃料費用可望大幅降低。交通部門官員指出，明年將持續提供購車補助，預計未來三年內全台電動巴士數量將成長一倍以上。",
    vocab: [
      {
        word: "淨零排放",
        meaning: "透過減少排放與碳抵消，使溫室氣體淨排放量趨近於零。",
        meaningEn: "net-zero emissions; bringing net greenhouse gas emissions close to zero by cutting emissions and offsetting",
        examples: ["許多國家都訂定了淨零排放的目標年份。", "企業紛紛擬定計畫，朝淨零排放的目標邁進。"],
      },
      {
        word: "汰換",
        meaning: "淘汰舊的、換成新的。",
        meaningEn: "to replace; to retire the old and switch to new",
        examples: ["公司決定汰換所有老舊的辦公設備。", "這批車隊已經服役十年，該汰換了。"],
      },
      {
        word: "採購成本",
        meaning: "購買商品或設備所需要花費的金額。",
        meaningEn: "procurement cost; the cost of buying goods or equipment",
        examples: ["原物料上漲，讓採購成本大幅增加。", "集中採購可以有效降低採購成本。"],
      },
      {
        word: "補助",
        meaning: "政府或機構提供的資金協助。",
        meaningEn: "subsidy; financial support from the government or an organization",
        examples: ["政府提供購買電動車的補助方案。", "中小企業轉型可以申請政府的相關補助。"],
      },
    ],
  },
  {
    id: "news-trade",
    category: "新聞讀報",
    label: "財經新聞：新關稅政策上路",
    labelEn: "Finance News: New Tariff Policy Takes Effect",
    text:
      "新關稅政策上路，中小企業出口商喊吃不消\n\n（財經中心／綜合報導）新一輪關稅調整措施本週正式生效，部分出口至歐洲市場的傳統產業業者反映，成本壓力明顯增加。業界團體呼籲政府盡快協助業者洽談雙邊貿易協定，並提供中小企業轉型升級的補助方案。學者則認為，長期而言，企業應加速分散市場，降低對單一出口地區的依賴。",
    vocab: [
      {
        word: "關稅",
        meaning: "貨物進出口時，政府課徵的稅金。",
        meaningEn: "tariff; customs duty; a tax on imported or exported goods",
        examples: ["這批進口商品需要另外繳交關稅。", "兩國調降關稅後，貿易往來變得更頻繁。"],
      },
      {
        word: "出口商",
        meaning: "把商品銷售到國外的公司或個人。",
        meaningEn: "exporter; a company or person that sells goods abroad",
        examples: ["這家出口商主要銷售家具到歐洲市場。", "出口商必須密切關注匯率變化，以免影響利潤。"],
      },
      {
        word: "貿易協定",
        meaning: "國家或地區之間為了促進貿易所簽訂的協議。",
        meaningEn: "trade agreement; an agreement between countries or regions to promote trade",
        examples: ["兩國正在洽談新的貿易協定。", "簽署貿易協定後，關稅將逐年調降。"],
      },
      {
        word: "轉型升級",
        meaning: "改變經營方式、提升技術或附加價值。",
        meaningEn: "transformation and upgrading; changing the business model and raising technology or added value",
        examples: ["許多傳統產業正努力轉型升級，尋找新的成長動能。", "政府提供補助，協助中小企業加速轉型升級。"],
      },
    ],
  },
  // 「最新時事」：跟上面虛構的「新聞讀報」不同，這一類是真實新聞改寫成的練習短文
  // （學生住在舊金山，以灣區生活和跟台灣有關的財經新聞為主）。每篇文末都標明資料來源與日期，
  // 數字與人名都照來源查證過；之後更新時事時，舊的可以直接替換掉。
  {
    id: "now-muni-fare",
    category: "最新時事",
    label: "舊金山 Muni 一月起漲價",
    labelEn: "SF Muni Fares Rise in January",
    text:
      "舊金山 Muni 明年一月漲價，單程票一律三美元\n\n（2026年12月）舊金山市交通局（SFMTA）宣布，Muni 公車與輕軌的票價將從2027年1月4日起調整。成人單程票不論使用 Clipper 卡或付現金，一律收費3美元，原本刷卡的優惠將取消。成人月票從86美元調漲到90美元；叮噹車（cable car）單程票則從9美元大幅調漲到12美元，另外推出18美元的一日票，可以無限次搭乘 Muni 和叮噹車。18歲以下的青少年仍然可以免費搭乘 Muni，但叮噹車除外。交通局也計畫在2027年夏天推出「每日票價上限」：一天內付滿兩趟車資後，當天其他車程都免費。\n\n資料來源：SFMTA 官方公告",
    vocab: [
      {
        word: "票價",
        meaning: "搭車、看表演等需要付的票的價格。",
        meaningEn: "fare; ticket price",
        examples: ["演唱會的票價比去年貴了不少。", "如果提早一個月訂票，票價會比較便宜。"],
      },
      {
        word: "調漲",
        meaning: "把價格、費用往上調高。",
        meaningEn: "to raise (a price or fee)",
        examples: ["因為成本增加，這家咖啡店決定調漲售價。", "房東通知我們明年房租要調漲百分之五。"],
      },
      {
        word: "單程票",
        meaning: "只能搭乘一趟、不包含回程的車票。",
        meaningEn: "single-ride ticket; one-way ticket",
        examples: ["我只買了單程票，回程還沒決定。", "比起單程票，常搭車的人買月票比較划算。"],
      },
      {
        word: "優惠",
        meaning: "比平常更便宜或更好的條件。",
        meaningEn: "discount; special offer; preferential terms",
        examples: ["學生出示學生證就可以享有優惠。", "這個優惠只到這個週末為止。"],
      },
    ],
  },
  {
    id: "now-sf-rent",
    category: "最新時事",
    label: "舊金山房租一年漲兩成六",
    labelEn: "SF Rents Up 26% in a Year",
    text:
      "AI 熱潮推升房租，舊金山一房公寓月租破四千四\n\n（2026年11月）根據租屋網站 Zumper 最新公布的報告，舊金山一房公寓的租金中位數來到每月4,410美元，比去年同期上漲26%，漲幅居全美之冠，價格也僅次於紐約的4,610美元，排名全美第二貴。分析指出，AI 公司在舊金山大量租用辦公室，再加上許多企業要求員工回到辦公室上班，吸引大批科技業人才搬回灣區，租屋需求大增。不少年輕上班族表示，看房時常常要跟十幾個人競爭，有人乾脆找室友合租，或搬到奧克蘭等房租比較便宜的城市，每天通勤上班。\n\n資料來源：Zumper 2026年11月全美租金報告",
    vocab: [
      {
        word: "中位數",
        meaning: "把所有數字從小排到大，排在正中間的那個數字。",
        meaningEn: "median; the middle value when numbers are sorted",
        examples: ["這個地區家庭收入的中位數大約是十萬美元。", "看房價的時候，中位數比平均數更有參考價值。"],
      },
      {
        word: "漲幅",
        meaning: "價格上漲的幅度、比例。",
        meaningEn: "rate of increase; how much a price has gone up",
        examples: ["今年雞蛋價格的漲幅超過三成。", "這支股票一天的漲幅高達百分之十。"],
      },
      {
        word: "合租",
        meaning: "幾個人一起租同一間房子，分攤房租。",
        meaningEn: "to share a rental; to rent a place together and split the rent",
        examples: ["我跟兩個朋友合租一間三房的公寓。", "剛出社會的年輕人很多都選擇跟別人合租。"],
      },
      {
        word: "通勤",
        meaning: "每天在住的地方和上班、上學的地方之間來回。",
        meaningEn: "to commute",
        examples: ["他每天搭 BART 通勤，單程要四十分鐘。", "搬到公司附近以後，通勤時間少了一半。"],
      },
    ],
  },
  {
    id: "now-genz-gifts",
    category: "最新時事",
    label: "Z 世代送禮流行「不插電」",
    labelEn: "Gen Z Wants Screen-Free Gifts",
    text:
      "不想再盯著螢幕，Z 世代聖誕送禮瘋桌遊、拼圖\n\n（2026年12月）每天花好幾個小時滑手機的 Z 世代，今年聖誕節送禮反而想遠離螢幕。根據會計師事務所 PwC 的年底消費調查，15到29歲的 Z 世代中，有78%對帶有懷舊感、「不插電」的禮物特別有興趣，像是編織材料包、桌遊和拼圖都賣得很好。樂高今年上半年的營收也比去年同期成長了21%。不少年輕人表示，下班後跟朋友見面玩桌遊、一起做手工，比一個人滑手機更放鬆。一位活動主辦人說：「現在能夠離線，幾乎已經變成一種奢侈。」不過，調查也發現，有45%的 Z 世代打算用 AI 幫忙挑禮物。\n\n資料來源：CNBC 2026年12月10日報導",
    vocab: [
      {
        word: "懷舊",
        meaning: "想念、喜歡過去的時代或東西。",
        meaningEn: "nostalgic; missing or loving things from the past",
        examples: ["這家咖啡廳是懷舊風格，到處都是老海報。", "聽到小時候的卡通歌，讓人很懷舊。"],
      },
      {
        word: "不插電",
        meaning: "原本指不用電的音樂表演，現在也用來說不需要電、不用螢幕的活動或東西。",
        meaningEn: "unplugged; screen-free, not needing electricity or a screen",
        examples: ["這個週末我想來一場不插電的露營。", "這家餐廳的規定是吃飯時不插電，手機要收起來。"],
      },
      {
        word: "營收",
        meaning: "公司賣東西或提供服務所收到的錢。",
        meaningEn: "revenue",
        examples: ["這家公司今年的營收創下新高。", "受到景氣影響，餐廳上個月的營收少了兩成。"],
      },
      {
        word: "奢侈",
        meaning: "花很多錢在不是必要的東西上；也可以比喻某件事變得很難得。",
        meaningEn: "luxury; extravagant (also used for something that has become rare)",
        examples: ["對忙碌的上班族來說，睡到自然醒是一種奢侈。", "他覺得買這麼貴的包包太奢侈了。"],
      },
    ],
  },
  {
    id: "now-chip-tariff",
    category: "最新時事",
    label: "台美晶片關稅與台積電德州新廠",
    labelEn: "Taiwan–US Chip Tariffs & TSMC Texas",
    text:
      "台灣爭取晶片關稅優惠，台積電評估德州新廠\n\n（2026年11月）美國還沒公布依照「232條款」對進口半導體課徵的關稅稅率，台灣行政院副院長鄭麗君26日表示，台灣已經爭取到優惠待遇。根據今年1月台美簽署的投資備忘錄，在美國投資的台灣企業，可以在約定的配額內免繳這項關稅，配額以外的稅率也不超過15%。依照美國商務部的說法，企業在美國建廠期間，可以免稅進口相當於規劃產能2.5倍的晶片，完工後降為1.5倍。台灣也承諾，台灣企業將在美國投資2500億美元。另外，台積電正在評估在德州布拉索斯郡（Brazos County）投資226億美元設廠。對住在灣區、關心科技業的人來說，這也是值得留意的新聞。\n\n資料來源：台北時報（Taipei Times）2026年11月27日報導",
    vocab: [
      {
        word: "配額",
        meaning: "事先規定好可以分配或使用的數量。",
        meaningEn: "quota; an allotted amount",
        examples: ["每個部門的加班配額都不一樣。", "今年的進口配額已經用完了。"],
      },
      {
        word: "優惠待遇",
        meaning: "比一般情況更有利的條件或對待方式。",
        meaningEn: "preferential treatment",
        examples: ["長期合作的客戶可以享有優惠待遇。", "兩國簽約後，彼此的產品都能得到優惠待遇。"],
      },
      {
        word: "產能",
        meaning: "工廠在一段時間內能生產的數量。",
        meaningEn: "production capacity",
        examples: ["新生產線完工後，工廠產能將提高三成。", "訂單太多，現有的產能已經不夠用了。"],
      },
      {
        word: "評估",
        meaning: "仔細分析後判斷好壞、可行性或價值。",
        meaningEn: "to evaluate; to assess",
        examples: ["我們需要先評估這個計畫的成本。", "主管正在評估要不要增加人手。"],
      },
    ],
  },
  // 「美國文化趣談」：學生住在舊金山，用中文介紹美國生活裡有趣的文化習慣，
  // 常跟台灣的做法對照，讓學生練習用中文描述自己熟悉的生活。內容是一般性的文化介紹，
  // 不引用特定年份的數字；習慣因地區、家庭而異，文章裡用「很多」「通常」等說法。
  {
    id: "us-tipping",
    category: "美國文化趣談",
    label: "小費到底要給多少？",
    labelEn: "How Much Should I Tip?",
    text:
      "在美國吃飯，結帳時最讓外國人頭痛的就是小費。一般餐廳通常要另外給帳單金額的百分之十五到二十，服務特別好的話，有人會給更多。原因是很多服務生的底薪不高，小費是收入的重要來源。最近連咖啡店、麵包店結帳時，平板電腦上也會跳出小費選項，讓不少人覺得壓力很大。台灣朋友來美國玩，常常一邊吃飯一邊偷偷用手機算小費，吃完才發現帳單比菜單上的價錢貴了好多！",
    vocab: [
      {
        word: "小費",
        meaning: "消費後另外給服務人員的錢，表示感謝。",
        meaningEn: "tip; gratuity",
        examples: ["這次的服務很周到，我們多給了一點小費。", "有些餐廳會直接把小費加在帳單上。"],
      },
      {
        word: "帳單",
        meaning: "列出應付金額的單子。",
        meaningEn: "bill; check",
        examples: ["吃完飯後，服務生把帳單送到桌上。", "這個月的電話帳單比上個月高。"],
      },
      {
        word: "底薪",
        meaning: "不包含獎金、加班費等的基本薪水。",
        meaningEn: "base salary; base pay",
        examples: ["這份工作底薪不高，但業績獎金很多。", "業務員的收入通常是底薪加上獎金。"],
      },
      {
        word: "頭痛",
        meaning: "比喻遇到麻煩、不知道怎麼處理的事。",
        meaningEn: "headache; (figuratively) a troublesome problem",
        examples: ["每年報稅都讓我很頭痛。", "客戶一直改需求，真讓人頭痛。"],
      },
    ],
  },
  {
    id: "us-thanksgiving",
    category: "美國文化趣談",
    label: "感恩節：一年一度的火雞大餐",
    labelEn: "Thanksgiving Turkey Dinner",
    text:
      "每年十一月的第四個星期四是美國的感恩節，很多人會從各地回家，跟家人一起吃大餐，有點像台灣的除夕團圓飯。餐桌上的主角是烤火雞，旁邊還有馬鈴薯泥、蔓越莓醬和南瓜派。一隻火雞常常要烤好幾個小時，所以不少家庭一大早就開始準備。吃完飯後，大家喜歡窩在沙發上看美式足球，再吃一塊派當作甜點。隔天就是「黑色星期五」，很多人吃飽睡飽後，又衝去商店搶購打折商品。",
    vocab: [
      {
        word: "團圓",
        meaning: "家人分開後又聚在一起。",
        meaningEn: "reunion; family gathering",
        examples: ["過年是全家團圓的日子。", "他在國外工作，一年只能回家團圓一次。"],
      },
      {
        word: "主角",
        meaning: "比喻最重要、最受注意的人或東西。",
        meaningEn: "the star; the main feature (literally: leading role)",
        examples: ["今天的生日蛋糕是派對的主角。", "這部電影的主角是一隻狗。"],
      },
      {
        word: "窩",
        meaning: "舒服地待在某個地方不想動。",
        meaningEn: "to curl up; to hole up somewhere cozy",
        examples: ["下雨天我只想窩在家裡看電影。", "貓咪最喜歡窩在暖暖的被子裡。"],
      },
      {
        word: "打折",
        meaning: "用比原價便宜的價格賣東西。",
        meaningEn: "to discount; on sale",
        examples: ["這家店的冬衣全部打七折。", "我都等打折的時候才買家電。"],
      },
    ],
  },
  {
    id: "us-potluck",
    category: "美國文化趣談",
    label: "Potluck：每個人帶一道菜",
    labelEn: "Potluck Parties",
    text:
      "美國人很喜歡辦 potluck，中文常翻成「百樂餐」，意思是每個參加的人都帶一道菜來分享。主人不用一個人準備整桌菜，客人也能品嚐到各種不同的料理。公司、教會、學校和社區都常常舉辦。不過，參加之前最好先在群組裡問一下大家要帶什麼，不然很可能會出現五盤沙拉、三份薯片，卻沒有人帶主菜的情況。如果你不太會做菜，帶飲料或買一盒水果也完全沒問題。很多台灣人會帶炒米粉或滷味，常常一下子就被吃光了！",
    vocab: [
      {
        word: "分享",
        meaning: "把自己的東西或經驗讓別人一起使用、知道。",
        meaningEn: "to share",
        examples: ["她在會議上分享了這次出差的心得。", "我買了一大盒餅乾，帶來跟大家分享。"],
      },
      {
        word: "品嚐",
        meaning: "仔細地吃，感受食物的味道。",
        meaningEn: "to taste; to sample (food)",
        examples: ["這次旅行我們品嚐了很多當地小吃。", "歡迎大家來品嚐我們的新產品。"],
      },
      {
        word: "社區",
        meaning: "住在同一個區域的人和他們生活的地方。",
        meaningEn: "community; neighborhood",
        examples: ["我們社區每個月都會打掃公園。", "這個社區有很多年輕家庭。"],
      },
      {
        word: "一下子",
        meaning: "很短的時間內。",
        meaningEn: "in no time; all at once",
        examples: ["新產品一上架，一下子就賣完了。", "他一下子就找到了問題的原因。"],
      },
    ],
  },
  {
    id: "us-ugly-sweater",
    category: "美國文化趣談",
    label: "醜毛衣派對",
    labelEn: "Ugly Christmas Sweater Party",
    text:
      "每到十二月，美國很多公司和朋友之間會舉辦「醜毛衣派對」。大家故意穿上最誇張、最俗氣的聖誕毛衣，上面可能有會發光的聖誕樹、立體的麋鹿鼻子，甚至還會唱歌。越醜越好，最後還會投票選出「最醜毛衣獎」。這個活動的重點不是時尚，而是好玩、放鬆，讓同事之間有話題可以聊。很多人平常穿著很正式，派對當天卻穿得像聖誕老人的助手，反差讓人忍不住笑出來。",
    vocab: [
      {
        word: "誇張",
        meaning: "比實際情況更大、更多、更強烈。",
        meaningEn: "exaggerated; over-the-top",
        examples: ["他說自己等了一百年，真的太誇張了。", "這頂帽子的設計有點誇張。"],
      },
      {
        word: "俗氣",
        meaning: "不高雅、不好看，帶點土氣。",
        meaningEn: "tacky; cheesy",
        examples: ["這個顏色搭配有點俗氣。", "有些人覺得金色的裝飾很俗氣。"],
      },
      {
        word: "投票",
        meaning: "用寫票、舉手等方式表示自己的選擇。",
        meaningEn: "to vote",
        examples: ["我們用投票的方式決定尾牙地點。", "每個員工都可以投票選出最佳提案。"],
      },
      {
        word: "反差",
        meaning: "兩種情況對比很明顯，差別很大。",
        meaningEn: "contrast; striking difference",
        examples: ["他上班很嚴肅，下班卻很搞笑，反差很大。", "這部電影前後的氣氛反差很明顯。"],
      },
    ],
  },
  {
    id: "us-small-talk",
    category: "美國文化趣談",
    label: "美國人超愛的 small talk",
    labelEn: "American Small Talk",
    text:
      "在美國，排隊結帳、搭電梯或等咖啡的時候，常常會有陌生人突然跟你聊天：「我喜歡你的外套！」「今天天氣真好，對吧？」這就是 small talk，也就是簡短、輕鬆的閒聊。在台灣，跟不認識的人聊天可能會覺得有點奇怪，但在美國這是一種友善的表現。店員問你「How are you?」的時候，他其實不是真的想知道你過得怎麼樣，只要回答「很好，謝謝，你呢？」就可以了。千萬不要真的開始講自己最近工作有多累喔！",
    vocab: [
      {
        word: "陌生人",
        meaning: "不認識的人。",
        meaningEn: "stranger",
        examples: ["小孩子不要隨便跟陌生人走。", "在國外旅行時，有位陌生人熱心地幫我們指路。"],
      },
      {
        word: "閒聊",
        meaning: "沒有特定目的、輕鬆地聊天。",
        meaningEn: "to chat; small talk",
        examples: ["開會前大家先閒聊了幾分鐘。", "我們在茶水間閒聊週末的計畫。"],
      },
      {
        word: "友善",
        meaning: "對人親切、和氣。",
        meaningEn: "friendly",
        examples: ["這裡的鄰居都很友善。", "新同事對大家都很友善。"],
      },
      {
        word: "千萬",
        meaning: "一定、無論如何，常用來提醒別人。",
        meaningEn: "by all means; be sure to (often with 不要: whatever you do, don't)",
        examples: ["出門前千萬記得帶護照。", "這件事千萬不要告訴別人。"],
      },
    ],
  },
  {
    id: "us-super-bowl",
    category: "美國文化趣談",
    label: "超級盃：全美國一起看球賽",
    labelEn: "Super Bowl Sunday",
    text:
      "每年二月初的超級盃是美式足球的冠軍賽，也是美國收視率最高的電視節目之一。就算不看球的人，也常常會參加朋友家的「超級盃派對」，一邊吃雞翅、披薩和洋芋片，一邊看比賽。很多人其實是為了看中場表演和廣告才打開電視的，因為大公司會花大錢在比賽期間播出特別製作的廣告，隔天辦公室裡大家都在討論哪支廣告最好笑。對美國人來說，超級盃星期天幾乎就像一個非正式的節日。",
    vocab: [
      {
        word: "冠軍",
        meaning: "比賽中得到第一名的人或隊伍。",
        meaningEn: "champion; first place",
        examples: ["我們隊在籃球比賽中拿到了冠軍。", "她是這次演講比賽的冠軍。"],
      },
      {
        word: "收視率",
        meaning: "看某個電視節目的觀眾所占的比例。",
        meaningEn: "TV ratings; viewership",
        examples: ["這部連續劇的收視率越來越高。", "電視台很重視節目的收視率。"],
      },
      {
        word: "中場",
        meaning: "比賽進行到一半時休息的時間。",
        meaningEn: "halftime",
        examples: ["球賽中場休息時，大家趕快去買飲料。", "中場表演請到了很有名的歌手。"],
      },
      {
        word: "幾乎",
        meaning: "差不多、接近。",
        meaningEn: "almost; nearly",
        examples: ["他幾乎每天都加班到很晚。", "這家店的麵包幾乎一開門就賣光了。"],
      },
    ],
  },
  // 「台灣職場有趣的習慣」與「年輕人用語對話」是輕鬆調性的補充文章，
  // 讓學生在正式商務中文之外，也能認識台灣職場的實際文化與口語用法。
  // 年輕人用語對話裡的詞（如社畜、機車、雷）屬於非正式口語／網路用語，
  // 跟其他類別的正式商務用語register不同，vocab 的 meaning 有特別註明使用情境。
  {
    id: "culture-year-end-party",
    category: "台灣職場有趣的習慣",
    label: "尾牙抽獎文化",
    labelEn: "Year-End Party Raffle Culture",
    text:
      "每年農曆春節前，台灣公司大多會舉辦「尾牙」，感謝員工一整年的辛苦。尾牙最刺激的環節就是抽獎，獎品從腳踏車、電視到現金都有，抽到大獎時全場都會歡呼尖叫。有些公司老闆還會親自上台表演唱歌或跳舞，炒熱氣氛。對很多上班族來說，尾牙不只是聚餐，更是一整年最期待的活動之一。",
    vocab: [
      {
        word: "尾牙",
        meaning: "台灣公司在農曆年前舉辦的員工聚餐活動，通常有抽獎與表演。",
        meaningEn: "year-end party; a company dinner for staff before Lunar New Year, usually with a raffle and performances",
        examples: ["公司今年的尾牙訂在市區的飯店舉行。", "聽說今年尾牙的頭獎是一台機車。"],
      },
      {
        word: "抽獎",
        meaning: "透過抽籤方式決定誰能獲得獎品。",
        meaningEn: "raffle; lucky draw; drawing lots to decide who wins prizes",
        examples: ["尾牙最後一個環節就是抽獎，大家都很期待。", "抽獎活動吸引了不少員工提早到場。"],
      },
      {
        word: "炒熱氣氛",
        meaning: "讓現場變得熱鬧、有活力。",
        meaningEn: "to liven up the atmosphere; to get the crowd excited",
        examples: ["主持人講了一個笑話，成功炒熱氣氛。", "老闆親自跳舞，把整場活動的氣氛炒得很熱。"],
      },
      {
        word: "上班族",
        meaning: "指有固定工作、每天通勤上班的人。",
        meaningEn: "office workers; people with regular jobs who commute to work every day",
        examples: ["台北有很多上班族習慣在午休時間買咖啡。", "這款背包很適合上班族通勤使用。"],
      },
    ],
  },
  {
    id: "culture-group-buy",
    category: "台灣職場有趣的習慣",
    label: "辦公室團購文化",
    labelEn: "Office Group-Buying Culture",
    text:
      "在台灣的辦公室裡，「團購」是一種很常見的文化。只要有同事在群組裡貼出美食連結，揪大家一起訂購，通常很快就會有十幾個人跟單。從手搖飲、雞排到水果禮盒，什麼都可以團購。有些公司甚至會出現「團購達人」，專門幫大家整理表單、統計數量，成為辦公室裡的人氣王。",
    vocab: [
      {
        word: "團購",
        meaning: "一群人一起訂購同一樣商品，通常可以享有優惠或方便運送。",
        meaningEn: "group buying; a group ordering the same item together for a discount or easier delivery",
        examples: ["同事在群組發起團購，大家一起買水果禮盒。", "這家甜點店只接受團購，不賣單個。"],
      },
      {
        word: "揪",
        meaning: "邀約、招呼大家一起做某件事（口語用法）。",
        meaningEn: "to rally people; to invite everyone to do something together (colloquial)",
        examples: ["她在群組裡揪大家一起訂下午茶。", "週末有人揪爬山，你要不要一起去？"],
      },
      {
        word: "跟單",
        meaning: "跟著別人一起下單購買。",
        meaningEn: "to join an order; to buy along with someone else's order",
        examples: ["看到同事分享的連結，我也忍不住跟單了。", "團購截止前，記得提醒大家跟單。"],
      },
      {
        word: "手搖飲",
        meaning: "台灣常見的手搖式飲料店，例如珍珠奶茶。",
        meaningEn: "hand-shaken drinks; Taiwan's drink shops, e.g. bubble milk tea",
        examples: ["台灣的手搖飲種類非常多，每條街都看得到。", "下午三點是同事訂手搖飲的熱門時間。"],
      },
    ],
  },
  {
    id: "culture-typhoon-day",
    category: "台灣職場有趣的習慣",
    label: "放颱風假文化",
    labelEn: "Typhoon Day Off Culture",
    text:
      "台灣每年夏秋之際常有颱風，如果縣市政府正式宣布停班停課，上班族就可以名正言順地在家「放颱風假」。宣布的時間通常是晚上十點或凌晨，很多人會熬夜緊盯新聞台或政府網站，只為了確認明天到底要不要上班。一宣布停班，網路上馬上就會出現很多開心的貼文，大家都覺得好像多了一天的假。",
    vocab: [
      {
        word: "停班停課",
        meaning: "政府宣布因天災（如颱風）暫停上班、上課。",
        meaningEn: "work and school closure; the government suspends work and classes due to a disaster such as a typhoon",
        examples: ["氣象局預估明天可能停班停課。", "颱風接近，縣市政府陸續宣布停班停課。"],
      },
      {
        word: "名正言順",
        meaning: "有正當的理由，做起事來理直氣壯。",
        meaningEn: "fully justified; having a proper reason, so you can do it with a clear conscience",
        examples: ["公司放假，他就名正言順地睡到自然醒。", "考到證照後，他就能名正言順地升遷。"],
      },
      {
        word: "緊盯",
        meaning: "專注、持續地注意某件事。",
        meaningEn: "to keep a close eye on; to watch something closely and continuously",
        examples: ["投資人緊盯股市的每一個變化。", "他整晚緊盯新聞，等待颱風假的消息。"],
      },
      {
        word: "凌晨",
        meaning: "半夜十二點以後到天亮以前的這段時間。",
        meaningEn: "early morning hours; the time after midnight and before dawn",
        examples: ["他常常工作到凌晨才睡覺。", "這班飛機凌晨三點抵達台北。"],
      },
    ],
  },
  {
    id: "culture-gift-exchange",
    category: "台灣職場有趣的習慣",
    label: "交換禮物文化",
    labelEn: "Gift Exchange Culture",
    text:
      "尾牙或耶誕節聚會時，很多公司會玩「交換禮物」遊戲，規定每人準備一份不超過某個金額的禮物，用抽籤或搶奪的方式決定誰拿到誰的禮物。有趣的是，常常有人故意準備「地獄梗」禮物，像是整人小物或搞笑商品，讓現場笑聲不斷。也有同事會精心準備實用小物，希望能讓收到的人真心開心。",
    vocab: [
      {
        word: "交換禮物",
        meaning: "活動中大家各自準備禮物，再用抽籤或遊戲方式互相交換。",
        meaningEn: "gift exchange; everyone brings a gift and swaps by drawing lots or playing a game",
        examples: ["公司尾牙安排了交換禮物的活動。", "耶誕節那天，班上同學也玩了交換禮物。"],
      },
      {
        word: "抽籤",
        meaning: "用抽取紙籤或號碼的方式決定順序或結果。",
        meaningEn: "to draw lots; to decide order or results by drawing slips or numbers",
        examples: ["座位是用抽籤方式決定的。", "誰先上台表演，用抽籤來決定。"],
      },
      {
        word: "地獄梗",
        meaning: "形容內容誇張、惡搞、甚至有點尷尬好笑的玩笑或禮物（網路流行用語）。",
        meaningEn: "dark-humor gag; an outrageous, awkward-but-funny joke or gift (internet slang)",
        examples: ["他送的地獄梗禮物讓全場笑到不行。", "這個玩笑有點地獄梗，小心別人會生氣。"],
      },
      {
        word: "搞笑",
        meaning: "故意做出有趣、逗人發笑的言行。",
        meaningEn: "to be funny; to clown around on purpose",
        examples: ["他很會搞笑，常常逗大家開心。", "這支廣告拍得很搞笑，網路上很紅。"],
      },
    ],
  },
  {
    id: "culture-responsibility-system",
    category: "台灣職場有趣的習慣",
    label: "責任制文化",
    labelEn: "Unpaid Overtime (\"Responsibility System\") Culture",
    text:
      "台灣職場常聽到「責任制」這個詞，意思是公司認為某些職位的工作內容和時間難以計算，因此不特別支付加班費，只要把份內工作做完即可。不過實務上，很多員工反映責任制常常變成「做不完就是你的事」，導致下班時間一延再延。近年來勞動意識提升，越來越多人開始質疑責任制是否真的合理，也促使部分企業檢討加班費的計算方式。",
    vocab: [
      {
        word: "責任制",
        meaning: "一種工作制度，員工只要完成份內工作，公司通常不額外支付加班費。",
        meaningEn: "\"responsibility system\"; a work arrangement where employees just finish their job and usually get no overtime pay",
        examples: ["這份工作是責任制，沒有固定下班時間。", "他抱怨責任制讓他常常工作到深夜。"],
      },
      {
        word: "加班費",
        meaning: "員工超過正常工時工作後，公司額外支付的費用。",
        meaningEn: "overtime pay; extra pay for working beyond normal hours",
        examples: ["加班超過兩小時，公司會多給加班費。", "有些行業依法必須支付加班費。"],
      },
      {
        word: "份內工作",
        meaning: "屬於自己職責範圍內應該完成的工作。",
        meaningEn: "one's own duties; work within one's job responsibilities",
        examples: ["先把份內工作做完，再幫別人的忙。", "他每天都提早把份內工作完成。"],
      },
      {
        word: "勞動意識",
        meaning: "對勞工權益、工作條件的重視與認知。",
        meaningEn: "labor rights awareness; awareness of workers' rights and working conditions",
        examples: ["近年來年輕人的勞動意識明顯提高。", "公司開始重視員工的勞動意識與意見。"],
      },
    ],
  },
  {
    id: "culture-slacking-off",
    category: "台灣職場有趣的習慣",
    label: "摸魚文化",
    labelEn: "Slacking Off at Work Culture",
    text:
      "「摸魚」是台灣上班族常用的說法，指的是在上班時間偷偷做和工作無關的事，像是滑手機、逛網拍或跟同事聊天。適度的摸魚被許多人視為紓解壓力的方式，但如果被主管發現，還是可能被念一頓。近幾年也出現「上班滑水」「打混」等類似說法，反映出上班族在忙碌工作中，渴望偷得片刻放鬆的心情。",
    vocab: [
      {
        word: "摸魚",
        meaning: "上班時間偷偷做與工作無關的事，形容輕鬆混時間（口語用法）。",
        meaningEn: "to slack off; to secretly do non-work things during work hours (colloquial)",
        examples: ["他趁主管不在的時候偷偷摸魚。", "上班太累了，難免會想摸魚一下。"],
      },
      {
        word: "紓解壓力",
        meaning: "減輕、緩解心理或身體上的壓力。",
        meaningEn: "to relieve stress",
        examples: ["運動是很好的紓解壓力方式。", "她喜歡聽音樂來紓解壓力。"],
      },
      {
        word: "念一頓",
        meaning: "被人責備、唸了一番（口語用法）。",
        meaningEn: "to get scolded; to get a talking-to (colloquial)",
        examples: ["他遲到被主管念了一頓。", "作業沒交，被老師念了一頓。"],
      },
      {
        word: "打混",
        meaning: "做事不認真、敷衍了事（口語用法）。",
        meaningEn: "to goof off; to do things half-heartedly (colloquial)",
        examples: ["他工作常常打混，讓同事很困擾。", "不要在上班時間打混，要認真做事。"],
      },
    ],
  },
  {
    id: "slang-lunch-chat",
    category: "年輕人用語對話",
    label: "同事午餐聊天（流行語）",
    labelEn: "Lunch Chat with Coworkers (Slang)",
    text:
      "A：欸，你知道行銷部那個企劃案過了嗎？\nB：過了啊，主管超級喜歡，直接說讚。\nA：真的假的，笑死，我還以為會被退回。\nB：對啊，我也嚇一跳，整個人都不知道要幹嘛了。\nA：那要不要慶祝一下？我揪大家晚上聚餐。\nB：好啊，我一定到，不會放鴿子的。",
    vocab: [
      {
        word: "笑死",
        meaning: "網路流行語，表示覺得很好笑或難以置信，不是真的在笑到死掉。",
        meaningEn: "LOL; dying of laughter; internet slang for finding something hilarious or unbelievable",
        examples: ["他遲到還說是鬧鐘壞掉，笑死。", "這個迷因太好笑了，笑死我了。"],
      },
      {
        word: "退回",
        meaning: "提案或申請不被接受，被送回要求重新修改。",
        meaningEn: "to send back; a proposal or application is rejected and returned for revision",
        examples: ["這份企劃書被主管退回，要重新修改。", "他的休假申請被人資退回了。"],
      },
      {
        word: "放鴿子",
        meaning: "跟別人約好卻沒有出現，失約。",
        meaningEn: "to stand someone up; to not show up after making plans",
        examples: ["他約我看電影，結果放我鴿子。", "跟客戶開會千萬不能放鴿子。"],
      },
      {
        word: "真的假的",
        meaning: "口語用來表示驚訝、確認消息是否屬實。",
        meaningEn: "Really? No way!; used to express surprise or check if news is true",
        examples: ["真的假的，你居然中了頭獎？", "真的假的，他明天要離職了？"],
      },
    ],
  },
  {
    id: "slang-work-life",
    category: "年輕人用語對話",
    label: "下班閒聊（流行語）",
    labelEn: "After-Work Chat (Slang)",
    text:
      "A：今天加班到現在，整個人已經社畜了。\nB：辛苦了，要不要一起去喝一杯放鬆一下？\nA：好啊，不過我等一下要先回訊息，不然主管又要已讀不回了。\nB：哈哈，你們主管也太機車了吧。\nA：真的，不過薪水有到位，我還是會乖乖做啦。",
    vocab: [
      {
        word: "社畜",
        meaning: "形容自己像被公司豢養的牲畜一樣，長期加班、身不由己（自嘲用語）。",
        meaningEn: "corporate slave; self-mocking term for someone overworked like company livestock",
        examples: ["最近案子很多，感覺自己快變成社畜了。", "他常常自嘲是公司的社畜。"],
      },
      {
        word: "已讀不回",
        meaning: "訊息顯示已讀，但對方沒有回覆。",
        meaningEn: "left on read; the message shows as read but there is no reply",
        examples: ["我傳訊息給他，結果已讀不回。", "主管已讀不回，讓她整晚都很緊張。"],
      },
      {
        word: "機車",
        meaning: "台灣口語，形容人做事嚴苛、難搞、故意找麻煩（不是指交通工具）。",
        meaningEn: "annoying; difficult; nitpicky (Taiwanese slang, not the scooter here)",
        examples: ["這個客戶很機車，什麼小細節都要挑。", "他對同事很機車，常常故意刁難。"],
      },
      {
        word: "到位",
        meaning: "達到應有的標準或程度。",
        meaningEn: "up to standard; done properly",
        examples: ["這次的薪水福利真的很到位。", "他的服務態度非常到位，讓客人很滿意。"],
      },
    ],
  },
  {
    id: "slang-group-chat",
    category: "年輕人用語對話",
    label: "同事群組對話（流行語）",
    labelEn: "Coworker Group Chat (Slang)",
    text:
      "A：明天要交報告，我現在完全是崩潰邊緣。\nB：不會吧，你不是早就寫完了？\nA：對啊，結果主管臨時說要改方向，整個大翻盤。\nB：也太雷了吧，辛苦了，要不要我幫你看一下？\nA：好喔，謝謝你，你人真的很好。",
    vocab: [
      {
        word: "崩潰",
        meaning: "形容情緒或心理狀態瀕臨極限、快要受不了（口語也常誇張使用）。",
        meaningEn: "to break down; to be at one's wit's end (often used with exaggeration)",
        examples: ["報告一直被退回，他快要崩潰了。", "看到考卷發下來，她整個人崩潰。"],
      },
      {
        word: "翻盤",
        meaning: "原本的計畫或結果被完全推翻、改變。",
        meaningEn: "complete reversal; the original plan or result is totally overturned",
        examples: ["比賽最後一分鐘整個翻盤，逆轉勝利。", "主管臨時改方向，讓整份企劃翻盤重寫。"],
      },
      {
        word: "雷",
        meaning: "形容事情很糟糕、出乎意料的不好（網路流行用法）。",
        meaningEn: "a letdown; disappointing; unexpectedly bad (internet slang)",
        examples: ["這部電影評價很雷，不建議花錢看。", "臨時改方向真的很雷，大家都措手不及。"],
      },
      {
        word: "臨時",
        meaning: "突然、事先沒有安排，說變就變（時間或決定）。",
        meaningEn: "last-minute; sudden, without prior arrangement",
        examples: ["主管臨時要求今天交報告，大家都措手不及。", "行程臨時取消，我們只好改約下週。"],
      },
    ],
  },
  {
    id: "slang-cover-for-me",
    category: "年輕人用語對話",
    label: "開會前偷聊（流行語）",
    labelEn: "Whispering Before a Meeting (Slang)",
    text:
      "A：欸，等一下開會你要幫我擋一下嗎？我還沒準備完。\nB：好啦好啦，母湯偷懶太明顯喔，主管會發現。\nA：我知道啦，昨天真的太忙，根本來不及做。\nB：好der，那我先幫你拖一下時間，你動作快一點。\nA：謝謝你，你真的是我的救星。",
    vocab: [
      {
        word: "母湯",
        meaning: "源自台語「不可以」的諧音網路用語，表示不行、不可以。",
        meaningEn: "no way; not allowed (internet slang from Taiwanese for \"cannot\")",
        examples: ["這樣做母湯啦，會被扣分的。", "上班偷懶被抓到母湯喔。"],
      },
      {
        word: "擋",
        meaning: "幫忙掩護、拖延，替別人爭取時間或掩飾狀況（口語用法）。",
        meaningEn: "to cover for someone; to stall or buy time for someone (colloquial)",
        examples: ["主管在的時候，你先幫我擋一下。", "他遲到了，同事幫他擋了一下場面。"],
      },
      {
        word: "好der",
        meaning: "「好的」的可愛拼音化網路用語，語氣輕鬆俏皮。",
        meaningEn: "okie dokie; a cute, playful way to write \"好的\" (internet slang)",
        examples: ["好der，我馬上處理。", "他傳訊息說好der，看起來心情不錯。"],
      },
      {
        word: "救星",
        meaning: "在關鍵時刻幫助自己解決困難的人。",
        meaningEn: "lifesaver; savior; someone who helps you out at a critical moment",
        examples: ["你真的是我的救星，謝謝你救急。", "這次多虧他幫忙，簡直是我們的救星。"],
      },
    ],
  },
  {
    id: "slang-versailles",
    category: "年輕人用語對話",
    label: "同事分享近況（凡爾賽發言）",
    labelEn: "Coworker Life Update (Humblebragging)",
    text:
      "A：唉，最近好煩喔，老闆一直塞案子給我，薪水又加了，快忙死了。\nB：這是在凡爾賽嗎，聽起來根本是在炫耀吧。\nA：真的沒有啦，我只是單純抱怨而已。\nB：好啦好啦，那你要不要分一點案子給我，我最近閒到發慌。\nA：哈哈，好啊，剛好可以練習一下溝通。",
    vocab: [
      {
        word: "凡爾賽",
        meaning: "網路流行語，指用抱怨的口氣暗中炫耀（源自法國凡爾賽宮的華麗形象）。",
        meaningEn: "humblebragging; showing off while pretending to complain (internet slang, from the Palace of Versailles)",
        examples: ["他一直說工作很累但薪水很高，根本是凡爾賽。", "這種凡爾賽發言讓人聽了有點想翻白眼。"],
      },
      {
        word: "炫耀",
        meaning: "故意誇耀自己擁有的東西或成就。",
        meaningEn: "to show off; to brag",
        examples: ["他喜歡在朋友面前炫耀新買的手機。", "不用刻意炫耀，大家都看得出你很優秀。"],
      },
      {
        word: "抱怨",
        meaning: "因不滿而發出怨言。",
        meaningEn: "to complain",
        examples: ["他常常抱怨工作太累。", "與其抱怨，不如想辦法解決問題。"],
      },
      {
        word: "閒到發慌",
        meaning: "形容太空閒，反而覺得不自在、不知道要做什麼。",
        meaningEn: "bored out of one's mind; so idle it feels uncomfortable",
        examples: ["連假太長，他閒到發慌，開始想找事做。", "最近案子變少，她閒到發慌。"],
      },
    ],
  },
  {
    id: "slang-weary",
    category: "年輕人用語對話",
    label: "假日加班抱怨（厭世語氣）",
    labelEn: "Complaining About Weekend Overtime (Jaded Tone)",
    text:
      "A：又要假日加班，我真的很厭世。\nB：辛苦了，這個案子到底要做到什麼時候？\nA：不知道，感覺是個無底洞，做都做不完。\nB：要不要跟主管反應一下，這樣下去大家都會爆肝。\nA：好，我等一下傳訊息跟他說，先苦後甘，忍一下就過去了。",
    vocab: [
      {
        word: "厭世",
        meaning: "形容對生活或工作感到厭倦、提不起勁（網路流行用語，不是真的想輕生）。",
        meaningEn: "jaded; fed up with life or work, unmotivated (internet slang, not literally suicidal)",
        examples: ["連續加班一週，他整個人變得很厭世。", "她最近常常一臉厭世的表情。"],
      },
      {
        word: "無底洞",
        meaning: "形容事情或花費沒有止盡，怎麼做都做不完。",
        meaningEn: "bottomless pit; something endless that never gets done",
        examples: ["這個專案根本是無底洞，永遠做不完。", "裝潢費用像無底洞一樣，越花越多。"],
      },
      {
        word: "爆肝",
        meaning: "形容因為長期熬夜、過度工作而嚴重傷身（誇張口語用法）。",
        meaningEn: "to burn out; to wreck one's health from staying up late and overworking (exaggerated slang)",
        examples: ["連續趕稿一週，他快要爆肝了。", "這種工時很容易讓員工爆肝。"],
      },
      {
        word: "先苦後甘",
        meaning: "先辛苦付出，之後才能得到好的結果。",
        meaningEn: "no pain, no gain; hard work first, rewards later",
        examples: ["現在努力讀書，以後才能先苦後甘。", "他相信先苦後甘，堅持把專案做完。"],
      },
    ],
  },
  {
    id: "chat-weekend",
    category: "生活閒聊（口語）",
    label: "週末約出去玩",
    labelEn: "Making Weekend Plans",
    text:
      "A：欸，這週末有空嗎？要不要一起去爬山？\nB：好啊，可是我怕太早起床，我週末都睡到自然醒欸。\nA：那不然我們下午再出發，順便去吃那家很紅的火鍋。\nB：可以啊！不過那家超難訂，我們要不要先打電話問問看？\nA：我來訂就好，你不要又遲到喔。\nB：好啦好啦，這次一定準時，遲到的話我請客。",
    vocab: [
      {
        word: "睡到自然醒",
        meaning: "不用鬧鐘，睡到自己醒過來為止，形容很悠閒。",
        meaningEn: "to sleep in; to sleep until you wake up naturally without an alarm",
        examples: ["放假最棒的就是可以睡到自然醒。", "他說退休以後每天都要睡到自然醒。"],
      },
      {
        word: "很紅",
        meaning: "口語，指很受歡迎、很有名。",
        meaningEn: "very popular; famous (colloquial)",
        examples: ["這首歌最近在網路上很紅。", "那個網紅很紅，出門常常被認出來。"],
      },
      {
        word: "不然",
        meaning: "口語，用來提出另一個建議（也可以表示「否則」）。",
        meaningEn: "how about...; otherwise (used to suggest an alternative)",
        examples: ["今天下雨，不然我們改天再去吧。", "快點出門，不然會趕不上捷運。"],
      },
      {
        word: "請客",
        meaning: "替別人付錢吃飯或娛樂。",
        meaningEn: "to treat; to pay for someone else's meal or entertainment",
        examples: ["他升官了，說今天要請客。", "這頓我請客，你不用跟我搶。"],
      },
    ],
  },
  {
    id: "chat-bubble-tea",
    category: "生活閒聊（口語）",
    label: "一起訂手搖飲",
    labelEn: "Ordering Bubble Tea Together",
    text:
      "A：我好想喝珍奶喔，你要不要一起訂？\nB：好啊，我要一杯半糖少冰，珍珠加量。\nA：你也太會點了吧，我每次都只會說全糖去冰。\nB：全糖也太甜了吧，喝完會很有罪惡感欸。\nA：沒差啦，今天工作那麼累，就當作獎勵自己。\nB：說得也是，那我們湊一下，看能不能免運。",
    vocab: [
      {
        word: "半糖少冰",
        meaning: "台灣手搖飲的點餐用語，甜度一半、冰塊少一點。",
        meaningEn: "half sugar, less ice; how you order hand-shaken drinks in Taiwan",
        examples: ["我的紅茶拿鐵要半糖少冰，謝謝。", "她每次點飲料都固定半糖少冰。"],
      },
      {
        word: "罪惡感",
        meaning: "做了覺得不應該做的事，心裡產生的不安。",
        meaningEn: "guilt; feeling bad about doing something you think you shouldn't",
        examples: ["半夜吃炸雞讓我很有罪惡感。", "他請假去玩，心裡有點罪惡感。"],
      },
      {
        word: "沒差",
        meaning: "口語，表示「沒關係、都可以、沒有差別」。",
        meaningEn: "doesn't matter; either is fine (colloquial)",
        examples: ["你要先去還是我先去都沒差。", "晚一點到也沒差，我們會等你。"],
      },
      {
        word: "免運",
        meaning: "「免運費」的簡稱，網購或外送不用付運費。",
        meaningEn: "free shipping; short for 免運費",
        examples: ["買滿一千元就可以免運。", "為了湊免運，我又多買了一本書。"],
      },
    ],
  },
  {
    id: "chat-new-phone",
    category: "生活閒聊（口語）",
    label: "換新手機",
    labelEn: "Getting a New Phone",
    text:
      "A：你換新手機了喔？看起來好讚。\nB：對啊，舊的那支一直當機，我就直接衝了。\nA：很貴吧？我也想換，可是最近在省錢。\nB：還好啦，我用分期付款，每個月繳一點，比較沒壓力。\nA：拍照效果怎麼樣？\nB：超強的，夜景拍起來根本不用修圖，CP值很高。",
    vocab: [
      {
        word: "當機",
        meaning: "電腦或手機突然停止運作、沒有反應。",
        meaningEn: "to crash; to freeze (computer or phone stops responding)",
        examples: ["電腦當機了，剛剛打的報告都沒存。", "手機一直當機，只好拿去維修。"],
      },
      {
        word: "衝",
        meaning: "口語，下定決心馬上去買或去做。",
        meaningEn: "go for it; to make up one's mind and buy or do it right away (colloquial)",
        examples: ["這雙鞋在打折，我決定直接衝了。", "演唱會一開賣，大家都衝去搶票。"],
      },
      {
        word: "分期付款",
        meaning: "把總金額分成好幾次付清。",
        meaningEn: "installment payment; paying the total in several parts",
        examples: ["這台筆電可以用分期付款買，每期只要一千多元。", "很多人買車都會選擇分期付款。"],
      },
      {
        word: "CP值",
        meaning: "性價比，指價格跟品質的比例；CP值高就是便宜又好用。",
        meaningEn: "value for money; cost-performance ratio",
        examples: ["這家餐廳又便宜又好吃，CP值很高。", "買東西不能只看價格，也要看CP值。"],
      },
    ],
  },
  {
    id: "chat-rainy-day",
    category: "生活閒聊（口語）",
    label: "下雨天抱怨",
    labelEn: "Complaining About Rainy Days",
    text:
      "A：外面又在下大雨了，我的鞋子全濕了。\nB：真的假的，你沒帶傘喔？\nA：有啊，可是風太大，傘直接開花了。\nB：好慘喔，我今天也是擠捷運擠到懷疑人生。\nA：這種天氣真的只想在家耍廢。\nB：對啊，週末我們就宅在家追劇好了。",
    vocab: [
      {
        word: "開花",
        meaning: "這裡是口語說法，指雨傘被強風吹到整個翻過來，像花一樣打開。",
        meaningEn: "to blow inside out (an umbrella flipped by strong wind, like a flower opening; colloquial)",
        examples: ["颱風天出門，好幾把傘都被吹到開花。", "風太強了，我的傘一出門就開花。"],
      },
      {
        word: "懷疑人生",
        meaning: "遇到很誇張、很糟的狀況，讓人覺得難以置信（誇張口語用法）。",
        meaningEn: "to question life; to be in disbelief at how bad something is (exaggerated slang)",
        examples: ["考試題目難到讓我懷疑人生。", "連續加班三天，他已經累到懷疑人生。"],
      },
      {
        word: "耍廢",
        meaning: "台灣口語，什麼事都不做、懶懶地放鬆。",
        meaningEn: "to laze around; to do nothing and chill (Taiwanese slang)",
        examples: ["難得放假，我只想在家耍廢。", "他整個週末都在耍廢，連門都沒出。"],
      },
      {
        word: "宅在家",
        meaning: "待在家裡不出門。",
        meaningEn: "to stay home; to stay indoors and not go out",
        examples: ["下雨天大家都比較喜歡宅在家。", "她假日喜歡宅在家看書。"],
      },
    ],
  },
  {
    id: "chat-cold-morning",
    category: "生活閒聊（口語）",
    label: "天冷好睡，起床先發呆",
    labelEn: "Cold Weather, Slow Mornings",
    text:
      "A：最近天氣好冷喔，又一直下雨，晚上躺在床上聽著雨聲，超好睡的。\nB：對啊，這種又濕又冷的天氣最好睡了，早上根本爬不出被窩。\nA：那你起床以後都先做什麼？\nB：我一起床會先發呆，放空一下，再摸一下，然後才去刷牙。\nA：「摸一下」是摸什麼？\nB：就是東摸摸、西摸摸，滑滑手機、看看窗外，拖一點時間啦。\nA：哈哈，我也是！常常一摸就摸了半小時，最後只好用衝的出門。\nB：最慘的是去刷牙的時候，一照鏡子，整張臉都腫起來了，眼睛腫得跟金魚一樣。\nA：真的！我早上也超水腫，常常要過一兩個小時才會消。\nB：所以我現在都把鬧鐘調早十分鐘，一邊賴床，一邊等臉消腫。",
    vocab: [
      {
        word: "被窩",
        meaning: "睡覺時蓋著被子形成的溫暖空間。",
        meaningEn: "the warm space under the covers; bed covers",
        examples: ["冬天早上最難的就是離開被窩。", "他一回家就鑽進被窩裡看手機。"],
      },
      {
        word: "發呆",
        meaning: "眼睛看著前面，腦袋什麼都沒在想，愣愣的樣子。",
        meaningEn: "to stare blankly; to be lost in a daze",
        examples: ["上課的時候，他常常看著窗外發呆。", "她坐在咖啡廳發呆了一整個下午。"],
      },
      {
        word: "放空",
        meaning: "口語，讓腦袋暫時休息、什麼都不想。",
        meaningEn: "to zone out; to clear your mind and think about nothing (colloquial)",
        examples: ["工作太累的時候，我會去海邊放空一下。", "下班後我只想躺在沙發上放空。"],
      },
      {
        word: "摸一下",
        meaning: "口語，指東摸摸、西摸摸，做些不重要的小事拖時間。",
        meaningEn: "to dawdle; to putter around doing little things (colloquial)",
        examples: ["他每天出門前都要摸一下，所以常常遲到。", "我先摸一下，等等再開始寫報告。"],
      },
      {
        word: "水腫",
        meaning: "身體裡的水分排不掉，臉或腳看起來腫腫的。",
        meaningEn: "puffiness; swelling caused by water retention",
        examples: ["前一天晚上吃太鹹，隔天早上臉就會水腫。", "坐飛機坐太久，腳很容易水腫。"],
      },
      {
        word: "消腫",
        meaning: "腫起來的地方慢慢恢復原本的樣子。",
        meaningEn: "to go down (swelling); to reduce puffiness",
        examples: ["用冰湯匙敷眼睛可以幫助消腫。", "扭到腳以後，過了三天才慢慢消腫。"],
      },
      {
        word: "賴床",
        meaning: "醒了以後還躺在床上不想起來。",
        meaningEn: "to linger in bed; to stay in bed after waking up",
        examples: ["假日我都會賴床到中午。", "鬧鐘響了三次，他還在賴床。"],
      },
    ],
  },
  {
    id: "kpop-ticket",
    category: "韓流與 Threads 回文",
    label: "Threads：搶演唱會門票",
    labelEn: "Threads: Scrambling for Concert Tickets",
    text:
      "【貼文】小雨：崩潰！韓團演唱會門票五分鐘就被秒殺，我連排隊頁面都進不去😭\n\n↳ 阿凱：同感，我開了三台電腦還是沒搶到，真的太扯了。\n↳ 小雨：現在網路上有人在賣黃牛票，價格翻了三倍，我寧可不去。\n↳ 美美：千萬不要買黃牛票！聽說主辦單位可能會加場，先等等消息。\n↳ 小雨：真的嗎？那我先把鬧鐘設好，這次一定要搶到本命的場！",
    vocab: [
      {
        word: "秒殺",
        meaning: "東西一開賣，幾秒鐘內就賣完。",
        meaningEn: "sold out in seconds",
        examples: ["限量球鞋一上架就被秒殺。", "這家店的優惠券每次都秒殺。"],
      },
      {
        word: "黃牛票",
        meaning: "有人先大量買票，再用高價轉賣的票。",
        meaningEn: "scalped ticket; a ticket bought in bulk and resold at a high price",
        examples: ["很多國家都立法禁止轉賣黃牛票。", "買黃牛票不但很貴，還可能買到假票。"],
      },
      {
        word: "加場",
        meaning: "因為門票很快賣完，主辦單位增加演出的場次。",
        meaningEn: "extra show; an added performance because tickets sold out fast",
        examples: ["演唱會反應太熱烈，主辦單位宣布加場。", "粉絲都在等歌手宣布加場的消息。"],
      },
      {
        word: "本命",
        meaning: "追星用語，指在一個團體裡最喜歡、最支持的成員（源自日文）。",
        meaningEn: "bias; your favorite member of a group (fandom slang, from Japanese)",
        examples: ["我的本命是團裡的主唱。", "她房間貼滿了本命的海報。"],
      },
    ],
  },
  {
    id: "kpop-drama",
    category: "韓流與 Threads 回文",
    label: "Threads：韓劇追劇心得",
    labelEn: "Threads: Thoughts on a K-Drama",
    text:
      "【貼文】阿凱：昨天熬夜把那部新韓劇追完了，結局太虐了吧，哭到眼睛都腫了。\n\n↳ 小雨：拜託不要爆雷！我才看到第六集。\n↳ 阿凱：好啦好啦，我什麼都沒說。只能說男主角的演技真的很強。\n↳ 美美：我也是被朋友推坑的，本來只想看一集，結果完全停不下來。\n↳ 小雨：韓劇就是這樣，每集最後都停在最關鍵的地方，害我一直按下一集。",
    vocab: [
      {
        word: "熬夜",
        meaning: "晚上很晚都不睡覺。",
        meaningEn: "to stay up late",
        examples: ["他為了準備考試，連續熬夜好幾天。", "熬夜對身體不好，要早點睡。"],
      },
      {
        word: "虐",
        meaning: "追劇用語，形容劇情讓人很心痛、很難過。",
        meaningEn: "heartbreaking; a plot that is painful to watch (drama slang)",
        examples: ["這部電影的結局太虐了，全場都在哭。", "她就是喜歡看很虐的愛情劇。"],
      },
      {
        word: "爆雷",
        meaning: "提前說出電影或劇情的重要內容、結局（也寫作「暴雷」）。",
        meaningEn: "spoiler; to reveal key plot points or the ending (also written 暴雷)",
        examples: ["我還沒看那部電影，你千萬不要爆雷。", "他在網路上爆雷，被很多網友罵。"],
      },
      {
        word: "推坑",
        meaning: "網路用語，熱情推薦別人去喜歡某樣東西，讓對方也「掉進坑裡」著迷。",
        meaningEn: "to get someone hooked; to enthusiastically recommend something so others fall for it too (internet slang)",
        examples: ["她一直推坑我去看那部動畫。", "被同事推坑之後，我也開始玩這款遊戲。"],
      },
    ],
  },
  {
    id: "kpop-learn-korean",
    category: "韓流與 Threads 回文",
    label: "Threads：為了追星學韓文",
    labelEn: "Threads: Learning Korean to Follow Idols",
    text:
      "【貼文】美美：為了看懂偶像的直播，我決定開始學韓文了！有沒有人推薦好用的 App？\n\n↳ 阿凱：我用的那個 App 每天練十分鐘，三個月就看得懂簡單的字幕了。\n↳ 美美：好厲害！你也是為了追星嗎？\n↳ 阿凱：一開始是啦，後來發現學語言很有成就感，就越學越有興趣。\n↳ 小雨：+1，追星真的是學外語最大的動力，我現在看韓國綜藝都不太需要字幕了。",
    vocab: [
      {
        word: "追星",
        meaning: "熱情地支持、關注自己喜歡的明星。",
        meaningEn: "to follow celebrities; to be a fan who passionately supports a star",
        examples: ["她追星追了十年，每場簽名會都會去。", "追星也要量力而為，不要花太多錢。"],
      },
      {
        word: "直播",
        meaning: "在網路上即時播放影片，觀眾可以同時留言互動。",
        meaningEn: "livestream; to broadcast video online in real time while viewers comment",
        examples: ["這位歌手每週五晚上都會開直播跟粉絲聊天。", "很多商家現在都用直播賣東西。"],
      },
      {
        word: "成就感",
        meaning: "完成一件事以後，覺得自己有能力、很滿足的感覺。",
        meaningEn: "sense of achievement",
        examples: ["第一次自己修好電腦，讓我很有成就感。", "看到學生進步，老師最有成就感。"],
      },
      {
        word: "動力",
        meaning: "推動自己去做某件事的力量或原因。",
        meaningEn: "motivation; driving force",
        examples: ["家人的支持是我努力工作的動力。", "最近工作很累，有點失去動力。"],
      },
    ],
  },
  {
    id: "kpop-birthday-cafe",
    category: "韓流與 Threads 回文",
    label: "Threads：偶像生日應援",
    labelEn: "Threads: Idol Birthday Fan Events",
    text:
      "【貼文】小雨：今天去了偶像的生日應援咖啡廳，拿到超可愛的杯套，這趟值得了！📸\n\n↳ 美美：好羨慕！排隊要排很久嗎？\n↳ 小雨：排了快一個小時，不過現場大家都很友善，還互相交換小卡。\n↳ 阿凱：你們粉絲的行動力也太強了吧，佩服佩服。\n↳ 小雨：哈哈，為了本命什麼都可以！下次你也一起來朝聖吧。",
    vocab: [
      {
        word: "應援",
        meaning: "追星用語，指粉絲替偶像加油、支持的各種活動（源自日文、韓文）。",
        meaningEn: "fan support; fan activities to cheer on an idol (fandom term, from Japanese/Korean)",
        examples: ["粉絲們準備了燈牌替偶像應援。", "這次的應援活動吸引了很多粉絲參加。"],
      },
      {
        word: "值得",
        meaning: "付出的時間或金錢有相當的回報。",
        meaningEn: "worth it; the time or money spent pays off",
        examples: ["這本書雖然有點貴，但是很值得買。", "等了兩個小時才吃到，不過真的很值得。"],
      },
      {
        word: "小卡",
        meaning: "追星用語，偶像的小張照片卡，常放在專輯裡，粉絲會收集和交換。",
        meaningEn: "photocard; small idol photo cards, often in albums, that fans collect and trade",
        examples: ["他買了五張專輯，只為了抽到想要的小卡。", "她把收集的小卡整齊地放進卡冊裡。"],
      },
      {
        word: "朝聖",
        meaning: "原指宗教信徒去聖地參拜，現在口語也指特地去有名的地方參觀、打卡。",
        meaningEn: "pilgrimage; (colloquial) to make a special trip to a famous place to visit and check in",
        examples: ["這家拉麵店很有名，很多人專程來朝聖。", "到了東京，我一定要去動畫裡的場景朝聖。"],
      },
    ],
  },
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = { SAMPLES };
}
