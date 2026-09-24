import React, { useState } from 'react';
import { Play, Pause, Volume2, VolumeX, Info, Radio } from 'lucide-react';
import { ambientAudio } from '../../utils/audioEngine';
import { getAssetUrl } from '../../utils/assetHelper';

export const AudioExperienceSection: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.6);
  const [isMuted, setIsMuted] = useState(false);

  const togglePlayback = () => {
    if (isPlaying) {
      ambientAudio.pause();
      setIsPlaying(false);
    } else {
      ambientAudio.setVolume(isMuted ? 0 : volume);
      ambientAudio.play();
      setIsPlaying(true);
    }
  };

  const handleVolumeChange = (newVol: number) => {
    setVolume(newVol);
    if (isMuted && newVol > 0) {
      setIsMuted(false);
    }
    ambientAudio.setVolume(newVol);
  };

  const toggleMute = () => {
    if (isMuted) {
      setIsMuted(false);
      ambientAudio.setVolume(volume);
    } else {
      setIsMuted(true);
      ambientAudio.setVolume(0);
    }
  };

  return (
    <section className="py-24 bg-[#101112] border-t border-[#2E3236] relative overflow-hidden">
      {/* Background Cymatic Waveform visual - balanced right side */}
      <div className="absolute right-0 sm:right-4 md:right-8 lg:right-14 xl:right-20 top-1/2 -translate-y-1/2 w-[380px] h-[380px] md:w-[460px] md:h-[460px] lg:w-[520px] lg:h-[520px] opacity-25 pointer-events-none select-none">
        <img 
          src={getAssetUrl('images/products/sonara-sound-wave.png')} 
          alt="" 
          className="w-full h-full object-contain filter invert drop-shadow-2xl" 
          aria-hidden="true"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-mono uppercase tracking-[0.25em] text-[#D9F279] mb-3 flex items-center gap-2">
            <Radio className="w-3.5 h-3.5" />
            Synthesizer Lab / Dynamic Harmonic Preview
          </p>
          <h2 className="text-3xl md:text-5xl font-light uppercase tracking-tight text-[#F1F0EA]">
            The Harmonic Floor
          </h2>
          <p className="text-sm md:text-base text-[#ADB2B6] mt-4 leading-relaxed">
            Listen to an analog harmonic drone generated entirely within your browser via the Web Audio API. Pure sine and triangle waveforms with subtle sub-acoustic modulation allow you to assess transparency across the sonic spectrum.
          </p>
        </div>

        {/* Player Surface */}
        <div className="bg-[#1C1E20] border border-[#2E3236] rounded-xl p-8 max-w-3xl">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-[#2E3236]">
            {/* Play/Pause Button */}
            <div className="flex items-center gap-4">
              <button
                onClick={togglePlayback}
                className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${
                  isPlaying 
                    ? 'bg-[#D9F279] text-[#101112] shadow-lg shadow-[#D9F279]/20' 
                    : 'bg-[#F1F0EA] text-[#101112] hover:bg-[#D9F279]'
                }`}
                aria-label={isPlaying ? 'Pause acoustic preview' : 'Play acoustic preview'}
              >
                {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-0.5" />}
              </button>

              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-[#F1F0EA]">
                  {isPlaying ? 'Now Synthesizing' : 'Harmonic Cluster (D-Minor 9th)'}
                </p>
                <p className="text-xs font-mono text-[#ADB2B6] mt-0.5">
                  {isPlaying ? 'Active 480 Hz Dynamic Low-Pass Resonance' : 'User-Initiated Web Audio Synthesis'}
                </p>
              </div>
            </div>

            {/* Visualizer bars when active */}
            <div className="flex items-end gap-1.5 h-8 bg-[#101112] px-4 py-2 rounded-lg border border-[#2E3236]">
              {[0.4, 0.9, 0.6, 1.0, 0.7, 0.5, 0.8, 0.3].map((height, i) => (
                <span
                  key={i}
                  className={`w-1 rounded-full transition-all duration-300 ${
                    isPlaying ? 'bg-[#D9F279]' : 'bg-[#2E3236]'
                  }`}
                  style={{
                    height: isPlaying ? `${Math.max(15, height * 100)}%` : '20%',
                  }}
                />
              ))}
            </div>
          </div>

          {/* Controls: Volume */}
          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4 flex-1 max-w-sm">
              <button
                onClick={toggleMute}
                className="text-[#ADB2B6] hover:text-[#F1F0EA] p-1 transition-colors"
                aria-label={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted || volume === 0 ? <VolumeX className="w-5 h-5 text-red-400" /> : <Volume2 className="w-5 h-5" />}
              </button>

              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={isMuted ? 0 : volume}
                onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                className="w-full h-1 bg-[#101112] rounded-lg appearance-none cursor-pointer accent-[#D9F279]"
                aria-label="Volume Slider"
              />

              <span className="text-xs font-mono text-[#ADB2B6] w-12 text-right">
                {Math.round((isMuted ? 0 : volume) * 100)}%
              </span>
            </div>

            <div className="text-[11px] text-[#6F767C] font-mono uppercase tracking-wider">
              Sample rate: 44.1 kHz 24-Bit Linear
            </div>
          </div>

          {/* Mandatory Audio Disclaimer Note */}
          <div className="mt-6 pt-5 border-t border-[#2E3236]/60 flex items-start gap-2.5 text-xs text-[#ADB2B6]">
            <Info className="w-4 h-4 text-[#D9F279] shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong>Technical Notice:</strong> This preview is an in-browser harmonic sound generator provided for experiential interaction. It demonstrates acoustic frequency response concepts and is <em>not a simulated proof of physical headphone playback quality</em>. Audio will never autoplay.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
