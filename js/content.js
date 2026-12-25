// All the words of the help desk. Every text is a pair: [Arabic, English].
// Facts were checked on 25 December 2026 against the official pages each entry links to.
(() => {
  const BASE = 'https://tensorpass.app/';

  const categories = {
    all: ['الكل', 'All'],
    start: ['البداية', 'Get started'],
    connect: ['الاتصال', 'Connection'],
    account: ['الحساب والرصيد', 'Account & usage'],
    safety: ['الأمان والدعم', 'Safety & support'],
  };

  const guides = [
    {
      id: 'what-is-it', category: 'start', source: 'docs', keywords: 'شرح تعريف sdk',
      title: ['ما الفرق بين AI Connect وAI Wallet؟', 'How do AI Connect and AI Wallet work together?'],
      steps: [
        ['AI Connect أداة يضيفها المطوّر إلى موقعه.', 'AI Wallet هي المكان الذي تحفظ فيه حسابات الذكاء الاصطناعي الخاصة بك.', 'عندما يطلب موقع استخدام الذكاء الاصطناعي، تختار أنت الحساب وتقرر إن كنت تسمح له.'],
        ['AI Connect is the tool a developer adds to a site.', 'AI Wallet is where you keep your own AI accounts.', 'When a site asks to use AI, you choose the account and decide whether to allow it.'],
      ],
    },
    {
      id: 'install-computer', category: 'start', source: 'download', keywords: 'تثبيت تحميل تنزيل حاسوب كروم فايرفوكس اوبرا chrome edge brave opera firefox extension desktop mac windows',
      title: ['كيف أثبّت المحفظة على الكمبيوتر؟', 'How do I install the wallet on a computer?'],
      steps: [
        ['افتح صفحة التنزيل الرسمية من Chrome أو Edge أو Brave أو Opera أو Firefox.', 'تأكد أن إصدار Chrome أو Firefox هو 140 أو أحدث.', 'ثبّت الإضافة، ثم افتحها من قائمة الإضافات.', 'أعد تحميل الموقع الذي تريد ربطه.'],
        ['Open the official download page in Chrome, Edge, Brave, Opera or Firefox.', 'Check that Chrome or Firefox is version 140 or later.', 'Install the extension, then open it from the extensions menu.', 'Reload the site you want to connect.'],
      ],
    },
    {
      id: 'install-iphone', category: 'start', source: 'download', keywords: 'ايفون ايباد هاتف جوال سفاري ipad ios safari phone mobile',
      title: ['كيف أستخدمها على الآيفون والآيباد؟', 'How do I use it on iPhone or iPad?'],
      steps: [
        ['تحتاج إلى iOS أو iPadOS 27.2 أو أحدث.', 'ثبّت تطبيق TensorPass من App Store.', 'افتح الموقع داخل متصفح التطبيق، أو فعّل AI Wallet في إعدادات إضافات Safari.', 'ارجع إلى الموقع وجرّب الاتصال.'],
        ['You need iOS or iPadOS 27.2 or later.', 'Install the TensorPass app from the App Store.', 'Open the site in the app’s browser, or enable AI Wallet in Safari’s extension settings.', 'Return to the site and try connecting.'],
      ],
    },
    {
      id: 'install-android', category: 'start', source: 'download', keywords: 'هاتف جوال موبايل سامسونج phone mobile samsung google play',
      title: ['كيف أستخدمها على أندرويد؟', 'How do I use it on Android?'],
      steps: [
        ['تحتاج إلى أندرويد 10 أو أحدث.', 'ثبّت تطبيق TensorPass من Google Play.', 'افتح الموقع في التطبيق أو في متصفح مثل Chrome أو Samsung Internet أو Edge.', 'في Firefox، استخدم الإضافة نفسها مع الإصدار 142 أو أحدث.'],
        ['You need Android 10 or later.', 'Install the TensorPass app from Google Play.', 'Open the site in the app, or in a browser such as Chrome, Samsung Internet or Edge.', 'In Firefox, use the extension itself with version 142 or later.'],
      ],
    },
    {
      id: 'add-account', category: 'connect', source: 'docs/providers', keywords: 'ربط شات جي بي تي كلود جيميني login chatgpt claude gemini openrouter provider',
      title: ['كيف أربط حساب ChatGPT أو Claude أو Gemini؟', 'How do I connect ChatGPT, Claude or Gemini?'],
      steps: [
        ['افتح AI Wallet وأضف حسابك من داخلها.', 'أكمل تسجيل الدخول في نافذة مزوّد الخدمة.', 'ارجع إلى الموقع واضغط زر الاتصال.', 'تحقق من اسم الموقع والحساب، ثم وافق.'],
        ['Open AI Wallet and add your account there.', 'Finish signing in in the provider’s window.', 'Return to the site and press its connect button.', 'Check the site name and the account, then approve.'],
      ],
    },
    {
      id: 'wallet-not-found', category: 'connect', source: 'docs/quickstart/javascript', keywords: 'لا تعمل لا تشتغل مشكل نوواليت nowallet missing extension detected',
      title: ['لماذا لا تظهر المحفظة بعد التثبيت؟', 'Why is my wallet not detected after installation?'],
      steps: [
        ['تأكد أن الإضافة مفعّلة في المتصفح نفسه والملف الشخصي نفسه.', 'أعد تحميل الصفحة، لأن الصفحات المفتوحة قبل التثبيت لا ترى المحفظة.', 'جرّب نافذة عادية، فالإضافات تكون متوقفة غالبًا في التصفح الخفي.', 'إذا استمرت المشكلة، سجّل اسم المتصفح وإصداره وجهّز رسالة للدعم.'],
        ['Check that the extension is enabled in the same browser and the same profile.', 'Reload the page: a page opened before the installation may not see the wallet.', 'Try a normal window, since extensions are usually off in private browsing.', 'If it persists, note your browser and version and prepare a support request.'],
      ],
    },
    {
      id: 'connection-stuck', category: 'connect', source: 'docs/quickstart/javascript', keywords: 'locked stuck pending disconnected connecting مقفلة قفل فشل معلق',
      title: ['الاتصال عالق أو الموقع غير متصل', 'The connection is pending or disconnected'],
      steps: [
        ['افتح قفل المحفظة أولًا، ثم اضغط زر الاتصال في الموقع.', 'ابحث عن نافذة موافقة مخفية خلف نوافذ أخرى.', 'إذا أغلقت النافذة أو رفضت الطلب، اضغط زر الاتصال مرة أخرى.', 'ارفض أي طلب من موقع لا تعرفه.'],
        ['Unlock the wallet first, then press the site’s connect button.', 'Look for an approval window hidden behind other windows.', 'If you closed the window or declined, press the connect button again.', 'Decline any request from a site you do not recognise.'],
      ],
    },
    {
      id: 'sign-in-stuck', category: 'connect', source: 'help', keywords: 'تسجيل الدخول رمز device code codex popup نافذة',
      title: ['تسجيل الدخول إلى حسابي لا يكتمل', 'The sign-in to my AI account does not finish'],
      steps: [
        ['اقرأ سبب التوقف في اللوحة الجانبية للمحفظة.', 'استخدم الزر الموجود هناك لفتح نافذة المزوّد من جديد.', 'مع ChatGPT، قد تحتاج إلى تفعيل تسجيل الدخول برمز الجهاز من إعدادات الأمان في ChatGPT، ثم إعادة فتح الصفحة من المحفظة.'],
        ['Read the reason in the wallet’s side panel.', 'Use the button there to reopen the provider’s window.', 'For ChatGPT, you may need to turn on device code sign-in in ChatGPT’s Security settings, then reopen the page from the wallet.'],
      ],
    },
    {
      id: 'reload-after-update', category: 'connect', source: 'help', keywords: 'update refresh تحديث انقطع',
      title: ['الموقع يطلب إعادة التحميل بعد تحديث المحفظة', 'A site asks me to reload after a wallet update'],
      steps: [
        ['هذا سلوك عادي: يفصل المتصفح المحفظة عن الصفحات المفتوحة أثناء تحديث الإضافة.', 'أعد تحميل الصفحة وسيعود الاتصال.'],
        ['This is expected: the browser disconnects the wallet from pages that were open during the update.', 'Reload the page and the site reconnects.'],
      ],
    },
    {
      id: 'who-pays', category: 'account', source: 'help', keywords: 'سعر ثمن اشتراك رصيد مجاني price cost plan credit free auto',
      title: ['من يدفع ثمن الإجابات؟', 'Who pays for the answers?'],
      steps: [
        ['تُحسب الإجابات من اشتراكك أو رصيدك أنت، كما في تطبيق المزوّد.', 'تعرض بطاقة كل حساب ما تبقّى لك.', 'في الوضع Auto، تنتقل المحفظة إلى حسابك التالي عندما ينفد الأول.'],
        ['Answers use your own plan or credits, as they do in the provider’s app.', 'Each account card shows how much is left.', 'On Auto, the wallet moves to your next account when one runs out.'],
      ],
    },
    {
      id: 'site-limits', category: 'account', source: 'docs/security', keywords: 'حد يومي limit tokens daily busy quota',
      title: ['الموقع وصل إلى حده اليومي', 'A site has reached its daily limit'],
      steps: [
        ['تضع المحفظة حدًا يوميًا لكل موقع حتى لا يستهلك رصيدك. الحد الافتراضي 2 مليون token.', 'إذا كنت تثق في الموقع، ارفع حده من إعدادات المحفظة.', 'أو انتظر إلى الغد.'],
        ['The wallet gives each site a daily limit so it cannot drain your account. The default is 2 million tokens.', 'If you trust the site, raise its limit in the wallet’s settings.', 'Otherwise, wait until tomorrow.'],
      ],
    },
    {
      id: 'stop-a-site', category: 'safety', source: 'help', keywords: 'منع الغاء حذف فصل ايقاف revoke disconnect remove block',
      title: ['كيف أمنع موقعًا من استخدام حسابي؟', 'How do I stop a site from using my AI?'],
      steps: [
        ['افتح الموقع في اللوحة الجانبية للمحفظة وأوقفه. تتوقف الإجابة الجارية فورًا.', 'ستطلب المحفظة موافقتك من جديد إذا أرسل الموقع طلبًا آخر.', 'لإيقاف إجابة واحدة فقط، اضغط Stop.'],
        ['Open the site in the wallet’s side panel and switch it off. The answer in progress stops at once.', 'The wallet asks for your approval again if the site sends another request.', 'To end a single answer only, press Stop.'],
      ],
    },
    {
      id: 'what-a-site-sees', category: 'safety', source: 'docs/security', keywords: 'خصوصية بيانات مفاتيح privacy data keys tracking',
      title: ['ماذا يرى الموقع من حسابي؟', 'What can a site see?'],
      steps: [
        ['يرى الموقع اسم الحساب المستخدم ونموذجه الافتراضي ونص الإجابات.', 'لا يرى بيانات الدخول ولا قائمة حساباتك ولا محادثاتك في مواقع أخرى.', 'انتبه: الإجابات المجانية قد يستخدمها المزوّد للتدريب، فلا تكتب فيها معلومات شخصية.'],
        ['A site sees the name of the account in use, its default model and the text of the answers.', 'It cannot see your credentials, your list of accounts or your chats on other sites.', 'Note: a provider may use free answers for training, so keep personal information out of them.'],
      ],
    },
    {
      id: 'forgot-password', category: 'safety', source: 'help', keywords: 'كلمة السر باسورد استرجاع استعادة recovery words reset 12',
      title: ['نسيت كلمة مرور المحفظة', 'I forgot my wallet password'],
      steps: [
        ['في شاشة القفل، اختر الاستعادة.', 'أدخل كلمات الاسترداد الـ12، ثم عيّن كلمة مرور جديدة.', 'لا تحتفظ TensorPass بنسخة من هذه الكلمات، ولا يمكن استعادة المحفظة إذا فقدتها.', 'لا ترسل هذه الكلمات إلى أي شخص، حتى إلى الدعم.'],
        ['On the lock screen, choose the restore option.', 'Enter your 12 recovery words, then set a new password.', 'TensorPass keeps no copy of the words, and the wallet cannot be restored without them.', 'Never send these words to anyone, not even to support.'],
      ],
    },
    {
      id: 'never-share', category: 'safety', source: 'docs/security', keywords: 'امان احتيال security scam api key screenshot لقطة',
      title: ['ما الذي يجب ألا أرسله إلى الدعم؟', 'What should I never send to support?'],
      steps: [
        ['لا ترسل كلمات المرور أو رموز التحقق أو مفاتيح API أو كلمات الاسترداد.', 'أخفِ المعلومات الشخصية وروابط تسجيل الدخول في لقطات الشاشة.', 'يفحص نموذج الدعم في هذه الصفحة رسالتك وينبهك إذا وجد ما يشبه مفتاحًا أو كلمة مرور.'],
        ['Never send passwords, verification codes, API keys or recovery words.', 'Hide personal details and sign-in links in screenshots.', 'The support form on this page checks your message and warns you if it finds what looks like a key or a password.'],
      ],
    },
    {
      id: 'report-problem', category: 'safety', source: 'help', keywords: 'شكوى عطل ابلاغ support bug contact email بريد',
      title: ['كيف أبلغ عن مشكلة؟', 'How do I report a problem?'],
      steps: [
        ['في AI Wallet، افتح Settings ثم Report a problem في آخر القائمة.', 'أو جهّز رسالة من هذه الصفحة وأرسلها إلى hello@tensorpass.app.', 'اذكر الخطوات، وما توقعته، وما حدث فعلًا، ونص الخطأ.', 'أبلغ عن الثغرات الأمنية سرًا إلى security@tensorpass.app.'],
        ['In AI Wallet, open Settings, then Report a problem at the end of the menu.', 'Or prepare a message on this page and send it to hello@tensorpass.app.', 'Include your steps, what you expected, what happened and the error text.', 'Report security vulnerabilities privately to security@tensorpass.app.'],
      ],
    },
  ];

  // The failure codes of AI Connect: [cause pair, what-to-do pair, related guide, words to recognise the message by].
  const E = (code, cause, fix, guide, words) => ({ code, cause, fix, guide, words });
  const errors = [
    E('plan_inactive', ['خطة TensorPass غير مفعّلة.', 'The TensorPass plan is not active.'], ['اختر خطة أو جدّدها في المحفظة.', 'Choose or renew a plan in the wallet.'], 'who-pays', 'plan not active خطة غير مفعلة'),
    E('plan_budget_spent', ['استهلكت الخطة ميزانية الشهر.', 'The plan has used this month’s budget.'], ['انتظر الشهر القادم أو انتقل إلى خطة أكبر.', 'Wait for next month or move to a larger plan.'], 'who-pays', 'budget for this month larger plan ميزانية هذا الشهر'),
    E('plan_level_not_included', ['الخطة لا تشمل هذا المستوى من الذكاء.', 'The plan does not include this level of intelligence.'], ['اختر مستوى آخر أو خطة أكبر.', 'Pick another level or a larger plan.'], 'who-pays', 'include level of intelligence لا تشمل المستوى الذكاء'),
    E('free_used', ['انتهت الإجابات المجانية على هذا الموقع.', 'The free answers on this site are used up.'], ['سجّل الدخول لمواصلة السؤال.', 'Sign in to keep asking.'], 'who-pays', 'used the free answers on this site استخدمت الإجابات المجانية على هذا الموقع'),
    E('free_busy', ['الإجابات المجانية متوقفة اليوم على هذا الموقع.', 'Free answers are paused on this site for today.'], ['سجّل الدخول، أو عد غدًا.', 'Sign in, or come back tomorrow.'], 'who-pays', 'free answers are paused today الإجابات المجانية متوقفة اليوم'),
    E('free_refused', ['الإجابات المجانية غير متاحة هنا.', 'Free answers are not available here.'], ['سجّل الدخول أو استخدم المحفظة.', 'Sign in or use the wallet.'], 'who-pays', 'free answers are not available here الإجابات المجانية غير متوفرة هنا'),
    E('free_week_used', ['انتهت إجابات هذا الأسبوع المجانية.', 'This week’s free answers are used up.'], ['انتظر يوم الاثنين أو اختر خطة.', 'Wait until Monday or choose a plan.'], 'who-pays', 'used this week free answers الإجابات المجانية لهذا الأسبوع'),
    E('account_signed_out', ['رفض المزوّد تسجيل دخول الحساب.', 'The provider no longer accepts the account’s sign-in.'], ['سجّل الدخول إلى الحساب مرة أخرى في المحفظة.', 'Sign in to the account again in the wallet.'], 'sign-in-stuck', 'signed you out sign in again سجل خروجك الدخول مرة أخرى'),
    E('account_key_invalid', ['رفض المزوّد مفتاح API.', 'The provider refused the API key.'], ['استبدل المفتاح داخل المحفظة. لا ترسله إلى أحد.', 'Replace the key inside the wallet. Never send it to anyone.'], 'add-account', 'api key was refused replace رفض مفتاح الوصول استبدله'),
    E('account_no_credit', ['لا رصيد في الحساب.', 'The account has no credit left.'], ['أضف رصيدًا لدى المزوّد أو اختر حسابًا آخر.', 'Add credit with the provider or choose another account.'], 'who-pays', 'no credit left add credit لم يبق رصيد أضف رصيدا'),
    E('account_limit', ['بلغ الحساب حد الاستخدام مؤقتًا.', 'The account has reached its usage limit for now.'], ['حاول لاحقًا أو اختر حسابًا آخر.', 'Try later or choose another account.'], 'who-pays', 'reached its usage limit for now بلغ حد الاستخدام'),
    E('conversation_too_long', ['المحادثة أطول مما يقرؤه النموذج.', 'The conversation is longer than the model can read.'], ['ابدأ محادثة جديدة أو أرسل ملفات أقل.', 'Start a new conversation or send fewer files.'], null, 'conversation is longer than can read المحادثة أطول ملفات أقل'),
    E('provider_down', ['خدمة المزوّد لا تجيب.', 'The provider is not answering.'], ['حاول بعد قليل، وتحقق من صفحة حالة المزوّد.', 'Try again in a moment and check the provider’s status page.'], null, 'is not answering right now لا يجيب الآن'),
    E('provider_unreachable', ['تعذّر الوصول إلى المزوّد عبر الشبكة.', 'The provider could not be reached over the network.'], ['تحقق من الإنترنت أو VPN ثم حاول مجددًا.', 'Check your internet connection or VPN, then try again.'], null, 'could not be reached internet connection تعذر الوصول اتصالك بالإنترنت'),
    E('model_unavailable', ['النموذج غير معروف أو أُوقف.', 'The model is unknown or retired.'], ['اختر نموذجًا آخر لهذا الموقع في المحفظة.', 'Choose another model for this site in the wallet.'], null, 'does not offer this model لا يوفر هذا النموذج'),
    E('provider_refused', ['رفض المزوّد الإجابة عن هذا الطلب.', 'The provider refused this request.'], ['أعد صياغة السؤال أو جرّب حسابًا آخر.', 'Rephrase the question or try another account.'], null, 'could not answer this question لم يتمكن من الإجابة عن هذا السؤال'),
    E('answer_interrupted', ['انقطعت الإجابة قبل نهايتها.', 'The answer was cut off before the end.'], ['اسأل مرة أخرى.', 'Ask again.'], null, 'answer stopped before the end ask again whole توقفت الإجابة قبل نهايتها كاملة'),
    E('site_busy', ['يرسل الموقع طلبات كثيرة في وقت واحد.', 'The site is sending too many requests at once.'], ['انتظر دقيقة ثم حاول.', 'Wait a minute, then try again.'], 'site-limits', 'too many questions at once أسئلة كثيرة في وقت واحد'),
    E('site_daily_limit', ['بلغ الموقع حده اليومي في محفظتك.', 'The site has reached its daily limit in your wallet.'], ['ارفع حده من الإعدادات إن كنت تثق به، أو انتظر الغد.', 'Raise its limit in settings if you trust it, or wait until tomorrow.'], 'site-limits', 'site has used the ai it may use today raise daily limit ارفع حده اليومي'),
    E('site_dictation_limit', ['استهلك الموقع دقائق الإملاء اليوم.', 'The site has used today’s dictation minutes.'], ['اكتب سؤالك أو ارفع الحد.', 'Type your question or raise the limit.'], 'site-limits', 'minutes of dictation for today دقائق الإملاء'),
    E('wallet_locked', ['المحفظة مقفلة.', 'The wallet is locked.'], ['افتح قفلها ثم أعد المحاولة.', 'Unlock it, then try again.'], 'connection-stuck', 'is locked unlock it مقفل افتح قفله'),
    E('wallet_not_set_up', ['لم يكتمل إعداد المحفظة.', 'The wallet is not set up yet.'], ['افتح المحفظة وأكمل الإعداد.', 'Open the wallet and finish its setup.'], 'install-computer', 'is not set up yet لم يتم إعداد'),
    E('no_account', ['لا يوجد حساب ذكاء اصطناعي في المحفظة.', 'The wallet has no AI account yet.'], ['أضف حسابًا في المحفظة.', 'Add an account in the wallet.'], 'add-account', 'has no ai account yet add one لا يوجد أي حساب ذكاء اصطناعي'),
    E('account_removed', ['أُزيل الحساب أثناء الإجابة.', 'The account was removed during the answer.'], ['اختر حسابًا آخر واسأل مجددًا.', 'Choose another account and ask again.'], 'add-account', 'account that was answering was removed أزيل الحساب الذي كان يجيب'),
    E('site_not_connected', ['الموقع غير مرتبط بالمحفظة.', 'The site is not connected to the wallet.'], ['اضغط زر الاتصال في الموقع.', 'Press the site’s connect button.'], 'connection-stuck', 'site is not connected to your ai yet غير مرتبط بالذكاء الاصطناعي'),
    E('approval_needed', ['تنتظر المحفظة موافقتك.', 'The wallet is waiting for your approval.'], ['اضغط زر الاتصال ثم وافق على الموقع.', 'Press the connect button, then approve the site.'], 'connection-stuck', 'needs your approval for this site ينتظر موافقتك على هذا الموقع'),
    E('site_declined', ['رفضت الموقع في المحفظة.', 'You declined the site in the wallet.'], ['اضغط زر الاتصال مجددًا إن كان الرفض خطأ.', 'Press connect again if you declined by mistake.'], 'connection-stuck', 'you declined this site رفضت هذا الموقع'),
    E('wallet_window_closed', ['أُغلقت نافذة المحفظة قبل الموافقة.', 'The wallet window closed before you approved.'], ['اضغط زر الاتصال وأكمل الموافقة.', 'Press connect and finish the approval.'], 'connection-stuck', 'window closed before the end أغلقت نافذة قبل النهاية'),
    E('wallet_stopped', ['توقفت المحفظة أو تطبيق الهاتف أثناء الطلب.', 'The wallet or the phone app stopped during the request.'], ['افتح المحفظة ثم حاول مجددًا.', 'Open the wallet, then try again.'], 'connection-stuck', 'wallet stopped before the end توقف المحفظة قبل النهاية حاول'),
    E('answer_stopped', ['أوقفتَ الإجابة من المحفظة.', 'You stopped the answer in the wallet.'], ['لا مشكلة هنا. اسأل متى شئت.', 'Nothing is wrong. Ask again when you are ready.'], 'stop-a-site', 'answer was stopped in when you are ready أوقفت الإجابة متى شئت'),
    E('wallet_updated', ['تحدّثت المحفظة بعد فتح الصفحة.', 'The wallet was updated after the page opened.'], ['أعد تحميل الصفحة.', 'Reload the page.'], 'reload-after-update', 'was updated reload this page تم تحديث أعد تحميل هذه الصفحة'),
    E('wallet_error', ['حدث خطأ داخل المحفظة.', 'An error happened inside the wallet.'], ['حاول بعد قليل. إذا تكرر، أبلغ الدعم.', 'Try again in a moment. If it repeats, report it.'], 'report-problem', 'wallet could not answer لم يتمكن من الإجابة حاول بعد قليل'),
    E('dictation_unavailable', ['الحساب لا يدعم الإملاء.', 'The account does not support dictation.'], ['اكتب سؤالك أو اختر حسابًا يدعمه.', 'Type your question or choose an account that supports it.'], null, 'cannot take dictation لا يقبل الإملاء'),
    E('site_tools_failed', ['أدوات الموقع لا تستجيب.', 'The site’s own tools are not responding.'], ['حاول لاحقًا أو تواصل مع صاحب الموقع.', 'Try later or contact the site’s owner.'], null, 'site tools are not responding أدوات هذا الموقع لا تستجيب'),
    E('tool_images_unsupported', ['النموذج لا يقرأ الصور.', 'The model cannot read images.'], ['اختر نموذجًا يقرأ الصور.', 'Choose a model that reads images.'], null, 'cannot see the images لا يستطيع رؤية الصور'),
  ];

  // The step by step check. An option leads to another question (next), a guide, or the error finder.
  const diagnosis = {
    start: {
      ask: ['ما الذي يحدث معك؟', 'What is happening?'],
      options: [
        { label: ['الموقع لا يجد المحفظة', 'The site cannot find my wallet'], next: 'device' },
        { label: ['الاتصال لا يكتمل', 'The connection does not finish'], next: 'connecting' },
        { label: ['اتصلت لكن لا تصلني إجابة', 'I am connected but get no answer'], next: 'answer' },
        { label: ['لا أستطيع فتح المحفظة', 'I cannot open my wallet'], guide: 'forgot-password' },
      ],
    },
    device: {
      ask: ['أي جهاز تستخدم؟', 'Which device are you using?'],
      options: [
        { label: ['كمبيوتر، والإضافة مثبتة', 'A computer, with the extension installed'], guide: 'wallet-not-found' },
        { label: ['كمبيوتر، ولم أثبتها بعد', 'A computer, not installed yet'], guide: 'install-computer' },
        { label: ['آيفون أو آيباد', 'iPhone or iPad'], guide: 'install-iphone' },
        { label: ['أندرويد', 'Android'], guide: 'install-android' },
      ],
    },
    connecting: {
      ask: ['أين يتوقف الاتصال؟', 'Where does it stop?'],
      options: [
        { label: ['عند موافقة المحفظة على الموقع', 'When the wallet approves the site'], guide: 'connection-stuck' },
        { label: ['عند تسجيل الدخول إلى ChatGPT أو غيره', 'When I sign in to ChatGPT or another account'], guide: 'sign-in-stuck' },
        { label: ['بعد تحديث المحفظة', 'After the wallet was updated'], guide: 'reload-after-update' },
      ],
    },
    answer: {
      ask: ['ماذا ترى على الشاشة؟', 'What do you see?'],
      options: [
        { label: ['رسالة خطأ', 'An error message'], errors: true },
        { label: ['الموقع بلغ حده اليومي', 'The site reached its daily limit'], guide: 'site-limits' },
        { label: ['انتهى رصيدي أو اشتراكي', 'My credit or plan ran out'], guide: 'who-pays' },
        { label: ['شيء آخر', 'Something else'], guide: 'report-problem' },
      ],
    },
  };

  const ui = {
    title: ['وصل: دليل مساعدة TensorPass', 'Wasl: a help desk for TensorPass users'],
    skip: ['انتقل إلى المحتوى', 'Skip to content'],
    tag: ['دليل مستقل للمستخدمين', 'Independent user guide'],
    language: ['English', 'العربية'],
    theme: ['تبديل المظهر الداكن', 'Toggle dark theme'],
    heroTitle: ['كيف يمكننا مساعدتك؟', 'How can we help?'],
    heroText: ['حلول واضحة لمشكلات AI Wallet وAI Connect، بالعربية والإنجليزية.', 'Clear fixes for AI Wallet and AI Connect, in Arabic and English.'],
    search: ['ابحث عن مشكلة أو كلمة', 'Search a problem or a word'],
    actions: ['أدوات سريعة', 'Quick tools'],
    diagnoseTitle: ['حل المشكلة خطوة بخطوة', 'Fix it step by step'],
    diagnoseText: ['أجب عن سؤالين لتصل إلى الحل.', 'Answer two questions to reach the fix.'],
    errorTitle: ['افهم رسالة الخطأ', 'Understand an error'],
    errorText: ['الصق الرسالة لمعرفة سببها وحلها.', 'Paste the message to get its cause and fix.'],
    supportTitle: ['راسل الدعم', 'Contact support'],
    supportText: ['جهّز رسالة إنجليزية منظمة.', 'Prepare a clear, structured request.'],
    restart: ['ابدأ من جديد', 'Start again'],
    back: ['رجوع', 'Back'],
    close: ['إغلاق', 'Close'],
    errorLabel: ['نص الخطأ أو رمزه، بالعربية أو الإنجليزية', 'Error text or code, in Arabic or English'],
    errorSample: ['مثال: wallet_locked', 'Example: wallet_locked'],
    errorNone: ['لم نتعرف على هذه الرسالة. الصقها كاملة، أو جهّز رسالة للدعم.', 'We did not recognise this message. Paste all of it, or prepare a support request.'],
    errorGuess: ['أقرب النتائج', 'Closest matches'],
    fix: ['الحل', 'Fix'],
    openGuide: ['افتح الدليل', 'Open the guide'],
    guides: ['الأدلة', 'Guides'],
    count: ['عدد الأدلة: ', 'Guides: '],
    none: ['لا توجد نتائج. جرّب كلمة واحدة أو فئة أخرى.', 'No results. Try a single word or another category.'],
    source: ['المصدر الرسمي', 'Official source'],
    copyLink: ['نسخ رابط الدليل', 'Copy link'],
    copied: ['تم النسخ', 'Copied'],
    copyFailed: ['حدّد النص وانسخه يدويًا', 'Select the text and copy it'],
    stillStuck: ['لم تُحل المشكلة؟ راسل الدعم', 'Not solved? Contact support'],
    supportHelp: ['اكتب ما حدث. لا يُرسل أي شيء تلقائيًا.', 'Describe what happened. Nothing is sent automatically.'],
    fTopic: ['الموضوع', 'Topic'],
    fDevice: ['الجهاز والمتصفح', 'Device and browser'],
    fSteps: ['خطوات حدوث المشكلة', 'Steps to reproduce'],
    fExpected: ['ماذا توقعت؟', 'What did you expect?'],
    fActual: ['ماذا حدث؟', 'What happened?'],
    fError: ['نص الخطأ', 'Error message'],
    preview: ['معاينة الرسالة', 'Message preview'],
    copy: ['نسخ الرسالة', 'Copy message'],
    email: ['فتح في البريد', 'Open in email'],
    secret: ['انتبه: يبدو أن الرسالة تحتوي على مفتاح أو كلمة مرور. احذفها قبل الإرسال.', 'Careful: this message seems to contain a key or a password. Remove it before sending.'],
    aiTitle: ['اسأل المساعد', 'Ask the assistant'],
    aiPrivacy: ['يصل سؤالك وأسئلتك السابقة في هذه المحادثة إلى مزوّد حسابك، وقد يُحتسب من رصيدك. لا تكتب بيانات خاصة.', 'Your question and the earlier ones in this chat go to your AI provider and may count against your plan. Leave out private details.'],
    aiFreePrivacy: ['يصل سؤالك إلى TensorPass ومزوّد مجاني قد يستخدمه للتدريب. لا تكتب بيانات خاصة.', 'Your question goes to TensorPass and a free provider that may use it for training. Leave out private details.'],
    aiPlaceholder: ['اكتب سؤالك', 'Type your question'],
    aiSend: ['إرسال', 'Send'],
    aiStop: ['إيقاف', 'Stop'],
    aiClear: ['محادثة جديدة', 'New chat'],
    aiConnect: ['ربط المحفظة', 'Connect wallet'],
    aiSignIn: ['تسجيل الدخول عبر ', 'Sign in with '],
    aiThinking: ['جارٍ الكتابة…', 'Writing…'],
    aiFailed: ['تعذّر الحصول على إجابة. حاول مرة أخرى أو راجع الأدلة.', 'No answer came back. Try again or check the guides.'],
    aiStopped: ['أوقفت الإجابة.', 'You stopped the answer.'],
    you: ['أنت', 'You'],
    assistant: ['المساعد', 'Assistant'],
    disclaimer: ['مشروع مستقل، غير تابع لشركة TensorPass', 'Independent project, not affiliated with TensorPass'],
    official: ['الدعم الرسمي', 'Official support'],
  };

  const status = {
    offline: ['المساعد غير مفعّل في هذه النسخة. الأدلة وأدوات الحل تعمل بالكامل.', 'The assistant is off in this copy. The guides and tools all work.'],
    checking: ['جارٍ البحث عن المحفظة…', 'Looking for AI Wallet…'],
    noWallet: ['لم نجد AI Wallet. ثبّتها ثم أعد تحميل الصفحة، أو سجّل الدخول بحساب أدناه.', 'AI Wallet was not found. Install it and reload, or sign in with an account below.'],
    free: ['اسأل مجانًا الآن، أو سجّل الدخول بحسابك.', 'Ask for free now, or sign in with your own account.'],
    disconnected: ['المحفظة جاهزة. اربطها لتبدأ.', 'Your wallet is ready. Connect it to start.'],
    connecting: ['وافق على الطلب في المحفظة.', 'Approve the request in your wallet.'],
    signingIn: ['أكمل تسجيل الدخول في النافذة المفتوحة.', 'Finish signing in in the open window.'],
    connected: ['متصل عبر ', 'Connected with '],
    error: ['لم يكتمل الاتصال. حاول مرة أخرى.', 'The connection did not finish. Try again.'],
  };

  globalThis.WASL_CONTENT = { BASE, categories, guides, errors, diagnosis, ui, status };
})();
