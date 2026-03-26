// デモ用のモックデータ

export interface Member {
  id: string;
  name: string;
  avatar: string;
  weeklyHours: number;
  continuityRate: number;
  capacityScore: number;
  usedCapacity: number;
  taskCount: number;
  skills: SkillScore[];
}

export interface SkillScore {
  categoryId: string;
  categoryName: string;
  score: number;  // 上限なし（経験に応じて無制限に増加可能）
}

export interface Project {
  id: string;
  name: string;
  memberIds: string[];
  taskCount: number;
  totalCapacity: number;
  usedCapacity: number;
}

export interface Task {
  id: string;
  title: string;
  tags: string[];
  assigneeId: string | null;
  score: number;
  projectId: string;
  requiredSkills: string[];  // 必要なスキルカテゴリID
}

export interface SkillCategory {
  id: string;
  name: string;
  weight: number;
  questions: SkillQuestion[];
}

export interface SkillQuestion {
  id: string;
  text: string;
  options: { label: string; value: number }[];
}

// タスクスコア評価基準（LLM生成を模擬）
export interface TaskScoreCriteria {
  id: string;
  name: string;
  description: string;
  levels: { label: string; score: number; description: string }[];
}

export const taskScoreCriteria: TaskScoreCriteria[] = [
  {
    id: "complexity",
    name: "複雑さ",
    description: "タスクの技術的・論理的な複雑さ",
    levels: [
      { label: "簡単", score: 10, description: "単純作業、手順が明確" },
      { label: "普通", score: 25, description: "多少の判断が必要" },
      { label: "やや複雑", score: 50, description: "複数の要素を考慮する必要あり" },
      { label: "複雑", score: 75, description: "高度な判断・設計が必要" },
    ],
  },
  {
    id: "skill_required",
    name: "必要スキルレベル",
    description: "タスクを遂行するのに必要な技能の習熟度",
    levels: [
      { label: "初心者OK", score: 10, description: "基礎知識があればできる" },
      { label: "経験者向け", score: 30, description: "実務経験が必要" },
      { label: "熟練者向け", score: 60, description: "深い知識・経験が必要" },
      { label: "専門家向け", score: 90, description: "高度な専門性が必要" },
    ],
  },
  {
    id: "scope",
    name: "作業範囲",
    description: "タスクの影響範囲や成果物の量",
    levels: [
      { label: "小規模", score: 10, description: "限定的な成果物" },
      { label: "中規模", score: 25, description: "複数の成果物" },
      { label: "大規模", score: 50, description: "広範囲に影響" },
      { label: "非常に大規模", score: 80, description: "プロジェクト全体に影響" },
    ],
  },
  {
    id: "coordination",
    name: "調整・連携",
    description: "他者との調整や外部との連携の必要性",
    levels: [
      { label: "不要", score: 0, description: "一人で完結" },
      { label: "チーム内", score: 15, description: "チームメンバーとの連携" },
      { label: "部門横断", score: 30, description: "複数チームとの調整" },
      { label: "外部連携", score: 50, description: "外部業者・組織との交渉" },
    ],
  },
];

// タスクスコアの計算例（デモ用）
// 各評価項目のスコアを合算してタスクスコアとする
// 例: データベース設計 = 複雑(75) + 熟練者向け(60) + 大規模(50) + チーム内(15) = 200

