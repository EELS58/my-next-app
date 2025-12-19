'use client';

import { useState, useEffect, useRef } from 'react';

export default function CallPage() {
  const [callStatus, setCallStatus] = useState<'Idle' | 'Ringing' | 'Connected' | 'Ended'>('Idle');
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [timer, setTimer] = useState(0);
  const timerRef = useRef<NodeJS.Timer | null>(null);

  // Start call
  const startCall = () => {
    setCallStatus('Ringing');
    setTimer(0);
    setIsMuted(false);
    setIsVideoOn(true);

    setTimeout(() => {
      setCallStatus('Connected');
    }, 2000); // simulate ringing
  };

  // End call
  const endCall = () => {
    setCallStatus('Ended');
    if (timerRef.current) clearInterval(timerRef.current);
  };

  // Timer for connected call
  useEffect(() => {
    if (callStatus === 'Connected') {
      timerRef.current = setInterval(() => setTimer((t) => t + 1), 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [callStatus]);

  // Format timer as mm:ss
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100 p-4">
      <h1 className="text-3xl font-bold mb-6">Audio/Video Call Simulation</h1>

      {/* Call Status */}
      <div className="mb-6 text-xl font-semibold">
        Status: <span className="text-blue-600">{callStatus}</span>
      </div>

      {/* Video Screen */}
      <div
        className={`w-80 h-48 mb-6 bg-gray-300 rounded-xl flex items-center justify-center ${
          isVideoOn ? '' : 'bg-gray-500'
        }`}
      >
        {callStatus === 'Connected' || callStatus === 'Ringing' ? (
          <span className="text-gray-700">{isVideoOn ? 'Video On' : 'Video Off'}</span>
        ) : (
          <span className="text-gray-700">No Call</span>
        )}
      </div>

      {/* Timer */}
      {callStatus === 'Connected' && (
        <div className="mb-6 text-lg">Call Timer: {formatTime(timer)}</div>
      )}

      {/* Controls */}
      <div className="flex gap-4">
        {callStatus === 'Idle' && (
          <button
            onClick={startCall}
            className="px-4 py-2 bg-green-600 text-white rounded"
          >
            Start Call
          </button>
        )}

        {(callStatus === 'Connected' || callStatus === 'Ringing') && (
          <>
            <button
              onClick={() => setIsMuted(!isMuted)}
              className={`px-4 py-2 rounded border ${
                isMuted ? 'bg-red-600 text-white' : 'bg-gray-200'
              }`}
            >
              {isMuted ? 'Unmute' : 'Mute'}
            </button>

            <button
              onClick={() => setIsVideoOn(!isVideoOn)}
              className={`px-4 py-2 rounded border ${
                isVideoOn ? 'bg-blue-600 text-white' : 'bg-gray-200'
              }`}
            >
              {isVideoOn ? 'Video Off' : 'Video On'}
            </button>

            <button
              onClick={endCall}
              className="px-4 py-2 bg-red-600 text-white rounded"
            >
              End Call
            </button>
          </>
        )}

        {callStatus === 'Ended' && (
          <button
            onClick={() => setCallStatus('Idle')}
            className="px-4 py-2 bg-gray-600 text-white rounded"
          >
            Reset
          </button>
        )}
      </div>
    </div>
  );
}
