// ============================================
// 🔥 Viral Content Generator Backend
// خادم متخصص في إنشاء المحتوى الفيروسي
// ============================================

const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const axios = require('axios');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// ============================================
// 1. قاعدة بيانات الكلمات المثيرة
// ============================================

const viralDatabase = {
  hooks: {
    tiktok: [
      '⚠️ انتظر للآخر',
      '🚨 هذا يتغير كل شيء',
      '😱 ما توقعت هذا',
      '🔥 الجميع يتحدثون عنه',
      '💎 هذا اختفى بسرعة',
      '🎯 هنا السر الحقيقي',
      '⭐ لا احد سيخبرك',
      '🎬 قصة مجنونة'
    ],
    instagram: [
      'الحقيقة الكاملة هنا',
      'معلومة نادرة جداً',
      'اكتشف السر الآن',
      'غير متوقع تماماً',
      'قصة خاصة جداً',
      'الاختيار الأفضل',
      'هنا تبدأ القصة',
      'ستغير طريقة تفكيرك'
    ],
    youtube: [
      'الحقيقة الكاملة',
      'شرح مفصل جداً',
      'في دقيقة واحدة',
      'نصائح ذهبية',
      'لا تخطأ هذا',
      'اختبار حقيقي',
      'نتيجة مذهلة',
      'عرض حصري أول مرة'
    ],
    twitter: [
      'تصدق هذا؟',
      'آخر تطور هنا',
      'أخبار ساخنة جداً',
      'مثير للاهتمام جداً',
      'هذا مجنون',
      'ما فيه مثيل',
      'خاص بك أنت',
      'تجاهلوه جميعاً'
    ]
  },

  emotions: {
    excitement: ['شوف!', 'الآن!', 'فوراً!', 'بسرعة!'],
    surprise: ['ما الذي!', 'كيف!', 'أين!', 'متى!'],
    urgency: ['لا تفوت!', 'لن تعود!', 'قبل ما ينتهي!', 'آخر فرصة!'],
    curiosity: ['ستتفاجأ', 'ستندم', 'يجب أن تعرف', 'اكتشف']
  },

  emojis: {
    attention: ['⚠️', '🚨', '🔔', '📢'],
    excitement: ['🔥', '💥', '⚡', '✨'],
    celebration: ['🎉', '🎊', '🏆', '👑'],
    emotion: ['😱', '😍', '🤯', '😲'],
    direction: ['👇', '⬇️', '👉', '➡️']
  },

  cta: {
    tiktok: [
      'شارك مع اصدقائك 👇',
      'علق رقم 1 إذا متفق',
      'اتابع للمزيد 🔔',
      'أخبرني رأيك! 💬'
    ],
    instagram: [
      'اتابع للمزيد 📸',
      'علقك أدناه 👇',
      'شارك هذا ✨',
      'حفظ هذا الآن 💾'
    ],
    youtube: [
      'اشترك في القناة 🔔',
      'فعّل الجرس 🔔',
      'لايك للفيديو 👍',
      'قول رأيك في التعليقات 💬'
    ],
    twitter: [
      'ريتويت هذا ♻️',
      'لايك للتغريدة ❤️',
      'ردك مهم 💬',
      'شارك آرائك 🧵'
    ]
  }
};

// ============================================
// 2. فئة منشئ المحتوى الذكي
// ============================================

class ViralContentGenerator {
  constructor() {
    this.contentCache = {};
    this.viralScores = {};
  }

  // حساب درجة الفيروسية
  calculateViralScore(content, platform) {
    let score = 0;

    // 1. الطول (أهمية: 15%)
    const words = content.split(' ').length;
    const optimalLength = platform === 'tiktok' ? 20 : platform === 'twitter' ? 25 : 50;
    score += (Math.min(words, optimalLength) / optimalLength) * 15;

    // 2. Emojis (أهمية: 20%)
    const emojiRegex = /[\u{1F300}-\u{1F9FF}]/gu;
    const emojiCount = (content.match(emojiRegex) || []).length;
    score += Math.min((emojiCount / 3) * 20, 20);

    // 3. الكلمات المثيرة (أهمية: 25%)
    const excitingWords = ['شوف', 'الآن', 'مجنون', 'صادم', 'غريب', 'خطير', 'نادر'];
    let matchedWords = 0;
    excitingWords.forEach(word => {
      if (content.toLowerCase().includes(word)) matchedWords++;
    });
    score += (matchedWords / excitingWords.length) * 25;

    // 4. Call To Action (أهمية: 20%)
    const ctaKeywords = ['علق', 'شارك', 'اتابع', 'لايك', 'ريتويت', 'اشترك'];
    const hasCTA = ctaKeywords.some(cta => content.includes(cta));
    if (hasCTA) score += 20;

    // 5. الهيكل (أهمية: 20%)
    const hasNewlines = content.includes('\n');
    const hasNumbers = /\d/.test(content);
    if (hasNewlines) score += 10;
    if (hasNumbers) score += 10;

    return Math.min(Math.round(score), 100);
  }