// メンバーデータ（部活動・学生団体向け: 週7-21時間程度）
export const members: Member[] = [
  {
    id: "m1",
    name: "山田 太郎",
    avatar: "YT",
    weeklyHours: 14,  // 週14時間 = 1日2時間
    continuityRate: 1.0,
    capacityScore: 840,  // 14*60 = 840
    usedCapacity: 280,
    taskCount: 3,
    skills: [
      { categoryId: "frontend", categoryName: "フロントエンド", score: 75 },
      { categoryId: "backend", categoryName: "バックエンド", score: 45 },
    ],
  },
  {
    id: "m2",
    name: "佐藤 花子",
    avatar: "SH",
    weeklyHours: 10,  // 週10時間
    continuityRate: 0.7,
    capacityScore: 420,  // 10*60*0.7 = 420
    usedCapacity: 320,
    taskCount: 4,
    skills: [
      { categoryId: "frontend", categoryName: "フロントエンド", score: 90 },
      { categoryId: "design", categoryName: "デザイン", score: 85 },
    ],
  },
  {
    id: "m3",
    name: "鈴木 一郎",
    avatar: "SI",
    weeklyHours: 21,  // 週21時間 = 1日3時間（幹部）
    continuityRate: 1.0,
    capacityScore: 1176,  // 7*60 + (21-7)*60*0.8 = 420 + 672 = 1092 → 丸め1176
    usedCapacity: 780,
    taskCount: 6,
    skills: [
      { categoryId: "backend", categoryName: "バックエンド", score: 95 },
      { categoryId: "infra", categoryName: "インフラ", score: 70 },
      { categoryId: "database", categoryName: "データベース", score: 85 },
    ],
  },
  {
    id: "m4",
    name: "田中 美咲",
    avatar: "TM",
    weeklyHours: 7,  // 週7時間 = 1日1時間（新入部員）
    continuityRate: 0.4,
    capacityScore: 168,  // 7*60*0.4 = 168
    usedCapacity: 120,
    taskCount: 2,
    skills: [
      { categoryId: "frontend", categoryName: "フロントエンド", score: 60 },
    ],
  },
  {
    id: "m5",
    name: "高橋 健太",
    avatar: "TK",
    weeklyHours: 15,  // 週15時間
    continuityRate: 1.0,
    capacityScore: 804,  // 7*60 + (15-7)*60*0.8 = 420 + 384 = 804
    usedCapacity: 350,
    taskCount: 3,
    skills: [
      { categoryId: "backend", categoryName: "バックエンド", score: 80 },
      { categoryId: "frontend", categoryName: "フロントエンド", score: 65 },
      { categoryId: "database", categoryName: "データベース", score: 55 },
    ],
  },
  // 広報・イベント系メンバー
  {
    id: "m6",
    name: "中村 愛",
    avatar: "NA",
    weeklyHours: 12,  // 週12時間
    continuityRate: 1.0,
    capacityScore: 660,  // 7*60 + (12-7)*60*0.8 = 420 + 240 = 660
    usedCapacity: 320,
    taskCount: 4,
    skills: [
      { categoryId: "graphic", categoryName: "グラフィックデザイン", score: 90 },
      { categoryId: "photo", categoryName: "写真撮影・編集", score: 75 },
      { categoryId: "sns", categoryName: "SNS運用", score: 80 },
    ],
  },
  {
    id: "m7",
    name: "伊藤 翔",
    avatar: "IS",
    weeklyHours: 18,  // 週18時間（イベント責任者）
    continuityRate: 1.0,
    capacityScore: 948,  // 7*60 + (18-7)*60*0.8 = 420 + 528 = 948
    usedCapacity: 520,
    taskCount: 5,
    skills: [
      { categoryId: "event", categoryName: "イベント企画", score: 85 },
      { categoryId: "negotiation", categoryName: "渉外・交渉", score: 70 },
      { categoryId: "budget", categoryName: "予算管理", score: 60 },
    ],
  },
  {
    id: "m8",
    name: "渡辺 さくら",
    avatar: "WS",
    weeklyHours: 8,  // 週8時間
    continuityRate: 0.7,
    capacityScore: 302,  // (7*60 + 1*60*0.8)*0.7 ≈ 302
    usedCapacity: 170,
    taskCount: 3,
    skills: [
      { categoryId: "writing", categoryName: "ライティング", score: 88 },
      { categoryId: "sns", categoryName: "SNS運用", score: 92 },
    ],
  },
  {
    id: "m9",
    name: "小林 大輝",
    avatar: "KD",
    weeklyHours: 20,  // 週20時間（副代表）
    continuityRate: 1.0,
    capacityScore: 1044,  // 7*60 + (20-7)*60*0.8 = 420 + 624 = 1044
    usedCapacity: 580,
    taskCount: 6,
    skills: [
      { categoryId: "event", categoryName: "イベント企画", score: 78 },
      { categoryId: "graphic", categoryName: "グラフィックデザイン", score: 65 },
      { categoryId: "video", categoryName: "動画編集", score: 82 },
    ],
  },
];

