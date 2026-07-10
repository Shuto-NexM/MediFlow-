import type { Locale } from "@/lib/i18n/dictionaries";

export function getDailySummary(locale: Locale): string {
  if (locale === "ja") {
    return "火曜日は平均より12%忙しくなっています。無断キャンセルリスクが70%を超える患者が3名います。Dr. Chenの午後は予約で埋まっているため、新規予約は空き枠が4件あるDr. Patelへの振り分けを検討してください。キャンセル待ちの患者2名は本日14:30のキャンセル枠を案内できます。";
  }
  return "Tuesday is running 12% busier than average. Three patients carry no-show risk above 70%. Dr. Chen's afternoon is fully booked — consider routing new bookings to Dr. Patel, who has 4 open slots. Two waitlisted patients can be offered today's 2:30 PM cancellation.";
}

export function getDashboardAiSummary(locale: Locale): string {
  if (locale === "ja") {
    return "火曜日は平均より12%忙しくなっています。無断キャンセルリスクが70%を超える患者が3名います。Dr. Chenの午後は予約で埋まっているため、空き枠が4件あるDr. Patelへの振り分けを検討してください。";
  }
  return "Tuesday is running 12% busier than average. Three patients carry no-show risk above 70%. Dr. Chen's afternoon is fully booked — consider routing new bookings to Dr. Patel, who has 4 open slots.";
}

export function getSuggestedPrompts(locale: Locale): string[] {
  if (locale === "ja") {
    return [
      "本日のキャンセルが予想される患者は？",
      "対応可能な医療スタッフを探して",
      "本日のスケジュールを要約して",
      "フォローアップが必要な患者は？",
      "本日の待ち時間を短縮するには？",
    ];
  }
  return [
    "Who is likely to miss today's appointments?",
    "Find an available provider.",
    "Summarize today's schedule.",
    "Which patients require follow-up?",
    "How can we reduce today's wait time?",
  ];
}

interface CannedResponse {
  match: (prompt: string, locale: Locale) => boolean;
  response: Record<Locale, string>;
}

