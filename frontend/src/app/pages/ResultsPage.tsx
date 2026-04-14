import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import {
  Activity,
  ArrowLeft,
  CheckCircle,
  AlertTriangle,
  Flame,
} from 'lucide-react';

export default function ResultsPage() {
  const navigate = useNavigate();
  const [prediction, setPrediction] = useState<any>(null);

  useEffect(() => {
    const currentPrediction = localStorage.getItem('currentPrediction');
    if (!currentPrediction) {
      navigate('/dashboard');
    } else {
      setPrediction(JSON.parse(currentPrediction));
    }
  }, [navigate]);

  if (!prediction) return null;

  const isPneumonia = prediction.prediction === 'Pneumonia';

  // Get heatmap from backend
  const heatmapImage = prediction.heatmap || null;
  const confusionMatrix = prediction.confusionMatrix || null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EAF4FF] to-[#D6E9FF]">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-[#2A7DE1] to-[#1E5FC1] p-2 rounded-xl">
                <Activity className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">
                  Analysis Results
                </h1>
                <p className="text-sm text-gray-600">
                  AI Prediction for {prediction.patientInfo.patientName}
                </p>
              </div>
            </div>
            <button
              onClick={() => navigate('/dashboard')}
              className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Dashboard
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Prediction Result */}
          <div className="lg:col-span-3">
            <div
              className={`bg-white rounded-2xl shadow-lg p-8 border-l-8 ${
                isPneumonia ? 'border-[#E74C3C]' : 'border-[#2ECC71]'
              }`}
            >
              <div className="flex items-center gap-4">
                {isPneumonia ? (
                  <AlertTriangle className="w-16 h-16 text-[#E74C3C]" />
                ) : (
                  <CheckCircle className="w-16 h-16 text-[#2ECC71]" />
                )}
                <div className="flex-1">
                  <p className="text-gray-600 mb-1">Diagnosis</p>
                  <h2
                    className={`text-4xl font-bold ${
                      isPneumonia ? 'text-[#E74C3C]' : 'text-[#2ECC71]'
                    }`}
                  >
                    {prediction.prediction}
                    {isPneumonia && ' Detected'}
                  </h2>
                  <p className="text-gray-600 mt-2">
                    Confidence: <span className="font-bold text-[#2A7DE1]">
                      {prediction.confidence}%
                    </span>
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">Analysis Date</p>
                  <p className="font-semibold text-gray-800">
                    {new Date(prediction.date).toLocaleDateString()}
                  </p>
                  <p className="text-sm text-gray-600">
                    {new Date(prediction.date).toLocaleTimeString()}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Confusion Matrix */}
          {confusionMatrix && (
            <div className="lg:col-span-1 bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                Confusion Matrix
              </h3>
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div></div>
                  <div className="font-semibold text-sm text-gray-700">
                    Normal
                  </div>
                  <div className="font-semibold text-sm text-gray-700">
                    Pneumonia
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 items-center">
                  <div className="font-semibold text-sm text-gray-700">
                    Normal
                  </div>
                  <div className="bg-[#2ECC71] text-white font-bold rounded-lg p-6 text-2xl">
                    {confusionMatrix.normal.normal}
                  </div>
                  <div className="bg-red-100 text-red-700 font-bold rounded-lg p-6 text-2xl">
                    {confusionMatrix.normal.pneumonia}
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 items-center">
                  <div className="font-semibold text-sm text-gray-700">
                    Pneumonia
                  </div>
                  <div className="bg-red-100 text-red-700 font-bold rounded-lg p-6 text-2xl">
                    {confusionMatrix.pneumonia.normal}
                  </div>
                  <div className="bg-[#2ECC71] text-white font-bold rounded-lg p-6 text-2xl">
                    {confusionMatrix.pneumonia.pneumonia}
                  </div>
                </div>
              </div>
              <div className="mt-4 text-sm text-gray-600">
                <p>
                  <strong>Accuracy:</strong> {confusionMatrix.accuracy}%
                </p>
                <p>
                  <strong>Precision:</strong> {confusionMatrix.precision}%
                </p>
                <p>
                  <strong>Recall:</strong> {confusionMatrix.recall}%
                </p>
              </div>
            </div>
          )}

          {/* Heatmap Visualization */}
          <div className="lg:col-span-3 bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl shadow-lg p-6 border-2 border-orange-200">
            <div className="flex items-center gap-2 mb-4">
              <Flame className="w-6 h-6 text-orange-600" />
              <h3 className="text-xl font-bold text-gray-800">
                Heatmap Visualization
              </h3>
              <span className="ml-auto text-xs bg-orange-200 text-orange-800 px-3 py-1 rounded-full font-semibold">
                Model Generated
              </span>
            </div>
            
            <p className="text-sm text-gray-600 mb-4">
              This heatmap is generated by the AI model to highlight the regions in the X-ray 
              that contributed most to the prediction. Red/warm colors indicate areas of high attention, 
              while blue/cool colors show low attention regions.
            </p>

            {heatmapImage ? (
              <>
                <div className="border-2 border-orange-300 rounded-xl overflow-hidden bg-black shadow-xl">
                  <img
                    src={heatmapImage}
                    alt="AI-generated Heatmap Visualization"
                    className="w-full h-auto max-h-[600px] object-contain"
                  />
                </div>

                <div className="mt-4 flex items-center justify-center gap-6 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-4 bg-gradient-to-r from-blue-500 to-blue-700 rounded"></div>
                    <span className="text-gray-600">Low Attention</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded"></div>
                    <span className="text-gray-600">Medium Attention</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-4 bg-gradient-to-r from-red-500 to-red-700 rounded"></div>
                    <span className="text-gray-600">High Attention</span>
                  </div>
                </div>
              </>
            ) : (
              <div className="border-2 border-dashed border-orange-300 rounded-xl bg-white p-12 text-center">
                <Flame className="w-16 h-16 text-orange-300 mx-auto mb-4" />
                <p className="text-gray-500 font-semibold mb-2">
                  Waiting for Heatmap
                </p>
                <p className="text-sm text-gray-400">
                  The heatmap will be displayed here once generated by your backend model.
                  <br />
                  Include the <code className="bg-orange-100 px-2 py-1 rounded text-orange-700">"heatmap"</code> field 
                  in your backend response with the base64-encoded image.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Recommendations */}
        <div className="mt-6 bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            Recommendations
          </h3>
          <div
            className={`p-4 rounded-xl ${
              isPneumonia
                ? 'bg-red-50 border-l-4 border-[#E74C3C]'
                : 'bg-green-50 border-l-4 border-[#2ECC71]'
            }`}
          >
            {isPneumonia ? (
              <div className="space-y-2 text-gray-700">
                <p className="font-semibold text-[#E74C3C]">
                  ⚠️ Action Required
                </p>
                <ul className="list-disc list-inside space-y-1 text-sm">
                  <li>
                    Consult a pulmonologist or healthcare provider immediately
                  </li>
                  <li>
                    Further diagnostic tests (CT scan, blood work) may be required
                  </li>
                  <li>
                    Monitor symptoms: fever, cough, difficulty breathing
                  </li>
                  <li>Rest and stay hydrated</li>
                  <li>Follow prescribed treatment plan if diagnosed</li>
                </ul>
              </div>
            ) : (
              <div className="space-y-2 text-gray-700">
                <p className="font-semibold text-[#2ECC71]">
                  ✓ No Immediate Concerns
                </p>
                <ul className="list-disc list-inside space-y-1 text-sm">
                  <li>Lungs appear normal in the X-ray analysis</li>
                  <li>Continue regular health check-ups</li>
                  <li>Maintain healthy lifestyle habits</li>
                  <li>
                    If symptoms persist, consult your healthcare provider
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}