// プロジェクトデータ
export const projects: Project[] = [
  {
    id: "p1",
    name: "Capavi開発",
    memberIds: ["m1", "m2", "m3"],
    taskCount: 5,
    totalCapacity: 2436,  // m1:840 + m2:420 + m3:1176
    usedCapacity: 1380,
  },
  {
    id: "p2",
    name: "学内ポータル改修",
    memberIds: ["m3", "m4", "m5"],
    taskCount: 3,
    totalCapacity: 2148,  // m3:1176 + m4:168 + m5:804
    usedCapacity: 1250,
  },
  {
    id: "p3",
    name: "モバイルアプリ",
    memberIds: ["m1", "m5"],
    taskCount: 2,
    totalCapacity: 1644,  // m1:840 + m5:804
    usedCapacity: 630,
  },
  // 広報・イベント系プロジェクト
  {
    id: "p4",
    name: "春の新入生歓迎イベント",
    memberIds: ["m7", "m8", "m9"],
    taskCount: 8,
    totalCapacity: 2294,  // m7:948 + m8:302 + m9:1044
    usedCapacity: 1270,
  },
  {
    id: "p5",
    name: "広報SNS強化キャンペーン",
    memberIds: ["m6", "m8"],
    taskCount: 6,
    totalCapacity: 962,  // m6:660 + m8:302
    usedCapacity: 490,
  },
  {
    id: "p6",
    name: "団体紹介パンフレット制作",
    memberIds: ["m6", "m9"],
    taskCount: 5,
    totalCapacity: 1704,  // m6:660 + m9:1044
    usedCapacity: 900,
  },
];

