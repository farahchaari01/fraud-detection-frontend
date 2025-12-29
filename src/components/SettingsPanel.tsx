import { X } from 'lucide-react';
import { Settings } from '../types';

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  settings: Settings;
  onSave: (settings: Settings) => void;
}

export function SettingsPanel({ isOpen, onClose, settings, onSave }: SettingsPanelProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newSettings: Settings = {
      detectApiUrl: formData.get('detectApiUrl') as string,
      ecommerceApiUrl: formData.get('ecommerceApiUrl') as string,
      creditCardApiUrl: formData.get('creditCardApiUrl') as string,
      openRouterApiKey: formData.get('openRouterApiKey') as string,
      openRouterModel: formData.get('openRouterModel') as string,
    };
    onSave(newSettings);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl mx-4">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-800">Settings</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Detect Type API URL
            </label>
            <input
              type="url"
              name="detectApiUrl"
              defaultValue={settings.detectApiUrl}
              placeholder="https://your-detect-api.com"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Ecommerce Model API URL
            </label>
            <input
              type="url"
              name="ecommerceApiUrl"
              defaultValue={settings.ecommerceApiUrl}
              placeholder="https://your-ecommerce-api.com"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Credit Card Model API URL
            </label>
            <input
              type="url"
              name="creditCardApiUrl"
              defaultValue={settings.creditCardApiUrl}
              placeholder="https://your-creditcard-api.com"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              OpenRouter LLM API Key
            </label>
            <input
              type="password"
              name="openRouterApiKey"
              defaultValue={settings.openRouterApiKey}
              placeholder="sk-or-..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <p className="text-xs text-gray-500 mt-1">Optional: For LLM analysis</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              OpenRouter LLM Model
            </label>
            <input
              type="text"
              name="openRouterModel"
              defaultValue={settings.openRouterModel}
              placeholder="llamaai/llama-instruct"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Save Settings
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
