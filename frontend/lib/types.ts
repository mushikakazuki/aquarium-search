export type Tag = { id: string; name: string };

export type Show = {
  id: string;
  name: string;
  start_time: string;
  duration_minutes: number | null;
  location: string | null;
};

export type Review = {
  id: string;
  rating: number;
  comment: string | null;
  created_at: string;
  user: { id: string; name: string };
};

export type Aquarium = {
  id: string;
  name: string;
  prefecture: string;
  city: string | null;
  address: string | null;
  description: string | null;
  opening_hours: string | null;
  admission_fee_adult: number | null;
  admission_fee_child: number | null;
  annual_pass_fee: number | null;
  official_url: string | null;
  image_url: string | null;
  access_info: string | null;
  is_jaza_member: boolean;
  annual_visitors: number | null;
  water_volume: number | null;
  stay_minutes: number | null;
  indoor_rate: number | null;
  average_rating: number | null;
  review_count: number | null;
  tags: Tag[];
  shows: Show[];
  reviews: Review[];
};

export type User = {
  id: string;
  name: string;
  email: string;
  is_admin: boolean;
  favorites?: { id: string; type: string; aquarium: Aquarium }[];
};

export type CorrectionRequest = {
  id: string;
  field_name: string;
  content: string;
  status: string;
  admin_note: string | null;
  created_at: string;
  user: { id: string; name: string };
  aquarium: { id: string; name: string };
};

export const PREFECTURES = [
  '北海道', '青森県', '岩手県', '宮城県', '秋田県', '山形県', '福島県',
  '茨城県', '栃木県', '群馬県', '埼玉県', '千葉県', '東京都', '神奈川県',
  '新潟県', '富山県', '石川県', '福井県', '山梨県', '長野県', '岐阜県',
  '静岡県', '愛知県', '三重県', '滋賀県', '京都府', '大阪府', '兵庫県',
  '奈良県', '和歌山県', '鳥取県', '島根県', '岡山県', '広島県', '山口県',
  '徳島県', '香川県', '愛媛県', '高知県', '福岡県', '佐賀県', '長崎県',
  '熊本県', '大分県', '宮崎県', '鹿児島県', '沖縄県',
];