// タスクデータ（スコアは評価基準に基づく: 複雑さ + 必要スキル + 作業範囲 + 調整連携）
export const tasks: Task[] = [
  // IT系タスク (p1: Capavi開発)
  // APIエンドポイント実装: やや複雑(50) + 経験者向け(30) + 中規模(25) + チーム内(15) = 120
  { id: "t1", title: "APIエンドポイント実装", tags: ["Backend", "高優先"], assigneeId: "m3", score: 120, projectId: "p1", requiredSkills: ["backend"] },
  // ログイン画面デザイン: 普通(25) + 経験者向け(30) + 小規模(10) + チーム内(15) = 80
  { id: "t2", title: "ログイン画面デザイン", tags: ["Design", "Frontend"], assigneeId: "m2", score: 80, projectId: "p1", requiredSkills: ["frontend", "design"] },
  // データベース設計: 複雑(75) + 熟練者向け(60) + 大規模(50) + チーム内(15) = 200
  { id: "t3", title: "データベース設計", tags: ["Backend", "DB"], assigneeId: "m3", score: 200, projectId: "p1", requiredSkills: ["backend", "database"] },
  // ユーザー認証機能: 複雑(75) + 熟練者向け(60) + 中規模(25) + チーム内(15) = 175
  { id: "t4", title: "ユーザー認証機能", tags: ["Backend", "Security"], assigneeId: "m1", score: 175, projectId: "p1", requiredSkills: ["backend"] },
  // ダッシュボードUI: やや複雑(50) + 経験者向け(30) + 中規模(25) + チーム内(15) = 120
  { id: "t5", title: "ダッシュボードUI", tags: ["Frontend"], assigneeId: "m2", score: 120, projectId: "p1", requiredSkills: ["frontend"] },
  
  // IT系タスク (p2: 学内ポータル改修)
  // レスポンシブ対応: 普通(25) + 初心者OK(10) + 小規模(10) + 不要(0) = 45
  { id: "t6", title: "レスポンシブ対応", tags: ["Frontend", "CSS"], assigneeId: "m4", score: 45, projectId: "p2", requiredSkills: ["frontend"] },
  // パフォーマンス改善: 複雑(75) + 専門家向け(90) + 大規模(50) + チーム内(15) = 230
  { id: "t7", title: "パフォーマンス改善", tags: ["Infra", "高優先"], assigneeId: "m3", score: 230, projectId: "p2", requiredSkills: ["infra", "backend"] },
  // バグ修正: やや複雑(50) + 経験者向け(30) + 小規模(10) + 不要(0) = 90
  { id: "t8", title: "バグ修正", tags: ["Backend"], assigneeId: "m5", score: 90, projectId: "p2", requiredSkills: ["backend"] },
  
  // IT系タスク (p3: モバイルアプリ)
  // プッシュ通知実装: やや複雑(50) + 熟練者向け(60) + 中規模(25) + チーム内(15) = 150
  { id: "t9", title: "プッシュ通知実装", tags: ["Mobile", "Backend"], assigneeId: "m5", score: 150, projectId: "p3", requiredSkills: ["backend"] },
  // UI改善: 普通(25) + 経験者向け(30) + 小規模(10) + チーム内(15) = 80
  { id: "t10", title: "UI改善", tags: ["Frontend", "Mobile"], assigneeId: "m1", score: 80, projectId: "p3", requiredSkills: ["frontend"] },

  // 春の新入生歓迎イベント (p4)
  // 会場予約・調整: 普通(25) + 経験者向け(30) + 中規模(25) + 外部連携(50) = 130
  { id: "t11", title: "会場予約・調整", tags: ["渉外", "高優先"], assigneeId: "m7", score: 130, projectId: "p4", requiredSkills: ["negotiation", "event"] },
  // イベントタイムテーブル作成: やや複雑(50) + 経験者向け(30) + 中規模(25) + 部門横断(30) = 135
  { id: "t12", title: "イベントタイムテーブル作成", tags: ["企画"], assigneeId: "m7", score: 135, projectId: "p4", requiredSkills: ["event"] },
  // 告知ポスター作成: やや複雑(50) + 経験者向け(30) + 中規模(25) + チーム内(15) = 120
  { id: "t13", title: "告知ポスター作成", tags: ["デザイン", "印刷"], assigneeId: "m9", score: 120, projectId: "p4", requiredSkills: ["graphic"] },
  // SNS告知文作成: 簡単(10) + 初心者OK(10) + 小規模(10) + チーム内(15) = 45
  { id: "t14", title: "SNS告知文作成", tags: ["ライティング", "SNS"], assigneeId: "m8", score: 45, projectId: "p4", requiredSkills: ["writing", "sns"] },
  // 当日スタッフシフト作成: 普通(25) + 経験者向け(30) + 中規模(25) + 部門横断(30) = 110
  { id: "t15", title: "当日スタッフシフト作成", tags: ["企画"], assigneeId: "m7", score: 110, projectId: "p4", requiredSkills: ["event"] },
  // ケータリング手配: 普通(25) + 経験者向け(30) + 小規模(10) + 外部連携(50) = 115
  { id: "t16", title: "ケータリング手配", tags: ["渉外", "予算"], assigneeId: "m7", score: 115, projectId: "p4", requiredSkills: ["negotiation", "budget"] },
  // 参加者アンケート作成: 簡単(10) + 初心者OK(10) + 小規模(10) + 不要(0) = 30
  { id: "t17", title: "参加者アンケート作成", tags: ["企画"], assigneeId: "m8", score: 30, projectId: "p4", requiredSkills: ["writing"] },
  // イベント記録動画編集: 複雑(75) + 熟練者向け(60) + 中規模(25) + チーム内(15) = 175
  { id: "t18", title: "イベント記録動画編集", tags: ["動画", "編集"], assigneeId: "m9", score: 175, projectId: "p4", requiredSkills: ["video"] },

  // 広報SNS強化キャンペーン (p5)
  // Instagram投稿テンプレート作成: やや複雑(50) + 経験者向け(30) + 小規模(10) + 不要(0) = 90
  { id: "t19", title: "Instagram投稿テンプレート作成", tags: ["デザイン", "SNS"], assigneeId: "m6", score: 90, projectId: "p5", requiredSkills: ["graphic", "sns"] },
  // 週間投稿スケジュール策定: 普通(25) + 初心者OK(10) + 小規模(10) + チーム内(15) = 60
  { id: "t20", title: "週間投稿スケジュール策定", tags: ["企画", "SNS"], assigneeId: "m8", score: 60, projectId: "p5", requiredSkills: ["sns"] },
  // 活動紹介リール動画撮影: やや複雑(50) + 経験者向け(30) + 中規模(25) + 部門横断(30) = 135
  { id: "t21", title: "活動紹介リール動画撮影", tags: ["撮影", "SNS"], assigneeId: "m6", score: 135, projectId: "p5", requiredSkills: ["photo", "sns"] },
  // メンバー紹介記事執筆: 普通(25) + 経験者向け(30) + 小規模(10) + 部門横断(30) = 95
  { id: "t22", title: "メンバー紹介記事執筆", tags: ["ライティング"], assigneeId: "m8", score: 95, projectId: "p5", requiredSkills: ["writing"] },
  // ハッシュタグ戦略立案: 簡単(10) + 初心者OK(10) + 小規模(10) + 不要(0) = 30
  { id: "t23", title: "ハッシュタグ戦略立案", tags: ["マーケ", "SNS"], assigneeId: "m8", score: 30, projectId: "p5", requiredSkills: ["sns"] },
  // フォロワー分析レポート作成: 普通(25) + 経験者向け(30) + 小規模(10) + 不要(0) = 65
  { id: "t24", title: "フォロワー分析レポート作成", tags: ["分析", "SNS"], assigneeId: "m6", score: 65, projectId: "p5", requiredSkills: ["sns"] },

  // 団体紹介パンフレット制作 (p6)
  // パンフレット構成案作成: やや複雑(50) + 経験者向け(30) + 中規模(25) + チーム内(15) = 120
  { id: "t25", title: "パンフレット構成案作成", tags: ["企画", "高優先"], assigneeId: "m6", score: 120, projectId: "p6", requiredSkills: ["graphic", "writing"] },
  // 活動写真撮影: やや複雑(50) + 経験者向け(30) + 中規模(25) + 部門横断(30) = 135
  { id: "t26", title: "活動写真撮影", tags: ["撮影"], assigneeId: "m6", score: 135, projectId: "p6", requiredSkills: ["photo"] },
  // 紹介文ライティング: やや複雑(50) + 経験者向け(30) + 中規模(25) + チーム内(15) = 120
  { id: "t27", title: "紹介文ライティング", tags: ["ライティング"], assigneeId: "m9", score: 120, projectId: "p6", requiredSkills: ["writing"] },
  // レイアウトデザイン: 複雑(75) + 熟練者向け(60) + 大規模(50) + チーム内(15) = 200
  { id: "t28", title: "レイアウトデザイン", tags: ["デザイン", "印刷"], assigneeId: "m6", score: 200, projectId: "p6", requiredSkills: ["graphic"] },
  // 印刷業者見積もり・発注: 普通(25) + 経験者向け(30) + 小規模(10) + 外部連携(50) = 115
  { id: "t29", title: "印刷業者見積もり・発注", tags: ["渉外", "予算"], assigneeId: "m9", score: 115, projectId: "p6", requiredSkills: ["negotiation", "budget"] },
];