  // إنشاء منشور فيروسي
  async generatePost(topic, platform) {
    try {
      const hooks = viralDatabase.hooks[platform];
      const selectedHook = hooks[Math.floor(Math.random() * hooks.length)];
      const ctas = viralDatabase.cta[platform];
      const selectedCTA = ctas[Math.floor(Math.random() * ctas.length)];

      let post = '';

      if (platform === 'tiktok') {
        post = `${selectedHook}

عن ${topic}:
🔥 النقطة الأولى
💎 النقطة الثانية
⭐ النقطة الثالثة

${selectedCTA}`;
      } else if (platform === 'instagram') {
        post = `✨ ${topic} ✨

${selectedHook}

📌 ستتعلم:
• معلومة أساسية
• نصيحة قيمة
• اختبار عملي

${selectedCTA}

#${topic.replace(/ /g, '_')}`;
      } else if (platform === 'youtube') {
        post = `🎬 ${topic} - شرح حصري

${selectedHook} في هذا الفيديو...

📍 محتويات الفيديو:
✅ المقدمة المشوقة
✅ الشرح التفصيلي
✅ النصائح الذهبية
✅ الخلاصة المفيدة

${selectedCTA}`;
      } else if (platform === 'twitter') {
        post = `${selectedHook} 🧵

${topic}

1️⃣ النقطة الأولى
2️⃣ النقطة الثانية
3️⃣ النقطة الثالثة

${selectedCTA}`;
      }

      const viralScore = this.calculateViralScore(post, platform);

      return {
        success: true,
        content: post,
        platform: platform,
        viralScore: viralScore,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // إنشاء فيديو فيروسي
  async generateVideo(topic, platform) {
    try {
      const frames = [
        {
          text: '⚠️ انتظر للآخر...',
          duration: 2,
          background: 'red'
        },
        {
          text: `🔥 ${topic}`,
          duration: 3,
          background: 'yellow'
        },
        {
          text: '😱 هذا سيصدمك!',
          duration: 2,
          background: 'purple'
        },
        {
          text: 'الحقيقة تغير كل شيء',
          duration: 3,
          background: 'pink'
        },
        {
          text: 'شارك الآن! 🚀',
          duration: 2,
          background: 'blue'
        }
      ];

      return {
        success: true,
        content: {
          title: `🔥 ${topic}`,
          frames: frames,
          duration: frames.reduce((sum, f) => sum + f.duration, 0),
          platform: platform,
          viralScore: 85,
          music: 'موسيقى مثيرة',
          effects: 'transitions, zoom, text effects'
        },
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // إنشاء ملصق/صورة
  async generatePoster(topic, platform) {
    try {
      const designs = [
        {
          style: 'modern-gradient',
          colors: ['#FF0000', '#00FF00', '#0000FF'],
          layout: 'vertical-centered'
        },
        {
          style: 'bold-text',
          colors: ['#FFD700', '#000000'],
          layout: 'top-text-bottom-emoji'
        },
        {
          style: 'minimal',
          colors: ['#FFFFFF', '#000000'],
          layout: 'center-focus'
        }
      ];

      const selectedDesign = designs[Math.floor(Math.random() * designs.length)];

      return {
        success: true,
        content: {
          title: topic,
          subtitle: '🔥 محتوى فيروسي',
          design: selectedDesign,
          platform: platform,
          viralScore: 90,
          cta: 'اشترك الآن',
          emojis: ['🚀', '⭐', '💎', '🔥', '✨', '📱']
        },
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // إنشاء حملة كاملة (الكل معاً)
  async generateCompleteCampaign(topic, platform) {
    try {
      const post = await this.generatePost(topic, platform);
      const video = await this.generateVideo(topic, platform);
      const poster = await this.generatePoster(topic, platform);

      return {
        success: true,
        campaign: {
          topic: topic,
          platform: platform,
          post: post,
          video: video,
          poster: poster,
          totalViralScore: Math.round((post.viralScore + video.content.viralScore + poster.content.viralScore) / 3),
          recommendations: [
            'انشر المنشور أولاً لجذب الانتباه',
            'استخدم الملصق كصورة غلاف',
            'أنتج الفيديو لـ TikTok/Reels',
            'أعد استخدام المحتوى على جميع المنصات',
            'راقب الارتباط ورد في التعليقات'
          ]
        },
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // تحسين المحتوى الموجود
  async improveContent(content, platform) {
    try {
      let improved = content;

      // أضف hook إذا لم يكن موجوداً
      const hooks = viralDatabase.hooks[platform];
      const hasHook = hooks.some(hook => content.includes(hook.split(' ')[0]));
      if (!hasHook) {
        const selectedHook = hooks[Math.floor(Math.random() * hooks.length)];
        improved = `${selectedHook}\n\n${improved}`;
      }

      // أضف CTA إذا لم يكن موجوداً
      const ctas = viralDatabase.cta[platform];
      const hasCTA = ctas.some(cta => content.includes(cta.split(' ')[0]));
      if (!hasCTA) {
        const selectedCTA = ctas[Math.floor(Math.random() * ctas.length)];
        improved = `${improved}\n\n${selectedCTA}`;
      }

      // أضف emojis
      if (!improved.match(/[\u{1F300}-\u{1F9FF}]/gu) || (improved.match(/[\u{1F300}-\u{1F9FF}]/gu) || []).length < 2) {
        improved = improved.replace(/\./g, '! 🔥');
      }

      const viralScore = this.calculateViralScore(improved, platform);

      return {
        success: true,
        original: content,
        improved: improved,
        platform: platform,
        viralScore: viralScore,
        improvements: [
          'تمت إضافة hook قوي',
          'تمت إضافة CTA واضح',
          'تمت إضافة emojis مناسبة',
          'تحسين الهيكل والتنسيق'
        ]
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  // الحصول على الاتجاهات الحالية
  getTrendingTopics() {
    const trends = [
      { topic: 'نصائح العمل من المنزل', score: 95 },
      { topic: 'حقائق صادمة عن التكنولوجيا', score: 92 },
      { topic: 'قصص نجاح مشهورة', score: 89 },
      { topic: 'مهارات جديدة يجب تعلمها', score: 87 },
      { topic: 'اتجاهات التواصل الاجتماعي', score: 85 }
    ];

    return {
      success: true,
      trends: trends,
      timestamp: new Date().toISOString()
    };
  }
}

// ============================================
// 3. Routes - المسارات
// ============================================

const generator = new ViralContentGenerator();

// إنشاء منشور
app.post('/api/generate/post', async (req, res) => {
  const { topic, platform } = req.body;

  if (!topic || !platform) {
    return res.status(400).json({
      success: false,
      error: 'topic و platform مطلوبان'
    });
  }

  const result = await generator.generatePost(topic, platform);
  res.json(result);
});

// إنشاء فيديو
app.post('/api/generate/video', async (req, res) => {
  const { topic, platform } = req.body;

  if (!topic || !platform) {
    return res.status(400).json({
      success: false,
      error: 'topic و platform مطلوبان'
    });
  }

  const result = await generator.generateVideo(topic, platform);
  res.json(result);
});

// إنشاء ملصق
app.post('/api/generate/poster', async (req, res) => {
  const { topic, platform } = req.body;

  if (!topic || !platform) {
    return res.status(400).json({
      success: false,
      error: 'topic و platform مطلوبان'
    });
  }

  const result = await generator.generatePoster(topic, platform);
  res.json(result);
});

// إنشاء حملة كاملة
app.post('/api/generate/campaign', async (req, res) => {
  const { topic, platform } = req.body;

  if (!topic || !platform) {
    return res.status(400).json({
      success: false,
      error: 'topic و platform مطلوبان'
    });
  }

  const result = await generator.generateCompleteCampaign(topic, platform);
  res.json(result);
});

// تحسين المحتوى
app.post('/api/improve-content', async (req, res) => {
  const { content, platform } = req.body;

  if (!content || !platform) {
    return res.status(400).json({
      success: false,
      error: 'content و platform مطلوبان'
    });
  }

  const result = await generator.improveContent(content, platform);
  res.json(result);
});

// الاتجاهات الحالية
app.get('/api/trending-topics', (req, res) => {
  const result = generator.getTrendingTopics();
  res.json(result);
});

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: '✅ Viral Content Generator يعمل بكفاءة',
    features: [
      '🔥 إنشاء منشورات فيروسية',
      '🎬 إنشاء فيديوهات',
      '📸 إنشاء ملصقات',
      '🎯 حملات كاملة',
      '⚡ تحسين المحتوى الموجود',
      '📊 الاتجاهات الحالية'
    ],
    platforms: ['tiktok', 'instagram', 'youtube', 'twitter'],
    timestamp: new Date().toISOString()
  });
});

// ============================================
// بدء الخادم
// ============================================

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║   🔥 Viral Content Generator Server   ║
║                                        ║
║   الخادم يعمل على:                      ║
║   http://localhost:${PORT}                  ║
║                                        ║
║   Health Check:                        ║
║   http://localhost:${PORT}/api/health     ║
║                                        ║
║   جرّب الآن:                            ║
║   POST /api/generate/post              ║
║   POST /api/generate/video             ║
║   POST /api/generate/campaign          ║
╚════════════════════════════════════════╝
  `);
});

module.exports = app;
