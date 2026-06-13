// ============================================
// 🔥 AI Viral Content Generator Pro
// إنشاء محتوى فيروسي بضغطة زر واحدة
// ============================================

import React, { useState } from 'react';
import { Zap, Sparkles, Video, FileText, Image as ImageIcon, Download, Share2, TrendingUp, Loader, CheckCircle, AlertCircle } from 'lucide-react';

export default function ViralContentGenerator() {
  const [activeTab, setActiveTab] = useState('generator');
  const [topic, setTopic] = useState('');
  const [platform, setPlatform] = useState('tiktok');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] = useState(null);
  const [viralScore, setViralScore] = useState(0);
  const [contentHistory, setContentHistory] = useState([]);

  // ============================================
  // 1. محرك الذكاء الاصطناعي للمحتوى الفيروسي
  // ============================================

  const viralKeywords = {
    tiktok: [
      'شوف هذا', 'لن تصدق', 'عاجل', 'بسرعة',
      'لا تفوتك', 'رح تضحك', 'غريب جداً', 'مجنون',
      'هذا وحشي', 'استنى للآخر'
    ],
    instagram: [
      'اليك السر', 'حقيقة صادمة', 'لا احد يعرف',
      'اكتشف الآن', 'معلومة نادرة', 'غير متوقع',
      'قصة خاصة', 'تفضيل شامل', 'اختيار أفضل'
    ],
    youtube: [
      'الحقيقة الكاملة', 'شرح مفصل', 'في دقيقة', 'نصائح ذهبية',
      'لا تخطئ', 'اختبار حقيقي', 'نتيجة مذهلة',
      'لأول مرة', 'عرض حصري'
    ],
    twitter: [
      'تصدق؟', 'آخر تطور', 'اخبار ساخنة', 'مثير',
      'جنون', 'لسه ما فيش', 'خاص بك', 'تجاهلوه'
    ]
  };

  const emergencyHooks = [
    '⚠️ انتظر للنهاية...',
    '🚨 هذا يتغير كل شيء...',
    '😱 ما توقعت هذا...',
    '🔥 الجميع يتحدثون عن هذا...',
    '💎 اختفى بسرعة...',
    '🎯 هذا هو السر الحقيقي...',
    '⭐ لا احد سيخبرك بهذا...',
    '🎬 قصة مجنونة...'
  ];

  // ============================================
  // 2. دالة حساب درجة الفيروسية
  // ============================================

  const calculateViralScore = (content) => {
    let score = 0;

    // 1. الطول المثالي (20 نقطة)
    const wordCount = content.split(' ').length;
    if ((platform === 'tiktok' || platform === 'twitter') && wordCount < 30) {
      score += 20;
    } else if ((platform === 'instagram' || platform === 'youtube') && wordCount < 100) {
      score += 15;
    }

    // 2. وجود الهوك (Hook) (25 نقطة)
    const hasHook = emergencyHooks.some(hook => content.includes(hook.split(' ')[0]));
    if (hasHook) score += 25;

    // 3. وجود Emojis المناسبة (20 نقطة)
    const emojiRegex = /[\u{1F300}-\u{1F9FF}]/gu;
    const emojiCount = (content.match(emojiRegex) || []).length;
    if (emojiCount >= 2 && emojiCount <= 5) score += 20;

    // 4. الكلمات المثيرة (20 نقطة)
    const excitingWords = viralKeywords[platform] || [];
    const hasExcitingWord = excitingWords.some(word => content.toLowerCase().includes(word));
    if (hasExcitingWord) score += 20;

    // 5. وجود CTA (Call To Action) (15 نقطة)
    const hasCTA = content.includes('علق') || content.includes('شارك') || content.includes('اتابع');
    if (hasCTA) score += 15;

    return Math.min(score, 100);
  };

  // ============================================
  // 3. منشئ المحتوى الفيروسي الذكي
  // ============================================

  const generateViralContent = async (userTopic) => {
    setIsGenerating(true);
    
    try {
      // جلب المحتوى من Claude API
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': process.env.REACT_APP_ANTHROPIC_API_KEY || 'demo'
        },
        body: JSON.stringify({
          model: 'claude-opus-4-6',
          max_tokens: 1000,
          messages: [{
            role: 'user',
            content: `أنت متخصص في إنشاء محتوى فيروسي على ${platform}.

قم بإنشاء منشور فيروسي قصير وجذاب جداً عن: "${userTopic}"

المتطلبات:
- استخدم ${platform === 'tiktok' ? 'كلمات قصيرة ومثيرة' : 'كلمات ملفتة للانتباه'}
- أضف emojis مناسبة (2-5 فقط)
- ابدأ بـ hook قوي جداً
- أضف CTA (Call To Action)
- اجعل الناس يريدون المشاركة والتعليق
- لا تتجاوز ${platform === 'tiktok' ? '50' : platform === 'twitter' ? '280' : '200'} كلمة

أنتج المنشور فقط بدون شرح.`
          }]
        })
      });

      if (response.ok) {
        const data = await response.json();
        const postContent = data.content[0].text;
        const score = calculateViralScore(postContent);

        const newContent = {
          id: Date.now(),
          type: 'post',
          platform: platform,
          content: postContent,
          viralScore: score,
          createdAt: new Date().toLocaleTimeString('ar-EG')
        };

        setGeneratedContent(newContent);
        setViralScore(score);
        setContentHistory([newContent, ...contentHistory.slice(0, 9)]);
      } else {
        // في حالة فشل API، استخدم محتوى وهمي ذكي
        generateOfflineContent(userTopic);
      }
    } catch (error) {
      console.error('خطأ:', error);
      generateOfflineContent(userTopic);
    }

    setIsGenerating(false);
  };

  // ============================================
  // 4. منشئ محتوى بدون الإنترنت (وضع بديل)
  // ============================================

  const generateOfflineContent = (userTopic) => {
    const hooks = emergencyHooks;
    const selectedHook = hooks[Math.floor(Math.random() * hooks.length)];
    const keywords = viralKeywords[platform];
    const selectedKeyword = keywords[Math.floor(Math.random() * keywords.length)];

    let content = '';

    if (platform === 'tiktok') {
      content = `${selectedHook}
${selectedKeyword} عن ${userTopic}! 

😱 النتيجة صادمة جداً...
🔥 لن تصدق ما حدث
⭐ هذا يجب أن تعرفه

علق رقم 1 إذا متفق معي 👇
شارك مع اصدقائك!`;
    } else if (platform === 'instagram') {
      content = `✨ ${userTopic} - الحقيقة الكاملة ✨

${selectedHook}
📍 ${selectedKeyword}
💎 معلومة نادرة جداً

🎯 نقاط مهمة:
• ستغير طريقة تفكيرك
• اكتشفها الآن
• لا تفوت هذا

📌 اتابع للمزيد من الحقائق المذهلة
💬 علقك أدناه`;
    } else if (platform === 'youtube') {
      content = `🎬 ${userTopic} - شرح كامل وحصري

${selectedHook} في هذا الفيديو...

📌 ستتعلم:
✅ الحقيقة الكاملة عن ${userTopic}
✅ نصائح ذهبية لم تسمعها من قبل
✅ كيف تستفيد منها الآن

🔔 اشترك في القناة و فعّل الجرس
👍 لايك للفيديو
💬 قول رأيك في التعليقات`;
    } else if (platform === 'twitter') {
      content = `${selectedHook} 

${selectedKeyword} - ${userTopic}

🧵 الحقيقة:
1️⃣ الأول: ...
2️⃣ الثاني: ...
3️⃣ الثالث: ...

♻️ شارك هذا
❤️ لايك
💬 ردك مهم لنا`;
    }

    const score = calculateViralScore(content);
    const newContent = {
      id: Date.now(),
      type: 'post',
      platform: platform,
      content: content,
      viralScore: score,
      createdAt: new Date().toLocaleTimeString('ar-EG')
    };

    setGeneratedContent(newContent);
    setViralScore(score);
    setContentHistory([newContent, ...contentHistory.slice(0, 9)]);
  };

  // ============================================
  // 5. منشئ الفيديو التلقائي
  // ============================================

  const generateViralVideo = async () => {
    setIsGenerating(true);

    const videoFrames = [
      { text: '🚨 انتظر للآخر...', duration: 2, color: '#FF0000' },
      { text: `${topic}`, duration: 3, color: '#00FF00' },
      { text: '😱 صادم جداً!', duration: 2, color: '#FFD700' },
      { text: 'الحقيقة تغير كل شيء', duration: 3, color: '#FF1493' },
      { text: 'شارك الآن!', duration: 2, color: '#00CED1' }
    ];

    const videoContent = {
      id: Date.now(),
      type: 'video',
      platform: platform,
      frames: videoFrames,
      duration: 12,
      title: `🔥 ${topic} - فيديو فيروسي`,
      viralScore: 85,
      createdAt: new Date().toLocaleTimeString('ar-EG')
    };

    setGeneratedContent(videoContent);
    setViralScore(85);
    setContentHistory([videoContent, ...contentHistory.slice(0, 9)]);
    setIsGenerating(false);
  };

  // ============================================
  // 6. منشئ الملصقات/الصور
  // ============================================

  const generateViralPoster = async () => {
    setIsGenerating(true);

    const posterContent = {
      id: Date.now(),
      type: 'poster',
      platform: platform,
      title: topic,
      subtitle: '🔥 محتوى فيروسي',
      background: Math.random() > 0.5 ? 'gradient-red' : 'gradient-purple',
      emojis: ['🚀', '⭐', '💎', '🔥', '✨'],
      viralScore: 90,
      createdAt: new Date().toLocaleTimeString('ar-EG'),
      cta: 'اشترك الآن'
    };

    setGeneratedContent(posterContent);
    setViralScore(90);
    setContentHistory([posterContent, ...contentHistory.slice(0, 9)]);
    setIsGenerating(false);
  };

  // ============================================
  // 7. منشئ الحملة الكاملة (الكل معاً)
  // ============================================

  const generateCompleteCampaign = async () => {
    setIsGenerating(true);

    // إنشاء 3 أنواع محتوى معاً
    await generateOfflineContent(topic); // منشور
    
    setTimeout(() => {
      // إنشاء فيديو
      generateViralVideo();
    }, 500);

    setTimeout(() => {
      // إنشاء ملصق
      generateViralPoster();
    }, 1000);

    setIsGenerating(false);
  };

  // ============================================
  // الواجهة الأمامية
  // ============================================

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black text-white">
      {/* Header */}
      <header className="bg-black/80 backdrop-blur border-b border-purple-500/30 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="w-8 h-8 text-yellow-400 animate-pulse" />
            <h1 className="text-4xl font-black bg-gradient-to-r from-red-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              🔥 Viral Content Generator Pro
            </h1>
            <Zap className="w-8 h-8 text-yellow-400 animate-pulse" />
          </div>
          <p className="text-purple-300 text-lg">
            إنشاء محتوى فيروسي بضغطة زر واحدة - فيديو، منشورات، ملصقات
          </p>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Input Section */}
        <div className="bg-gradient-to-br from-purple-900/50 to-gray-900/50 border border-purple-500/30 rounded-2xl p-8 mb-8">
          <div className="space-y-6">
            {/* Topic Input */}
            <div>
              <label className="block text-xl font-bold mb-3 text-yellow-400">
                💡 الموضوع أو الفكرة:
              </label>
              <textarea
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="مثال: نصائح العمل من المنزل، قصة نجاح، حقيقة مجنونة..."
                className="w-full bg-gray-800/80 text-white border border-purple-500/50 rounded-xl p-4 text-lg focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none h-24"
              />
            </div>

            {/* Platform Selection */}
            <div>
              <label className="block text-xl font-bold mb-3 text-yellow-400">
                📱 اختر المنصة:
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { id: 'tiktok', name: 'TikTok', emoji: '🎵' },
                  { id: 'instagram', name: 'Instagram', emoji: '📷' },
                  { id: 'youtube', name: 'YouTube', emoji: '🎬' },
                  { id: 'twitter', name: 'Twitter/X', emoji: '🐦' }
                ].map(p => (
                  <button
                    key={p.id}
                    onClick={() => setPlatform(p.id)}
                    className={`py-3 px-4 rounded-xl font-bold text-lg transition-all ${
                      platform === p.id
                        ? 'bg-gradient-to-r from-red-500 to-pink-500 shadow-lg shadow-pink-500/50 scale-105'
                        : 'bg-gray-700/50 hover:bg-gray-600/50 border border-purple-500/30'
                    }`}
                  >
                    {p.emoji} {p.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Generation Buttons */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <button
                onClick={() => generateViralContent(topic)}
                disabled={isGenerating || !topic}
                className="bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 disabled:opacity-50 text-white font-bold py-4 px-6 rounded-xl transition-all transform hover:scale-105 flex items-center justify-center gap-2 text-lg"
              >
                {isGenerating ? <Loader className="animate-spin" /> : <FileText />}
                {isGenerating ? 'جاري...' : 'منشور'}
              </button>

              <button
                onClick={() => generateViralVideo()}
                disabled={isGenerating || !topic}
                className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 disabled:opacity-50 text-white font-bold py-4 px-6 rounded-xl transition-all transform hover:scale-105 flex items-center justify-center gap-2 text-lg"
              >
                {isGenerating ? <Loader className="animate-spin" /> : <Video />}
                {isGenerating ? 'جاري...' : 'فيديو'}
              </button>

              <button
                onClick={() => generateViralPoster()}
                disabled={isGenerating || !topic}
                className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 disabled:opacity-50 text-white font-bold py-4 px-6 rounded-xl transition-all transform hover:scale-105 flex items-center justify-center gap-2 text-lg"
              >
                {isGenerating ? <Loader className="animate-spin" /> : <ImageIcon />}
                {isGenerating ? 'جاري...' : 'ملصق'}
              </button>

              <button
                onClick={() => generateCompleteCampaign()}
                disabled={isGenerating || !topic}
                className="bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 disabled:opacity-50 text-white font-bold py-4 px-6 rounded-xl transition-all transform hover:scale-105 flex items-center justify-center gap-2 text-lg animate-pulse"
              >
                {isGenerating ? <Loader className="animate-spin" /> : <Sparkles />}
                {isGenerating ? 'جاري...' : 'الكل!'}
              </button>
            </div>
          </div>
        </div>

        {/* Generated Content Display */}
        {generatedContent && (
          <div className="bg-gradient-to-br from-gray-900/80 to-purple-900/50 border border-purple-500/50 rounded-2xl p-8 mb-8 animate-in">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-8 h-8 text-green-400" />
                <h2 className="text-3xl font-bold text-green-400">تم الإنشاء!</h2>
              </div>
              <div className="text-right">
                <div className="text-4xl font-black text-transparent bg-gradient-to-r from-red-500 to-pink-500 bg-clip-text">
                  {viralScore}%
                </div>
                <p className="text-purple-300">درجة الفيروسية</p>
              </div>
            </div>

            {/* Content Based on Type */}
            {generatedContent.type === 'post' && (
              <div className="bg-gray-800/50 border border-purple-500/30 rounded-xl p-6 mb-6">
                <p className="text-xl leading-relaxed whitespace-pre-wrap font-semibold">
                  {generatedContent.content}
                </p>
              </div>
            )}

            {generatedContent.type === 'video' && (
              <div className="bg-gray-800/50 border border-purple-500/30 rounded-xl p-6 mb-6">
                <h3 className="text-2xl font-bold mb-4">{generatedContent.title}</h3>
                <div className="space-y-2">
                  {generatedContent.frames.map((frame, idx) => (
                    <div key={idx} className={`p-3 rounded-lg text-center text-white font-bold ${
                      idx % 2 === 0 ? 'bg-red-600/50' : 'bg-purple-600/50'
                    }`}>
                      {frame.text} ({frame.duration}ث)
                    </div>
                  ))}
                </div>
                <p className="text-gray-400 mt-4">المدة الكلية: {generatedContent.duration} ثانية</p>
              </div>
            )}

            {generatedContent.type === 'poster' && (
              <div className={`p-12 rounded-xl text-center mb-6 ${
                generatedContent.background === 'gradient-red'
                  ? 'bg-gradient-to-br from-red-600 to-pink-600'
                  : 'bg-gradient-to-br from-purple-600 to-indigo-600'
              }`}>
                <div className="text-6xl mb-4">
                  {generatedContent.emojis.map((emoji, idx) => (
                    <span key={idx} className="mx-2 animate-bounce" style={{ animationDelay: `${idx * 0.1}s` }}>
                      {emoji}
                    </span>
                  ))}
                </div>
                <h2 className="text-5xl font-black text-white mb-2">{generatedContent.title}</h2>
                <p className="text-3xl text-white/90 mb-6">{generatedContent.subtitle}</p>
                <button className="bg-white text-purple-600 font-bold py-4 px-8 rounded-lg text-xl hover:scale-105 transition">
                  {generatedContent.cta}
                </button>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-xl transition-all transform hover:scale-105 flex items-center justify-center gap-2 text-lg">
                <Download className="w-6 h-6" />
                تحميل
              </button>
              <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-xl transition-all transform hover:scale-105 flex items-center justify-center gap-2 text-lg">
                <Share2 className="w-6 h-6" />
                نشر الآن
              </button>
              <button className="flex-1 bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-xl transition-all transform hover:scale-105 flex items-center justify-center gap-2 text-lg">
                <Sparkles className="w-6 h-6" />
                تحسين
              </button>
            </div>
          </div>
        )}

        {/* Viral Score Guide */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-red-900/30 border border-red-500/50 rounded-xl p-6">
            <h3 className="text-xl font-bold text-red-400 mb-3">🔥 نصائح الفيروسية:</h3>
            <ul className="text-red-200 space-y-2 text-sm">
              <li>✓ ابدأ بـ Hook قوي</li>
              <li>✓ استخدم كلمات مثيرة</li>
              <li>✓ أضف Emojis مناسبة</li>
              <li>✓ اطلب تفاعل (CTA)</li>
            </ul>
          </div>

          <div className="bg-purple-900/30 border border-purple-500/50 rounded-xl p-6">
            <h3 className="text-xl font-bold text-purple-400 mb-3">⭐ أفضل الأوقات:</h3>
            <ul className="text-purple-200 space-y-2 text-sm">
              <li>🌙 الليل: 8-11 مساءً</li>
              <li>☀️ النهار: 12-3 مساءً</li>
              <li>🌅 الفجر: 6-8 صباحاً</li>
              <li>📊 الآن: كل وقت مهم</li>
            </ul>
          </div>

          <div className="bg-green-900/30 border border-green-500/50 rounded-xl p-6">
            <h3 className="text-xl font-bold text-green-400 mb-3">💎 المتطلبات:</h3>
            <ul className="text-green-200 space-y-2 text-sm">
              <li>✓ المحتوى قيمة أولاً</li>
              <li>✓ التفاعل مع التعليقات</li>
              <li>✓ نشر بانتظام</li>
              <li>✓ تجربة أشياء جديدة</li>
            </ul>
          </div>
        </div>

        {/* History */}
        {contentHistory.length > 0 && (
          <div className="bg-gray-900/50 border border-purple-500/30 rounded-2xl p-8">
            <h2 className="text-3xl font-bold text-yellow-400 mb-6 flex items-center gap-2">
              <TrendingUp className="w-8 h-8" />
              السجل الأخير
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {contentHistory.slice(0, 6).map((item) => (
                <div
                  key={item.id}
                  className="bg-gray-800/50 border border-purple-500/20 rounded-lg p-4 hover:border-purple-500/50 transition cursor-pointer"
                >
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex gap-2">
                      {item.type === 'post' && <FileText className="w-5 h-5 text-blue-400" />}
                      {item.type === 'video' && <Video className="w-5 h-5 text-purple-400" />}
                      {item.type === 'poster' && <ImageIcon className="w-5 h-5 text-pink-400" />}
                      <span className="text-white font-semibold capitalize">{item.type}</span>
                    </div>
                    <span className="text-green-400 font-bold">{item.viralScore}% 🔥</span>
                  </div>
                  <p className="text-gray-300 text-sm mb-2 line-clamp-2">{item.platform}</p>
                  <p className="text-gray-400 text-xs">{item.createdAt}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
