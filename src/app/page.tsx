'use client';

import { useState } from 'react';
import ImageUploader from '@/components/ImageUploader';
import ProcessingResult from '@/components/ProcessingResult';

interface ProcessedImage {
  id: string;
  name: string;
  original: string;
  processed: string;
}

export default function Home() {
  const [processing, setProcessing] = useState(false);
  const [results, setResults] = useState<ProcessedImage[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = async (files: FileList) => {
    setProcessing(true);
    setError(null);

    const newResults: ProcessedImage[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const id = Date.now() + i.toString();

      // 转换图像为 Base64
      const reader = new FileReader();
      reader.onload = async (e) => {
        const base64 = e.target?.result as string;

        try {
          const response = await fetch('/api/remove-background', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              image: base64.split(',')[1],
              filename: file.name,
            }),
          });

          const data = await response.json();

          if (data.success) {
            newResults.push({
              id,
              name: file.name,
              original: base64,
              processed: `data:image/png;base64,${data.image}`,
            });

            if (newResults.length === files.length) {
              setResults([...results, ...newResults]);
              setProcessing(false);
            }
          } else {
            throw new Error(data.error || '处理失败');
          }
        } catch (err) {
          setError(err instanceof Error ? err.message : '处理失败');
          setProcessing(false);
        }
      };

      reader.readAsDataURL(file);
    }

    if (files.length === 0) {
      setProcessing(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-600 to-indigo-700 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">
            图像背景移除工具
          </h1>
          <p className="text-xl text-purple-100">
            使用 AI 技术快速移除图像背景
          </p>
        </div>

        <ImageUploader
          onUpload={handleImageUpload}
          disabled={processing}
        />

        {processing && (
          <div className="mt-8 text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-white mb-4"></div>
            <p className="text-white text-lg">正在处理中...</p>
          </div>
        )}

        {error && (
          <div className="mt-8 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            {error}
          </div>
        )}

        {results.length > 0 && (
          <div className="mt-8">
            <h2 className="text-2xl font-bold text-white mb-6">处理结果</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {results.map((result) => (
                <ProcessingResult key={result.id} result={result} />
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
