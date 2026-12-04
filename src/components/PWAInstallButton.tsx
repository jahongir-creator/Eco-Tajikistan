import { Download, Share, X } from 'lucide-react';
import React, { useState } from 'react';
import { UIStrings } from '../data/translations';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  strings: UIStrings['pwa'];
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ strings }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl bg-[#1E6B45] text-white text-xs font-semibold hover:bg-[#165335] active:scale-[0.98] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Download className="w-3.5 h-3.5" aria-hidden="true" />
        <span>{strings.installBtn}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex items-center gap-1.5 min-h-[38px] px-2.5 py-1.5 rounded-xl border border-[#D4CCB8] bg-[#FDFCF9] text-[#132A1E] text-xs font-semibold hover:bg-[#EFEAD9] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Share className="w-3.5 h-3.5 text-[#1E6B45]" aria-hidden="true" />
          <span>{strings.installIOSBtn}</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/45 backdrop-blur-xs p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
          >
            <div className="w-full max-w-sm rounded-2xl bg-[#FDFCF9] border border-[#E5DFD0] p-6 shadow-xl">
              <div className="flex items-start justify-between gap-3">
                <h3 id="ios-install-title" className="font-display text-lg font-semibold text-[#132A1E]">
                  {strings.iosTitle}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label={strings.close}
                  className="min-h-[40px] min-w-[40px] -mt-1 -mr-1 flex items-center justify-center rounded-xl text-[#4A5D52] hover:bg-[#EFEAD9] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#3B4F43] whitespace-pre-line">
                {strings.iosSteps}
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 w-full min-h-[44px] rounded-xl bg-[#1E6B45] text-white text-sm font-semibold hover:bg-[#165335] transition-colors cursor-pointer"
              >
                {strings.close}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
