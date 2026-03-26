'use client';

interface ProcessedImage {
  id: string;
  name: string;
  original: string;
  processed: string;
}

interface ProcessingResultProps {
  result: ProcessedImage;
}

export default function ProcessingResult({ result }: ProcessingResultProps) {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = result.processed;
    link.download = `removed-bg-${result.name}`;
    link.click();
  };

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-lg">
      <div className="p-4 bg-gray-50 border-b">
        <h3 className="font-semibold text-gray-800 truncate">{result.name}</h3>
      </div>

      <div className="p-4">
        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-600 mb-2">原始图像</p>
            <div className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden">
              <img
                src={result.original}
                alt={result.name}
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          <div>
            <p className="text-sm text-gray-600 mb-2">处理后</p>
            <div className="relative aspect-square bg-transparent rounded-lg overflow-hidden border-2 border-dashed border-gray-300">
              <img
                src={result.processed}
                alt={`${result.name} (processed)`}
                className="w-full h-full object-contain"
                style={{
                  backgroundImage: 'repeating-conic-gradient(#ccc 0% 25%, #fff 0% 50%) 50% / 20px 20px',
                }}
              />
            </div>
          </div>
        </div>

        <button
          onClick={handleDownload}
          className="mt-4 w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-purple-700 hover:to-indigo-700 transition-colors duration-200"
        >
          下载处理后的图像
        </button>
      </div>
    </div>
  );
}
