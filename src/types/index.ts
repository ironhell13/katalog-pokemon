export interface PokemonCard {
  id: number;
  name: string;
  image_url: string;
  price: number;
  description?: string;
  set_name?: string;
  rarity?: string;
  created_at: string;
  updated_at?: string;
}

export interface CartItem {
  card: PokemonCard;
  quantity: number;
}

export interface ScrydexCard {
  id: string;
  name: string;
  prices?: {
    usd?: number | string;
    usd_foil?: number | string;
    eur?: number | string;
  eur_foil?: number | string;
  [key: string]: number | string | undefined;
  };
  set?: {
    name: string;
    id: string;
  };
  image_uris?: {
    small?: string;
    normal?: string;
    large?: string;
  };
}

export interface ScrydexResponse {
  data: ScrydexCard[];
  has_more?: boolean;
  next_page?: string;
  total_cards?: number;
  meta?: {
    mock?: boolean;
    message?: string;
  };
}