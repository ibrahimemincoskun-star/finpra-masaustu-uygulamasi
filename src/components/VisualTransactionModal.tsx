import { useState } from 'react';
import { X, Upload, Camera, Sparkles, Loader2 } from 'lucide-react';
import { ENV } from '../config/env';

type VisualTransactionModalProps = {
  onClose: () => void;
  onSuccess: () => void;
};

export default function VisualTransactionModal({ onClose, onSuccess }: VisualTransactionModalProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error' | 'info'>('info');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = (file: File) => {
    setSelectedFile(file);
    setMessage('');
    
    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreviewUrl(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleProcess = async () => {
    if (!selectedFile) {
      setMessage('Lütfen bir görsel seçin.');
      setMessageType('error');
      return;
    }

    const MAX_SIZE = 4000000;
    if (selectedFile.size > MAX_SIZE) {
      setMessage('Hata: Görsel boyutu 4MB\'ı geçemez.');
      setMessageType('error');
      return;
    }

    setMessage('Görsel AI ile analiz ediliyor...');
    setMessageType('info');
    setIsProcessing(true);

    try {
      const base64Image = await fileToBase64(selectedFile);

      const response = await fetch(`${ENV.API_URL}/api/process-receipt`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('authToken')}`,
        },
        body: JSON.stringify({ base64Image, description: '' }),
      });

      setIsProcessing(false);

      if (response.status === 401) {
        localStorage.removeItem('authToken');
        window.location.href = 'login-register-form.html';
        return;
      }

      const data = await response.json();

      if (response.ok) {
        setMessage(data.message || 'İşlem başarıyla oluşturuldu!');
        setMessageType('success');
        onSuccess();
        setTimeout(() => onClose(), 2500);
      } else {
        setMessage(`Hata: ${data.message || 'Görsel işlenirken hata oluştu.'}`);
        setMessageType('error');
      }
    } catch (error) {
      console.error('Görsel İşleme Hatası:', error);
      setMessage('Sunucuya bağlanılamadı.');
      setMessageType('error');
      setIsProcessing(false);
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setMessage('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-5 border-b border-gray-200 flex justify-between items-center bg-gradient-to-r from-gray-50 to-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#9bff23] to-green-400 rounded-xl flex items-center justify-center">
              <Camera className="w-5 h-5 text-black" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900">Görsel İşlem Girişi</h3>
              <p className="text-sm text-gray-500">AI ile fatura/fiş analizi</p>
            </div>
          </div>
          <button 
            onClick={onClose} 
            className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-2 rounded-lg transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1">
          {!selectedFile ? (
            /* Upload Area */
            <div className="space-y-4">
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-200 cursor-pointer ${
                  isDragging 
                    ? 'border-[#9bff23] bg-[#9bff23]/10 scale-[1.02]' 
                    : 'border-gray-300 hover:border-[#9bff23] hover:bg-gray-50'
                }`}
              >
                <div className="flex flex-col items-center gap-4">
                  <div className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center">
                    <Upload className="w-10 h-10 text-gray-400" />
                  </div>
                  
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">
                      Fatura veya Fiş Yükleyin
                    </h4>
                    <p className="text-base text-gray-600 mb-4">
                      Görseli sürükleyip bırakın veya dosya seçin
                    </p>
                    
                    <label className="inline-flex items-center gap-2 px-6 py-3 bg-black text-white rounded-xl cursor-pointer hover:bg-gray-800 transition font-medium">
                      <Camera className="w-4 h-4" />
                      <span>Dosya Seç</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                    </label>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <Sparkles className="w-4 h-4" />
                    <span>PNG, JPG, JPEG - Maks. 4MB</span>
                  </div>
                </div>
              </div>

              {/* Info Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
                <div className="bg-gray-50 border border-gray-200 p-5 rounded-xl">
                  <div className="w-10 h-10 bg-white border border-gray-200 rounded-lg flex items-center justify-center mb-3">
                    <Sparkles className="w-5 h-5 text-gray-700" />
                  </div>
                  <p className="text-sm font-semibold text-gray-900 mb-1">AI Destekli</p>
                  <p className="text-sm text-gray-600">Otomatik tutar ve kategori tespiti</p>
                </div>
                
                <div className="bg-gray-50 border border-gray-200 p-5 rounded-xl">
                  <div className="w-10 h-10 bg-white border border-gray-200 rounded-lg flex items-center justify-center mb-3">
                    <Camera className="w-5 h-5 text-gray-700" />
                  </div>
                  <p className="text-sm font-semibold text-gray-900 mb-1">Hızlı İşlem</p>
                  <p className="text-sm text-gray-600">Sadece birkaç saniye</p>
                </div>
                
                <div className="bg-gray-50 border border-gray-200 p-5 rounded-xl">
                  <div className="w-10 h-10 bg-white border border-gray-200 rounded-lg flex items-center justify-center mb-3">
                    <Sparkles className="w-5 h-5 text-gray-700" />
                  </div>
                  <p className="text-sm font-semibold text-gray-900 mb-1">Güvenli</p>
                  <p className="text-sm text-gray-600">Verileriniz korunur</p>
                </div>
              </div>
            </div>
          ) : (
            /* Preview Area */
            <div className="space-y-4">
              <div className="relative bg-gray-100 rounded-2xl overflow-hidden">
                <img 
                  src={previewUrl || ''} 
                  alt="Preview" 
                  className="w-full h-auto max-h-96 object-contain"
                />
                <button
                  onClick={removeFile}
                  className="absolute top-3 right-3 bg-red-500 text-white p-2 rounded-lg hover:bg-red-600 transition shadow-lg"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="bg-gradient-to-r from-[#9bff23]/10 to-green-100/10 border border-[#9bff23]/30 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-[#9bff23] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-4 h-4 text-black" />
                  </div>
                  <div className="flex-1">
                    <p className="text-base font-semibold text-gray-900 mb-1">
                      AI Analizi Hazır
                    </p>
                    <p className="text-sm text-gray-600">
                      Görseliniz analiz edilmeye hazır. "Analiz Et" butonuna tıklayın.
                    </p>
                  </div>
                </div>
              </div>

              <button
                onClick={handleProcess}
                disabled={isProcessing}
                className="w-full bg-gradient-to-r from-black to-gray-800 text-white py-4 rounded-xl font-semibold hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 group"
              >
                {isProcessing ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Analiz Ediliyor...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                    <span>AI ile Analiz Et</span>
                  </>
                )}
              </button>
            </div>
          )}

          {/* Message */}
          {message && (
            <div
              className={`mt-4 p-4 rounded-xl flex items-start gap-3 ${
                messageType === 'success'
                  ? 'bg-green-50 border border-green-200'
                  : messageType === 'error'
                  ? 'bg-red-50 border border-red-200'
                  : 'bg-blue-50 border border-blue-200'
              }`}
            >
              {messageType === 'success' ? (
                <Sparkles className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              ) : messageType === 'error' ? (
                <Sparkles className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              ) : (
                <Sparkles className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              )}
              <p
                className={`text-sm font-medium ${
                  messageType === 'success'
                    ? 'text-green-800'
                    : messageType === 'error'
                    ? 'text-red-800'
                    : 'text-blue-800'
                }`}
              >
                {message}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}