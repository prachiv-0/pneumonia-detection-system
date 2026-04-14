import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import {
  Activity,
  User,
  LogOut,
  Upload,
  X,
  History,
  FileText,
} from 'lucide-react';

export default function DashboardPage() {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [showTerms, setShowTerms] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    patientName: '',
    gender: '',
    age: '',
    medicalHistory: false,
    smokingAlcohol: '',
    previousLungDiseases: [] as string[], // Changed to array for multiple selections
    agreeToTerms: false,
  });

  useEffect(() => {
    const user = localStorage.getItem('currentUser');
    if (!user) {
      navigate('/');
    } else {
      setCurrentUser(JSON.parse(user));
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    navigate('/');
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

const handlePredict = async () => {
  if (!formData.agreeToTerms) {
    alert('Please agree to the terms and conditions');
    return;
  }

  if (!uploadedImage) {
    alert('Please upload an X-ray image');
    return;
  }

  if (!formData.patientName || !formData.gender || !formData.age) {
    alert('Please fill in all patient information');
    return;
  }

  try {
    // Convert base64 → file
    const res = await fetch(uploadedImage);
    const blob = await res.blob();

    const formDataToSend = new FormData();
    formDataToSend.append("file", blob, "xray.jpg");

    // 🔥 CALL BACKEND
    const response = await fetch("http://127.0.0.1:8000/predict", {
      method: "POST",
      body: formDataToSend,
    });

    const data = await response.json();

    const predictionData = {
      id: Date.now(),
      date: new Date().toISOString(),
      patientInfo: formData,
      xrayImage: uploadedImage,
      prediction: data.prediction,
      confidence: data.confidence,
      heatmap: data.heatmap,   // ✅ IMPORTANT
    };

    localStorage.setItem("currentPrediction", JSON.stringify(predictionData));

    navigate("/results");

  } catch (error) {
    console.error(error);
    alert("Error connecting to backend");
  }
};
  const handleViewHistory = () => {
    navigate('/history');
  };

  if (!currentUser) return null;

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
                <h1 className="text-2xl font-bold text-gray-800">PneumoAi Dashboard</h1>
                <p className="text-sm text-gray-600">
                  Welcome, {currentUser.name}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={handleViewHistory}
                className="flex items-center gap-2 px-4 py-2 bg-[#2ECC71] text-white rounded-xl hover:bg-[#27AE60] transition-colors"
              >
                <History className="w-5 h-5" />
                View History
              </button>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-colors"
              >
                <LogOut className="w-5 h-5" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Patient Information */}
          <div className="space-y-6">
            {/* Patient Details Card */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border-t-4 border-[#2A7DE1]">
              <h2 className="text-xl font-bold text-gray-800 mb-5 flex items-center gap-2">
                <User className="w-6 h-6 text-[#2A7DE1]" />
                Patient Information
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Patient Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.patientName}
                    onChange={(e) =>
                      setFormData({ ...formData, patientName: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#2A7DE1] focus:border-transparent outline-none transition"
                    placeholder="Enter patient name"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Gender <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={formData.gender}
                      onChange={(e) =>
                        setFormData({ ...formData, gender: e.target.value })
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#2A7DE1] focus:border-transparent outline-none transition bg-white"
                    >
                      <option value="">Select</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Age <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      value={formData.age}
                      onChange={(e) =>
                        setFormData({ ...formData, age: e.target.value })
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#2A7DE1] focus:border-transparent outline-none transition"
                      placeholder="Age"
                    />
                  </div>
                </div>

                <div>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={formData.medicalHistory}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          medicalHistory: e.target.checked,
                        })
                      }
                      className="w-5 h-5 text-[#2A7DE1] border-gray-300 rounded focus:ring-[#2A7DE1] cursor-pointer"
                    />
                    <span className="text-gray-700 font-medium group-hover:text-[#2A7DE1] transition">
                      Has Medical History
                    </span>
                  </label>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Smoking / Alcohol Consumption
                  </label>
                  <select
                    value={formData.smokingAlcohol}
                    onChange={(e) =>
                      setFormData({ ...formData, smokingAlcohol: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#2A7DE1] focus:border-transparent outline-none transition bg-white"
                  >
                    <option value="">Select</option>
                    <option value="none">None</option>
                    <option value="smoking">Smoking</option>
                    <option value="alcohol">Alcohol</option>
                    <option value="both">Both</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Previous Lung Diseases
                  </label>
                  <div className="bg-gray-50 rounded-xl p-4 space-y-2">
                    {[
                      { value: 'none', label: 'None' },
                      { value: 'asthma', label: 'Asthma' },
                      { value: 'copd', label: 'COPD (Chronic Obstructive Pulmonary Disease)' },
                      { value: 'tuberculosis', label: 'Tuberculosis' },
                      { value: 'bronchitis', label: 'Bronchitis' },
                      { value: 'pneumonia', label: 'Previous Pneumonia' },
                      { value: 'lungCancer', label: 'Lung Cancer' },
                      { value: 'other', label: 'Other' },
                    ].map((disease) => (
                      <label
                        key={disease.value}
                        className="flex items-center gap-3 cursor-pointer group"
                      >
                        <input
                          type="checkbox"
                          checked={formData.previousLungDiseases.includes(disease.value)}
                          onChange={(e) => {
                            const newDiseases = e.target.checked
                              ? [...formData.previousLungDiseases, disease.value]
                              : formData.previousLungDiseases.filter((d) => d !== disease.value);
                            
                            // If "None" is selected, clear all others
                            if (disease.value === 'none' && e.target.checked) {
                              setFormData({ ...formData, previousLungDiseases: ['none'] });
                            }
                            // If any other is selected, remove "None"
                            else if (disease.value !== 'none' && e.target.checked) {
                              setFormData({
                                ...formData,
                                previousLungDiseases: newDiseases.filter((d) => d !== 'none'),
                              });
                            } else {
                              setFormData({ ...formData, previousLungDiseases: newDiseases });
                            }
                          }}
                          className="w-5 h-5 text-[#2A7DE1] border-gray-300 rounded focus:ring-[#2A7DE1] cursor-pointer"
                        />
                        <span className="text-gray-700 group-hover:text-[#2A7DE1] transition">
                          {disease.label}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Terms and Conditions */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border-t-4 border-[#F39C12]">
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#F39C12]" />
                Terms and Conditions
              </h3>

              <div className="bg-gray-50 rounded-xl p-4 mb-4 max-h-40 overflow-y-auto text-sm text-gray-700 space-y-2">
                <p>
                  <strong>1. Acceptance of Terms:</strong> By using PneumoAi, you
                  agree to these terms and conditions.
                </p>
                <p>
                  <strong>2. Medical Disclaimer:</strong> This AI system is for
                  research and educational purposes only. Results should not
                  replace professional medical diagnosis.
                </p>
                <p>
                  <strong>3. Data Privacy:</strong> Your medical data will be
                  handled securely and in accordance with HIPAA regulations.
                </p>
                <p>
                  <strong>4. Accuracy:</strong> While we strive for high accuracy,
                  AI predictions may not be 100% accurate. Always consult a
                  healthcare professional.
                </p>
                <p>
                  <strong>5. User Responsibility:</strong> Users are responsible
                  for the accuracy of information provided.
                </p>
              </div>

              <button
                onClick={() => setShowTerms(!showTerms)}
                className="text-[#2A7DE1] hover:text-[#1E5FC1] text-sm font-medium mb-3"
              >
                {showTerms ? 'Hide' : 'Read'} Full Terms & Conditions
              </button>

              {showTerms && (
                <div className="bg-gray-50 rounded-xl p-4 mb-4 max-h-60 overflow-y-auto text-xs text-gray-600 space-y-2">
                  <p>
                    <strong>6. Limitation of Liability:</strong> PneumoAi and its
                    developers shall not be liable for any direct, indirect,
                    incidental, or consequential damages arising from the use of
                    this system.
                  </p>
                  <p>
                    <strong>7. Image Quality:</strong> Upload clear, high-quality
                    chest X-ray images for best results.
                  </p>
                  <p>
                    <strong>8. Age Restrictions:</strong> This service is intended
                    for users 18 years and older, or with parental consent.
                  </p>
                  <p>
                    <strong>9. Updates:</strong> We reserve the right to update
                    these terms at any time. Continued use implies acceptance of
                    updated terms.
                  </p>
                  <p>
                    <strong>10. Contact:</strong> For questions, contact
                    support@pulmoai.com
                  </p>
                </div>
              )}

              <label className="flex items-start gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={formData.agreeToTerms}
                  onChange={(e) =>
                    setFormData({ ...formData, agreeToTerms: e.target.checked })
                  }
                  className="w-5 h-5 mt-0.5 text-[#2A7DE1] border-gray-300 rounded focus:ring-[#2A7DE1] cursor-pointer"
                />
                <span className="text-gray-700 font-medium group-hover:text-[#2A7DE1] transition">
                  I agree to the terms and conditions{' '}
                  <span className="text-red-500">*</span>
                </span>
              </label>
            </div>
          </div>

          {/* Right Column - Image Upload & Prediction */}
          <div className="space-y-6">
            {/* Upload X-ray */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border-t-4 border-[#2A7DE1]">
              <h2 className="text-xl font-bold text-gray-800 mb-5 flex items-center gap-2">
                <Upload className="w-6 h-6 text-[#2A7DE1]" />
                Upload Chest X-ray <span className="text-red-500">*</span>
              </h2>

              {!uploadedImage ? (
                <label className="block border-2 border-dashed border-gray-300 rounded-xl p-12 text-center cursor-pointer hover:border-[#2A7DE1] hover:bg-blue-50 transition-all">
                  <Upload className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-2">
                    Click to upload chest X-ray image
                  </p>
                  <p className="text-sm text-gray-400">
                    PNG, JPG or JPEG (Max 10MB)
                  </p>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              ) : (
                <div className="relative">
                  <div className="border-2 border-gray-200 rounded-xl overflow-hidden bg-black">
                    <img
                      src={uploadedImage}
                      alt="Chest X-ray"
                      className="w-full h-auto max-h-96 object-contain"
                    />
                  </div>
                  <button
                    onClick={() => setUploadedImage(null)}
                    className="absolute top-3 right-3 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors shadow-lg"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>

            {/* Predict Button */}
            <button
              onClick={handlePredict}
              className="w-full bg-gradient-to-r from-[#2A7DE1] to-[#1E5FC1] text-white py-5 rounded-2xl font-bold text-xl hover:shadow-2xl hover:scale-[1.02] transition-all flex items-center justify-center gap-3"
            >
              <Activity className="w-6 h-6" />
              Predict Pneumonia
            </button>

            {/* Info Card */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 border border-blue-200">
              <h3 className="font-bold text-gray-800 mb-2">
                How PneumoAi Works
              </h3>
              <ul className="text-sm text-gray-700 space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-[#2A7DE1] font-bold">1.</span>
                  <span>Fill in patient information accurately</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#2A7DE1] font-bold">2.</span>
                  <span>Upload a clear chest X-ray image</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#2A7DE1] font-bold">3.</span>
                  <span>Agree to terms and click Predict</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#2A7DE1] font-bold">4.</span>
                  <span>View AI analysis with detailed metrics</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}