import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CheckIcon, TrashIcon } from './components/icons';

const App: React.FC = () => {
  const [inputText, setInputText] = useState<string>('');
  const [outputText, setOutputText] = useState<string>('');
  const [isCopied, setIsCopied] = useState<boolean>(false);

  // Effect to automatically process text when input changes
  useEffect(() => {
    if (!inputText.trim()) {
      setOutputText('');
      return;
    }

    const paragraphs = inputText
      // Split the text into chunks based on the '✓' symbol.
      // The regex /✓\s*/ splits by the checkmark and any following whitespace.
      .split(/✓\s*/)
      // Filter out any empty strings that result from the split (e.g., from the start).
      .filter(p => p.trim() !== '');

    const formattedParagraphs = paragraphs.map(paragraphBlock => {
      // For each block, split it into lines and remove any empty lines.
      const lines = paragraphBlock.split('\n').filter(l => l.trim() !== '');
      if (lines.length === 0) {
        return ''; // Should not happen due to the filter above, but for safety.
      }
      
      // The first line is the heading.
      const heading = lines[0].trim();
      // The rest of the lines are the content.
      const content = lines.slice(1).join(' ').trim();
      
      // Combine heading and content. If there's no content, just return the heading.
      return content ? `${heading}: ${content}` : heading;
    });

    // Join the formatted paragraphs with a double newline to create a blank line between them.
    const newOutputText = formattedParagraphs.join('\n\n');
    setOutputText(newOutputText);
  }, [inputText]);


  // Effect to automatically copy output text to clipboard when it changes
  useEffect(() => {
    if (outputText) {
      navigator.clipboard.writeText(outputText).then(() => {
        setIsCopied(true);
        const timer = setTimeout(() => setIsCopied(false), 2000);
        // Cleanup timeout on component unmount or if outputText changes again
        return () => clearTimeout(timer);
      });
    } else {
      setIsCopied(false);
    }
  }, [outputText]);

  const handleClear = () => {
    setInputText('');
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-900 text-slate-200 font-sans">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 flex flex-col items-center">
        <div className="w-full max-w-6xl flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="input-text" className="text-sm font-medium text-slate-400">
                Input Text
              </label>
              <textarea
                id="input-text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Paste your text here...
For example:
✓ Strategic Planning and Vision
Effective growth starts with a clear
sense of direction.
✓ Data-Driven Decision Making
Modern businesses thrive on data,
not assumptions."
                className="w-full h-64 md:h-96 p-4 bg-slate-800 border border-slate-700 rounded-lg resize-y focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow duration-200 text-slate-300 placeholder:text-slate-500"
              />
            </div>
            <div className="flex flex-col gap-2">
               <div className="flex justify-between items-center h-5">
                  <label htmlFor="output-text" className="text-sm font-medium text-slate-400">
                    Cleaned Text
                  </label>
                  {isCopied && (
                    <div className="flex items-center gap-1.5 text-green-400" role="status" aria-live="polite">
                      <CheckIcon className="w-4 h-4" />
                      <span className="text-sm font-medium">Copied to clipboard!</span>
                    </div>
                  )}
              </div>
              <div className="relative w-full h-64 md:h-96">
                 <textarea
                  id="output-text"
                  value={outputText}
                  readOnly
                  placeholder="Your cleaned text will appear here automatically..."
                  className="w-full h-full p-4 bg-slate-800/50 border border-slate-700 rounded-lg resize-y focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow duration-200 text-slate-300 placeholder:text-slate-500"
                />
              </div>
            </div>
          </div>
          <div className="flex items-center justify-center pt-4">
            <button
              onClick={handleClear}
              className="w-full sm:w-auto px-6 py-3 bg-slate-700 text-slate-300 font-semibold rounded-lg hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-slate-500 transition-colors duration-200 flex items-center justify-center gap-2"
            >
              <TrashIcon className="w-5 h-5" />
              Clear All
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;