const cannedResponses: CannedResponse[] = [
  {
    match: (p) => /miss|no-?show|skip|cancel(?!led)|risk|見込|キャンセルが予想|無断|リスク/i.test(p),
    response: {
      en: "Three patients carry elevated no-show risk today: Sofia Marín (72%), Ingrid Solberg (68%), and Ethan Vance (61%). I'd recommend a reminder call 2 hours ahead for each.",
      ja: "本日は3名の患者が無断キャンセルリスクが高い状態です：Sofia Marínさん（72%）、Ingrid Solbergさん（68%）、Ethan Vanceさん（61%）。それぞれ2時間前のリマインダー電話をお勧めします。",
    },
  },
  {
    match: (p) => /available|free|open slot|capacity|who('?s| is) (free|open)|対応可能|空き|空いて/i.test(p),
    response: {
      en: "Dr. Amit Patel has the most availability right now — 4 open slots this afternoon. Dr. Michael Torres also has capacity with 5 open slots today.",
      ja: "現在最も空きがあるのはDr. Amit Patelです — 本日午後に4枠空いています。Dr. Michael Torresも本日5枠の空きがあります。",
    },
  },
  {
    match: (p) => /summar|recap|overview|how('?s| is) today|what('?s| is) (today|the day)|要約|概要|本日の状況/i.test(p),
    response: {
      en: "Today: 34 appointments across 8 providers, 21 already checked in. Dr. Chen is fully booked, Dr. Vasquez is off today. One schedule conflict needs resolving in Room 5 at 3:00 PM.",
      ja: "本日は8名の医療スタッフで34件の予約があり、うち21件が受付済みです。Dr. Chenは予約満了、Dr. Vasquezは本日休暇です。15:00に診察室5でのスケジュール競合が1件、解決が必要です。",
    },
  },
  {
    match: (p) => /follow-?up|overdue|due for|haven'?t (been )?seen|need(s)? to (be seen|come in)|フォローアップ|要フォロー|超過/i.test(p),
    response: {
      en: "6 patients are past their recommended follow-up window, including Henry Walsh (hypertension, 14 weeks overdue) and Nina Kowalski (annual exam, 6 months overdue).",
      ja: "6名の患者が推奨フォローアップ期間を過ぎています。Henry Walshさん（高血圧、14週間超過）、Nina Kowalskiさん（年次健診、6か月超過）などが含まれます。",
    },
  },
  {
    match: (p) => /wait time|waiting|delay|running (behind|late)|reduce.*wait|待ち時間|待ち|遅れ/i.test(p),
    response: {
      en: "Average wait time today is 11 minutes, mostly from Dr. Chen's 10:15 AM block running long. Shifting one New Patient slot to Dr. Patel would smooth the afternoon.",
      ja: "本日の平均待ち時間は11分で、主にDr. Chenの10:15の枠が長引いていることが原因です。初診枠を1件Dr. Patelへ振り分けることで午後の流れが改善します。",
    },
  },
  {
    match: (p) => /conflict|double.?book|overlap|room 5|競合|重複/i.test(p),
    response: {
      en: "One conflict today: Room 5 has two overlapping bookings at 3:00 PM (Dr. Torres and Dr. Suzuki). I'd suggest moving Dr. Suzuki's visit to Room 6, which is free at that time.",
      ja: "本日は診察室5にて15:00に2件の予約が重複しています（Dr. TorresとDr. Suzuki）。その時間帯に空いている診察室6へDr. Suzukiの予約を移すことをお勧めします。",
    },
  },
  {
    match: (p) => /revenue|billing|payment|invoice|収益|請求|支払い/i.test(p),
    response: {
      en: "Today's revenue so far is $8,420 across 34 appointments, in line with this week's daily average. Two invoices from last week are still outstanding.",
      ja: "本日の収益は現時点で34件の予約に対し$8,420で、今週の1日平均と近い水準です。先週分の請求書2件が未払いのままです。",
    },
  },
  {
    match: (p) => /how many patients|patient count|census|患者数|人数/i.test(p),
    response: {
      en: "34 patients are scheduled today across 8 providers, with 21 already checked in and 7 on the waitlist for potential openings.",
      ja: "本日は8名の医療スタッフのもとに34名の患者が予約されており、うち21名が受付済みです。キャンセル待ちには7名います。",
    },
  },
];

const fallbackResponses: Record<Locale, string[]> = {
  en: [
    "I don't have a specific answer for that yet in this demo, but here's a quick read on today: clinic is running slightly busier than usual, capacity is healthy, and the only open item is a Room 5 conflict at 3:00 PM. Try asking about no-show risk, provider availability, wait times, or follow-ups.",
    "That's outside what this demo can answer directly. Based on today's schedule, though: 34 appointments across 8 providers, 21 checked in, and capacity looks healthy overall. Ask me about a specific patient, provider, or time slot for more.",
  ],
  ja: [
    "その質問にはこのデモではまだ具体的にお答えできませんが、本日の概況をお伝えします：クリニックはやや通常より忙しいものの、キャパシティは健全で、未対応の項目は15:00の診察室5での競合のみです。無断キャンセルリスク、医療スタッフの空き状況、待ち時間、フォローアップについてお尋ねください。",
    "その内容にはこのデモでは直接お答えできません。ただ、本日は8名の医療スタッフで34件の予約があり、21件が受付済みで、キャパシティは全体的に健全です。特定の患者・医療スタッフ・時間枠について詳しく知りたい場合はお尋ねください。",
  ],
};

export function getAiResponse(prompt: string, locale: Locale): string {
  const hit = cannedResponses.find((c) => c.match(prompt, locale));
  if (hit) return hit.response[locale];
  const options = fallbackResponses[locale];
  const idx = prompt.trim().length % options.length;
  return options[idx];
}

export interface AiFeature {
  title: string;
  desc: string;
  sample: string;
}

export interface AiFeatureCategory {
  name: string;
  features: AiFeature[];
}

export function getAiFeatureCategories(locale: Locale): AiFeatureCategory[] {
  if (locale === "ja") {
    return [
      {
        name: "スケジューリング・インテリジェンス",
        features: [
          { title: "予約提案", desc: "患者の履歴と緊急度に基づき、最適な医療スタッフと時間枠を提案します。", sample: "「Dr. Patel、木曜10:30を推奨 — 患者の循環器科フォローアップの希望時間帯と一致」" },
          { title: "キャンセル待ち最適化", desc: "キャンセル待ちの患者を新しい空き枠に自動マッチングします。", sample: "「本日14:30のキャンセルに対し、キャンセル待ちから2件の一致が見つかりました」" },
          { title: "スケジューリング提案", desc: "稼働率の低い時間帯を検出し、キャパシティ追加を提案します。", sample: "「水曜15〜17時は3名の医療スタッフで一貫して予約が少ない状態です」" },
          { title: "リソース最適化", desc: "診察室・機器の使用状況を1日を通じてバランス調整します。", sample: "「診察室4は午後の40%が空いています — 再割り当てをご検討ください」" },
        ],
      },
      {
        name: "患者インサイト",
        features: [
          { title: "無断キャンセルリスク予測", desc: "今後の予約について無断キャンセルの可能性をスコア化します。", sample: "「今週は3名の患者がリスク70%超 — リマインダー電話を推奨」" },
          { title: "問診サマリー", desc: "新患の問診票を臨床的な要点に要約します。", sample: "「新患は間欠的な片頭痛を訴え、画像診断歴なし」" },
          { title: "フォローアップ提案", desc: "ケアプランに基づきフォローアップが必要な患者を特定します。", sample: "「6名の患者が推奨90日フォローアップ期間を超過しています」" },
        ],
      },
      {
        name: "オペレーション",
        features: [
          { title: "予約自動分類", desc: "新規予約を診察種別と緊急度で自動的にタグ付けします。", sample: "「オンライン予約を『フォローアップ・低緊急度』に自動分類しました」" },
          { title: "運用インサイト", desc: "予約・人員配置・キャパシティにわたるパターンを可視化します。", sample: "「同週内リマインダーを送信した日は無断キャンセル率が4ポイント低下」" },
        ],
      },
    ];
  }
  return [
    {
      name: "Scheduling Intelligence",
      features: [
        { title: "Appointment Recommendation", desc: "Suggests the best provider and time slot based on patient history and urgency.", sample: '"Recommend Dr. Patel, Thu 10:30 AM — matches patient\'s cardiology follow-up window."' },
        { title: "Waitlist Optimization", desc: "Matches waitlisted patients to new openings automatically.", sample: '"2 waitlist matches found for today\'s 2:30 PM cancellation."' },
        { title: "Scheduling Suggestions", desc: "Flags underused hours and recommends where to add capacity.", sample: '"Wednesday 3–5 PM is consistently under-booked across 3 providers."' },
        { title: "Resource Optimization", desc: "Balances room and equipment usage across the day.", sample: '"Room 4 sits idle 40% of the afternoon — consider reassigning."' },
      ],
    },
    {
      name: "Patient Insights",
      features: [
        { title: "No-show Risk Prediction", desc: "Scores upcoming appointments by likelihood of no-show.", sample: '"3 patients this week score above 70% no-show risk — recommend reminder calls."' },
        { title: "Intake Summary", desc: "Condenses new-patient intake forms into a quick clinical brief.", sample: '"New patient reports intermittent migraines, no prior imaging on file."' },
        { title: "Follow-up Recommendation", desc: "Identifies patients due for a follow-up based on care plans.", sample: '"6 patients are past their recommended 90-day follow-up window."' },
      ],
    },
    {
      name: "Operations",
      features: [
        { title: "Appointment Categorization", desc: "Auto-tags incoming bookings by visit type and urgency.", sample: '"Online booking auto-categorized as Follow-up, Low urgency."' },
        { title: "Operational Insights", desc: "Surfaces patterns across appointments, staffing, and capacity.", sample: '"No-show rate drops 4pt on days with same-week reminders sent."' },
      ],
    },
  ];
}