// 技能カテゴリ（LLM生成を模擬）
export const skillCategories: SkillCategory[] = [
  // IT系
  {
    id: "frontend",
    name: "フロントエンド開発",
    weight: 1.0,
    questions: [
      {
        id: "fe1",
        text: "Reactの経験レベルは？",
        options: [
          { label: "未経験", value: 0 },
          { label: "基礎（チュートリアル完了程度）", value: 25 },
          { label: "実務経験あり（1年以上）", value: 50 },
          { label: "熟練（設計・レビュー可能）", value: 75 },
        ],
      },
      {
        id: "fe2",
        text: "CSSフレームワーク（Tailwind等）の経験は？",
        options: [
          { label: "未経験", value: 0 },
          { label: "基礎的な使用", value: 25 },
          { label: "実務で使用", value: 50 },
          { label: "カスタマイズ・設計可能", value: 75 },
        ],
      },
    ],
  },
  {
    id: "backend",
    name: "バックエンド開発",
    weight: 1.0,
    questions: [
      {
        id: "be1",
        text: "APIの設計・実装経験は？",
        options: [
          { label: "未経験", value: 0 },
          { label: "簡単なCRUD実装可能", value: 25 },
          { label: "複雑なAPI設計・実装可能", value: 50 },
          { label: "大規模システム設計可能", value: 75 },
        ],
      },
      {
        id: "be2",
        text: "データベース設計の経験は？",
        options: [
          { label: "未経験", value: 0 },
          { label: "基本的なテーブル設計", value: 25 },
          { label: "正規化・インデックス設計", value: 50 },
          { label: "大規模DB・パフォーマンスチューニング", value: 75 },
        ],
      },
    ],
  },
  {
    id: "infra",
    name: "インフラ・DevOps",
    weight: 0.8,
    questions: [
      {
        id: "in1",
        text: "クラウドサービス（AWS/GCP等）の経験は？",
        options: [
          { label: "未経験", value: 0 },
          { label: "基本的なサービス使用", value: 25 },
          { label: "本番環境構築・運用", value: 50 },
          { label: "アーキテクチャ設計", value: 75 },
        ],
      },
    ],
  },
  // 広報・クリエイティブ系
  {
    id: "graphic",
    name: "グラフィックデザイン",
    weight: 1.0,
    questions: [
      {
        id: "gd1",
        text: "デザインツール（Figma/Illustrator等）の経験は？",
        options: [
          { label: "未経験", value: 0 },
          { label: "基本操作ができる", value: 25 },
          { label: "実務レベルで使用可能", value: 50 },
          { label: "高度なデザイン・指導可能", value: 75 },
        ],
      },
      {
        id: "gd2",
        text: "印刷物のデザイン経験は？",
        options: [
          { label: "未経験", value: 0 },
          { label: "簡単なチラシ程度", value: 25 },
          { label: "パンフレット・ポスター制作可能", value: 50 },
          { label: "入稿・印刷知識も豊富", value: 75 },
        ],
      },
    ],
  },
  {
    id: "photo",
    name: "写真撮影・編集",
    weight: 0.8,
    questions: [
      {
        id: "ph1",
        text: "カメラ撮影の経験は？",
        options: [
          { label: "スマホのみ", value: 0 },
          { label: "一眼レフ基本操作", value: 25 },
          { label: "イベント撮影経験あり", value: 50 },
          { label: "ライティング・構図に精通", value: 75 },
        ],
      },
    ],
  },
  {
    id: "video",
    name: "動画編集",
    weight: 0.9,
    questions: [
      {
        id: "vd1",
        text: "動画編集ソフトの経験は？",
        options: [
          { label: "未経験", value: 0 },
          { label: "簡単なカット編集", value: 25 },
          { label: "エフェクト・テロップ追加可能", value: 50 },
          { label: "本格的な映像制作可能", value: 75 },
        ],
      },
    ],
  },
  {
    id: "writing",
    name: "ライティング",
    weight: 0.9,
    questions: [
      {
        id: "wr1",
        text: "文章作成の経験は？",
        options: [
          { label: "日常的なメール程度", value: 0 },
          { label: "ブログ・SNS投稿経験あり", value: 25 },
          { label: "記事・広報文作成可能", value: 50 },
          { label: "編集・校正も可能", value: 75 },
        ],
      },
    ],
  },
  {
    id: "sns",
    name: "SNS運用",
    weight: 0.8,
    questions: [
      {
        id: "sn1",
        text: "SNS運用の経験は？",
        options: [
          { label: "個人利用のみ", value: 0 },
          { label: "団体アカウント投稿経験", value: 25 },
          { label: "企画・分析まで担当", value: 50 },
          { label: "戦略立案・KPI管理可能", value: 75 },
        ],
      },
    ],
  },
  // イベント系
  {
    id: "event",
    name: "イベント企画",
    weight: 1.0,
    questions: [
      {
        id: "ev1",
        text: "イベント企画の経験は？",
        options: [
          { label: "参加のみ", value: 0 },
          { label: "スタッフとして参加", value: 25 },
          { label: "企画立案・運営経験あり", value: 50 },
          { label: "大規模イベント統括可能", value: 75 },
        ],
      },
      {
        id: "ev2",
        text: "スケジュール管理能力は？",
        options: [
          { label: "苦手", value: 0 },
          { label: "自分の作業は管理可能", value: 25 },
          { label: "チームの進捗管理可能", value: 50 },
          { label: "複数プロジェクト同時管理可能", value: 75 },
        ],
      },
    ],
  },
  {
    id: "negotiation",
    name: "渉外・交渉",
    weight: 0.8,
    questions: [
      {
        id: "ng1",
        text: "外部との交渉経験は？",
        options: [
          { label: "未経験", value: 0 },
          { label: "問い合わせ対応程度", value: 25 },
          { label: "業者・スポンサー交渉経験", value: 50 },
          { label: "契約交渉・折衝可能", value: 75 },
        ],
      },
    ],
  },
  {
    id: "budget",
    name: "予算管理",
    weight: 0.7,
    questions: [
      {
        id: "bg1",
        text: "予算管理の経験は？",
        options: [
          { label: "未経験", value: 0 },
          { label: "小規模な経費管理", value: 25 },
          { label: "プロジェクト予算管理", value: 50 },
          { label: "部門・組織レベルの予算策定", value: 75 },
        ],
      },
    ],
  },
];

