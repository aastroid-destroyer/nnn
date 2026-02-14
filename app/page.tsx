'use client';

import { useState, useEffect } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';

interface Heart {
  id: number;
  left: number;
  delay: number;
  duration: number;
}

export default function LoveLetter() {
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [audioElement, setAudioElement] = useState<HTMLAudioElement | null>(null);
  const [hearts, setHearts] = useState<Heart[]>([]);
  const [isClient, setIsClient] = useState(false);

  // Initialize client-side state
  useEffect(() => {
    setIsClient(true);
    // Generate hearts only on client
    const generatedHearts = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 2,
      duration: 8 + Math.random() * 4,
    }));
    setHearts(generatedHearts);
  }, []);

  // Initialize audio element
  useEffect(() => {
    const audio = new Audio('data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAAB9AAACABAAZGF0YQIAAAAAAA==');
    audio.loop = true;
    setAudioElement(audio);
    return () => {
      audio.pause();
      audio.currentTime = 0;
    };
  }, []);

  // Toggle audio playback
  const toggleAudio = () => {
    if (!audioElement) return;
    if (isAudioPlaying) {
      audioElement.pause();
    } else {
      audioElement.play().catch(() => {
        console.log('Audio playback not available');
      });
    }
    setIsAudioPlaying(!isAudioPlaying);
  };

  // Floating hearts component
  const FloatingHearts = () => {
    if (!isClient) return null;

    return (
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {hearts.map((heart) => (
          <div
            key={heart.id}
            className="absolute text-rose opacity-30 font-playfair text-2xl float-hearts"
            style={{
              left: `${heart.left}%`,
              bottom: '-10px',
              animationDelay: `${heart.delay}s`,
              animationDuration: `${heart.duration}s`,
            }}
          >
            ♡
          </div>
        ))}
      </div>
    );
  };

  // Gradient background with subtle texture
  const BackgroundGradient = () => (
    <div className="fixed inset-0 -z-20 pointer-events-none">
      {/* Main gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-cream to-soft-pink opacity-100"></div>
      
      {/* Subtle radial gradients for depth */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blush rounded-full filter blur-3xl opacity-20"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-rose rounded-full filter blur-3xl opacity-15"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-muted-rose rounded-full filter blur-3xl opacity-10"></div>
    </div>
  );

  return (
    <>
      <BackgroundGradient />
      <FloatingHearts />

      {/* Audio Toggle Button */}
      <button
        onClick={toggleAudio}
        className="fixed top-6 right-6 z-40 p-3 rounded-full glass hover:scale-110 transition-transform duration-300 shadow-lg"
        aria-label="Toggle background music"
        title="Toggle soft romantic piano"
      >
        {isAudioPlaying ? (
          <Volume2 className="w-5 h-5 text-rose" />
        ) : (
          <VolumeX className="w-5 h-5 text-rose" />
        )}
      </button>

      {/* Music indicator dot */}
      {isAudioPlaying && (
        <div className="fixed top-6 right-16 z-40 flex items-center gap-2">
          <span className="text-xs font-poppins text-rose opacity-70">Playing soft piano</span>
          <Music className="w-4 h-4 text-rose animate-pulse" />
        </div>
      )}

      {/* Main Content */}
      <main className="min-h-screen flex items-center justify-center px-4 py-8 sm:py-12 md:py-16">
        <div className="w-full max-w-2xl">
          {/* Header Section */}
          <header className="text-center mb-8 fade-in md:mb-12">
            <div className="inline-block mb-4">
              <div className="text-6xl md:text-7xl mb-2 glow-text">♡</div>
            </div>
            <h1 className="font-playfair text-4xl md:text-5xl text-rose mb-3 md:mb-4 leading-tight">
              Subaah..
            </h1>
            <p className="font-poppins text-sm md:text-base text-muted-foreground tracking-widest uppercase letter-spacing">
              Sorry Tomar Headache howar Jonno
            </p>
          </header>

          {/* Letter Card */}
          <article className="glass rounded-3xl p-8 sm:p-10 md:p-12 mb-8 fade-in-delayed shadow-2xl">
            {/* Bengali Love Letter Text */}
            <div className="space-y-6 text-justify">
              {/* Paragraph 1 */}
              <p className="font-poppins text-base md:text-lg leading-relaxed text-foreground fade-in-more-delayed">
                তুমি যদি আমায় জিজ্ঞেস করো— কতবার তুমি আমার মনে পড়েছো? আমি বলবো— মাত্র একবার; কারণ তুমি একবা‌র এসে আর কখনোই ফিরে যাওনি। তোমাকে ভোলার জন্য আমি যে পথই বেছে নিয়েছি, সব পথই শেষমেশ তোমার কাছে গিয়েই ঠেকেছে। তুমি আমায় তিলে তিলে মারছো, আবার তুমিই আমায় বাঁচিয়ে রাখছো— আর এটাই হয়তো ভালোবাসা। যদি হাজারো মানুষ তোমাকে ভালোবাসে, তবে তাদের সবার ভালোবাসা হবে এক ফোঁটা জলের মতো, আর আমার ভালোবাসা তোমার জন্য এক বিশাল সমুদ্র।
              </p>

              {/* Paragraph 2 */}
              <p className="font-poppins text-base md:text-lg leading-relaxed text-foreground">
                সবাই আমায় জিজ্ঞেস করেছিল, 'তুমি কি তাকে মরণ দিয়ে ভালোবাসো?' আমি বলেছিলাম, 'আমার কবরের পাশে দাঁড়িয়ে একবার তার নাম নিও, দেখবে আমি আবার প্রাণ ফিরে পেয়েছি।'
              </p>

              {/* Paragraph 3 */}
              <p className="font-poppins text-base md:text-lg leading-relaxed text-foreground">
                আগে স্বপ্ন দেখতাম কোনো এক রাতে তোমার সাথে বসে চা খাবো; মানে, আমরা একে অপরের সুখ-দুঃখের ভাগীদার হবো। বিশ্বাস করো প্রিয়, তুমি দূরে থাকলেও আমার হৃদয়ে উষ্ণতা অনুভব করি— সেটা তোমাকে কম ভালোবাসি বলে নয়, বরং তোমাকে আরও বেশি ভালোবাসি বলে। একটা বিশ্ববিদ্যালয়ের ডিগ্রি, চারটে বই আর শত শত প্রবন্ধ পড়েও আমি তোমাকে পড়তে গিয়ে এখনো ভুল করি: তুমি হয়তো লিখে পাঠাও 'শুভ সকাল', আর আমি তার মাঝে খুঁজে পাই 'আমি তোমাকে ভালোবাসি'।
              </p>

              {/* Paragraph 4 */}
              <p className="font-poppins text-base md:text-lg leading-relaxed text-foreground">
                যদি তুমি আমায় জিজ্ঞেস করো— কয়টি ঋতুতে আমি তোমাকে ভালোবেসেছি? আমি বলবো— চারটি: গ্রীষ্ম, শরৎ, বর্ষা আর শীত। কিন্তু যদি জিজ্ঞেস করো— আমার হৃদস্পন্দন তোমার জন্য কতবার স্পন্দিত হয়? তবে তা মাত্র তিনবার: গতকাল, আজ এবং আগামীকাল। আর যদি জানতে চাও— কতবার আমি তোমার কথা ভাবি? তবে তা দু'বার: দিন এবং রাত। পরিশেষে, যদি জিজ্ঞেস করো— আমি কতদিন তোমাকে ভালোবাসবো? উত্তরটা খুব সহজ: একবার, কারণ এই ভালোবাসা চিরন্তন।
              </p>
            </div>

            {/* Decorative divider */}
            <div className="flex justify-center my-8 md:my-10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-0.5 bg-gradient-to-r from-transparent to-rose opacity-50"></div>
                <span className="text-rose text-lg glow-text">♡</span>
                <div className="w-8 h-0.5 bg-gradient-to-l from-transparent to-rose opacity-50"></div>
              </div>
            </div>

            {/* Signature Section */}
            <div className="mt-10 md:mt-12 pt-8 border-t border-muted-rose border-opacity-30 space-y-6">
              <div className="space-y-2">
                <p className="font-poppins text-sm uppercase tracking-widest text-muted-foreground">
                  With eternal love,
                </p>
                <div className="space-y-1">
                  <p className="font-playfair text-2xl md:text-3xl text-rose">
                  </p>
                  <p className="font-poppins text-lg text-rose text-muted-foreground mt-4">
                    Moon
                  </p>
                </div>
              </div>

              <div className="pt-4">
                <p className="font-poppins text-xs text-muted-foreground">
                  Date: Valentine's day
                </p>
              </div>
            </div>
          </article>

          {/* Footer */}
          <footer className="text-center text-sm font-poppins text-muted-foreground mb-6">
            <p></p>
          </footer>
        </div>
      </main>
    </>
  );
}
