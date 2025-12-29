import { useState } from 'react';
import { Settings as SettingsIcon, Play } from 'lucide-react';
import { SettingsPanel } from './components/SettingsPanel';
import { LogsPanel } from './components/LogsPanel';
import { ResultsPanel } from './components/ResultsPanel';
import { detectTransactionType, predictEcommerce, predictCreditCard, analyzeLLM } from './services/api';
import { loadSettings, saveSettings } from './utils/storage';
import { LogEntry, Transaction, DetectionResponse, PredictionResponse, Settings } from './types';

function App() {
  const [settings, setSettings] = useState<Settings>(loadSettings());
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [jsonInput, setJsonInput] = useState('');
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [detectedType, setDetectedType] = useState<DetectionResponse['detected_type'] | null>(null);
  const [prediction, setPrediction] = useState<PredictionResponse | null>(null);
  const [llmAnalysis, setLlmAnalysis] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const addLog = (type: LogEntry['type'], message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [...prev, { timestamp, type, message }]);
  };

  const handleSaveSettings = (newSettings: Settings) => {
    setSettings(newSettings);
    saveSettings(newSettings);
    addLog('success', 'Settings saved successfully');
  };

  const handleProcessTransaction = async () => {
    setLogs([]);
    setDetectedType(null);
    setPrediction(null);
    setLlmAnalysis(null);
    setIsLoading(true);

    try {
      const transaction: Transaction = JSON.parse(jsonInput);
      addLog('info', 'Transaction parsed successfully');

      if (!settings.detectApiUrl || !settings.ecommerceApiUrl || !settings.creditCardApiUrl) {
        addLog('error', 'Please configure API URLs in Settings');
        setIsLoading(false);
        return;
      }

      addLog('info', `Calling detection API: ${settings.detectApiUrl}/detect`);
      const detectionResult = await detectTransactionType(transaction, settings.detectApiUrl);
      setDetectedType(detectionResult.detected_type);
      addLog('success', `Detected type: ${detectionResult.detected_type}`);

      let predictionResult: PredictionResponse;

      if (detectionResult.detected_type === 'ecommerce') {
        addLog('info', `Calling ecommerce model: ${settings.ecommerceApiUrl}/predict_ecommerce`);
        predictionResult = await predictEcommerce(transaction, settings.ecommerceApiUrl);
        addLog('success', 'Ecommerce prediction received');
      } else if (detectionResult.detected_type === 'credit_card') {
        addLog('info', `Calling credit card model: ${settings.creditCardApiUrl}/predict_card`);
        predictionResult = await predictCreditCard(transaction, settings.creditCardApiUrl);
        addLog('success', 'Credit card prediction received');
      } else {
        addLog('error', `Unknown transaction type: ${detectionResult.detected_type}`);
        setIsLoading(false);
        return;
      }

      setPrediction(predictionResult);
      addLog('info',`Fraud detected: ${predictionResult.prediction.includes("FRAUDE") ? 'YES' : 'NO'}`); //verifier si la fraude existe ou non
      addLog('info', `Probabilities: Non Fraud ${(predictionResult.probas.non_fraude * 100).toFixed(2)}%, Fraud ${(predictionResult.probas.fraude * 100).toFixed(2)}%`);

      if (settings.openRouterApiKey && settings.openRouterModel) {
        try {
          addLog('info', 'Sending data to LLM for analysis...');
          const analysis = await analyzeLLM(transaction, detectionResult, predictionResult, settings);
          setLlmAnalysis(analysis);
          addLog('success', 'LLM analysis completed');
        } catch (error) {
          addLog('error', `LLM analysis failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
      }

      addLog('success', 'Transaction processing completed');
    } catch (error) {
      addLog('error', `Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsLoading(false);
    }
  };

  const exampleTransaction = {
    transaction_id: 12345,
    customer_id: 88,
    transaction_amount: 450.90,
    transaction_date: 20240212,
    payment_method: 1,
    product_category: 4,
    quantity: 2,
    customer_age: 30,
    customer_location: 5,
    device_used: 2,
    ip_address: 123123123,
    shipping_address: 12,
    billing_address: 12,
    account_age_days: 200,
    transaction_hour: 15
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Fraud Detection System</h1>
            <p className="text-gray-600">AI-powered transaction analysis and fraud detection</p>
          </div>
          <button onClick={() => setIsSettingsOpen(true)}
                  className="flex items-center gap-2 px-6 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition-colors shadow-md">
            <SettingsIcon size={20} />
            Settings
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Transaction Input</h2>
            <textarea
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
              placeholder="Paste your transaction JSON here..."
              className="w-full h-96 px-4 py-3 border border-gray-300 rounded-lg font-mono text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
            <div className="flex gap-3 mt-4">
              <button
                onClick={handleProcessTransaction}
                disabled={isLoading || !jsonInput.trim()}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors shadow-md font-semibold"
              >
                <Play size={20} />
                Process Transaction
              </button>
              <button
                onClick={() => setJsonInput(JSON.stringify(exampleTransaction, null, 2))}
                className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Load Example
              </button>
            </div>
          </div>

          <div>
            <LogsPanel logs={logs} />
          </div>
        </div>

        <ResultsPanel
          detectedType={detectedType}
          prediction={prediction}
          llmAnalysis={llmAnalysis}
          isLoading={isLoading}
        />
      </div>

      <SettingsPanel
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onSave={handleSaveSettings}
      />
    </div>
  );
}

export default App;
