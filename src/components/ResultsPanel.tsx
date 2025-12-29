import { AlertTriangle, CheckCircle, CreditCard, ShoppingCart } from 'lucide-react';
import { DetectionResponse, PredictionResponse } from '../types';

interface ResultsPanelProps {
  detectedType: DetectionResponse['detected_type'] | null;
  prediction: PredictionResponse | null;
  llmAnalysis: string | null;
  isLoading: boolean;
}

export function ResultsPanel({ detectedType, prediction, llmAnalysis, isLoading }: ResultsPanelProps) {
  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  if (!detectedType || !prediction) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <p className="text-gray-500 text-center py-12">
          No results yet. Process a transaction to see the analysis.
        </p>
      </div>
    );
  }

  //const isFraud = prediction.fraud_detected;
  //const isFraud = prediction.probas.fraude; //normalement comme ca+ a verifier avec chatGPT
  const isFraud = prediction.probas.fraude > prediction.probas.non_fraude; // la verification du chat+ la version corrigée

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Detection Results</h3>

        <div className="space-y-4">
          <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
            {detectedType === 'ecommerce' ? (
              <ShoppingCart className="text-blue-600" size={24} />
            ) : (
              <CreditCard className="text-purple-600" size={24} />
            )}
            <div>
              <p className="text-sm text-gray-600">Transaction Type</p>
              <p className="text-lg font-semibold text-gray-800 capitalize">
                {detectedType.replace('_', ' ')}
              </p>
            </div>
          </div>

          <div className={`flex items-center gap-3 p-4 rounded-lg ${
            isFraud ? 'bg-red-50' : 'bg-green-50'
          }`}>
            {isFraud ? (
              <AlertTriangle className="text-red-600" size={24} />
            ) : (
              <CheckCircle className="text-green-600" size={24} />
            )}
            <div>
              <p className="text-sm text-gray-600">Fraud Detection</p>
              <p className={`text-lg font-bold ${
                isFraud ? 'text-red-700' : 'text-green-700'
              }`}>
                {isFraud ? '🚨 FRAUD DETECTED' : '✅ NON FRAUD'}
              </p>
            </div>
          </div>

          {/* Le code ancien
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-2">Probabilities</p>
            <div className="space-y-2">
              {prediction.probas.map((prob, index) => (
                <div key={index}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-700">
                      {index === 0 ? 'No Fraud' : 'Fraud'}
                    </span>
                    <span className="font-semibold text-gray-800">
                      {(prob * 100).toFixed(2)}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${
                        index === 0 ? 'bg-green-600' : 'bg-red-600'
                      }`}
                      style={{ width: `${prob * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>*/}

          {/* LE NOUVEAU CODE */}
           <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-2">Probabilities</p>

          <div className="space-y-4">
              {/* Non fraude */}
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-700">Non Fraud</span>
                  <span className="font-semibold text-gray-800">
                    {(prediction.probas.non_fraude * 100).toFixed(2)}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="h-2 rounded-full bg-green-600" style={{ width: `${prediction.probas.non_fraude * 100}%` }}/>
                </div>
              </div>

               {/* Fraude */}
          <div>
            <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-700">Fraud</span>
                <span className="font-semibold text-gray-800">
                    {(prediction.probas.fraude * 100).toFixed(2)}%
                </span>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="h-2 rounded-full bg-red-600" style={{ width: `${prediction.probas.fraude * 100}%` }} /> </div>
          </div>
        </div>
      </div>



          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-2">Raw Response</p>
            <pre className="text-xs text-gray-700 overflow-x-auto">
              {JSON.stringify(prediction, null, 2)}
            </pre>
          </div>
        </div>
      </div>

      {llmAnalysis && (
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">AI Analysis</h3>
          <p className="text-gray-700 whitespace-pre-line leading-relaxed">
            {llmAnalysis}
          </p>
        </div>
      )}
    </div>
  );
}
