export interface Transaction {
  transaction_id: number;
  customer_id: number;
  transaction_amount: number;
  transaction_date: number;
  payment_method: number;
  product_category: number;
  quantity: number;
  customer_age: number;
  customer_location: number;
  device_used: number;
  ip_address: number;
  shipping_address: number;
  billing_address: number;
  account_age_days: number;
  transaction_hour: number;
   // a ajouter aussi les variables de credit_card:
  amount: number;
  merchant_id: number;
  transaction_month: number;
  transaction_day: number;
  transaction_weekday: number;
  location_dallas: number;
  location_houston: number;
  location_los_angeles: number;
  location_new_york: number;
  location_philadelphia: number;
  location_phoenix: number;
  location_san_antonio: number;
  location_san_diego: number;
  location_san_jose: number;
  transactiontype_refund: number;
}

export interface DetectionResponse {
  detected_type: 'ecommerce' | 'credit_card' | 'unknown';
}

export interface PredictionResponse {
  // prediction: number;
  // probabilities: number[];
  // fraud_detected: boolean;

  prediction: string;
  probas: {
    non_fraude: number;
    fraude: number;
  };
}

export interface Settings {
  detectApiUrl: string;
  ecommerceApiUrl: string;
  creditCardApiUrl: string;
  openRouterApiKey: string;
  openRouterModel: string;
}

export interface LogEntry {
  timestamp: string;
  type: 'info' | 'success' | 'error';
  message: string;
}
