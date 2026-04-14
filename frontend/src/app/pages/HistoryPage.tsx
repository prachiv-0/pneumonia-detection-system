import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import {
  Activity,
  ArrowLeft,
  Calendar,
  User,
  CheckCircle,
  AlertTriangle,
  Trash2,
  Eye,
} from 'lucide-react';

export default function HistoryPage() {
  const navigate = useNavigate();
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
    const patientHistory = localStorage.getItem('patientHistory');
    if (patientHistory) {
      setHistory(JSON.parse(patientHistory).reverse());
    }
  }, []);

  const handleDeleteRecord = (id: number) => {
    if (confirm('Are you sure you want to delete this record?')) {
      const updatedHistory = history.filter((record) => record.id !== id);
      setHistory(updatedHistory);
      localStorage.setItem(
        'patientHistory',
        JSON.stringify(updatedHistory.reverse())
      );
    }
  };

  const handleViewResult = (record: any) => {
    localStorage.setItem('currentPrediction', JSON.stringify(record));
    navigate('/results');
  };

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
                  Patient History
                </h1>
                <p className="text-sm text-gray-600">
                  View all previous predictions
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
        {history.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <Activity className="w-20 h-20 text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              No History Yet
            </h2>
            <p className="text-gray-600 mb-6">
              Your prediction history will appear here once you start using
              PneumoAi
            </p>
            <button
              onClick={() => navigate('/dashboard')}
              className="bg-gradient-to-r from-[#2A7DE1] to-[#1E5FC1] text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
            >
              Go to Dashboard
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-gray-800">
              All Records ({history.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {history.map((record) => {
                const isPneumonia = record.prediction === 'Pneumonia';
                return (
                  <div
                    key={record.id}
                    className="bg-white rounded-xl shadow-md p-5 hover:shadow-xl transition-all"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2">
                        {isPneumonia ? (
                          <AlertTriangle className="w-6 h-6 text-[#E74C3C]" />
                        ) : (
                          <CheckCircle className="w-6 h-6 text-[#2ECC71]" />
                        )}
                        <span
                          className={`font-bold text-lg ${
                            isPneumonia ? 'text-[#E74C3C]' : 'text-[#2ECC71]'
                          }`}
                        >
                          {record.prediction}
                        </span>
                      </div>
                      <span className="text-sm font-semibold text-[#2A7DE1] bg-[#EAF4FF] px-3 py-1 rounded-full">
                        {record.confidence}%
                      </span>
                    </div>

                    <div className="text-sm text-gray-600 space-y-2 mb-4">
                      <p className="flex items-center gap-2">
                        <User className="w-4 h-4" />
                        <span className="font-medium">
                          {record.patientInfo.patientName}
                        </span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {new Date(record.date).toLocaleDateString()} at{' '}
                        {new Date(record.date).toLocaleTimeString()}
                      </p>
                      <div className="bg-gray-50 rounded-lg p-2 mt-2">
                        <p className="text-xs text-gray-500">Age: {record.patientInfo.age} | Gender: {record.patientInfo.gender}</p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => handleViewResult(record)}
                        className="flex-1 bg-gradient-to-r from-[#2A7DE1] to-[#1E5FC1] text-white px-4 py-2.5 rounded-lg font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2"
                      >
                        <Eye className="w-4 h-4" />
                        View Results
                      </button>
                      <button
                        onClick={() => handleDeleteRecord(record.id)}
                        className="bg-red-500 text-white px-4 py-2.5 rounded-lg font-semibold hover:bg-red-600 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}