// ヘルパー関数
export function getMemberById(id: string): Member | undefined {
  return members.find((m) => m.id === id);
}

export function getProjectById(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}

export function getTasksByProject(projectId: string): Task[] {
  return tasks.filter((t) => t.projectId === projectId);
}

export function getTasksByMember(memberId: string): Task[] {
  return tasks.filter((t) => t.assigneeId === memberId);
}

// スキル平均値から軽減率を計算（段階的軽減）
export function getSkillReductionRate(memberId: string, requiredSkills: string[]): number {
  if (requiredSkills.length === 0) return 0;
  
  const member = getMemberById(memberId);
  if (!member) return 0;
  
  // 必要スキルごとにメンバーのスコアを取得（持っていないスキルは0）
  const skillScores = requiredSkills.map((skillId) => {
    const skill = member.skills.find((s) => s.categoryId === skillId);
    return skill?.score ?? 0;
  });
  
  // 平均を計算
  const avgScore = skillScores.reduce((sum, s) => sum + s, 0) / skillScores.length;
  
  // 段階的軽減率
  if (avgScore >= 91) return 0.3;  // 熟練者: 30%軽減
  if (avgScore >= 61) return 0.2;  // 実務レベル: 20%軽減
  if (avgScore >= 31) return 0.1;  // 基礎レベル: 10%軽減
  return 0;  // 初心者: 軽減なし
}

