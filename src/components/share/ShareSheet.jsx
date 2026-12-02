import React, { useEffect, useRef, useState } from 'react';
import Modal from '../ui/Modal.jsx';
import { Share2, Download, Loader2 } from '../icons/index.jsx';

// Generic "share this personalized card" sheet. Pass a `render` function that
// resolves to a PNG Blob (see ../../lib/shareCard.js) and the text to carry
// alongside it; this component handles the preview, the native share-sheet
// path (works on most Android/iOS browsers and attaches the image directly,
// WhatsApp included), and the desktop fallback (download + a WhatsApp Web
// text link, since wa.me can't attach an image by URL).
export default function ShareSheet({ open, onClose, render, fileName = 'jyotishly.png', shareText, title = 'Share' }) {
  const [status, setStatus] = useState('idle'); // idle | loading | ready | error
  const [previewUrl, setPreviewUrl] = useState(null);
  const blobRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    let cancelled = false;
    setStatus('loading');
    render()
      .then((blob) => {
        if (cancelled) return;
        if (!blob) {
          setStatus('error');
          return;
        }
        blobRef.current = blob;
        setPreviewUrl(URL.createObjectURL(blob));
        setStatus('ready');
      })
      .catch(() => {
        if (!cancelled) setStatus('error');
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const shareNative = async () => {
    const blob = blobRef.current;
    if (!blob || !navigator.canShare) return false;
    const file = new File([blob], fileName, { type: 'image/png' });
    if (!navigator.canShare({ files: [file] })) return false;
    try {
      await navigator.share({ files: [file], text: shareText, title });
      return true;
    } catch {
      return false;
    }
  };

  const download = () => {
    if (!previewUrl) return;
    const a = document.createElement('a');
    a.href = previewUrl;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const whatsappLink = `https://wa.me/?text=${encodeURIComponent(shareText || '')}`;

  return (
    <Modal open={open} onClose={onClose} labelledBy="share-sheet-title" title={<h2 id="share-sheet-title" className="text-xl">{title}</h2>}>
      <div className="flex flex-col items-center gap-4">
        <div className="relative aspect-[9/16] w-full max-w-[220px] overflow-hidden rounded-2xl border border-line bg-panel-2">
          {status === 'loading' && (
            <div className="absolute inset-0 flex items-center justify-center">
              <Loader2 className="h-6 w-6 animate-spin text-accent" aria-hidden="true" />
            </div>
          )}
          {status === 'ready' && previewUrl && <img src={previewUrl} alt="" className="h-full w-full object-cover" />}
          {status === 'error' && (
            <div className="absolute inset-0 flex items-center justify-center p-4 text-center text-sm text-muted">
              Couldn’t generate the image — try again in a moment.
            </div>
          )}
        </div>

        <div className="flex w-full flex-col gap-2">
          <button
            type="button"
            className="btn-primary w-full"
            disabled={status !== 'ready'}
            onClick={async () => {
              const shared = await shareNative();
              if (!shared) download();
            }}
          >
            <Share2 className="h-4 w-4" aria-hidden="true" />
            Share
          </button>
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-ghost w-full justify-center">
            Share link on WhatsApp
          </a>
          <button type="button" className="btn-ghost w-full justify-center" disabled={status !== 'ready'} onClick={download}>
            <Download className="h-4 w-4" aria-hidden="true" />
            Download image
          </button>
        </div>

        <p className="text-center text-xs text-muted">
          On most phones, Share opens your share sheet with the image attached — pick WhatsApp there. On desktop, download the image and attach it yourself.
        </p>
      </div>
    </Modal>
  );
}
