'use client';

import { useState, useRef, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import toast from 'react-hot-toast';
import Link from 'next/link';
import { BackButton } from '@/components/ui/back-button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

type Skill = string;

type CareerPath = {
  id: number;
  pathName: string;
  description: string;
  requiredSkills: {
    existing: Skill[];
    toAcquire: Skill[];
  };
  timeToAchieve: string;
  potentialRoles: string[];
};

type CVAnalysisResults = {
  success: boolean;
  fileName: string;
  extractedSkills: Skill[];
  careerPaths: CareerPath[];
};

export default function CVUpload() {
  const searchParams = useSearchParams();
  const [file, setFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [analysisResults, setAnalysisResults] = useState<CVAnalysisResults | null>(null);
  const [uploadHistory, setUploadHistory] = useState<Array<{fileName: string, date: string, status: string}>>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Get active tab from URL, default to 'upload'
  const activeTab = searchParams?.get('tab') || 'upload';

  useEffect(() => {
    // If no tab is specified, set default tab in URL
    if (searchParams && !searchParams.get('tab')) {
      const url = new URL(window.location.href);
      url.searchParams.set('tab', 'upload');
      window.history.replaceState({}, '', url.toString());
    }

    // Load upload history from sessionStorage
    const history = sessionStorage.getItem('cvUploadHistory');
    if (history) {
      setUploadHistory(JSON.parse(history));
    }

    // Load analysis results from sessionStorage
    const results = sessionStorage.getItem('cvAnalysisResults');
    if (results) {
      setAnalysisResults(JSON.parse(results));
      setAnalysisComplete(true);
    }
  }, [searchParams]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      
      // PDF dosyası kontrolü
      if (selectedFile.type !== 'application/pdf') {
        toast.error('Lütfen sadece PDF dosyası yükleyin');
        return;
      }
      
      // Dosya boyutu kontrolü (10MB)
      if (selectedFile.size > 10 * 1024 * 1024) {
        toast.error('Dosya boyutu 10MB\'dan küçük olmalıdır');
        return;
      }
      
      setFile(selectedFile);
      setFileName(selectedFile.name);
      toast.success('CV başarıyla yüklendi!');
    }
  };

  const handleAnalyzeCV = async () => {
    if (!file) return;
    
    setIsAnalyzing(true);
    
    try {
      // Dosyayı FormData ile gönder
      const formData = new FormData();
      formData.append('file', file);
      
      // Together API entegrasyonu
      const response = await fetch('/api/analyze-cv', {
        method: 'POST',
        body: formData,
      });
      
      if (!response.ok) {
        throw new Error('CV analiz işlemi başarısız oldu');
      }
      
      const data = await response.json();
      
      // Başarılı analiz sonrası session storage'a sonuçları kaydet
      // Bu sayede career paths sayfasında kullanabiliriz
      sessionStorage.setItem('cvAnalysisResults', JSON.stringify(data));
      
      // Analiz sonuçlarını state'e kaydet ve modal'ı göster
      setAnalysisResults(data);
      setIsAnalyzing(false);
      setAnalysisComplete(true);
      setShowModal(true);
      
      // Upload history'e ekle
      const historyItem = {
        fileName: fileName || data.fileName,
        date: new Date().toLocaleDateString('tr-TR'),
        status: 'Completed'
      };
      const updatedHistory = [historyItem, ...uploadHistory];
      setUploadHistory(updatedHistory);
      sessionStorage.setItem('cvUploadHistory', JSON.stringify(updatedHistory));
      
      toast.success('CV analizi tamamlandı!');
    } catch (error) {
      console.error('CV analiz hatası:', error);
      toast.error('CV analizi sırasında bir hata oluştu. Lütfen tekrar deneyin.');
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="p-6 w-full">
      <div className="max-w-[1200px] mx-auto">
        <BackButton href="/dashboard" />
      </div>
      <div className="mb-8 max-w-[1200px] mx-auto">
        <h1 className="text-2xl font-semibold mb-2">Upload Employee CV</h1>
        <p className="text-sm text-gray-600">
          Upload a CV to analyze skills and suggest career paths for your employee.
        </p>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6 max-w-[1200px] mx-auto">
        <h2 className="text-lg font-medium mb-4">CV Upload</h2>
        
        {/* Upload Tab */}
        {activeTab === 'upload' && (
        <div className="space-y-6">
          {!file ? (
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
              <div className="mb-4">
                <div className="mx-auto h-12 w-12 text-gray-400 flex items-center justify-center rounded-full bg-gray-100">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="17 8 12 3 7 8"></polyline>
                    <line x1="12" y1="3" x2="12" y2="15"></line>
                  </svg>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                PDF dosyasını seçin veya buraya sürükleyip bırakın
              </p>
              <div className="flex flex-col items-center">
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={handleFileChange}
                  className="hidden"
                  ref={fileInputRef}
                />
                <Button
                  onClick={() => fileInputRef.current?.click()}
                  className="bg-blue-600 hover:bg-blue-700 mb-2"
                >
                  Dosya Seç
                </Button>
                <div 
                  className="border-2 border-dashed border-gray-300 rounded-lg p-8 w-full mt-2 cursor-pointer"
                  onClick={() => fileInputRef.current?.click()}
                  onDragOver={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    
                    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                      const droppedFile = e.dataTransfer.files[0];
                      
                      if (droppedFile.type !== 'application/pdf') {
                        toast.error('Lütfen sadece PDF dosyası yükleyin');
                        return;
                      }
                      
                      if (droppedFile.size > 10 * 1024 * 1024) {
                        toast.error('Dosya boyutu 10MB\'dan küçük olmalıdır');
                        return;
                      }
                      
                      setFile(droppedFile);
                      setFileName(droppedFile.name);
                      toast.success('CV başarıyla yüklendi!');
                    }
                  }}
                >
                  <p className="text-center text-gray-500 text-sm">veya dosyayı buraya sürükleyip bırakın</p>
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Supported formats: PDF (max 10MB)
              </p>
            </div>
          ) : analysisComplete ? (
            <div className="space-y-6">
              <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
                <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-green-800 mb-2">CV Analizi Tamamlandı</h3>
                <p className="text-green-700 mb-4">CV başarıyla analiz edildi ve kariyer yolları oluşturuldu.</p>
                <Button
                  onClick={() => setShowModal(true)}
                  className="bg-blue-600 hover:bg-blue-700 mr-2"
                >
                  Analiz Sonuçlarını Gör
                </Button>
                <Button
                  onClick={() => window.location.href = '/career-paths'}
                  variant="outline"
                  className="border-blue-300 text-blue-700"
                >
                  Kariyer Yollarını İncele
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center p-4 bg-gray-50 rounded-md">
                <div className="mr-4 p-2 bg-blue-100 rounded-md text-blue-600">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                    <polyline points="14 2 14 8 20 8"></polyline>
                    <line x1="16" y1="13" x2="8" y2="13"></line>
                    <line x1="16" y1="17" x2="8" y2="17"></line>
                    <polyline points="10 9 9 9 8 9"></polyline>
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {fileName}
                  </p>
                  <p className="text-xs text-gray-500">
                    PDF Document
                  </p>
                </div>
                <div className="ml-4 flex-shrink-0">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-red-600 hover:text-red-800 hover:bg-red-50"
                    onClick={() => {
                      setFile(null);
                      setFileName(null);
                      setAnalysisComplete(false);
                    }}
                  >
                    Remove
                  </Button>
                </div>
              </div>

              {!analysisComplete ? (
                <Button 
                  onClick={handleAnalyzeCV} 
                  disabled={isAnalyzing}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                >
                  {isAnalyzing ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Analyzing CV...
                    </>
                  ) : (
                    'Analyze CV'
                  )}
                </Button>
              ) : (
                <div className="space-y-4">
                  <div className="bg-green-50 border border-green-200 rounded-md p-4">
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <svg className="h-5 w-5 text-green-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div className="ml-3">
                        <h3 className="text-sm font-medium text-green-800">Analysis Complete</h3>
                        <div className="mt-2 text-sm text-green-700">
                          <p>CV has been successfully analyzed. You can now view career path options.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <Button 
                    asChild
                    className="w-full bg-blue-600 hover:bg-blue-700"
                  >
                    <a href="/career-path">
                      View Career Path Options
                    </a>
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
        )}

        {/* History Tab */}
        {activeTab === 'history' && (
          <div className="space-y-6">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">File Name</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Upload Date</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Status</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {uploadHistory.length > 0 ? (
                    uploadHistory.map((item, index) => (
                      <tr key={index} className="hover:bg-gray-50 transition-colors">
                        <td className="py-3 px-4">
                          <span className="text-sm font-medium text-gray-900">{item.fileName}</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-sm text-gray-700">{item.date}</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            item.status === 'Completed' 
                              ? 'bg-green-100 text-green-700' 
                              : 'bg-yellow-100 text-yellow-700'
                          }`}>
                            {item.status}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <Button 
                            size="sm" 
                            variant="outline"
                            className="border-gray-300"
                            onClick={() => {
                              const url = new URL(window.location.href);
                              url.searchParams.set('tab', 'results');
                              window.location.href = url.toString();
                            }}
                          >
                            View Results
                          </Button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={4} className="py-8 text-center text-gray-500">
                        No upload history yet. Upload a CV to get started.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Results Tab */}
        {activeTab === 'results' && (
          <div className="space-y-6">
            {analysisResults ? (
              <div className="space-y-6">
                {/* Skills Section */}
                <div>
                  <h3 className="text-lg font-medium mb-4">Extracted Skills</h3>
                  <div className="flex flex-wrap gap-2 bg-gray-50 p-4 rounded-lg border border-gray-200">
                    {analysisResults.extractedSkills.map((skill, index) => (
                      <span 
                        key={index} 
                        className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded-full text-sm border border-blue-100"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* Career Paths Section */}
                <div>
                  <h3 className="text-lg font-medium mb-4">Recommended Career Paths</h3>
                  <div className="space-y-4">
                    {analysisResults.careerPaths.map((path) => (
                      <div key={path.id} className="bg-white border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-medium text-lg">{path.pathName}</h4>
                            <p className="text-gray-600 text-sm mt-1">{path.description}</p>
                          </div>
                          <div className="bg-blue-50 px-3 py-1 rounded-full text-blue-700 text-sm">
                            {path.timeToAchieve}
                          </div>
                        </div>
                        
                        <div className="mt-3 grid grid-cols-2 gap-4">
                          <div>
                            <h5 className="text-sm font-medium mb-1">Existing Skills</h5>
                            <div className="flex flex-wrap gap-1">
                              {path.requiredSkills.existing.map((skill, idx) => (
                                <span key={idx} className="px-2 py-0.5 bg-green-50 text-green-700 rounded text-xs">
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div>
                            <h5 className="text-sm font-medium mb-1">Skills to Acquire</h5>
                            <div className="flex flex-wrap gap-1">
                              {path.requiredSkills.toAcquire.map((skill, idx) => (
                                <span key={idx} className="px-2 py-0.5 bg-amber-50 text-amber-700 rounded text-xs">
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button 
                    className="bg-blue-600 hover:bg-blue-700"
                    onClick={() => setShowModal(true)}
                  >
                    View Detailed Analysis
                  </Button>
                  <Button 
                    variant="outline"
                    asChild
                  >
                    <Link href="/career-paths">
                      Explore Career Paths
                    </Link>
                  </Button>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-gray-500">
                <p className="mb-4">No analysis results available.</p>
                <Button 
                  onClick={() => {
                    const url = new URL(window.location.href);
                    url.searchParams.set('tab', 'upload');
                    window.location.href = url.toString();
                  }}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  Upload and Analyze CV
                </Button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* How It Works - Only show on upload tab */}
      {activeTab === 'upload' && (
      <div className="bg-white border border-gray-200 rounded-lg p-6 max-w-[1200px] mx-auto">
        <h2 className="text-lg font-medium mb-4">How It Works</h2>
        <div className="space-y-4">
          <div className="flex items-start">
            <div className="flex-shrink-0 h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mr-3">
              1
            </div>
            <div>
              <h3 className="text-sm font-medium">Upload CV</h3>
              <p className="text-sm text-gray-600">Upload your employee's CV in PDF format.</p>
            </div>
          </div>
          
          <div className="flex items-start">
            <div className="flex-shrink-0 h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mr-3">
              2
            </div>
            <div>
              <h3 className="text-sm font-medium">AI Analysis</h3>
              <p className="text-sm text-gray-600">Our AI analyzes the CV to extract skills, experience, and qualifications.</p>
            </div>
          </div>
          
          <div className="flex items-start">
            <div className="flex-shrink-0 h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mr-3">
              3
            </div>
            <div>
              <h3 className="text-sm font-medium">Career Path Generation</h3>
              <p className="text-sm text-gray-600">Based on the analysis, we generate potential career paths for your employee.</p>
            </div>
          </div>
          
          <div className="flex items-start">
            <div className="flex-shrink-0 h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mr-3">
              4
            </div>
            <div>
              <h3 className="text-sm font-medium">Training Plan</h3>
              <p className="text-sm text-gray-600">Create a personalized training plan to help your employee achieve their career goals.</p>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Analiz Sonuçları Modal */}
      {analysisResults && (
        <Dialog open={showModal} onOpenChange={setShowModal}>
          <DialogContent className="sm:max-w-[800px] max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-xl font-semibold">CV Analiz Sonuçları</DialogTitle>
              <DialogDescription>
                CV'den çıkarılan beceriler ve önerilen kariyer yolları
              </DialogDescription>
            </DialogHeader>
            
            <div className="mt-4 space-y-6">
              {/* Beceriler Bölümü */}
              <div>
                <h3 className="text-lg font-medium mb-2">Tespit Edilen Beceriler</h3>
                <div className="flex flex-wrap gap-2 bg-gray-50 p-4 rounded-lg border border-gray-200">
                  {analysisResults.extractedSkills.map((skill, index) => (
                    <span 
                      key={index} 
                      className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded-full text-sm border border-blue-100"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              
              {/* Kariyer Yolları Özeti */}
              <div>
                <h3 className="text-lg font-medium mb-2">Önerilen Kariyer Yolları</h3>
                <div className="space-y-4">
                  {analysisResults.careerPaths.map((path) => (
                    <div key={path.id} className="bg-white border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-medium text-lg">{path.pathName}</h4>
                          <p className="text-gray-600 text-sm mt-1">{path.description}</p>
                        </div>
                        <div className="bg-blue-50 px-3 py-1 rounded-full text-blue-700 text-sm">
                          {path.timeToAchieve}
                        </div>
                      </div>
                      
                      <div className="mt-3 grid grid-cols-2 gap-4">
                        <div>
                          <h5 className="text-sm font-medium mb-1">Mevcut Beceriler</h5>
                          <div className="flex flex-wrap gap-1">
                            {path.requiredSkills.existing.map((skill, idx) => (
                              <span key={idx} className="px-2 py-0.5 bg-green-50 text-green-700 rounded text-xs">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h5 className="text-sm font-medium mb-1">Geliştirilecek Beceriler</h5>
                          <div className="flex flex-wrap gap-1">
                            {path.requiredSkills.toAcquire.map((skill, idx) => (
                              <span key={idx} className="px-2 py-0.5 bg-amber-50 text-amber-700 rounded text-xs">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Butonlar */}
              <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                <Button 
                  variant="outline" 
                  onClick={() => setShowModal(false)}
                  className="border-gray-300"
                >
                  Kapat
                </Button>
                <Button 
                  className="bg-blue-600 hover:bg-blue-700"
                  asChild
                >
                  <Link href="/career-paths">
                    Detaylı İncele
                  </Link>
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
