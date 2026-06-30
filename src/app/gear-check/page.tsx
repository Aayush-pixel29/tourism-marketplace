'use client';

import { useState } from 'react';
import Link from 'next/link';
import CheckoutButton from '../components/CheckoutButton'; // Make sure the path matches your structure

// Static mock data for gear rental pricing
const RENTAL_PRICES: Record<string, number> = {
  "Hiking Shoes / Boot": 250,
  "Rain Jacket / Umbrella": 150,
  "Trekking Backpack": 300,
  "Water Bottle": 50,
  "Daypack": 100
};

export default function GearCheckPage() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<{ detected: string[], missing: string[], safe_to_go: boolean } | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setPreviewUrl(URL.createObjectURL(selectedFile));
      setResults(null);
    }
  };

  const handleAnalyze = async () => {
    if (!file) return;
    
    setIsLoading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('https://adventure-backend-7rqw.onrender.com/api/gear-check', {
        method: 'POST',
        body: formData,
      });
      
      const data = await response.json();
      setResults(data);
    } catch (error) {
      console.error("Error analyzing image:", error);
      alert("Failed to connect to the AI server. Ensure it is running on port 8000.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-sm border border-gray-100 p-8">
        <div className="mb-4">
          <Link href="/" className="text-sm text-blue-600 hover:underline">← Back to Home</Link>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Smart Gear Checker</h1>
        <p className="text-gray-500 mb-8">Upload a photo of your packed gear to verify essential safety items before setting out.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Left Column: Upload */}
          <div className="space-y-4">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:bg-gray-50 transition-colors">
              <input 
                type="file" 
                accept="image/*" 
                onChange={handleFileChange}
                className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
              />
            </div>

            {previewUrl && (
              <div className="mt-4">
                <img src={previewUrl} alt="Gear preview" className="rounded-lg max-h-64 object-cover mx-auto" />
              </div>
            )}

            <button 
              onClick={handleAnalyze}
              disabled={!file || isLoading}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-4 rounded-lg disabled:opacity-50 transition-colors"
            >
              {isLoading ? 'Analyzing with AI...' : 'Analyze Gear'}
            </button>
          </div>

          {/* Right Column: AI Analysis Report */}
          <div>
            {results ? (
              <div className="bg-gray-50 rounded-lg p-6 border border-gray-100 h-full">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  {results.safe_to_go ? '✅ Ready to Go!' : '⚠️ Checklist Status'}
                </h3>
                
                <div className="mb-6">
                  <h4 className="font-semibold text-green-700 mb-2">Detected items:</h4>
                  {results.detected.length > 0 ? (
                    <ul className="list-disc pl-5 space-y-1 text-gray-700">
                      {results.detected.map(item => <li key={item}>{item}</li>)}
                    </ul>
                  ) : (
                    <p className="text-sm text-gray-500">No standard gear detected yet.</p>
                  )}
                </div>

                <div>
                  <h4 className="font-semibold text-red-700 mb-2">Missing Essentials:</h4>
                  {results.missing.length > 0 ? (
                    <ul className="list-disc pl-5 space-y-1 text-gray-700">
                      {results.missing.map(item => <li key={item}>{item}</li>)}
                    </ul>
                  ) : (
                    <p className="text-sm text-green-600 font-medium">Excellent! You have all essentials packed.</p>
                  )}
                </div>
              </div>
            ) : (
              <div className="border border-gray-200 rounded-lg p-6 h-full flex items-center justify-center text-gray-400 text-center">
                Upload and analyze a photo to generate your safety validation checklist.
              </div>
            )}
          </div>
        </div>

        {/* Dynamic Rental Section */}
        {results && results.missing.length > 0 && (
          <div className="border-t border-gray-200 pt-8 mt-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Rent Missing Items</h3>
            <p className="text-gray-500 mb-6">Don't worry! You can rent the missing items instantly from our verified local vendors.</p>
            
            <div className="space-y-4">
              {results.missing.map((item) => (
                <div key={item} className="flex items-center justify-between p-4 bg-orange-50/50 rounded-xl border border-orange-100">
                  <div>
                    <h4 className="font-bold text-gray-900">{item}</h4>
                    <p className="text-sm text-gray-500">Premium Quality • Cleaned & Sanitized</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-bold text-lg text-gray-900">₹{RENTAL_PRICES[item]}/day</span>
                    <CheckoutButton amount={RENTAL_PRICES[item]} itemName={`Rental: ${item}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}