import { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Languages,
  ChevronDown,
} from 'lucide-react';
import { useVisualizerStore } from '../../store/visualizer.store';
import { useAvailableVoices, hasVoiceForLang } from '../../hooks/useNarration';
import { SUPPORTED_LANGUAGES, getLangByCode } from '../../config/languages';

interface Props {
  totalSteps: number;
  onNext: () => void;
  onPrev: () => void;
  onReset: () => void;
}

const SPEED_OPTIONS = [0.5, 1, 1.5, 2, 3];

export function VisualizerControls({ totalSteps, onNext, onPrev, onReset }: Props) {
  const {
    stepIndex, isPlaying, speed, isMuted, isCompleted,
    selectedLang, togglePlay, setSpeed, toggleMute, setLang,
  } = useVisualizerStore();

  const availableVoices = useAvailableVoices();
  const [langOpen, setLangOpen] = useState(false);
  const progress = totalSteps > 1 ? (stepIndex / (totalSteps - 1)) * 100 : 0;

  const currentLang = getLangByCode(selectedLang);
  const voicesLoaded = availableVoices.length > 0;
  const currentHasVoice = !voicesLoaded || hasVoiceForLang(selectedLang, availableVoices);

  // Show all languages; mark which ones are installed
  const displayLangs = SUPPORTED_LANGUAGES;

  return (
    <div className="space-y-4">
      {/* Progress bar */}
      <div className="space-y-1">
        <div className="flex justify-between text-xs text-slate-400">
          <span>Step {stepIndex + 1} of {totalSteps}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-indigo-500 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Main controls */}
      <div className="flex items-center justify-center gap-3">
        <button
          onClick={onPrev}
          disabled={stepIndex === 0}
          className="flex items-center gap-1 px-4 py-2 rounded-lg bg-slate-700 text-slate-300 hover:bg-slate-600 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors text-sm font-medium"
        >
          <ChevronLeft size={16} /> Prev
        </button>

        <button
          onClick={isCompleted ? onReset : togglePlay}
          className={`flex items-center gap-2 px-6 py-2 rounded-lg font-medium text-sm transition-colors ${
            isCompleted
              ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
              : isPlaying
              ? 'bg-amber-600 hover:bg-amber-500 text-white'
              : 'bg-indigo-600 hover:bg-indigo-500 text-white'
          }`}
        >
          {isCompleted ? <><RotateCcw size={16} /> Restart</>
            : isPlaying ? <><Pause size={16} /> Pause</>
            : <><Play size={16} /> Play</>}
        </button>

        <button
          onClick={onNext}
          disabled={isCompleted}
          className="flex items-center gap-1 px-4 py-2 rounded-lg bg-slate-700 text-slate-300 hover:bg-slate-600 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors text-sm font-medium"
        >
          Next <ChevronRight size={16} />
        </button>
      </div>

      {/* Speed + Audio + Language */}
      <div className="flex flex-wrap items-center justify-center gap-4">
        {/* Speed */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400">Speed:</span>
          <div className="flex gap-1">
            {SPEED_OPTIONS.map((s) => (
              <button
                key={s}
                onClick={() => setSpeed(s)}
                className={`px-2 py-1 rounded text-xs font-mono transition-colors ${
                  speed === s
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-700 text-slate-400 hover:bg-slate-600 hover:text-white'
                }`}
              >
                {s}x
              </button>
            ))}
          </div>
        </div>

        {/* Audio toggle */}
        <button
          onClick={toggleMute}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-colors ${
            isMuted
              ? 'bg-slate-700 text-slate-500 hover:text-slate-300'
              : 'bg-slate-700 text-indigo-400 hover:text-indigo-300'
          }`}
        >
          {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
          {isMuted ? 'Audio Off' : 'Audio On'}
        </button>

        {/* Language selector */}
        <div className="relative">
          <button
            onClick={() => setLangOpen(!langOpen)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-colors ${
              !currentHasVoice && !isMuted
                ? 'bg-amber-900/40 border border-amber-800/60 text-amber-400'
                : 'bg-slate-700 text-slate-300 hover:text-white hover:bg-slate-600'
            }`}
          >
            <Languages size={14} />
            <span>{currentLang.flag} {currentLang.label}</span>
            {!currentHasVoice && <span className="text-amber-500 text-xs">!</span>}
            <ChevronDown size={12} className={`transition-transform ${langOpen ? 'rotate-180' : ''}`} />
          </button>

          {langOpen && (
            <div className="absolute bottom-full mb-2 left-0 z-50 w-64 bg-slate-800 border border-slate-700 rounded-xl shadow-xl overflow-hidden">
              <div className="px-3 py-2 border-b border-slate-700 text-xs text-slate-400 font-medium">
                Audio Language
              </div>
              <div className="max-h-64 overflow-y-auto">
                {displayLangs.map((lang) => {
                  const installed = hasVoiceForLang(lang.code, availableVoices);
                  return (
                    <button
                      key={lang.code}
                      onClick={() => { setLang(lang.code); setLangOpen(false); }}
                      className={`w-full text-left flex items-center gap-2.5 px-3 py-2 text-sm transition-colors ${
                        selectedLang === lang.code
                          ? 'bg-indigo-900/50 text-indigo-300'
                          : installed
                          ? 'text-slate-300 hover:bg-slate-700 hover:text-white'
                          : 'text-slate-500 hover:bg-slate-700/50'
                      }`}
                    >
                      <span className="text-base">{lang.flag}</span>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium flex items-center gap-1.5">
                          {lang.label}
                          {installed
                            ? <span className="text-emerald-500 text-xs">●</span>
                            : <span className="text-slate-600 text-xs">○</span>}
                        </div>
                        <div className="text-xs text-slate-500">{lang.nativeLabel}</div>
                      </div>
                      {selectedLang === lang.code && (
                        <span className="text-indigo-400 text-xs flex-shrink-0">✓</span>
                      )}
                    </button>
                  );
                })}
              </div>
              <div className="px-3 py-2 border-t border-slate-700 space-y-1">
                <div className="text-xs text-slate-400">
                  <span className="text-emerald-500">●</span> Installed &nbsp;
                  <span className="text-slate-600">○</span> Not installed
                </div>
                <div className="text-xs text-slate-500">
                  To add Tamil: Windows Settings → Time &amp; Language → Language → Add <strong className="text-slate-400">Tamil (India)</strong>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
