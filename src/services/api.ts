import { DetectionResponse, PredictionResponse, Transaction, Settings } from '../types';

export async function detectTransactionType(
  transaction: Transaction,
  apiUrl: string
): Promise<DetectionResponse> {
  const response = await fetch(`${apiUrl}/detect`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(transaction),
  });

  if (!response.ok) {
    throw new Error(`Detection API failed: ${response.statusText}`);
  }

  return response.json();
}

export async function predictEcommerce(
  transaction: Transaction,
  apiUrl: string
): Promise<PredictionResponse> {
  const response = await fetch(`${apiUrl}/predict_ecommerce`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(transaction),
  });

  if (!response.ok) {
    throw new Error(`Ecommerce API failed: ${response.statusText}`);
  }

  return response.json();
}

export async function predictCreditCard(
  transaction: Transaction,
  apiUrl: string
): Promise<PredictionResponse> {
  const response = await fetch(`${apiUrl}/predict_card`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(transaction),
  });

  if (!response.ok) {
    throw new Error(`Credit Card API failed: ${response.statusText}`);
  }

  return response.json();
}

export async function analyzeLLM(
  transaction: Transaction,
  //detectedType: string,
  detection: DetectionResponse,        // on passe l'objet de détection
  prediction: PredictionResponse,
  settings: Settings
): Promise<string> {

// ----------------------   AJOUTES LE 12-12-2025   ---------------------- //

  const detectedType = detection.detected_type; // <-- utilise detected_type du type
  // Détermination sûre si le texte de prédiction indique fraude
  //const isFraudText = /fraude|fraud/i.test(prediction.prediction);
  const isFraudText = prediction.probas.fraude > prediction.probas.non_fraude; //deuxieme choix

  const noFraudPct = (prediction.probas.non_fraude * 100).toFixed(2);
  const fraudPct = (prediction.probas.fraude * 100).toFixed(2);

  const prompt = `Here is the transaction:
${JSON.stringify(transaction, null, 2)}

The detected type was: ${detectedType}

The prediction result was:
${prediction.prediction} 


Probabilities:
non_fraude: ${noFraudPct}%
fraude: ${fraudPct}%

Please describe the result in natural language in less than 10 lines.`;

  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${settings.openRouterApiKey}`,
      'HTTP-Referer': window.location.origin,
      'X-Title': 'Fraud Detection System',
    },
    body: JSON.stringify({
      model: settings.openRouterModel,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    }),
  });

  if (!response.ok) {
    throw new Error(`LLM API failed: ${response.statusText}`);
  }

  const data = await response.json();
    // openrouter peut avoir un format différent; handle defensively : ----- ajoute le 12-12-2025
  // const text =
  //   data.choices?.[0]?.message?.content ??
  //   data.results?.[0]?.output ??
  //   data.output?.[0]?.content ??
  //   null;
  return data.choices[0]?.message?.content || 'No analysis available';
}