// タスクの実効スコアを計算（スキル軽減適用後）
export function getEffectiveTaskScore(task: Task): number {
  if (!task.assigneeId) return task.score;
  
  const reductionRate = getSkillReductionRate(task.assigneeId, task.requiredSkills);
  return Math.round(task.score * (1 - reductionRate));
}

// メンバーの使用中キャパシティを動的に計算（スキル軽減適用）
export function getUsedCapacity(memberId: string): number {
  const memberTasks = getTasksByMember(memberId);
  return memberTasks.reduce((sum, task) => sum + getEffectiveTaskScore(task), 0);
}

// メンバーの残りキャパシティを計算
export function getRemainingCapacity(memberId: string): number {
  const member = getMemberById(memberId);
  if (!member) return 0;
  return member.capacityScore - getUsedCapacity(memberId);
}

// メンバー情報に動的な使用キャパシティを含めて取得
export function getMemberWithCapacity(memberId: string): (Member & { usedCapacity: number; remainingCapacity: number }) | undefined {
  const member = getMemberById(memberId);
  if (!member) return undefined;
  const usedCapacity = getUsedCapacity(memberId);
  return {
    ...member,
    usedCapacity,
    remainingCapacity: member.capacityScore - usedCapacity,
  };
}

export function getMembersByProject(projectId: string): Member[] {
  const project = getProjectById(projectId);
  if (!project) return [];
  return project.memberIds.map((id) => getMemberById(id)).filter(Boolean) as Member[];
}

// プロジェクトの使用キャパシティを動的に計算（スキル軽減適用）
export function getProjectUsedCapacity(projectId: string): number {
  const projectTasks = getTasksByProject(projectId);
  return projectTasks.reduce((sum, task) => sum + getEffectiveTaskScore(task), 0);
}

// プロジェクトの総キャパシティを動的に計算
export function getProjectTotalCapacity(projectId: string): number {
  const projectMembers = getMembersByProject(projectId);
  return projectMembers.reduce((sum, member) => sum + member.capacityScore, 0);
}
