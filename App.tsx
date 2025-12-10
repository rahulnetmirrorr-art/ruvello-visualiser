import React, { useState } from 'react';
import { Header } from './components/Header';
import { ImageUpload } from './components/ImageUpload';
import { MaterialSelector } from './components/MaterialSelector';
import { PreviewSection } from './components/PreviewSection';
import { generateStoneVisualization } from './services/geminiService';
import { StoneCategory, Surface, VisualizationState } from './types';
import { STONE_DATA } from './constants';
import { Wand2, AlertTriangle, RefreshCcw } from 'lucide-react';

export default function App() {
  const [state, setState] = useState<VisualizationState>({
    originalImage: null,
    originalPreviewUrl: null,
    generatedImage: null,
    selectedCategory: StoneCategory.Granite,
    selectedStoneId: 'g-1', // Default to first granite
    selectedSurfaces: [],
    isGenerating: false,
    error: null,
  });

  const handleImageSelect = (file: File) => {
    const previewUrl = URL.createObjectURL(file);
    setState(prev => ({
      ...prev,
      originalImage: file,
      originalPreviewUrl: previewUrl,
      generatedImage: null, // Reset generated when new image uploaded
      error: null
    }));
  };

  const handleClearImage = () => {
    if (state.originalPreviewUrl) {
      URL.revokeObjectURL(state.originalPreviewUrl);
    }
    setState(prev => ({
      ...prev,
      originalImage: null,
      originalPreviewUrl: null,
      generatedImage: null,
      error: null
    }));
  };

  const handleCategoryChange = (category: StoneCategory) => {
    // Find first stone in new category to reset selection
    const firstStone = STONE_DATA.find(s => s.category === category);
    setState(prev => ({
      ...prev,
      selectedCategory: category,
      selectedStoneId: firstStone ? firstStone.id : prev.selectedStoneId
    }));
  };

  const handleStoneChange = (stoneId: string) => {
    setState(prev => ({ ...prev, selectedStoneId: stoneId }));
  };

  const handleSurfaceToggle = (surface: Surface) => {
    setState(prev => {
      const current = prev.selectedSurfaces;
      const exists = current.includes(surface);
      return {
        ...prev,
        selectedSurfaces: exists 
          ? current.filter(s => s !== surface)
          : [...current, surface]
      };
    });
  };

  const handleGenerate = async () => {
    if (!state.originalImage) {
      setState(prev => ({ ...prev, error: "Please upload an image first." }));
      return;
    }
    if (state.selectedSurfaces.length === 0) {
      setState(prev => ({ ...prev, error: "Please select at least one surface to apply the stone." }));
      return;
    }

    setState(prev => ({ ...prev, isGenerating: true, error: null }));

    try {
      const selectedStone = STONE_DATA.find(s => s.id === state.selectedStoneId);
      if (!selectedStone) throw new Error("Invalid stone selected");

      const generatedUrl = await generateStoneVisualization(
        state.originalImage,
        selectedStone,
        state.selectedSurfaces
      );

      setState(prev => ({
        ...prev,
        generatedImage: generatedUrl,
        isGenerating: false
      }));
    } catch (error) {
      let errorMessage = "An error occurred during generation.";
      if (error instanceof Error) {
        errorMessage = error.message;
      }
      setState(prev => ({
        ...prev,
        isGenerating: false,
        error: errorMessage
      }));
    }
  };

  const resetGeneration = () => {
    setState(prev => ({ ...prev, generatedImage: null, error: null }));
  };

  const canGenerate = !!state.originalImage && state.selectedSurfaces.length > 0;

  return (
    <div className="min-h-screen bg-luxury-cream flex flex-col">
      <Header />

      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
          
          {/* Left Controls Panel */}
          <div className="lg:col-span-5 xl:col-span-4 space-y-6">
            
            {/* 1. Upload Section */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <ImageUpload 
                onImageSelected={handleImageSelect}
                onClear={handleClearImage}
                currentImagePreview={state.originalPreviewUrl}
              />
            </div>

            {/* 2. Controls Section */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 relative overflow-hidden">
              {!state.originalImage && (
                <div className="absolute inset-0 bg-white/60 z-10 flex items-center justify-center backdrop-blur-[1px]">
                  <p className="text-gray-400 font-medium px-6 text-center">Upload an image to unlock controls</p>
                </div>
              )}
              
              <MaterialSelector 
                selectedCategory={state.selectedCategory}
                selectedStoneId={state.selectedStoneId}
                selectedSurfaces={state.selectedSurfaces}
                onCategoryChange={handleCategoryChange}
                onStoneChange={handleStoneChange}
                onSurfaceToggle={handleSurfaceToggle}
              />

              <div className="mt-8 pt-6 border-t border-gray-100">
                {state.error && (
                  <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>{state.error}</span>
                  </div>
                )}

                {state.generatedImage ? (
                  <button
                    onClick={resetGeneration}
                    className="w-full py-4 bg-charcoal text-white rounded-lg font-serif text-lg hover:bg-charcoal-light transition-colors shadow-lg flex items-center justify-center gap-2"
                  >
                    <RefreshCcw className="w-5 h-5" />
                    Reset & Try Another Stone
                  </button>
                ) : (
                  <button
                    onClick={handleGenerate}
                    disabled={!canGenerate || state.isGenerating}
                    className={`w-full py-4 rounded-lg font-serif text-lg transition-all shadow-lg flex items-center justify-center gap-2
                      ${canGenerate && !state.isGenerating 
                        ? 'bg-gold hover:bg-gold-light text-white transform hover:-translate-y-1' 
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
                  >
                    {state.isGenerating ? (
                      "Processing..."
                    ) : (
                      <>
                        <Wand2 className="w-5 h-5" />
                        Generate Visualization
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right Preview Panel */}
          <div className="lg:col-span-7 xl:col-span-8 lg:h-[calc(100vh-140px)] sticky top-24">
            <PreviewSection 
              originalImagePreview={state.originalPreviewUrl}
              generatedImage={state.generatedImage}
              isLoading={state.isGenerating}
            />
          </div>

        </div>
      </main>

      <footer className="bg-white border-t border-gray-200 py-6 mt-12">
        <div className="container mx-auto px-4 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Ruvello Global Visualizer. Powered by Gemini AI.</p>
        </div>
      </footer>
    </div>
  );
}