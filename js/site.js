(() => {
  'use strict';

  const COMPANY = {
    email: 'Info@Gyroecdis.com',
    phoneIntl: '+201063434286',
    whatsapp: '201063434286',
    gmtwebUrl: 'https://www.facebook.com/profile.php?id=100090592885243&locale=ar_AR'
  };

  const I18N = {
    en: {
      page_title: 'GyroECDIS Med Global Supply | Global Supply. Local Expertise.',
      skip_link: 'Skip to main content',
      brand_sub: 'Med Global Supply',
      nav_home: 'Home',
      nav_about: 'About Us',
      nav_supplies: 'Medical Supplies',
      nav_regulatory: 'Regulatory Affairs',
      nav_expertise: 'Our Expertise',
      nav_contact: 'Contact Us',
      nav_cta: 'Get in Touch',
      aria_search: 'Search site',
      aria_theme: 'Toggle dark mode',
      aria_menu: 'Open navigation menu',
      aria_top: 'Back to top',

      hero_eyebrow: 'GYROECDIS MED GLOBAL SUPPLY',
      hero_title_1: 'Global Supply.',
      hero_title_2: 'Local Expertise.',
      hero_subtitle: 'Integrated medical supply and regulatory solutions, connecting global medical manufacturers with the Egyptian healthcare market.',
      hero_cta_1: 'Our Services',
      hero_cta_2: 'About Us',

      q1_title: 'Global Sourcing & Import',
      q1_desc: 'Quality medical supplies from carefully selected manufacturers.',
      q2_title: 'Product Registration',
      q2_desc: 'End-to-end support for Egyptian Drug Authority (EDA) submissions.',
      q3_title: 'Licensing & Approvals',
      q3_desc: 'Clear guidance through every required step.',
      q4_title: 'Regulatory Consulting',
      q4_desc: 'Practical advice that keeps your business compliant.',

      about_kicker: 'About Us',
      about_title: 'Bridging Global Manufacturers & Egypt’s Healthcare Market',
      about_p1: 'GYROECDIS MED GLOBAL SUPPLY bridges global medical manufacturers with the Egyptian healthcare market.',
      about_p2: 'We combine medical supply importation and global sourcing with specialized regulatory consulting, providing our partners with integrated solutions that simplify the journey from product sourcing and registration to successful market access.',
      about_p3: 'Through our understanding of the healthcare industry and regulatory landscape, we help international manufacturers and local businesses navigate market requirements, establish reliable partnerships, and unlock new business opportunities.',
      about_btn: 'Explore Regulatory Affairs',
      about_btn2: 'Partner With Us',
      badge_line1: 'Regulatory • Importation • Distribution',
      badge_line2: 'Cairo, Egypt — Global Gateway',

      vision_title: 'Our Vision',
      vision_text: 'To become Egypt’s most trusted gateway for quality medical supplies, global healthcare partnerships, and regulatory excellence.',
      mission_title: 'Our Mission',
      mission_text: 'To deliver reliable medical supply solutions and expert regulatory guidance that simplify market access, ensure regulatory compliance, strengthen business partnerships, and contribute to better healthcare outcomes.',
      exp_kicker: 'Regulatory Leadership',
      exp_title: '14 Years of Regulatory Affairs Experience',
      exp_text: "Professional leadership experience gained through 14 years of work within Egypt's pharmaceutical and medical device regulatory environment, including experience with the Egyptian Drug Authority (EDA).",
      exp_badge_sub: 'Years Experience',
      exp_tag1: 'EDA Experience',
      exp_tag2: 'Medical Devices',
      exp_tag3: 'Pharmaceutical Sector',

      services_kicker: 'What We Do?',
      services_title: 'Integrated Supply & Regulatory Services',
      services_lead: 'Open any service page below for full scope, execution steps, and deliverables.',
      services_cta: 'Request Consultation',
      explore_service: 'Open Service Page',

      srv1_title: 'Global Sourcing & Importation',
      srv1_short: 'Connecting the Egyptian healthcare market with quality medical devices and healthcare products from carefully selected international manufacturers.',
      srv2_title: 'Product Registration',
      srv2_short: 'Providing comprehensive support for medical device registration and Egyptian Drug Authority (EDA) submissions.',
      srv3_title: 'Licensing & Regulatory Approvals',
      srv3_short: 'Guiding businesses through applicable licensing requirements, regulatory procedures, and approval processes.',
      srv4_title: 'Regulatory Consulting',
      srv4_short: 'Delivering practical regulatory strategies, technical documentation support, and compliance guidance for the Egyptian healthcare environment.',

      sup_kicker: 'Medical Supplies',
      sup_title: 'Sourced Product Categories',
      sup_lead: 'High-quality medical devices, hospital consumables, and cold-chain logistics curated for Egypt’s healthcare facilities.',
      flt_all: 'All',
      flt_cons: 'Consumables',
      flt_dev: 'ICU & Devices',
      flt_surg: 'Surgical & IV',
      flt_log: 'Logistics',

      reg_kicker: 'Regulatory Affairs',
      reg_title: 'Clear Pathways Through Egyptian Drug Authority (EDA) Requirements',
      reg_desc: 'Entering Egypt’s regulated medical sector requires structured technical dossiers, accurate documentation, and proactive authority follow-up. Our regulatory specialists manage every checkpoint with complete transparency.',
      reg_tag1: 'EDA Submissions',
      reg_tag2: 'Technical File Review',
      reg_tag3: 'Import Licensing',
      reg_tag4: 'Compliance Advisory',
      reg_btn: 'View Registration Page',

      step1_t: 'Gap Assessment',
      step1_d: 'Evaluating product classification, manufacturer certificates, and Egypt market-entry prerequisites.',
      step2_t: 'Technical Dossier',
      step2_d: 'Preparing, verifying, and organizing technical files aligned with applicable EDA submission guidelines.',
      step3_t: 'Submission & Follow-Up',
      step3_d: 'Managing authority portal submissions, technical inquiries, and transparent status reporting.',
      step4_t: 'Approval & Market Access',
      step4_d: 'Supporting final approvals, importation readiness, and seamless local distribution rollout.',

      why_kicker: 'Our Expertise',
      why_title: 'Why GyroECDIS?',
      why_lead: 'Built on compliance integrity, direct global partnerships, and practical execution across every healthcare supply milestone.',
      w1_t: 'One Strategic Partner',
      w1_d: 'Medical supply and regulatory consulting solutions under one roof.',
      w1_tag: 'End-to-End Integration',
      w2_t: 'Compliance First',
      w2_d: 'Regulatory understanding and compliance are at the heart of everything we do.',
      w3_t: 'Transparency',
      w3_d: 'Clear communication, professional guidance, and reliable support throughout every stage.',
      w4_t: 'Global Connections',
      w4_d: 'Building bridges between international manufacturers and local healthcare opportunities.',

      test_kicker: 'Partner Voices',
      test_title: 'Trusted Perspectives',
      test_lead: 'How international manufacturers and healthcare operators value our structured approach.',
      t1_quote: 'Their structured handling of our technical dossier and EDA follow-up gave our export team full visibility at every milestone.',
      t1_name: 'Export Director',
      t1_role: 'European Medical Device Manufacturer',
      t2_quote: 'Having global sourcing and regulatory consulting under one roof shortened our planning cycle and reduced back-and-forth across teams.',
      t2_name: 'Regional Channel Manager',
      t2_role: 'Asia-Pacific Surgical Supplies Partner',
      t3_quote: 'Clear communication, reliable compliance checks, and dependable delivery coordination tailored to hospital procurement standards.',
      t3_name: 'Procurement Lead',
      t3_role: 'Private Healthcare Group, Cairo',

      faq_kicker: 'FAQ',
      faq_title: 'Frequently Asked Questions',
      faq_lead: 'Quick answers covering medical supply importation, EDA registration, licensing, and international partnerships.',
      faq_btn: 'Ask Our Team',

      cnt_kicker: 'Contact Us',
      cnt_title: 'Start Your Market Access Journey',
      cnt_lead: 'Reach our Cairo team for sourcing inquiries, EDA product registration, licensing guidance, or partnership discussions.',
      form_title: 'Send an Inquiry',
      form_sub: 'Our specialists typically respond within one business day.',
      lbl_name: 'Full Name *',
      ph_name: 'e.g. Dr. Ahmed Hassan',
      err_name: 'Please enter your full name.',
      lbl_contact: 'Email or Phone *',
      ph_contact: 'name@company.com or +20...',
      err_contact: 'Please enter a valid email or phone number.',
      lbl_company: 'Company / Organization',
      ph_company: 'Manufacturer or distributor name',
      lbl_service: 'Service of Interest',
      opt_general: 'General Partnership Inquiry',
      lbl_msg: 'Message *',
      ph_msg: 'Tell us about your products, regulatory needs, or supply requirements...',
      err_msg: 'Please write a short message (at least 3 characters).',
      btn_send: 'Send via Email',
      ok_title: 'Your message is ready for Info@Gyroecdis.com.',
      ok_sub: 'Your email client should open with the pre-filled inquiry. If not, click below or reach us on WhatsApp.',
      wa_open_btn: 'Open Email to Info@Gyroecdis.com',
      wa_header: 'New Inquiry — GyroECDIS Website',

      info_title: 'Direct Contact',
      info_sub: 'Headquartered in Cairo — bridging global manufacturers with Egypt’s healthcare ecosystem.',
      info_addr_lbl: 'Cairo Office',
      info_addr: '11th Floor, 6056 Bldg 6, Al-Me\'raj – Zahraa El Maadi, Cairo, Egypt',
      info_email_lbl: 'Email',
      info_phone_lbl: 'Phone / WhatsApp',
      info_hours_lbl: 'Business Hours',
      info_hours: 'Sunday – Thursday, 9:00 AM – 5:00 PM (EET)',
      btn_whatsapp: 'Chat on WhatsApp',

      footer_desc: 'Global Supply. Local Expertise. Connecting international medical manufacturers with Egypt’s healthcare market through compliant sourcing and regulatory guidance.',
      ft_quick: 'Quick Links',
      ft_services: 'Our Services',
      ft_contact: 'Contact Info',
      ft_rights: 'All rights reserved.',
      designed_by_prefix: 'Designed by',

      search_title: 'Search Services, Supplies & FAQs',
      search_ph: 'Type keywords: EDA, sourcing, gloves, licensing...',
      search_empty: 'No matching results found. Try another keyword.',
      btn_prev: 'Prev',
      btn_next: 'Next',

      srv_back_home: 'Back to Home',
      srv_scope_title: 'Service Scope',
      srv_process_title: 'How We Execute',
      srv_deliverables_title: 'Key Deliverables',
      srv_related_title: 'Explore Other Services',
      srv_cta_title: 'Ready to discuss this service?',
      srv_cta_desc: 'Connect directly with our Cairo regulatory and global supply specialists for a tailored roadmap.',
      srv_cta_btn: 'Request Service Proposal',
      srv_all_label: 'Services'
    },

    ar: {
      page_title: 'GyroECDIS Med Global Supply | إمداد عالمي. خبرة محلية.',
      skip_link: 'تخطي إلى المحتوى الرئيسي',
      brand_sub: 'Med Global Supply',
      nav_home: 'الرئيسية',
      nav_about: 'من نحن',
      nav_supplies: 'المستلزمات الطبية',
      nav_regulatory: 'الشؤون التنظيمية',
      nav_expertise: 'خبراتنا',
      nav_contact: 'تواصل معنا',
      nav_cta: 'ابدأ التواصل',
      aria_search: 'البحث في الموقع',
      aria_theme: 'تبديل الوضع الداكن',
      aria_menu: 'فتح القائمة',
      aria_top: 'العودة إلى الأعلى',

      hero_eyebrow: 'GYROECDIS MED GLOBAL SUPPLY',
      hero_title_1: 'إمداد عالمي.',
      hero_title_2: 'خبرة محلية.',
      hero_subtitle: 'حلول متكاملة للاستيراد الطبي والاستشارات التنظيمية، نربط بها المصنّعين العالميين بسوق الرعاية الصحية المصري.',
      hero_cta_1: 'خدماتنا',
      hero_cta_2: 'من نحن',

      q1_title: 'التوريد والاستيراد العالمي',
      q1_desc: 'مستلزمات وأجهزة طبية عالية الجودة من مصنّعين عالميين مختارين بعناية.',
      q2_title: 'تسجيل المنتجات',
      q2_desc: 'دعم متكامل لتقديم الملفات والتسجيل لدى هيئة الدواء المصرية (EDA).',
      q3_title: 'التراخيص والموافقات',
      q3_desc: 'إرشاد واضح عبر كافة الإجراءات والمتطلبات التنظيمية اللازمة.',
      q4_title: 'الاستشارات التنظيمية',
      q4_desc: 'توجيه عملي يضمن توافق أعمالك مع اللوائح المصرية.',

      about_kicker: 'من نحن',
      about_title: 'جسر الثقة بين المصنّعين العالميين وسوق الرعاية الصحية في مصر',
      about_p1: 'تربط شركة GYROECDIS MED GLOBAL SUPPLY بين مصنّعي المستلزمات والأجهزة الطبية العالميين وسوق الرعاية الصحية المصري.',
      about_p2: 'نجمع بين استيراد المستلزمات الطبية والتوريد العالمي وبين الاستشارات التنظيمية المتخصصة، لنقدّم لشركائنا حلولاً متكاملة تبسّط الرحلة من التوريد والتسجيل وحتى الوصول الناجح للسوق.',
      about_p3: 'بفضل فهمنا العميق لقطاع الرعاية الصحية والإطار التنظيمي، نساعد الشركات الدولية والمحلية على استيفاء المتطلبات وبناء شراكات موثوقة وفتح آفاق نمو جديدة.',
      about_btn: 'الشؤون التنظيمية',
      about_btn2: 'كن شريكاً لنا',
      badge_line1: 'شؤون تنظيمية • استيراد • توزيع',
      badge_line2: 'القاهرة، مصر — بوابة الإمداد العالمي',

      vision_title: 'رؤيتنا',
      vision_text: 'أن نصبح البوابة الأكثر موثوقية في مصر للمستلزمات الطبية عالية الجودة، والشراكات الصحية العالمية، والتميّز التنظيمي.',
      mission_title: 'رسالتنا',
      mission_text: 'تقديم حلول إمداد طبي موثوقة وإرشاد تنظيمي متخصص يبسّط دخول السوق، ويضمن الامتثال للوائح، ويعزز الشراكات، ويسهم في نتائج رعاية صحية أفضل.',
      exp_kicker: 'القيادة والخبرة التنظيمية',
      exp_title: '14 عاماً من الخبرة في الشؤون التنظيمية',
      exp_text: 'خبرة قيادية ومهنية مكتسبة من خلال 14 عاماً من العمل داخل بيئة التنظيم الدوائي والأجهزة الطبية في مصر، بما يشمل الخبرة العملية مع هيئة الدواء المصرية (EDA).',
      exp_badge_sub: 'عاماً من الخبرة',
      exp_tag1: 'خبرة هيئة الدواء EDA',
      exp_tag2: 'الأجهزة الطبية',
      exp_tag3: 'القطاع الدوائي',

      services_kicker: 'ماذا نقدم؟',
      services_title: 'خدمات متكاملة للتوريد والشؤون التنظيمية',
      services_lead: 'افتح صفحة أي خدمة لمتابعة نطاق العمل والخطوات والمخرجات بالتفصيل.',
      services_cta: 'اطلب استشارة',
      explore_service: 'افتح صفحة الخدمة',

      srv1_title: 'التوريد والاستيراد العالمي',
      srv1_short: 'ربط سوق الرعاية الصحية المصري بأجهزة ومنتجات طبية عالية الجودة من مصنّعين دوليين مختارين بعناية.',
      srv2_title: 'تسجيل المنتجات',
      srv2_short: 'تقديم دعم شامل لتسجيل الأجهزة الطبية وإعداد ملفات التقديم لهيئة الدواء المصرية (EDA).',
      srv3_title: 'التراخيص والموافقات التنظيمية',
      srv3_short: 'توجيه الشركات عبر متطلبات الترخيص والإجراءات التنظيمية ومراحل الحصول على الموافقات.',
      srv4_title: 'الاستشارات التنظيمية',
      srv4_short: 'استراتيجيات تنظيمية عملية، ودعم الملفات الفنية، وإرشادات الامتثال لبيئة الرعاية الصحية المصرية.',

      sup_kicker: 'المستلزمات الطبية',
      sup_title: 'فئات المنتجات والتوريد',
      sup_lead: 'أجهزة طبية ومستهلكات مستشفيات ولوجستيات سلسلة تبريد منتقاة لتلبية احتياجات القطاع الصحي في مصر.',
      flt_all: 'الكل',
      flt_cons: 'المستهلكات',
      flt_dev: 'العناية والأجهزة',
      flt_surg: 'الجراحة والمحاليل',
      flt_log: 'اللوجستيات',

      reg_kicker: 'الشؤون التنظيمية',
      reg_title: 'مسار واضح لاستيفاء متطلبات هيئة الدواء المصرية (EDA)',
      reg_desc: 'يتطلب دخول القطاع الطبي المنظّم في مصر ملفات فنية دقيقة ومستندات متكاملة ومتابعة مستمرة. يدير فريقنا كل مرحلة بشفافية تامة.',
      reg_tag1: 'تقديمات الهيئة (EDA)',
      reg_tag2: 'مراجعة الملفات الفنية',
      reg_tag3: 'تراخيص الاستيراد',
      reg_tag4: 'استشارات الامتثال',
      reg_btn: 'عرض صفحة التسجيل',

      step1_t: 'تقييم الجاهزية',
      step1_d: 'تحليل تصنيف المنتج وشهادات المصنّع ومتطلبات دخول السوق المصري.',
      step2_t: 'الملف الفني',
      step2_d: 'إعداد ومراجعة وتنظيم الملف الفني وفق أدلة هيئة الدواء المصرية.',
      step3_t: 'التقديم والمتابعة',
      step3_d: 'إدارة التقديم عبر المنصات الرسمية والرد على الاستفسارات الفنية وتحديثات الحالة.',
      step4_t: 'الموافقة ودخول السوق',
      step4_d: 'دعم الموافقات النهائية والاستعداد للاستيراد والتوزيع المحلي بسلاسة.',

      why_kicker: 'خبراتنا',
      why_title: 'لماذا GyroECDIS؟',
      why_lead: 'نعمل وفق مبادئ الامتثال والشفافية وشراكات دولية متينة وتنفيذ عملي في كل مرحلة.',
      w1_t: 'شريك استراتيجي واحد',
      w1_d: 'حلول التوريد الطبي والاستشارات التنظيمية تحت سقف واحد.',
      w1_tag: 'تكامل من البداية للنهاية',
      w2_t: 'الامتثال أولاً',
      w2_d: 'الفهم التنظيمي والالتزام باللوائح في صميم كل ما نقوم به.',
      w3_t: 'الشفافية',
      w3_d: 'تواصل واضح وتوجيه احترافي ودعم موثوق في كل مرحلة.',
      w4_t: 'روابط عالمية',
      w4_d: 'بناء جسور تعاون بين المصنّعين الدوليين وفرص الرعاية الصحية المحلية.',

      test_kicker: 'آراء الشركاء',
      test_title: 'شهادات وثقة القطاع',
      test_lead: 'كيف يقيّم المصنّعون الدوليون ومشغّلو الرعاية الصحية أسلوب عملنا المنظم.',
      t1_quote: 'الإدارة الدقيقة للملف الفني والمتابعة مع هيئة الدواء المصرية منحت فريق التصدير لدينا رؤية واضحة في كل خطوة.',
      t1_name: 'مدير التصدير',
      t1_role: 'شركة أوروبية لتصنيع الأجهزة الطبية',
      t2_quote: 'توافر التوريد العالمي والاستشارات التنظيمية معاً اختصر دورة التخطيط وقلّل التنسيق المتكرر بين الفرق.',
      t2_name: 'مدير القنوات الإقليمي',
      t2_role: 'شريك مستلزمات جراحية — آسيا والمحيط الهادئ',
      t3_quote: 'تواصل واضح وفحص دقيق للامتثال وتنسيق توريد موثوق يواكب معايير مشتريات المستشفيات.',
      t3_name: 'مسؤول المشتريات الطبية',
      t3_role: 'مجموعة رعاية صحية خاصة، القاهرة',

      faq_kicker: 'الأسئلة الشائعة',
      faq_title: 'أسئلة تتكرر كثيراً',
      faq_lead: 'إجابات مختصرة حول الاستيراد الطبي والتسجيل بهيئة الدواء المصرية والتراخيص والشراكات الدولية.',
      faq_btn: 'تواصل مع فريقنا',

      cnt_kicker: 'تواصل معنا',
      cnt_title: 'ابدأ رحلتك لدخول السوق المصري',
      cnt_lead: 'تواصل مع مكتبنا في القاهرة لاستفسارات التوريد والتسجيل التنظيمي والتراخيص أو فرص الشراكة.',
      form_title: 'أرسل استفسارك',
      form_sub: 'يرد فريقنا المتخصص عادةً خلال يوم عمل واحد.',
      lbl_name: 'الاسم الكامل *',
      ph_name: 'مثال: د. أحمد حسن',
      err_name: 'يرجى إدخال الاسم الكامل.',
      lbl_contact: 'البريد الإلكتروني أو الهاتف *',
      ph_contact: 'name@company.com أو +20...',
      err_contact: 'يرجى إدخال بريد إلكتروني أو رقم هاتف صحيح.',
      lbl_company: 'الشركة / المؤسسة',
      ph_company: 'اسم المصنّع أو الموزّع',
      lbl_service: 'الخدمة المطلوبة',
      opt_general: 'استفسار شراكة عامة',
      lbl_msg: 'الرسالة *',
      ph_msg: 'أخبرنا عن منتجاتك أو احتياجات التسجيل والتوريد...',
      err_msg: 'يرجى كتابة رسالة مختصرة (3 أحرف على الأقل).',
      btn_send: 'إرسال عبر البريد الإلكتروني',
      ok_title: 'رسالتك جاهزة للإرسال إلى Info@Gyroecdis.com.',
      ok_sub: 'سيفتح تطبيق البريد الإلكتروني تلقائياً برسالتك جاهزة. إذا لم يفتح اضغط الزر بالأسفل أو تواصل عبر واتساب.',
      wa_open_btn: 'فتح البريد إلى Info@Gyroecdis.com',
      wa_header: 'استفسار جديد — موقع GyroECDIS',

      info_title: 'بيانات التواصل المباشر',
      info_sub: 'مقرنا الرئيسي في القاهرة — نربط المصنّعين العالميين بمنظومة الرعاية الصحية في مصر.',
      info_addr_lbl: 'مكتب القاهرة',
      info_addr: 'الدور الـ (11) 6056 مج 6 المعراج – زهراء المعادي، القاهرة، مصر',
      info_email_lbl: 'البريد الإلكتروني',
      info_phone_lbl: 'الهاتف / واتساب',
      info_hours_lbl: 'مواعيد العمل',
      info_hours: 'الأحد – الخميس، 9:00 صباحاً – 5:00 مساءً (بتوقيت القاهرة)',
      btn_whatsapp: 'تواصل عبر واتساب',

      footer_desc: 'إمداد عالمي. خبرة محلية. نربط المصنّعين الدوليين بسوق الرعاية الصحية المصري عبر التوريد المتوافق والاستشارات التنظيمية.',
      ft_quick: 'روابط سريعة',
      ft_services: 'خدماتنا',
      ft_contact: 'معلومات التواصل',
      ft_rights: 'جميع الحقوق محفوظة.',
      designed_by_prefix: 'تم التصميم بواسطة',

      search_title: 'ابحث في الخدمات والمنتجات والأسئلة',
      search_ph: 'اكتب كلمة مثل: EDA، استيراد، قفازات، ترخيص...',
      search_empty: 'لم يتم العثور على نتائج مطابقة. جرّب كلمة أخرى.',
      btn_prev: 'السابق',
      btn_next: 'التالي',

      srv_back_home: 'العودة للرئيسية',
      srv_scope_title: 'نطاق الخدمة',
      srv_process_title: 'خطوات التنفيذ',
      srv_deliverables_title: 'أبرز المخرجات',
      srv_related_title: 'تصفح الخدمات الأخرى',
      srv_cta_title: 'هل أنت مستعد لمناقشة هذه الخدمة؟',
      srv_cta_desc: 'تواصل مع خبرائنا في القاهرة للحصول على خطة عملية تناسب منتجاتك وسوقك.',
      srv_cta_btn: 'اطلب عرضاً لهذه الخدمة',
      srv_all_label: 'الخدمات'
    },

    zh: {
      page_title: 'GyroECDIS Med Global Supply | 全球供应 · 本土专长',
      skip_link: '跳至主要内容',
      brand_sub: 'Med Global Supply',
      nav_home: '首页',
      nav_about: '关于我们',
      nav_supplies: '医疗物资',
      nav_regulatory: '法规事务',
      nav_expertise: '核心优势',
      nav_contact: '联系我们',
      nav_cta: '立即联系',
      aria_search: '站内搜索',
      aria_theme: '切换深色模式',
      aria_menu: '打开导航菜单',
      aria_top: '返回顶部',

      hero_eyebrow: 'GYROECDIS MED GLOBAL SUPPLY',
      hero_title_1: '全球供应。',
      hero_title_2: '本土专长。',
      hero_subtitle: '一站式医疗物资供应与法规咨询解决方案，连接全球医疗制造商与埃及医疗健康市场。',
      hero_cta_1: '我们的服务',
      hero_cta_2: '关于我们',

      q1_title: '全球采购与进口',
      q1_desc: '严选国际制造商的高品质医疗器械与耗材。',
      q2_title: '产品注册',
      q2_desc: '全程支持埃及药品管理局（EDA）注册申报。',
      q3_title: '许可与审批',
      q3_desc: '清晰引导完成各项准入许可与审批流程。',
      q4_title: '法规咨询',
      q4_desc: '务实合规建议，助力企业稳健拓展埃及市场。',

      about_kicker: '关于我们',
      about_title: '连接全球医疗制造商与埃及医疗健康市场',
      about_p1: 'GYROECDIS MED GLOBAL SUPPLY 致力于架起全球医疗制造商与埃及医疗健康市场之间的桥梁。',
      about_p2: '我们将医疗物资进口、全球采购与专业法规咨询相结合，为合作伙伴提供一体化方案，简化从产品寻源、注册审批到成功市场准入的全流程。',
      about_p3: '凭借对医疗行业与当地法规环境的深入理解，我们协助国际厂商与本土企业高效满足准入要求，建立可靠合作并开拓增长新机遇。',
      about_btn: '查看法规事务',
      about_btn2: '洽谈合作',
      badge_line1: '法规 • 进口 • 分销',
      badge_line2: '埃及开罗 — 全球医疗门户',

      vision_title: '企业愿景',
      vision_text: '成为埃及最值得信赖的高品质医疗物资供应、全球医疗合作与卓越法规服务门户。',
      mission_title: '企业使命',
      mission_text: '提供可靠的医疗供应方案与专业法规指导，简化市场准入，确保法规合规，巩固商业合作并提升医疗健康成果。',
      exp_kicker: '法规事务领导力',
      exp_title: '14年法规事务专业经验',
      exp_text: '拥有在埃及药品与医疗器械监管环境中长达14年的专业领导经验，包括与埃及药品管理局（EDA）直接协作的实战经验。',
      exp_badge_sub: '年行业经验',
      exp_tag1: 'EDA 实务经验',
      exp_tag2: '医疗器械',
      exp_tag3: '医药监管',

      services_kicker: '核心业务',
      services_title: '一体化供应与法规服务',
      services_lead: '点击任一服务进入专属独立页面，查看完整范围、执行流程与交付成果。',
      services_cta: '预约咨询',
      explore_service: '打开服务详情页',

      srv1_title: '全球采购与进口',
      srv1_short: '甄选国际优质制造商，为埃及医疗市场引入高质量医疗器械与健康产品。',
      srv2_title: '产品注册',
      srv2_short: '为医疗器械注册及埃及药品管理局（EDA）申报提供全面支持。',
      srv3_title: '许可与法规审批',
      srv3_short: '全程引导企业完成适用的许可要求、监管流程及各类审批手续。',
      srv4_title: '法规咨询',
      srv4_short: '针对埃及医疗法规环境提供务实策略、技术文档支持与合规指导。',

      sup_kicker: '医疗物资',
      sup_title: '重点产品与供应类别',
      sup_lead: '面向埃及医疗机构甄选的高标准医疗设备、院内耗材与冷链物流解决方案。',
      flt_all: '全部',
      flt_cons: '医用耗材',
      flt_dev: '重症与设备',
      flt_surg: '手术与输液',
      flt_log: '仓储物流',

      reg_kicker: '法规事务',
      reg_title: '高效通关埃及药品管理局（EDA）准入要求',
      reg_desc: '进入埃及受监管医疗领域需要规范的技术档案、准确的文件资料与主动的监管跟进。我们的团队以完全透明的方式推进每一节点。',
      reg_tag1: 'EDA 注册申报',
      reg_tag2: '技术文件审核',
      reg_tag3: '进口许可',
      reg_tag4: '合规顾问',
      reg_btn: '查看注册详情页',

      step1_t: '差距评估',
      step1_d: '核查产品分类、制造商资质证书及埃及市场准入前提条件。',
      step2_t: '技术档案准备',
      step2_d: '按 EDA 申报规范编制、校验并整理全套技术文档。',
      step3_t: '申报与跟进',
      step3_d: '管理官方平台申报、技术问询答复及透明进度反馈。',
      step4_t: '获批与准入',
      step4_d: '支持最终批件获取、进口筹备与本土分销顺利落地。',

      why_kicker: '核心优势',
      why_title: '为何选择 GyroECDIS？',
      why_lead: '以合规诚信为基石，连接全球伙伴网络，稳健落地每一个医疗供应里程碑。',
      w1_t: '一站式战略伙伴',
      w1_d: '医疗物资供应与法规咨询解决方案全面整合。',
      w1_tag: '全链路集成',
      w2_t: '合规为先',
      w2_d: '法规洞察与合规标准始终贯穿每一项业务核心。',
      w3_t: '高度透明',
      w3_d: '在各个阶段提供清晰沟通、专业指导与可靠支持。',
      w4_t: '全球连接',
      w4_d: '架设国际制造商与埃及本土医疗机遇之间的稳固桥梁。',

      test_kicker: '合作伙伴评价',
      test_title: '值得信赖的行业视角',
      test_lead: '国际制造商与医疗机构对我们规范化协作模式的评价。',
      t1_quote: '团队对技术档案的严谨管理与 EDA 跟进流程，让我们出口团队在每个阶段都清晰可控。',
      t1_name: '出口总监',
      t1_role: '欧洲医疗器械制造商',
      t2_quote: '将全球采购与法规咨询整合在同一伙伴下，大幅缩短了筹备周期并减少了跨团队沟通成本。',
      t2_name: '区域渠道经理',
      t2_role: '亚太手术耗材合作伙伴',
      t3_quote: '沟通清晰、合规把关严谨，配送协调可靠，完全符合医院采购标准。',
      t3_name: '采购负责人',
      t3_role: '开罗私立医疗集团',

      faq_kicker: '常见问题',
      faq_title: '常见问题解答',
      faq_lead: '快速了解医疗物资进口、EDA 产品注册、许可办理与国际合作相关问题。',
      faq_btn: '咨询团队',

      cnt_kicker: '联系我们',
      cnt_title: '开启您的埃及市场准入之旅',
      cnt_lead: '欢迎联系开罗团队，咨询采购供应、EDA 产品注册、许可审批或战略合作。',
      form_title: '发送咨询',
      form_sub: '我们的专业顾问通常在一个工作日内回复。',
      lbl_name: '姓名 *',
      ph_name: '例如：张明 / Dr. Ahmed',
      err_name: '请输入您的姓名。',
      lbl_contact: '电子邮箱或电话 *',
      ph_contact: 'name@company.com 或 +20...',
      err_contact: '请输入有效的电子邮箱或电话号码。',
      lbl_company: '公司 / 机构名称',
      ph_company: '制造商或经销商名称',
      lbl_service: '感兴趣的服务',
      opt_general: '综合合作咨询',
      lbl_msg: '咨询内容 *',
      ph_msg: '请简述您的产品、注册或采购需求...',
      err_msg: '请填写至少 3 个字符的咨询内容。',
      btn_send: '通过电子邮件发送',
      ok_title: '您的邮件已准备发送至 Info@Gyroecdis.com。',
      ok_sub: '邮件客户端应自动打开并填入内容。如未打开，请点击下方按钮或通过 WhatsApp 联系我们。',
      wa_open_btn: '打开邮件至 Info@Gyroecdis.com',
      wa_header: '新咨询 — GyroECDIS 官网',

      info_title: '直接联系方式',
      info_sub: '总部位于开罗 — 连接全球医疗制造商与埃及医疗生态。',
      info_addr_lbl: '开罗办事处',
      info_addr: '埃及开罗 Zahraa El Maadi, Al-Me\'raj 6号楼 6056室 11层',
      info_email_lbl: '电子邮箱',
      info_phone_lbl: '电话 / WhatsApp',
      info_hours_lbl: '办公时间',
      info_hours: '周日至周四 9:00 – 17:00（埃及时间）',
      btn_whatsapp: 'WhatsApp 在线咨询',

      footer_desc: '全球供应，本土专长。通过合规采购与专业法规指导，连接国际制造商与埃及医疗健康市场。',
      ft_quick: '快速链接',
      ft_services: '核心服务',
      ft_contact: '联系信息',
      ft_rights: '版权所有。',
      designed_by_prefix: '设计与开发：',

      search_title: '搜索服务、产品与常见问题',
      search_ph: '输入关键词：EDA、采购、手套、许可...',
      search_empty: '未找到相关结果，请尝试其他关键词。',
      btn_prev: '上一张',
      btn_next: '下一张',

      srv_back_home: '返回首页',
      srv_scope_title: '服务范围',
      srv_process_title: '执行流程',
      srv_deliverables_title: '关键交付成果',
      srv_related_title: '浏览其他服务',
      srv_cta_title: '准备启动该项服务？',
      srv_cta_desc: '联系开罗法规与全球供应团队，获取定制化的市场准入方案。',
      srv_cta_btn: '申请服务方案',
      srv_all_label: '服务'
    },

    fr: {
      page_title: 'GyroECDIS Med Global Supply | Approvisionnement mondial. Expertise locale.',
      skip_link: 'Aller au contenu principal',
      brand_sub: 'Med Global Supply',
      nav_home: 'Accueil',
      nav_about: 'À propos',
      nav_supplies: 'Fournitures médicales',
      nav_regulatory: 'Affaires réglementaires',
      nav_expertise: 'Notre expertise',
      nav_contact: 'Contact',
      nav_cta: 'Nous contacter',
      aria_search: 'Rechercher sur le site',
      aria_theme: 'Basculer le mode sombre',
      aria_menu: 'Ouvrir le menu',
      aria_top: 'Retour en haut',

      hero_eyebrow: 'GYROECDIS MED GLOBAL SUPPLY',
      hero_title_1: 'Approvisionnement mondial.',
      hero_title_2: 'Expertise locale.',
      hero_subtitle: 'Des solutions intégrées d’approvisionnement médical et de conseil réglementaire reliant les fabricants mondiaux au marché égyptien de la santé.',
      hero_cta_1: 'Nos services',
      hero_cta_2: 'À propos',

      q1_title: 'Sourcing & Importation',
      q1_desc: 'Fournitures médicales de qualité issues de fabricants rigoureusement sélectionnés.',
      q2_title: 'Enregistrement produits',
      q2_desc: 'Accompagnement complet pour les soumissions auprès de l’Autorité égyptienne du médicament (EDA).',
      q3_title: 'Licences & Autorisations',
      q3_desc: 'Un guidage clair à chaque étape réglementaire requise.',
      q4_title: 'Conseil réglementaire',
      q4_desc: 'Des conseils pratiques pour maintenir votre activité conforme.',

      about_kicker: 'À propos',
      about_title: 'Relier les fabricants mondiaux au marché égyptien de la santé',
      about_p1: 'GYROECDIS MED GLOBAL SUPPLY relie les fabricants médicaux mondiaux au marché égyptien de la santé.',
      about_p2: 'Nous combinons l’importation de fournitures médicales et le sourcing international avec un conseil réglementaire spécialisé pour simplifier l’accès au marché.',
      about_p3: 'Grâce à notre compréhension du secteur de la santé et du cadre réglementaire, nous aidons les fabricants internationaux et les entreprises locales à bâtir des partenariats fiables.',
      about_btn: 'Explorer les affaires réglementaires',
      about_btn2: 'Devenir partenaire',
      badge_line1: 'Réglementaire • Importation • Distribution',
      badge_line2: 'Le Caire, Égypte — Passerelle mondiale',

      vision_title: 'Notre vision',
      vision_text: 'Devenir la passerelle la plus fiable d’Égypte pour les fournitures médicales de qualité, les partenariats mondiaux et l’excellence réglementaire.',
      mission_title: 'Notre mission',
      mission_text: 'Fournir des solutions d’approvisionnement fiables et un accompagnement réglementaire expert qui simplifient l’accès au marché et renforcent la conformité.',

      exp_kicker: 'Leadership réglementaire',
      exp_title: '14 ans d’expérience en affaires réglementaires',
      exp_text: 'Une expérience de leadership professionnel acquise au cours de 14 années dans l’environnement réglementaire pharmaceutique et des dispositifs médicaux en Égypte, incluant une expérience auprès de l’Autorité égyptienne du médicament (EDA).',
      exp_badge_sub: 'Ans d’expérience',
      exp_tag1: 'Expérience EDA',
      exp_tag2: 'Dispositifs médicaux',
      exp_tag3: 'Secteur pharmaceutique',

      services_kicker: 'Nos services',
      services_title: 'Services intégrés d’approvisionnement et réglementaires',
      services_lead: 'Ouvrez chaque page de service pour découvrir son périmètre complet, ses étapes et ses livrables.',
      services_cta: 'Demander une consultation',
      explore_service: 'Ouvrir la page',

      srv1_title: 'Sourcing mondial & Importation',
      srv1_short: 'Connecter le marché égyptien à des dispositifs et produits de santé de qualité auprès de fabricants internationaux sélectionnés.',
      srv2_title: 'Enregistrement de produits',
      srv2_short: 'Support complet pour l’enregistrement des dispositifs médicaux et les dossiers EDA.',
      srv3_title: 'Licences & Autorisations réglementaires',
      srv3_short: 'Accompagnement dans les exigences de licences, procédures réglementaires et autorisations.',
      srv4_title: 'Conseil réglementaire',
      srv4_short: 'Stratégies réglementaires pratiques, documentation technique et conformité pour le marché égyptien.',

      sup_kicker: 'Fournitures médicales',
      sup_title: 'Catégories de produits',
      sup_lead: 'Dispositifs médicaux, consommables hospitaliers et logistique chaîne du froid adaptés aux établissements égyptiens.',
      flt_all: 'Tous',
      flt_cons: 'Consommables',
      flt_dev: 'Réanimation & Appareils',
      flt_surg: 'Chirurgie & Perfusion',
      flt_log: 'Logistique',

      reg_kicker: 'Affaires réglementaires',
      reg_title: 'Un parcours clair face aux exigences de l’EDA',
      reg_desc: 'Entrer sur le secteur médical réglementé égyptien exige des dossiers techniques structurés et un suivi proactif auprès des autorités.',
      reg_tag1: 'Soumissions EDA',
      reg_tag2: 'Revue technique',
      reg_tag3: 'Licences d’import',
      reg_tag4: 'Conseil conformité',
      reg_btn: 'Voir la page Enregistrement',

      step1_t: 'Analyse d’écarts',
      step1_d: 'Évaluation de la classification produit, des certificats fabricant et des prérequis d’entrée en Égypte.',
      step2_t: 'Dossier technique',
      step2_d: 'Préparation, vérification et structuration des fichiers techniques selon les directives EDA.',
      step3_t: 'Soumission & Suivi',
      step3_d: 'Gestion des dépôts sur les portails officiels, réponses techniques et reporting transparent.',
      step4_t: 'Autorisation & Accès',
      step4_d: 'Accompagnement des approbations finales, préparation à l’importation et déploiement local.',

      why_kicker: 'Notre expertise',
      why_title: 'Pourquoi GyroECDIS ?',
      why_lead: 'Fondé sur la conformité, des partenariats mondiaux directs et une exécution concrète à chaque étape.',
      w1_t: 'Un partenaire stratégique unique',
      w1_d: 'Approvisionnement médical et conseil réglementaire réunis sous un même toit.',
      w1_tag: 'Intégration complète',
      w2_t: 'La conformité avant tout',
      w2_d: 'La maîtrise réglementaire et la conformité sont au cœur de chacune de nos actions.',
      w3_t: 'Transparence',
      w3_d: 'Communication claire, conseils professionnels et soutien fiable à chaque étape.',
      w4_t: 'Connexions mondiales',
      w4_d: 'Créer des ponts entre fabricants internationaux et opportunités locales de santé.',

      test_kicker: 'Témoignages',
      test_title: 'Perspectives de confiance',
      test_lead: 'Comment les fabricants internationaux et acteurs de santé apprécient notre approche structurée.',
      t1_quote: 'Leur gestion rigoureuse de notre dossier technique et le suivi EDA ont offert à notre équipe export une visibilité totale.',
      t1_name: 'Directeur Export',
      t1_role: 'Fabricant européen de dispositifs médicaux',
      t2_quote: 'Réunir sourcing mondial et conseil réglementaire au même endroit a raccourci notre cycle de planification.',
      t2_name: 'Responsable de zone',
      t2_role: 'Partenaire fournitures chirurgicales Asie-Pacifique',
      t3_quote: 'Communication claire, contrôles de conformité fiables et coordination de livraison adaptée aux hôpitaux.',
      t3_name: 'Responsable Achats',
      t3_role: 'Groupe hospitalier privé, Le Caire',

      faq_kicker: 'FAQ',
      faq_title: 'Questions fréquentes',
      faq_lead: 'Réponses rapides sur l’importation médicale, l’enregistrement EDA, les licences et les partenariats.',
      faq_btn: 'Poser une question',

      cnt_kicker: 'Contact',
      cnt_title: 'Lancez votre accès au marché',
      cnt_lead: 'Contactez notre équipe du Caire pour toute demande de sourcing, d’enregistrement EDA ou de partenariat.',
      form_title: 'Envoyer une demande',
      form_sub: 'Vos informations sont envoyées directement à Info@Gyroecdis.com.',
      lbl_name: 'Nom complet *',
      ph_name: 'ex. Dr. Marc Laurent',
      err_name: 'Veuillez saisir votre nom complet.',
      lbl_contact: 'E-mail ou téléphone *',
      ph_contact: 'nom@entreprise.com ou +20...',
      err_contact: 'Veuillez saisir une adresse e-mail ou un numéro valide.',
      lbl_company: 'Société / Organisation',
      ph_company: 'Nom du fabricant ou distributeur',
      lbl_service: 'Service souhaité',
      opt_general: 'Demande de partenariat général',
      lbl_msg: 'Message *',
      ph_msg: 'Présentez vos produits, besoins réglementaires ou d’approvisionnement...',
      err_msg: 'Veuillez écrire un message (au moins 3 caractères).',
      btn_send: 'Envoyer par e-mail',
      ok_title: 'Votre message est prêt pour Info@Gyroecdis.com.',
      ok_sub: 'Votre client e-mail devrait s’ouvrir avec le message pré-rempli. Sinon, cliquez ci-dessous ou contactez-nous via WhatsApp.',
      wa_open_btn: 'Envoyer à Info@Gyroecdis.com',
      wa_header: 'Nouvelle demande — Site GyroECDIS',

      info_title: 'Contact direct',
      info_sub: 'Basé au Caire — connecter les fabricants mondiaux à l’écosystème de santé égyptien.',
      info_addr_lbl: 'Bureau du Caire',
      info_addr: '11e étage, 6056 Bât. 6, Al-Me\'raj – Zahraa El Maadi, Le Caire, Égypte',
      info_email_lbl: 'E-mail',
      info_phone_lbl: 'Téléphone / WhatsApp',
      info_hours_lbl: 'Horaires',
      info_hours: 'Dimanche – Jeudi, 9h00 – 17h00 (EET)',
      btn_whatsapp: 'Discuter sur WhatsApp',

      footer_desc: 'Approvisionnement mondial. Expertise locale. Relier les fabricants médicaux internationaux au marché égyptien en toute conformité.',
      ft_quick: 'Liens rapides',
      ft_services: 'Nos services',
      ft_contact: 'Contact',
      ft_rights: 'Tous droits réservés.',
      designed_by_prefix: 'Conçu par',

      search_title: 'Rechercher services, produits et FAQ',
      search_ph: 'Mots-clés : EDA, sourcing, gants, licence...',
      search_empty: 'Aucun résultat trouvé. Essayez un autre mot-clé.',
      btn_prev: 'Préc.',
      btn_next: 'Suiv.',

      srv_back_home: 'Retour à l’accueil',
      srv_scope_title: 'Périmètre du service',
      srv_process_title: 'Notre méthodologie',
      srv_deliverables_title: 'Livrables clés',
      srv_related_title: 'Découvrir nos autres services',
      srv_cta_title: 'Prêt à discuter de ce service ?',
      srv_cta_desc: 'Échangez avec nos spécialistes réglementaires et supply chain au Caire.',
      srv_cta_btn: 'Demander une proposition',
      srv_all_label: 'Services'
    },

    de: {
      page_title: 'GyroECDIS Med Global Supply | Globale Versorgung. Lokale Expertise.',
      skip_link: 'Zum Hauptinhalt springen',
      brand_sub: 'Med Global Supply',
      nav_home: 'Startseite',
      nav_about: 'Über uns',
      nav_supplies: 'Medizinprodukte',
      nav_regulatory: 'Regulatory Affairs',
      nav_expertise: 'Unsere Expertise',
      nav_contact: 'Kontakt',
      nav_cta: 'Kontakt aufnehmen',
      aria_search: 'Website durchsuchen',
      aria_theme: 'Dunkelmodus umschalten',
      aria_menu: 'Menü öffnen',
      aria_top: 'Nach oben',

      hero_eyebrow: 'GYROECDIS MED GLOBAL SUPPLY',
      hero_title_1: 'Globale Versorgung.',
      hero_title_2: 'Lokale Expertise.',
      hero_subtitle: 'Integrierte medizinische Liefer- und Zulassungslösungen, die internationale Hersteller mit dem ägyptischen Gesundheitsmarkt verbinden.',
      hero_cta_1: 'Unsere Leistungen',
      hero_cta_2: 'Über uns',

      q1_title: 'Sourcing & Import',
      q1_desc: 'Hochwertige Medizinprodukte von sorgfältig ausgewählten Herstellern.',
      q2_title: 'Produktregistrierung',
      q2_desc: 'Rundum-Betreuung für Einreichungen bei der ägyptischen Arzneimittelbehörde (EDA).',
      q3_title: 'Lizenzen & Zulassungen',
      q3_desc: 'Klare Begleitung durch jeden erforderlichen Genehmigungsschritt.',
      q4_title: 'Regulatory Consulting',
      q4_desc: 'Praxisnahe Beratung für dauerhafte regulatorische Konformität.',

      about_kicker: 'Über uns',
      about_title: 'Brücke zwischen globalen Herstellern und Ägyptens Gesundheitsmarkt',
      about_p1: 'GYROECDIS MED GLOBAL SUPPLY verbindet internationale Medizinproduktehersteller mit dem ägyptischen Gesundheitsmarkt.',
      about_p2: 'Wir vereinen medizinischen Import und globales Sourcing mit spezialisierter Zulassungsberatung für einen reibungslosen Markteintritt.',
      about_p3: 'Mit fundiertem Verständnis der Gesundheitsbranche und Regulierungslandschaft unterstützen wir Hersteller und lokale Partner beim Aufbau verlässlicher Kooperationen.',
      about_btn: 'Regulatory Affairs entdecken',
      about_btn2: 'Partner werden',
      badge_line1: 'Regulierung • Import • Distribution',
      badge_line2: 'Kairo, Ägypten — Globales Tor',

      vision_title: 'Unsere Vision',
      vision_text: 'Ägyptens vertrauenswürdigstes Tor für hochwertige Medizinprodukte, globale Gesundheitspartnerschaften und regulatorische Exzellenz zu werden.',
      mission_title: 'Unsere Mission',
      mission_text: 'Zuverlässige Lieferlösungen und fachkundige Zulassungsberatung bereitzustellen, um Marktzugang, Compliance und Partnerschaften zu stärken.',

      exp_kicker: 'Regulatorische Führung',
      exp_title: '14 Jahre Erfahrung in Regulatory Affairs',
      exp_text: 'Professionelle Führungserfahrung aus 14 Jahren Tätigkeit im ägyptischen Regulierungs­umfeld für Arzneimittel und Medizinprodukte, einschließlich Erfahrung mit der Egyptian Drug Authority (EDA).',
      exp_badge_sub: 'Jahre Erfahrung',
      exp_tag1: 'EDA-Erfahrung',
      exp_tag2: 'Medizinprodukte',
      exp_tag3: 'Pharmaregulierung',

      services_kicker: 'Leistungen',
      services_title: 'Integrierte Liefer- & Regulierungsleistungen',
      services_lead: 'Öffnen Sie eine Leistungsseite für vollständigen Umfang, Abläufe und Ergebnisse.',
      services_cta: 'Beratung anfragen',
      explore_service: 'Leistungsseite öffnen',

      srv1_title: 'Globales Sourcing & Import',
      srv1_short: 'Verbindung des ägyptischen Gesundheitsmarktes mit hochwertigen Medizinprodukten ausgewählter internationaler Hersteller.',
      srv2_title: 'Produktregistrierung',
      srv2_short: 'Umfassende Unterstützung für Medizinprodukteregistrierung und EDA-Einreichungen.',
      srv3_title: 'Lizenzen & Behördengenehmigungen',
      srv3_short: 'Begleitung durch alle relevanten Lizenzanforderungen, Verfahren und Genehmigungsprozesse.',
      srv4_title: 'Regulatory Consulting',
      srv4_short: 'Praxisnahe Zulassungsstrategien, technische Dokumentation und Compliance-Beratung für Ägypten.',

      sup_kicker: 'Medizinprodukte',
      sup_title: 'Produktkategorien',
      sup_lead: 'Qualitätsgeprüfte Medizinprodukte, Klinikverbrauchsmaterialien und Kühlkettenlogistik für ägyptische Einrichtungen.',
      flt_all: 'Alle',
      flt_cons: 'Verbrauchsmaterial',
      flt_dev: 'Intensiv & Geräte',
      flt_surg: 'Chirurgie & IV',
      flt_log: 'Logistik',

      reg_kicker: 'Regulatory Affairs',
      reg_title: 'Klare Wege durch die Anforderungen der EDA',
      reg_desc: 'Der Eintritt in Ägyptens regulierten Medizinsektor erfordert strukturierte technische Dossiers und proaktive Behördenbegleitung.',
      reg_tag1: 'EDA-Einreichungen',
      reg_tag2: 'Technische Prüfung',
      reg_tag3: 'Importlizenzen',
      reg_tag4: 'Compliance-Beratung',
      reg_btn: 'Zur Registrierungsseite',

      step1_t: 'Gap-Analyse',
      step1_d: 'Prüfung von Produktklassifizierung, Herstellerzertifikaten und Markteintrittsvoraussetzungen.',
      step2_t: 'Technisches Dossier',
      step2_d: 'Erstellung, Prüfung und Strukturierung technischer Unterlagen gemäß EDA-Richtlinien.',
      step3_t: 'Einreichung & Tracking',
      step3_d: 'Portal-Einreichung, Klärung technischer Rückfragen und transparentes Status-Reporting.',
      step4_t: 'Zulassung & Markteintritt',
      step4_d: 'Unterstützung bis zur finalen Genehmigung, Importbereitschaft und lokalen Distribution.',

      why_kicker: 'Unsere Expertise',
      why_title: 'Warum GyroECDIS?',
      why_lead: 'Gegründet auf Compliance-Integrität, globalen Partnerschaften und praktischer Umsetzung.',
      w1_t: 'Ein strategischer Partner',
      w1_d: 'Medizinische Versorgung und Zulassungsberatung unter einem Dach.',
      w1_tag: 'End-to-End-Integration',
      w2_t: 'Compliance zuerst',
      w2_d: 'Regulatorisches Verständnis und Konformität stehen im Mittelpunkt unseres Handelns.',
      w3_t: 'Transparenz',
      w3_d: 'Klare Kommunikation, professionelle Begleitung und verlässlicher Support in jeder Phase.',
      w4_t: 'Globale Verbindungen',
      w4_d: 'Brücken zwischen internationalen Herstellern und lokalen Marktchancen.',

      test_kicker: 'Partnerstimmen',
      test_title: 'Vertrauenswürdige Perspektiven',
      test_lead: 'Wie internationale Hersteller und Gesundheitsbetriebe unseren strukturierten Ansatz schätzen.',
      t1_quote: 'Die strukturierte Bearbeitung unseres Dossiers und das EDA-Tracking gaben unserem Exportteam volle Transparenz.',
      t1_name: 'Exportleiter',
      t1_role: 'Europäischer Medizinproduktehersteller',
      t2_quote: 'Sourcing und Zulassungsberatung aus einer Hand haben unsere Planungszeit deutlich verkürzt.',
      t2_name: 'Regionaler Channel Manager',
      t2_role: 'Partner für Chirurgiebedarf, Asien-Pazifik',
      t3_quote: 'Klare Kommunikation, zuverlässige Compliance-Prüfung und pünktliche Lieferkoordination für Krankenhäuser.',
      t3_name: 'Einkaufsleitung',
      t3_role: 'Private Gesundheitsgruppe, Kairo',

      faq_kicker: 'FAQ',
      faq_title: 'Häufig gestellte Fragen',
      faq_lead: 'Kurze Antworten zu Import, EDA-Registrierung, Lizenzen und internationalen Partnerschaften.',
      faq_btn: 'Team fragen',

      cnt_kicker: 'Kontakt',
      cnt_title: 'Starten Sie Ihren Markteintritt',
      cnt_lead: 'Erreichen Sie unser Team in Kairo für Sourcing, EDA-Registrierung oder Partnerschaftsanfragen.',
      form_title: 'Anfrage senden',
      form_sub: 'Ihre Anfrage wird direkt an Info@Gyroecdis.com übermittelt.',
      lbl_name: 'Vollständiger Name *',
      ph_name: 'z. B. Dr. Lukas Weber',
      err_name: 'Bitte geben Sie Ihren Namen ein.',
      lbl_contact: 'E-Mail oder Telefon *',
      ph_contact: 'name@firma.de oder +20...',
      err_contact: 'Bitte geben Sie eine gültige E-Mail oder Telefonnummer ein.',
      lbl_company: 'Unternehmen / Organisation',
      ph_company: 'Name des Herstellers oder Händlers',
      lbl_service: 'Gewünschte Leistung',
      opt_general: 'Allgemeine Partnerschaftsanfrage',
      lbl_msg: 'Nachricht *',
      ph_msg: 'Beschreiben Sie Ihre Produkte, Zulassungs- oder Lieferanforderungen...',
      err_msg: 'Bitte schreiben Sie eine kurze Nachricht (mind. 3 Zeichen).',
      btn_send: 'Per E-Mail senden',
      ok_title: 'Ihre Nachricht für Info@Gyroecdis.com ist bereit.',
      ok_sub: 'Ihr E-Mail-Programm sollte sich mit der ausgefüllten Nachricht öffnen. Falls nicht, klicken Sie unten oder nutzen Sie WhatsApp.',
      wa_open_btn: 'E-Mail an Info@Gyroecdis.com öffnen',
      wa_header: 'Neue Anfrage — GyroECDIS Website',

      info_title: 'Direkter Kontakt',
      info_sub: 'Hauptsitz in Kairo — wir verbinden globale Hersteller mit Ägyptens Gesundheitssektor.',
      info_addr_lbl: 'Büro Kairo',
      info_addr: '11. Etage, 6056 Geb. 6, Al-Me\'raj – Zahraa El Maadi, Kairo, Ägypten',
      info_email_lbl: 'E-Mail',
      info_phone_lbl: 'Telefon / WhatsApp',
      info_hours_lbl: 'Geschäftszeiten',
      info_hours: 'Sonntag – Donnerstag, 9:00 – 17:00 Uhr (EET)',
      btn_whatsapp: 'Per WhatsApp chatten',

      footer_desc: 'Globale Versorgung. Lokale Expertise. Wir verbinden internationale Medizinproduktehersteller konform mit dem ägyptischen Markt.',
      ft_quick: 'Schnelllinks',
      ft_services: 'Unsere Leistungen',
      ft_contact: 'Kontakt',
      ft_rights: 'Alle Rechte vorbehalten.',
      designed_by_prefix: 'Erstellt von',

      search_title: 'Leistungen, Produkte & FAQ durchsuchen',
      search_ph: 'Stichworte: EDA, Sourcing, Handschuhe, Lizenz...',
      search_empty: 'Keine passenden Ergebnisse gefunden.',
      btn_prev: 'Zurück',
      btn_next: 'Weiter',

      srv_back_home: 'Zur Startseite',
      srv_scope_title: 'Leistungsumfang',
      srv_process_title: 'Umsetzungsprozess',
      srv_deliverables_title: 'Zentrale Ergebnisse',
      srv_related_title: 'Weitere Leistungen entdecken',
      srv_cta_title: 'Bereit für diese Leistung?',
      srv_cta_desc: 'Kontaktieren Sie unsere Regulatory- und Supply-Chain-Experten in Kairo.',
      srv_cta_btn: 'Angebot anfragen',
      srv_all_label: 'Leistungen'
    },

    it: {
      page_title: 'GyroECDIS Med Global Supply | Fornitura globale. Esperienza locale.',
      skip_link: 'Vai al contenuto principale',
      brand_sub: 'Med Global Supply',
      nav_home: 'Home',
      nav_about: 'Chi siamo',
      nav_supplies: 'Forniture mediche',
      nav_regulatory: 'Affari regolatori',
      nav_expertise: 'La nostra esperienza',
      nav_contact: 'Contatti',
      nav_cta: 'Contattaci',
      aria_search: 'Cerca nel sito',
      aria_theme: 'Attiva/disattiva modalità scura',
      aria_menu: 'Apri il menu',
      aria_top: 'Torna su',

      hero_eyebrow: 'GYROECDIS MED GLOBAL SUPPLY',
      hero_title_1: 'Fornitura globale.',
      hero_title_2: 'Esperienza locale.',
      hero_subtitle: 'Soluzioni integrate di fornitura medica e consulenza regolatoria che collegano i produttori globali al mercato sanitario egiziano.',
      hero_cta_1: 'I nostri servizi',
      hero_cta_2: 'Chi siamo',

      q1_title: 'Sourcing & Importazione',
      q1_desc: 'Forniture mediche di qualità da produttori internazionali selezionati.',
      q2_title: 'Registrazione prodotti',
      q2_desc: 'Supporto completo per le pratiche presso l’Autorità Egiziana del Farmaco (EDA).',
      q3_title: 'Licenze & Approvazioni',
      q3_desc: 'Guida chiara in ogni fase autorizzativa richiesta.',
      q4_title: 'Consulenza regolatoria',
      q4_desc: 'Consigli pratici per mantenere la tua azienda conforme.',

      about_kicker: 'Chi siamo',
      about_title: 'Il ponte tra i produttori globali e la sanità egiziana',
      about_p1: 'GYROECDIS MED GLOBAL SUPPLY collega i produttori medici globali con il mercato sanitario egiziano.',
      about_p2: 'Integriamo importazione di forniture mediche e sourcing globale con consulenza regolatoria specializzata per semplificare l’accesso al mercato.',
      about_p3: 'Grazie alla nostra conoscenza del settore sanitario e normativo, aiutiamo aziende internazionali e locali a costruire partnership solide.',
      about_btn: 'Esplora gli affari regolatori',
      about_btn2: 'Diventa partner',
      badge_line1: 'Regolatorio • Importazione • Distribuzione',
      badge_line2: 'Il Cairo, Egitto — Porta globale',

      vision_title: 'La nostra visione',
      vision_text: 'Diventare la porta più affidabile d’Egitto per forniture mediche di qualità, partnership globali ed eccellenza regolatoria.',
      mission_title: 'La nostra missione',
      mission_text: 'Offrire soluzioni di fornitura affidabili e consulenza regolatoria esperta che semplificano l’accesso al mercato e garantiscono conformità.',

      exp_kicker: 'Leadership regolatoria',
      exp_title: '14 anni di esperienza negli affari regolatori',
      exp_text: 'Esperienza di leadership professionale maturata in 14 anni nel contesto regolatorio farmaceutico e dei dispositivi medici in Egitto, inclusa esperienza diretta con l’Egyptian Drug Authority (EDA).',
      exp_badge_sub: 'Anni di esperienza',
      exp_tag1: 'Esperienza EDA',
      exp_tag2: 'Dispositivi medici',
      exp_tag3: 'Settore farmaceutico',

      services_kicker: 'Cosa facciamo',
      services_title: 'Servizi integrati di fornitura e regolatori',
      services_lead: 'Apri ogni pagina servizio per visualizzare ambito completo, passaggi e risultati.',
      services_cta: 'Richiedi consulenza',
      explore_service: 'Apri pagina servizio',

      srv1_title: 'Sourcing globale & Importazione',
      srv1_short: 'Connettiamo la sanità egiziana con dispositivi medici di qualità da produttori internazionali selezionati.',
      srv2_title: 'Registrazione prodotti',
      srv2_short: 'Supporto completo per la registrazione di dispositivi medici e le pratiche EDA.',
      srv3_title: 'Licenze & Approvazioni regolatorie',
      srv3_short: 'Supporto nelle procedure di licenza, adempimenti normativi e iter di approvazione.',
      srv4_title: 'Consulenza regolatoria',
      srv4_short: 'Strategie regolatorie concrete, documentazione tecnica e conformità per il mercato egiziano.',

      sup_kicker: 'Forniture mediche',
      sup_title: 'Categorie di prodotto',
      sup_lead: 'Dispositivi medici, materiali di consumo ospedalieri e logistica del freddo per le strutture sanitarie in Egitto.',
      flt_all: 'Tutti',
      flt_cons: 'Consumabili',
      flt_dev: 'Terapia intensiva & Dispositivi',
      flt_surg: 'Chirurgia & IV',
      flt_log: 'Logistica',

      reg_kicker: 'Affari regolatori',
      reg_title: 'Percorsi chiari attraverso i requisiti EDA',
      reg_desc: 'Entrare nel settore medico regolamentato egiziano richiede dossier tecnici strutturati e follow-up costante presso le autorità.',
      reg_tag1: 'Pratiche EDA',
      reg_tag2: 'Revisione tecnica',
      reg_tag3: 'Licenze import',
      reg_tag4: 'Consulenza conformità',
      reg_btn: 'Vai alla pagina Registrazione',

      step1_t: 'Analisi preliminare',
      step1_d: 'Valutazione di classificazione del prodotto, certificati del produttore e requisiti di ingresso.',
      step2_t: 'Dossier tecnico',
      step2_d: 'Preparazione, verifica e organizzazione dei file tecnici secondo le linee guida EDA.',
      step3_t: 'Invio & Monitoraggio',
      step3_d: 'Gestione delle pratiche sul portale ufficiale, chiarimenti tecnici e aggiornamenti trasparenti.',
      step4_t: 'Approvazione & Accesso',
      step4_d: 'Supporto fino alle autorizzazioni finali, prontezza all’importazione e distribuzione locale.',

      why_kicker: 'La nostra esperienza',
      why_title: 'Perché GyroECDIS?',
      why_lead: 'Basati su integrità regolatoria, partnership globali dirette ed esecuzione concreta.',
      w1_t: 'Un unico partner strategico',
      w1_d: 'Fornitura medica e consulenza regolatoria sotto lo stesso tetto.',
      w1_tag: 'Integrazione completa',
      w2_t: 'Conformità al primo posto',
      w2_d: 'Competenza normativa e conformità sono al centro di ogni nostra attività.',
      w3_t: 'Trasparenza',
      w3_d: 'Comunicazione chiara, guida professionale e supporto affidabile in ogni fase.',
      w4_t: 'Connessioni globali',
      w4_d: 'Costruiamo ponti tra produttori internazionali e opportunità sanitarie locali.',

      test_kicker: 'Voce dei partner',
      test_title: 'Prospettive di fiducia',
      test_lead: 'Come i produttori internazionali e gli operatori sanitari valutano il nostro metodo strutturato.',
      t1_quote: 'La gestione precisa del dossier tecnico e il follow-up EDA hanno garantito piena visibilità in ogni fase.',
      t1_name: 'Direttore Export',
      t1_role: 'Produttore europeo di dispositivi medici',
      t2_quote: 'Avere sourcing globale e consulenza regolatoria in un unico partner ha ridotto tempi e passaggi.',
      t2_name: 'Regional Channel Manager',
      t2_role: 'Partner forniture chirurgiche Asia-Pacifico',
      t3_quote: 'Comunicazione chiara, verifiche di conformità accurate e consegne affidabili per gli ospedali.',
      t3_name: 'Responsabile Acquisti',
      t3_role: 'Gruppo sanitario privato, Il Cairo',

      faq_kicker: 'FAQ',
      faq_title: 'Domande frequenti',
      faq_lead: 'Risposte rapide su importazione medica, registrazione EDA, licenze e partnership internazionali.',
      faq_btn: 'Chiedi al team',

      cnt_kicker: 'Contatti',
      cnt_title: 'Inizia il tuo percorso verso il mercato egiziano',
      cnt_lead: 'Contatta il nostro team al Cairo per sourcing, registrazione EDA, licenze o partnership.',
      form_title: 'Invia una richiesta',
      form_sub: 'I dati vengono inviati direttamente a Info@Gyroecdis.com.',
      lbl_name: 'Nome completo *',
      ph_name: 'es. Dott. Luca Rossi',
      err_name: 'Inserisci il tuo nome completo.',
      lbl_contact: 'E-mail o telefono *',
      ph_contact: 'nome@azienda.it o +20...',
      err_contact: 'Inserisci un’e-mail o un numero valido.',
      lbl_company: 'Azienda / Organizzazione',
      ph_company: 'Nome produttore o distributore',
      lbl_service: 'Servizio di interesse',
      opt_general: 'Richiesta di partnership generale',
      lbl_msg: 'Messaggio *',
      ph_msg: 'Descrivi i tuoi prodotti o esigenze regolatorie e di fornitura...',
      err_msg: 'Inserisci un breve messaggio (almeno 3 caratteri).',
      btn_send: 'Invia tramite e-mail',
      ok_title: 'Il messaggio per Info@Gyroecdis.com è pronto.',
      ok_sub: 'Il tuo client di posta dovrebbe aprirsi con il messaggio precompilato. In alternativa clicca qui sotto o usa WhatsApp.',
      wa_open_btn: 'Apri e-mail per Info@Gyroecdis.com',
      wa_header: 'Nuova richiesta — Sito GyroECDIS',

      info_title: 'Contatto diretto',
      info_sub: 'Sede al Cairo — colleghiamo i produttori globali al sistema sanitario egiziano.',
      info_addr_lbl: 'Ufficio Il Cairo',
      info_addr: '11° Piano, 6056 Ed. 6, Al-Me\'raj – Zahraa El Maadi, Il Cairo, Egitto',
      info_email_lbl: 'E-mail',
      info_phone_lbl: 'Telefono / WhatsApp',
      info_hours_lbl: 'Orari',
      info_hours: 'Domenica – Giovedì, 9:00 – 17:00 (EET)',
      btn_whatsapp: 'Scrivi su WhatsApp',

      footer_desc: 'Fornitura globale. Esperienza locale. Colleghiamo produttori medici internazionali al mercato egiziano in piena conformità.',
      ft_quick: 'Link rapidi',
      ft_services: 'I nostri servizi',
      ft_contact: 'Contatti',
      ft_rights: 'Tutti i diritti riservati.',
      designed_by_prefix: 'Progettato da',

      search_title: 'Cerca servizi, prodotti e FAQ',
      search_ph: 'Parole chiave: EDA, sourcing, guanti, licenza...',
      search_empty: 'Nessun risultato trovato.',
      btn_prev: 'Prec.',
      btn_next: 'Succ.',

      srv_back_home: 'Torna alla Home',
      srv_scope_title: 'Ambito del servizio',
      srv_process_title: 'Come operiamo',
      srv_deliverables_title: 'Risultati principali',
      srv_related_title: 'Esplora gli altri servizi',
      srv_cta_title: 'Pronto a discutere questo servizio?',
      srv_cta_desc: 'Contatta i nostri esperti regolatori e supply chain al Cairo.',
      srv_cta_btn: 'Richiedi proposta',
      srv_all_label: 'Servizi'
    }
  };

  const SUPPLIES = [
    { img: 'css/p%20(1).jpg', cat: 'consumables',
      en: ['Consumables', 'Sterile Syringes & Injection', 'Single-use sterile syringes sourced under ISO & CE-aligned quality standards.'],
      ar: ['المستهلكات', 'محاقن معقمة ومستلزمات حقن', 'محاقن طبية معقمة للاستخدام الواحد من مصنّعين معتمدين عالمياً.'],
      zh: ['医用耗材', '无菌注射器系列', '符合国际质量标准的一次性无菌医用注射器。'] },
    { img: 'css/p%20(2).jpg', cat: 'consumables',
      en: ['Consumables', 'Sterile Gauze & Bandages', 'High-absorbency surgical gauze pads, sterile dressings, and medical bandages.'],
      ar: ['المستهلكات', 'شاش طبي وضمادات معقمة', 'ضمادات وشاش طبي عالي الامتصاص للاستخدام السريري والجراحي.'],
      zh: ['医用耗材', '无菌纱布与绷带', '高吸收性临床及外科无菌敷料与医用绷带。'] },
    { img: 'css/p%20(3).jpg', cat: 'consumables',
      en: ['Consumables', 'Nitrile Examination Gloves', 'Powder-free nitrile gloves designed for reliable barrier protection across clinical care.'],
      ar: ['المستهلكات', 'قفازات فحص نيتريل', 'قفازات نيتريل خالية من البودرة لحماية موثوقة في العيادات والمستشفيات.'],
      zh: ['医用耗材', '丁腈检查手套', '无粉丁腈手套，为临床诊疗提供可靠防护屏障。'] },
    { img: 'css/p%20(4).jpg', cat: 'surgical',
      en: ['Surgical & IV', 'IV Infusion Solutions & Sets', 'Hospital-grade infusion bags and gravity administration sets ready for inpatient units.'],
      ar: ['الجراحة والمحاليل', 'محاليل وأطقم تسريب وريدي', 'أكياس ومستلزمات تسريب وريدي معتمدة لأقسام المستشفيات.'],
      zh: ['手术与输液', '静脉输液与耗材', '适用于住院病房的医用输液袋及配套输液器具。'] },
    { img: 'css/p%20(5).jpg', cat: 'surgical',
      en: ['Surgical & IV', 'IV Cannula & Vascular Kits', 'Sterile peripheral IV catheters and vascular access procedure trays.'],
      ar: ['الجراحة والمحاليل', 'قسطرات وريدية وأطقم حقن', 'كانيولات وريدية معقمة وصواني تجهيز إجراءات الأوعية الدموية.'],
      zh: ['手术与输液', '留置针与血管通路包', '无菌外周静脉留置针及血管穿刺标准操作包。'] },
    { img: 'css/p%20(6).jpg', cat: 'devices',
      en: ['ICU & Devices', 'Patient Monitoring Systems', 'Multiparameter bedside monitors for ICU, ER, and critical-care hospital environments.'],
      ar: ['العناية والأجهزة', 'أجهزة مراقبة المرضى (ICU)', 'شاشات مراقبة العلامات الحيوية متعددة المعامل لوحدات العناية والطوارئ.'],
      zh: ['重症与设备', '多参数病人监护仪', '适用于重症监护室、急诊及住院病房的床旁监护系统。'] },
    { img: 'css/p%20(7).jpg', cat: 'devices',
      en: ['ICU & Devices', 'Smart Infusion Pumps', 'Precision volumetric infusion pumps built for consistent clinical flow control.'],
      ar: ['العناية والأجهزة', 'مضخات تسريب ذكية', 'مضخات محاليل دقيقة للتحكم الآمن بمعدلات التسريب السريرية.'],
      zh: ['重症与设备', '智能输液泵', '高精度容量式输液泵，保障临床给药稳定可控。'] },
    { img: 'css/p%20(8).jpg', cat: 'surgical',
      en: ['Surgical & IV', 'Surgical Instruments Set', 'Stainless-steel precision surgical instruments crafted for operating theater durability.'],
      ar: ['الجراحة والمحاليل', 'أطقم أدوات جراحية', 'أدوات جراحية دقيقة من الفولاذ المقاوم للصدأ لغرف العمليات.'],
      zh: ['手术与输液', '精密外科手术器械', '采用医用级不锈钢打造的高耐久手术器械套装。'] },
    { img: 'css/p%20(9).jpg', cat: 'logistics',
      en: ['Logistics', 'Compliant Medical Warehousing', 'Structured inventory management ensuring lot traceability and safe medical storage.'],
      ar: ['اللوجستيات', 'تخزين طبي متوافق ومنظم', 'إدارة مخزون دقيقة تضمن التتبع وسلامة حفظ المستلزمات الطبية.'],
      zh: ['仓储物流', '合规医疗仓储管理', '规范化批次追溯与安全储存体系，保障产品质量稳定。'] },
    { img: 'css/p%20(10).jpg', cat: 'logistics',
      en: ['Logistics', 'International Freight & Importation', 'Seaport and container clearance coordination linking global hubs directly to Egypt.'],
      ar: ['اللوجستيات', 'الشحن الدولي والتخليص الجمركي', 'تنسيق شحن الحاويات والموانئ لربط المصنّعين العالميين بمصر.'],
      zh: ['仓储物流', '国际海运与进口通关', '统筹国际港口与清关协调，连接全球供应链与埃及口岸。'] },
    { img: 'css/p%20(12).jpg', cat: 'devices',
      en: ['ICU & Devices', 'Quality & Lab Inspection', 'Verification workflows focused on documentation accuracy and quality assurance.'],
      ar: ['العناية والأجهزة', 'فحص الجودة والمختبرات', 'إجراءات تحقق ومراجعة دقيقة لضمان مطابقة المواصفات الفنية.'],
      zh: ['重症与设备', '质量检验与实验室品控', '严格的文件核验与品质检测流程，筑牢质量防线。'] },
    { img: 'css/p%20(13).jpg', cat: 'logistics',
      en: ['Logistics', 'Cold-Chain Storage & Transport', 'Temperature-controlled containers safeguarding sensitive healthcare products in transit.'],
      ar: ['اللوجستيات', 'سلسلة التبريد والنقل المبرّد', 'حاويات تحكم حراري لحماية المنتجات الطبية الحساسة أثناء النقل والتخزين.'],
      zh: ['仓储物流', '冷链储存与温控运输', '配备温控设备与专业保温箱，保护温度敏感型医疗产品。'] },
    { img: 'css/p%20(14).jpg', cat: 'logistics',
      en: ['Logistics', 'Hospital Distribution Delivery', 'Timely last-mile delivery supporting healthcare facilities across Greater Cairo & Egypt.'],
      ar: ['اللوجستيات', 'التوزيع المباشر للمستشفيات', 'توصيل موثوق وسريع للمستشفيات والمنشآت الصحية في القاهرة ومصر.'],
      zh: ['仓储物流', '医院终端配送服务', '高效可靠的末端配送网络，覆盖开罗及埃及重点医疗机构。'] }
  ];

  const SERVICES_DATA = {
    sourcing: {
      key: 'sourcing', url: 'global-sourcing.html', num: '01',
      img: 'css/p%20(10).jpg', galleryImg: 'css/p%20(9).jpg',
      en: {
        title: 'Global Sourcing & Importation',
        tagline: 'Connecting Egypt’s healthcare market with verified international medical manufacturers.',
        overview: 'We manage the commercial and logistical bridge between international medical device manufacturers and Egyptian healthcare demand — from supplier vetting and technical alignment through importation coordination and compliant warehousing readiness.',
        scope: [
          'Identification and vetting of international medical device and consumable manufacturers.',
          'Alignment of product specifications with Egyptian hospital procurement standards.',
          'Importation planning, commercial shipping coordination, and customs documentation readiness.',
          'Warehouse intake, lot traceability, and local distribution coordination across Egypt.'
        ],
        steps: [
          ['Discovery & Spec Matching', 'Mapping clinical needs and target product portfolios against qualified global suppliers.'],
          ['Supplier & Quality Review', 'Verifying international certifications, technical datasheets, and manufacturing standards.'],
          ['Import & Freight Execution', 'Coordinating shipping timelines, invoices, certificates, and port clearance workflows.'],
          ['Local Arrival & Supply', 'Ensuring orderly warehousing, cold-chain integrity where required, and hospital delivery.']
        ],
        deliverables: [
          'Shortlisted qualified supplier dossier & product comparison',
          'Verified technical datasheets & quality certificate pack',
          'Importation schedule & customs readiness checklist',
          'Ongoing supply replenishment & partner coordination'
        ]
      },
      ar: {
        title: 'التوريد والاستيراد العالمي',
        tagline: 'ربط سوق الرعاية الصحية المصري بمصنّعين طبيين دوليين معتمدين وموثوقين.',
        overview: 'ندير الجسر التجاري واللوجستي بين مصنّعي الأجهزة والمستلزمات الطبية العالميين واحتياجات القطاع الصحي في مصر — بدءاً من اختيار وتقييم الموردين وحتى تنسيق الشحن والاستيراد والتوزيع.',
        scope: [
          'البحث عن مصنّعين دوليين للأجهزة والمستهلكات الطبية وتقييم كفاءتهم.',
          'مطابقة المواصفات الفنية للمنتجات مع متطلبات المستشفيات والسوق المصري.',
          'تخطيط الاستيراد وتنسيق الشحن الدولي وتجهيز مستندات التخليص الجمركي.',
          'متابعة الاستلام المخزني وتتبع التشغيلات والتوزيع المحلي في مصر.'
        ],
        steps: [
          ['تحديد الاحتياج والمواصفات', 'ربط احتياجات القطاع الصحي بمحافظ المنتجات لدى موردين عالميين مؤهلين.'],
          ['مراجعة الجودة والشهادات', 'التحقق من الشهادات الدولية والبيانات الفنية ومعايير التصنيع.'],
          ['التنفيذ اللوجستي والاستيراد', 'تنسيق مواعيد الشحن والفواتير والمستندات وإجراءات الموانئ.'],
          ['الوصول والتوريد المحلي', 'ضمان سلامة التخزين وسلسلة التبريد عند اللزوم والتوصيل للمنشآت الصحية.']
        ],
        deliverables: [
          'قائمة موردين مؤهلين ومقارنة فنية واضحة',
          'ملف شهادات الجودة والبيانات الفنية المعتمدة',
          'جدول استيراد وقائمة تحقق الجاهزية الجمركية',
          'متابعة مستمرة لإعادة التوريد ودعم الشراكة'
        ]
      },
      zh: {
        title: '全球采购与进口',
        tagline: '连接埃及医疗市场与经过严格筛选的国际医疗制造商。',
        overview: '我们统筹国际医疗器械制造商与埃及医疗市场之间的商业及物流衔接——涵盖供应商甄选、技术标准匹配、国际进口协调及合规仓储配送筹备。',
        scope: [
          '甄选与评估国际医疗器械及耗材制造商。',
          '将产品技术规格与埃及医院采购标准进行精准匹配。',
          '制定进口计划，协调国际海运与清关单证准备。',
          '跟进入库验收、批次追溯及埃及本土分销协调。'
        ],
        steps: [
          ['需求与规格匹配', '依据临床与市场需求筛选合格的国际供应资源。'],
          ['资质与质量审核', '核验国际认证、技术参数表及制造体系标准。'],
          ['进口与货运执行', '协调船期、商业单证与港口清关流程。'],
          ['到港与本土交付', '保障仓储安全、冷链完整性及医院终端配送。']
        ],
        deliverables: [
          '优选供应商清单与产品对比报告',
          '经核验的技术资料与质量证书包',
          '进口计划与清关合规核对清单',
          '持续补货与合作协同支持'
        ]
      }
    },
    registration: {
      key: 'registration', url: 'product-registration.html', num: '02',
      img: 'css/p%20(5).jpeg', galleryImg: 'css/p%20(4).jpeg',
      en: {
        title: 'Product Registration',
        tagline: 'End-to-end support for medical device registration and Egyptian Drug Authority (EDA) submissions.',
        overview: 'Navigating medical device registration in Egypt demands exact dossier formatting, validated manufacturer documentation, and diligent authority interaction. We guide every step to keep submissions accurate and transparent.',
        scope: [
          'Product risk classification verification and registration pathway selection.',
          'Preparation and quality review of technical dossiers and legal certificates.',
          'Electronic portal submission and structured follow-up with the Egyptian Drug Authority (EDA).',
          'Management of technical inquiries, updates, variations, and registration renewals.'
        ],
        steps: [
          ['Classification & Checklist', 'Defining device class, required certificates, and tailored EDA document matrix.'],
          ['Dossier Compilation', 'Formatting technical files, labeling reviews, and legalizations before filing.'],
          ['Portal Filing & Tracking', 'Submitting complete applications and tracking reviewer feedback proactively.'],
          ['Registration Issuance', 'Coordinating final approval receipt and post-registration compliance readiness.']
        ],
        deliverables: [
          'Tailored EDA registration document checklist',
          'Reviewed & submission-ready technical dossier',
          'Milestone tracking log & authority response drafts',
          'Final registration dossier handover archive'
        ]
      },
      ar: {
        title: 'تسجيل المنتجات',
        tagline: 'دعم متكامل لتسجيل الأجهزة الطبية وتقديم الملفات لدى هيئة الدواء المصرية (EDA).',
        overview: 'يتطلب تسجيل الأجهزة الطبية في مصر دقة في تنسيق الملفات الفنية ومراجعة الشهادات القانونية ومتابعة مستمرة مع الجهات التنظيمية. نقود كل مرحلة بوضوح تام.',
        scope: [
          'التحقق من تصنيف خطورة المنتج وتحديد مسار التسجيل المناسب.',
          'إعداد ومراجعة الملف الفني والشهادات القانونية المطلوبة.',
          'التقديم عبر المنصة الإلكترونية والمتابعة المنظمة مع هيئة الدواء المصرية (EDA).',
          'إدارة الاستفسارات الفنية والتعديلات والتحديثات وتجديد التسجيل.'
        ],
        steps: [
          ['التصنيف وقائمة المتطلبات', 'تحديد فئة الجهاز والمستندات والشهادات اللازمة بدقة.'],
          ['تجهيز الملف الفني', 'تنسيق الملفات الفنية ومراجعة بيانات البطاقة والتوثيقات قبل التقديم.'],
          ['التقديم والمتابعة', 'رفع الطلبات المكتملة ومتابعة ملاحظات المراجعين أولاً بأول.'],
          ['إصدار الموافقة', 'استلام الموافقة النهائية والجاهزية لمرحلة الاستيراد والتسويق.']
        ],
        deliverables: [
          'قائمة مستندات مخصصة لمتطلبات هيئة الدواء المصرية',
          'ملف فني مراجَع وجاهز للتقديم',
          'سجل متابعة مراحل التقديم والردود الفنية',
          'أرشيف كامل لملف التسجيل النهائي'
        ]
      },
      zh: {
        title: '产品注册',
        tagline: '为医疗器械注册与埃及药品管理局（EDA）申报提供全流程专业支持。',
        overview: '埃及医疗器械注册需要严谨的档案结构、完整的认证文件与持续的监管沟通。我们系统化统筹每一环节，让申报进度清晰可控。',
        scope: [
          '产品风险等级核定及适用注册路径确认。',
          '技术档案与法定证书的编制及质量审核。',
          '通过官方电子平台提交申报并持续跟进 EDA 审评进展。',
          '处理技术问询、变更申请及注册证延续事务。'
        ],
        steps: [
          ['分类与清单确认', '明确器械类别及专属 EDA 申报文件矩阵。'],
          ['档案编制审校', '完成技术文件整理、标签审核及公证认证检查。'],
          ['平台提交与追踪', '递交完整申请并主动跟踪审评反馈。'],
          ['批件获批交接', '协助取得最终注册批准并做好后续上市合规衔接。']
        ],
        deliverables: [
          '定制化 EDA 注册资料核对清单',
          '经审校的申报级技术档案',
          '里程碑追踪日志与问询回复草案',
          '完整注册归档文件包'
        ]
      }
    },
    licensing: {
      key: 'licensing', url: 'licensing-approvals.html', num: '03',
      img: 'css/p%20(11).jpg', galleryImg: 'css/p%20(12).jpg',
      en: {
        title: 'Licensing & Regulatory Approvals',
        tagline: 'Guiding businesses through applicable licensing requirements, procedures, and approvals.',
        overview: 'Establishing compliant importation, warehousing, or healthcare distribution operations in Egypt involves coordinated facility and operational approvals. We turn complex procedures into a clear, actionable checklist.',
        scope: [
          'Guidance on applicable importation, distribution, and establishment licensing requirements.',
          'Preparation of procedural files and supporting administrative documentation.',
          'Coordination through inspection readiness, authority reviews, and approval milestones.',
          'Support for ongoing license maintenance, amendments, and periodic renewals.'
        ],
        steps: [
          ['Requirement Mapping', 'Identifying all applicable operational and import licenses for your business model.'],
          ['Application Preparation', 'Compiling verified corporate, technical, and premises documentation.'],
          ['Submission & Readiness', 'Guiding filing steps and pre-inspection compliance checks.'],
          ['Approval & Renewal Care', 'Tracking issuance and maintaining calendar reminders for renewals.']
        ],
        deliverables: [
          'Entity & activity licensing roadmap',
          'Complete administrative submission package',
          'Compliance readiness & pre-inspection guide',
          'Renewal calendar & amendment support log'
        ]
      },
      ar: {
        title: 'التراخيص والموافقات التنظيمية',
        tagline: 'توجيه الشركات عبر متطلبات الترخيص والإجراءات التنظيمية وموافقات التشغيل.',
        overview: 'يتطلب تأسيس عمليات استيراد أو تخزين أو توزيع طبي متوافقة في مصر تنسيقاً دقيقاً لعدة موافقات وإجراءات رسمية. نحوّل تلك الإجراءات إلى خطة عمل واضحة وسلسة.',
        scope: [
          'إرشاد كامل لمتطلبات تراخيص الاستيراد والتوزيع والمنشآت الصحية.',
          'إعداد ملفات الإجراءات والمستندات الإدارية المساندة.',
          'التنسيق لجاهزية الفحص ومراجعات الجهات المختصة ومراحل الموافقة.',
          'دعم استدامة التراخيص والتعديلات والتجديدات الدورية.'
        ],
        steps: [
          ['حصر المتطلبات', 'تحديد كافة التراخيص والموافقات المنطبقة على نشاطك التجاري.'],
          ['إعداد ملف الطلب', 'تجميع وتدقيق المستندات المؤسسية والفنية ومستندات المقر.'],
          ['التقديم وجاهزية الفحص', 'توجيه خطوات التقديم ومراجعة الجاهزية قبل المعاينات.'],
          ['الاعتماد والتجديد', 'متابعة إصدار الترخيص وتنظيم مواعيد التجديدات المستقبلية.']
        ],
        deliverables: [
          'خارطة طريق التراخيص حسب النشاط',
          'ملف تقديم إداري متكامل',
          'دليل الجاهزية والامتثال قبل المعاينة',
          'جدول مواعيد التجديد ودعم التعديلات'
        ]
      },
      zh: {
        title: '许可与法规审批',
        tagline: '引导企业顺利完成适用的许可要求、监管程序及各项批准。',
        overview: '在埃及开展合规的医疗进口、仓储或分销业务涉及多项资质与运营审批。我们将复杂程序拆解为清晰可执行的行动清单。',
        scope: [
          '明确适用的进口、分销及场所经营许可要求。',
          '编制流程申报文件与配套行政证明材料。',
          '协调审评跟进、现场核查准备与各阶段批复节点。',
          '提供许可维护、信息变更及定期延续支持。'
        ],
        steps: [
          ['要求梳理', '依据业务模式明确所有适用的运营与进口许可。'],
          ['材料筹备', '汇总审核公司资质、技术与场地文件。'],
          ['递交与迎检', '指导申报流程并开展核查前合规自检。'],
          ['获批与延续', '追踪取证进度并建立后续续期提醒机制。']
        ],
        deliverables: [
          '企业与业务许可路线图',
          '全套行政申报文件包',
          '核查前合规准备指南',
          '许可续期与变更支持记录'
        ]
      }
    },
    consulting: {
      key: 'consulting', url: 'regulatory-consulting.html', num: '04',
      img: 'css/p%20(4).jpeg', galleryImg: 'css/p%20(15).jpg',
      en: {
        title: 'Regulatory Consulting',
        tagline: 'Practical strategies, technical documentation support, and compliance guidance for Egypt.',
        overview: 'Whether you are an international manufacturer evaluating Egypt for the first time or a local business scaling its portfolio, our advisory delivers clear, realistic guidance grounded in local regulatory practice.',
        scope: [
          'Market-entry regulatory strategy and portfolio prioritization for Egypt.',
          'Technical documentation gap analysis and alignment advisory.',
          'Ongoing regulatory intelligence and interpretation of updated requirements.',
          'Stakeholder coordination bridging international QA/RA teams and local operations.'
        ],
        steps: [
          ['Strategic Scoping', 'Reviewing your product line, commercial goals, and target timelines.'],
          ['Regulatory Gap Analysis', 'Identifying missing technical files, labeling updates, or procedural dependencies.'],
          ['Actionable Strategy', 'Delivering a clear sequenced plan balancing compliance and speed to market.'],
          ['Ongoing Advisory', 'Providing responsive guidance as regulations or product lines evolve.']
        ],
        deliverables: [
          'Egypt regulatory market-entry briefing',
          'Technical file gap-analysis report',
          'Prioritized compliance action plan',
          'Dedicated RA advisory communication channel'
        ]
      },
      ar: {
        title: 'الاستشارات التنظيمية',
        tagline: 'استراتيجيات عملية ودعم الملفات الفنية وإرشادات الامتثال لبيئة الرعاية الصحية المصرية.',
        overview: 'سواء كنت مصنّعاً دولياً يدرس دخول السوق المصري لأول مرة أو شركة محلية توسّع محفظة منتجاتها، نوفر لك استشارات واقعية واضحة تستند إلى الممارسة التنظيمية المحلية.',
        scope: [
          'استراتيجية دخول السوق التنظيمية وترتيب أولويات المنتجات.',
          'تحليل الفجوات في الملفات الفنية وإرشادات المواءمة.',
          'رصد التحديثات التنظيمية وتوضيح أثرها على الأعمال.',
          'حلقة وصل احترافية بين فرق الجودة والتنظيم العالمية والعمليات المحلية.'
        ],
        steps: [
          ['تحديد النطاق الاستراتيجي', 'مراجعة خط المنتجات والأهداف التجارية والجداول الزمنية المستهدفة.'],
          ['تحليل الفجوات التنظيمية', 'رصد المستندات الناقصة أو تعديلات البطاقة أو الاعتماديات الإجرائية.'],
          ['خطة عمل قابلة للتنفيذ', 'تقديم خارطة طريق متسلسلة توازن بين الامتثال وسرعة الوصول للسوق.'],
          ['دعم استشاري مستمر', 'توجيه مرن وسريع مع تطور اللوائح أو توسع محفظة المنتجات.']
        ],
        deliverables: [
          'ملخص استراتيجي لدخول السوق المصري تنظيمياً',
          'تقرير تحليل فجوات الملف الفني',
          'خطة امتثال ذات أولويات واضحة',
          'قناة تواصل استشاري مخصصة لفرق الجودة والتنظيم'
        ]
      },
      zh: {
        title: '法规咨询',
        tagline: '面向埃及医疗法规环境提供务实策略、技术文档支持与合规指导。',
        overview: '无论您是首次评估埃及市场的国际制造商，还是正在扩充产品组合的本土企业，我们都以扎实务实的本土监管经验提供清晰指导。',
        scope: [
          '埃及市场准入法规策略与产品优先级规划。',
          '技术文档差距分析与规范化建议。',
          '持续追踪最新监管动态并解读合规影响。',
          '作为国际 QA/RA 团队与埃及本土运营之间的高效协同纽带。'
        ],
        steps: [
          ['战略评估', '梳理产品线布局、商业目标及预计上市时间表。'],
          ['法规差距分析', '识别缺失技术文件、标签修订项及前置依赖。'],
          ['可行路线制定', '交付兼顾合规要求与上市效率的分阶段行动方案。'],
          ['持续顾问支持', '伴随法规演变与产品迭代提供敏捷专业指导。']
        ],
        deliverables: [
          '埃及法规市场准入简报',
          '技术档案差距分析报告',
          '分优先级合规行动计划',
          '专属 RA 顾问沟通通道'
        ]
      }
    }
  };

  const FAQS = [
    {
      en: ['How do international manufacturers start working with GyroECDIS?', 'Share your product catalog, technical specifications, and quality certificates via our contact form or WhatsApp. We conduct an initial review and propose a tailored sourcing and regulatory roadmap.'],
      ar: ['كيف تبدأ الشركات والمصنّعون الدوليون التعاون مع GyroECDIS؟', 'أرسل قائمة المنتجات والمواصفات الفنية والشهادات عبر نموذج التواصل أو واتساب، لنقوم بمراجعة أولية وتقديم خارطة طريق واضحة للتوريد والتسجيل.'],
      zh: ['国际制造商如何与 GyroECDIS 开启合作？', '通过联系表单或 WhatsApp 提交您的产品目录、技术参数及资质证书，我们将进行初步评估并为您定制供应与注册路线图。']
    },
    {
      en: ['Do you handle Egyptian Drug Authority (EDA) medical device registration?', 'Yes. Our Product Registration page details our full support for classification review, technical dossier preparation, EDA portal submission, inquiry follow-up, and renewals.'],
      ar: ['هل تتولّون تسجيل الأجهزة الطبية لدى هيئة الدواء المصرية (EDA)؟', 'نعم، توضّح صفحة تسجيل المنتجات لدينا دعماً متكاملاً يشمل مراجعة التصنيف، إعداد الملف الفني، التقديم عبر منصة الهيئة، متابعة الاستفسارات والتجديدات.'],
      zh: ['你们是否提供埃及药品管理局（EDA）医疗器械注册服务？', '是的。我们的产品注册专页详述了产品分类核定、技术档案编制、EDA 平台申报、问询跟进及延续服务。']
    },
    {
      en: ['Can you assist with licensing without sourcing products through you?', 'Absolutely. Each of our four services—sourcing, product registration, licensing approvals, and regulatory consulting—can be engaged independently or as one integrated package.'],
      ar: ['هل يمكن الاستعانة بخدمات التراخيص أو الاستشارات بشكل مستقل؟', 'بكل تأكيد. يمكن التعاقد على أي من خدماتنا الأربع بشكل مستقل أو ضمن باقة متكاملة تحت سقف واحد.'],
      zh: ['是否可以单独委托许可审批或法规咨询服务？', '完全可以。我们的四大服务既可整合为一站式方案，也可根据需求单独委托执行。']
    },
    {
      en: ['What types of medical supplies do you source and import?', 'We source hospital consumables (syringes, gauze, nitrile gloves), IV and surgical items, ICU monitoring and infusion devices, laboratory products, and cold-chain supported healthcare goods.'],
      ar: ['ما هي أبرز فئات المستلزمات الطبية التي تقومون بتوريدها؟', 'نوفر المستهلكات الطبية (المحاقن، الشاش، قفازات النيتريل)، مستلزمات الجراحة والمحاليل الوريدية، أجهزة العناية المركزة ومضخات التسريب، بالإضافة إلى حلول سلسلة التبريد.'],
      zh: ['你们主要采购和进口哪些类别的医疗物资？', '涵盖医用耗材（注射器、纱布、丁腈手套）、手术与输液器具、ICU 监护与输液泵设备、实验室用品以及冷链温控产品。']
    },
    {
      en: ['How do you keep partners updated during regulatory submissions?', 'Transparency is a core pillar. Partners receive clear milestone tracking, written summaries of authority feedback, and direct communication throughout every review stage.'],
      ar: ['كيف يتم إطلاع الشركاء على مستجدات ملفات التسجيل؟', 'الشفافية ركيزة أساسية لدينا؛ يتلقى الشركاء تحديثات واضحة لكل مرحلة، وملخصات مكتوبة لأي ملاحظات رسمية، مع تواصل مباشر طوال فترة المراجعة.'],
      zh: ['在法规申报过程中如何同步最新进度？', '透明是我们核心原则之一。我们会向合作伙伴提供清晰的里程碑追踪表、官方反馈书面摘要以及全程直接沟通机制。']
    },
    {
      en: ['Where is your office located and what languages do you support?', 'Our Cairo headquarters is at 11th Floor, 6056 Bldg 6, Al-Me\'raj – Zahraa El Maadi, Egypt. Our website and team communications support English, Arabic, and Chinese.'],
      ar: ['أين يقع مقر الشركة وما اللغات التي تدعمونها؟', 'يقع مقرنا في الدور الـ (11) 6056 مج 6 المعراج – زهراء المعادي، القاهرة، مصر، وندعم التواصل باللغات العربية والإنجليزية والصينية.'],
      zh: ['公司总部在哪里？支持哪些沟通语言？', '总部位于埃及开罗 Zahraa El Maadi, Al-Me\'raj 6号楼 6056室 11层，支持英语、阿拉伯语及中文沟通。']
    }
  ];

  
  const LANG_META = {
    en: {
      code: 'EN', label: 'English', dir: 'ltr',
      flag: '<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" fill="#012169"/><path d="M0 0L60 40M60 0L0 40" stroke="#fff" stroke-width="8"/><path d="M0 0L60 40M60 0L0 40" stroke="#C8102E" stroke-width="4"/><path d="M30 0v40M0 20h60" stroke="#fff" stroke-width="12"/><path d="M30 0v40M0 20h60" stroke="#C8102E" stroke-width="7"/></svg>'
    },
    ar: {
      code: 'AR', label: 'العربية', dir: 'rtl',
      flag: '<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="13.4" fill="#CE1126"/><rect y="13.3" width="60" height="13.4" fill="#FFFFFF"/><rect y="26.6" width="60" height="13.4" fill="#000000"/><path d="M30 15l2 3.5-1 4h-2l-1-4z" fill="#C09300"/><path d="M26 17.5h8l-1.5 3.5h-5z" fill="#C09300"/></svg>'
    },
    zh: {
      code: 'ZH', label: '中文', dir: 'ltr',
      flag: '<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" fill="#DE2910"/><polygon points="10,6 11.4,10.3 15.9,10.3 12.2,12.9 13.6,17.2 10,14.5 6.4,17.2 7.8,12.9 4.1,10.3 8.6,10.3" fill="#FFDE00"/><circle cx="20" cy="6" r="1.4" fill="#FFDE00"/><circle cx="23.5" cy="10" r="1.4" fill="#FFDE00"/><circle cx="23.5" cy="15" r="1.4" fill="#FFDE00"/><circle cx="20" cy="19" r="1.4" fill="#FFDE00"/></svg>'
    },
    fr: {
      code: 'FR', label: 'Français', dir: 'ltr',
      flag: '<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="20" height="40" fill="#002395"/><rect x="20" width="20" height="40" fill="#FFFFFF"/><rect x="40" width="20" height="40" fill="#ED2939"/></svg>'
    },
    de: {
      code: 'DE', label: 'Deutsch', dir: 'ltr',
      flag: '<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="13.4" fill="#000000"/><rect y="13.3" width="60" height="13.4" fill="#DD0000"/><rect y="26.6" width="60" height="13.4" fill="#FFCE00"/></svg>'
    },
    it: {
      code: 'IT', label: 'Italiano', dir: 'ltr',
      flag: '<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="20" height="40" fill="#009246"/><rect x="20" width="20" height="40" fill="#FFFFFF"/><rect x="40" width="20" height="40" fill="#CE2B37"/></svg>'
    }
  };

  function getLocalized(obj, lang) {
    return obj[lang] || obj.en;
  }

  function renderLangDropdown(isMobile) {
    const items = Object.entries(LANG_META).map(([key, meta]) => `
      <li>
        <button type="button" class="lang-dropdown-item" data-lang="${key}">
          <span class="d-inline-flex align-items-center gap-2">
            <span class="lang-flag">${meta.flag}</span>
            <span>${meta.label}</span>
          </span>
          <span class="lang-check" aria-hidden="true">✓</span>
        </button>
      </li>
    `).join('');
    if (isMobile) {
      return `
        <div class="dropdown w-100 mb-3">
          <button type="button" class="lang-dropdown-btn w-100 justify-content-between py-2 px-3 dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">
            <span class="d-inline-flex align-items-center gap-2">
              <span class="lang-flag" data-active-flag></span>
              <span data-active-lang-label>English</span>
            </span>
          </button>
          <ul class="dropdown-menu lang-dropdown-menu w-100">${items}</ul>
        </div>
      `;
    }
    return `
      <div class="dropdown">
        <button type="button" class="lang-dropdown-btn dropdown-toggle" id="langDropdownDesktop" data-bs-toggle="dropdown" aria-expanded="false" aria-label="Language switcher">
          <span class="lang-flag" data-active-flag></span>
          <span data-active-lang-code>EN</span>
        </button>
        <ul class="dropdown-menu dropdown-menu-end lang-dropdown-menu" aria-labelledby="langDropdownDesktop">${items}</ul>
      </div>
    `;
  }

  const pageType = document.body.dataset.page || 'home';
  const isHome = pageType === 'home';
  let currentLang = localStorage.getItem('gyro_lang') || 'en';
  if (!I18N[currentLang]) currentLang = 'en';
  let currentTheme = localStorage.getItem('gyro_theme') || 'light';
  let currentFilter = 'all';
  let currentLightboxList = SUPPLIES;
  let currentLightboxIdx = 0;

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, m => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
  }

  function updateBootstrapDir(dir) {
    const link = document.getElementById('bootstrap-css');
    const target = dir === 'rtl'
      ? 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.rtl.min.css'
      : 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css';
    if (link && link.getAttribute('href') !== target) link.setAttribute('href', target);
  }

  function applyTheme(theme) {
    currentTheme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('gyro_theme', currentTheme);
    const moon = document.querySelector('#themeToggleBtn .icon-moon');
    const sun = document.querySelector('#themeToggleBtn .icon-sun');
    if (moon && sun) {
      moon.classList.toggle('d-none', currentTheme === 'dark');
      sun.classList.toggle('d-none', currentTheme !== 'dark');
    }
  }

  function renderSharedChrome() {
    const p = isHome ? '' : 'index.html';
    const headerHost = document.getElementById('site-header');
    if (headerHost) {
      headerHost.innerHTML = `
        <nav class="site-navbar" id="siteNavbar" aria-label="Primary navigation">
          <div class="container-xl h-100">
            <div class="d-flex align-items-center justify-content-between gap-2 gap-xl-3 py-2" style="min-height: var(--nav-height);">
              <a href="index.html" class="brand-lockup" aria-label="GyroECDIS Med Global Supply Home">
                <span class="brand-seal"><img src="css/logo-circle.png" alt="GyroECDIS Med Global Supply Logo" width="44" height="44" /></span>
                <span class="brand-text-wrap">
                  <span class="brand-title">GyroECDIS</span>
                  <span class="brand-subtitle" data-i18n="brand_sub">Med Global Supply</span>
                </span>
              </a>

              <ul class="nav-links-desktop d-none d-xl-flex">
                <li><a class="nav-link-item ${isHome ? 'active' : ''}" data-nav="home" href="${isHome ? '#home' : 'index.html'}" data-i18n="nav_home">Home</a></li>
                <li><a class="nav-link-item ${pageType === 'sourcing' ? 'active' : ''}" href="global-sourcing.html" data-i18n="q1_title">Global Sourcing &amp; Import</a></li>
                <li><a class="nav-link-item ${pageType === 'registration' ? 'active' : ''}" href="product-registration.html" data-i18n="q2_title">Product Registration</a></li>
                <li><a class="nav-link-item ${pageType === 'licensing' ? 'active' : ''}" href="licensing-approvals.html" data-i18n="q3_title">Licensing &amp; Approvals</a></li>
                <li><a class="nav-link-item ${pageType === 'consulting' ? 'active' : ''}" href="regulatory-consulting.html" data-i18n="q4_title">Regulatory Consulting</a></li>
              </ul>

              <div class="d-flex align-items-center gap-2">
                <button type="button" class="nav-icon-btn" id="openSearchBtn" data-bs-toggle="modal" data-bs-target="#searchModal" aria-label="Search site" data-i18n-aria="aria_search">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                </button>
                ${renderLangDropdown(false)}
                <button type="button" class="nav-icon-btn" id="themeToggleBtn" aria-label="Toggle dark mode" data-i18n-aria="aria_theme">
                  <svg class="icon-moon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
                  <svg class="icon-sun d-none" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>
                </button>
                <a href="${p}#contact-us" class="btn-brand-primary gloss-btn nav-cta-btn d-none d-lg-inline-flex">
                  <span data-i18n="nav_cta">Get in Touch</span>
                  <svg class="icon-dir" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </a>
                <button type="button" class="nav-icon-btn d-xl-none" data-bs-toggle="offcanvas" data-bs-target="#mobileMenu" aria-controls="mobileMenu" aria-label="Open navigation menu" data-i18n-aria="aria_menu">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>
                </button>
              </div>
            </div>
          </div>
        </nav>

        <div class="offcanvas offcanvas-end" tabindex="-1" id="mobileMenu" aria-labelledby="mobileMenuLabel">
          <div class="offcanvas-header border-bottom" style="border-color: var(--border-subtle) !important;">
            <div class="brand-lockup" id="mobileMenuLabel">
              <span class="brand-seal"><img src="css/logo-circle.png" alt="GyroECDIS Logo" width="40" height="40" /></span>
              <span class="brand-text-wrap">
                <span class="brand-title fs-5">GyroECDIS</span>
                <span class="brand-subtitle" data-i18n="brand_sub">Med Global Supply</span>
              </span>
            </div>
            <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
          </div>
          <div class="offcanvas-body d-flex flex-column justify-content-between">
            <div>
              <ul class="list-unstyled d-flex flex-column gap-2 mb-4">
                <li><a class="d-block py-2 px-3 rounded-3 fw-semibold mobile-nav-link" href="index.html" data-i18n="nav_home">Home</a></li>
                <li><a class="d-block py-2 px-3 rounded-3 fw-semibold mobile-nav-link" href="global-sourcing.html" data-i18n="q1_title">Global Sourcing &amp; Import</a></li>
                <li><a class="d-block py-2 px-3 rounded-3 fw-semibold mobile-nav-link" href="product-registration.html" data-i18n="q2_title">Product Registration</a></li>
                <li><a class="d-block py-2 px-3 rounded-3 fw-semibold mobile-nav-link" href="licensing-approvals.html" data-i18n="q3_title">Licensing &amp; Approvals</a></li>
                <li><a class="d-block py-2 px-3 rounded-3 fw-semibold mobile-nav-link" href="regulatory-consulting.html" data-i18n="q4_title">Regulatory Consulting</a></li>
              </ul>
            </div>
            <div>
              ${renderLangDropdown(true)}
              <a href="${p}#contact-us" class="btn-brand-primary gloss-btn w-100 mobile-nav-link">
                <span data-i18n="nav_cta">Get in Touch</span>
                <svg class="icon-dir" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </a>
            </div>
          </div>
        </div>
      `;
    }

    const footerHost = document.getElementById('site-footer');
    if (footerHost) {
      footerHost.innerHTML = `
        <footer class="site-footer">
          <div class="container-xl py-5">
            <div class="row g-4 g-lg-5">
              <div class="col-lg-4">
                <a href="index.html" class="brand-lockup mb-3">
                  <span class="brand-seal"><img src="css/logo-circle.png" alt="GyroECDIS Med Global Supply Seal" width="44" height="44" /></span>
                  <span class="brand-text-wrap">
                    <span class="brand-title text-white">GyroECDIS</span>
                    <span class="brand-subtitle" style="color: #68E6C0;" data-i18n="brand_sub">Med Global Supply</span>
                  </span>
                </a>
                <p class="small mb-4" style="color: rgba(220,234,247,0.75); max-width: 340px;" data-i18n="footer_desc"></p>
                <div class="d-flex gap-2">
                  <a href="https://wa.me/${COMPANY.whatsapp}" target="_blank" rel="noopener noreferrer" class="social-circle" aria-label="WhatsApp">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.7-.9-2-1s-.5-.1-.7.1-.8 1-.9 1.2-.3.2-.6.1a8 8 0 0 1-2.4-1.5 9 9 0 0 1-1.6-2c-.2-.3 0-.5.1-.6l.5-.5.2-.4v-.5c-.1-.1-.7-1.6-.9-2.2s-.5-.5-.7-.5h-.6a1.1 1.1 0 0 0-.8.4 3.3 3.3 0 0 0-1 2.5 5.8 5.8 0 0 0 1.2 3.1 13.3 13.3 0 0 0 5.1 4.5 17 17 0 0 0 1.7.6 4.1 4.1 0 0 0 1.9.1 3.1 3.1 0 0 0 2-1.4 2.5 2.5 0 0 0 .2-1.4c-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.3A10 10 0 1 0 12 2z"/></svg>
                  </a>
                  <a href="mailto:${COMPANY.email}" class="social-circle" aria-label="Email">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                  </a>
                  <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" class="social-circle" aria-label="LinkedIn">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
                  </a>
                  <a href="${COMPANY.gmtwebUrl}" target="_blank" rel="noopener noreferrer" class="social-circle" aria-label="Facebook">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/></svg>
                  </a>
                </div>
              </div>
              <div class="col-6 col-lg-2">
                <h5 data-i18n="ft_quick">Quick Links</h5>
                <ul class="list-unstyled d-flex flex-column gap-1 mb-0">
                  <li><a class="footer-link" href="index.html" data-i18n="nav_home">Home</a></li>
                  <li><a class="footer-link" href="${p}#about-us" data-i18n="nav_about">About Us</a></li>
                  <li><a class="footer-link" href="${p}#medical-supplies" data-i18n="nav_supplies">Medical Supplies</a></li>
                  <li><a class="footer-link" href="${p}#regulatory-affairs" data-i18n="nav_regulatory">Regulatory Affairs</a></li>
                  <li><a class="footer-link" href="${p}#our-expertise" data-i18n="nav_expertise">Our Expertise</a></li>
                  <li><a class="footer-link" href="${p}#contact-us" data-i18n="nav_contact">Contact Us</a></li>
                </ul>
              </div>
              <div class="col-6 col-lg-3">
                <h5 data-i18n="ft_services">Our Services</h5>
                <ul class="list-unstyled d-flex flex-column gap-1 mb-0">
                  <li><a class="footer-link" href="global-sourcing.html" data-i18n="srv1_title">Global Sourcing &amp; Importation</a></li>
                  <li><a class="footer-link" href="product-registration.html" data-i18n="srv2_title">Product Registration</a></li>
                  <li><a class="footer-link" href="licensing-approvals.html" data-i18n="srv3_title">Licensing &amp; Regulatory Approvals</a></li>
                  <li><a class="footer-link" href="regulatory-consulting.html" data-i18n="srv4_title">Regulatory Consulting</a></li>
                </ul>
              </div>
              <div class="col-lg-3">
                <h5 data-i18n="ft_contact">Contact Info</h5>
                <p class="small mb-2" style="color: rgba(220,234,247,0.75);" data-i18n="info_addr"></p>
                <p class="small mb-1"><a class="footer-link" href="mailto:${COMPANY.email}">${COMPANY.email}</a></p>
                <p class="small mb-0"><a class="footer-link" href="tel:${COMPANY.phoneIntl}" dir="ltr">+20 106 343 4286</a></p>
              </div>
            </div>
          </div>
          <div class="footer-bottom-bar">
            <div class="container-xl d-flex flex-column flex-md-row align-items-center justify-content-between gap-2 text-center text-md-start">
              <div>&copy; <span id="currentYear">${new Date().getFullYear()}</span> <strong>GYROECDIS MED GLOBAL SUPPLY</strong>. <span data-i18n="ft_rights">All rights reserved.</span></div>
              <div>
                <span data-i18n="designed_by_prefix">Designed by</span>
                <a href="${COMPANY.gmtwebUrl}" target="_blank" rel="noopener noreferrer" class="gmtweb-credit ms-1">GMTWEB</a>
              </div>
            </div>
          </div>
        </footer>

        <div class="floating-actions">
          <a href="https://wa.me/${COMPANY.whatsapp}" target="_blank" rel="noopener noreferrer" class="fab-btn fab-wa" aria-label="Chat on WhatsApp">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.7-.9-2-1s-.5-.1-.7.1-.8 1-.9 1.2-.3.2-.6.1a8 8 0 0 1-2.4-1.5 9 9 0 0 1-1.6-2c-.2-.3 0-.5.1-.6l.5-.5.2-.4v-.5c-.1-.1-.7-1.6-.9-2.2s-.5-.5-.7-.5h-.6a1.1 1.1 0 0 0-.8.4 3.3 3.3 0 0 0-1 2.5 5.8 5.8 0 0 0 1.2 3.1 13.3 13.3 0 0 0 5.1 4.5 17 17 0 0 0 1.7.6 4.1 4.1 0 0 0 1.9.1 3.1 3.1 0 0 0 2-1.4 2.5 2.5 0 0 0 .2-1.4c-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.3A10 10 0 1 0 12 2z"/></svg>
          </a>
          <button type="button" class="fab-btn fab-top" id="backToTopBtn" aria-label="Back to top" data-i18n-aria="aria_top">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m18 15-6-6-6 6"/></svg>
          </button>
        </div>

        <div class="modal fade" id="searchModal" tabindex="-1" aria-labelledby="searchModalLabel" aria-hidden="true">
          <div class="modal-dialog modal-dialog-centered modal-lg">
            <div class="modal-content">
              <div class="modal-header">
                <h5 class="modal-title fw-bold" id="searchModalLabel" data-i18n="search_title">Search Services, Supplies &amp; FAQs</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
              </div>
              <div class="modal-body p-4">
                <input type="search" class="form-control form-control-lg mb-3" id="globalSearchInput" autocomplete="off" data-i18n-ph="search_ph" placeholder="Type keywords: EDA, sourcing, gloves, licensing..." />
                <div id="searchResultsBox" style="max-height: 360px; overflow-y: auto;"></div>
              </div>
            </div>
          </div>
        </div>
      `;
    }
  }

  function renderServiceDetailPage(serviceKey) {
    const host = document.getElementById('service-page-root');
    const srv = SERVICES_DATA[serviceKey];
    if (!host || !srv) return;

    const dict = I18N[currentLang];
    const content = getLocalized(srv, currentLang);
    const allServices = Object.values(SERVICES_DATA);
    const others = allServices.filter(s => s.key !== serviceKey);

    document.title = `${content.title} | GyroECDIS Med Global Supply`;

    host.innerHTML = `
      <section class="service-page-hero">
        <div class="container-xl">
          <nav class="breadcrumb-clean" aria-label="Breadcrumb">
            <a href="index.html">${escapeHtml(dict.nav_home)}</a>
            <span aria-hidden="true">/</span>
            <a href="index.html#services">${escapeHtml(dict.srv_all_label)}</a>
            <span aria-hidden="true">/</span>
            <span style="color: var(--color-accent); font-weight: 700;">${escapeHtml(content.title)}</span>
          </nav>

          <div class="row g-4 g-lg-5 align-items-center">
            <div class="col-lg-6">
              <span class="section-kicker">${srv.num} • ${escapeHtml(dict.brand_sub)}</span>
              <h1 class="section-title" style="font-size: clamp(2rem, 4vw, 3.1rem);">${escapeHtml(content.title)}</h1>
              <p class="fs-5 fw-medium mb-3" style="color: var(--color-accent);">${escapeHtml(content.tagline)}</p>
              <p class="mb-4">${escapeHtml(content.overview)}</p>
              <div class="d-flex flex-wrap gap-3">
                <a href="index.html?service=${serviceKey}#contact-us" class="btn-brand-primary gloss-btn">
                  <span>${escapeHtml(dict.srv_cta_btn)}</span>
                  <svg class="icon-dir" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </a>
                <a href="index.html" class="btn-brand-outline gloss-btn">${escapeHtml(dict.srv_back_home)}</a>
              </div>
            </div>
            <div class="col-lg-6">
              <div class="service-page-photo gloss-media">
                <img src="${srv.img}" alt="${escapeHtml(content.title)}" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div class="service-subnav-strip">
        <div class="container-xl">
          <div class="d-flex flex-wrap gap-2 align-items-center justify-content-center justify-content-lg-start">
            ${allServices.map(s => `
              <a href="${s.url}" class="service-subnav-pill ${s.key === serviceKey ? 'active' : ''}">
                <span>${s.num}</span>
                <span>${escapeHtml(getLocalized(s, currentLang).title)}</span>
              </a>
            `).join('')}
          </div>
        </div>
      </div>

      <section class="section-pad">
        <div class="container-xl">
          <div class="row g-4 g-lg-5 align-items-center mb-5">
            <div class="col-lg-6">
              <h2 class="h3 fw-bold mb-4">${escapeHtml(dict.srv_scope_title)}</h2>
              <div class="d-flex flex-column gap-3">
                ${content.scope.map(line => `
                  <div class="deliverable-item gloss-card">
                    <span class="deliverable-check" aria-hidden="true">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                    </span>
                    <span class="fw-medium">${escapeHtml(line)}</span>
                  </div>
                `).join('')}
              </div>
            </div>
            <div class="col-lg-6">
              <div class="service-page-photo gloss-media">
                <img src="${srv.galleryImg}" alt="${escapeHtml(content.title)}" loading="lazy" />
              </div>
            </div>
          </div>

          
          <div class="exp-highlight-card gloss-card mb-5">
            <div class="d-flex flex-column flex-md-row align-items-md-center gap-4">
              <div class="exp-badge-box">
                <div class="exp-badge-num">14</div>
                <div class="exp-badge-sub">${escapeHtml(dict.exp_badge_sub)}</div>
              </div>
              <div>
                <div class="small fw-bold text-uppercase mb-2" style="color: #68E6C0; letter-spacing: 0.08em;">${escapeHtml(dict.exp_kicker)}</div>
                <h2 class="h3 fw-bold text-white mb-2">${escapeHtml(dict.exp_title)}</h2>
                <p class="mb-3" style="color: rgba(235,244,252,0.90);">${escapeHtml(dict.exp_text)}</p>
                <div class="d-flex flex-wrap gap-2">
                  <span class="exp-pill">${escapeHtml(dict.exp_tag1)}</span>
                  <span class="exp-pill">${escapeHtml(dict.exp_tag2)}</span>
                  <span class="exp-pill">${escapeHtml(dict.exp_tag3)}</span>
                </div>
              </div>
            </div>
          </div>
          <h2 class="h3 fw-bold mb-4">${escapeHtml(dict.srv_process_title)}</h2>
          <div class="row g-3 g-md-4 mb-5">
            ${content.steps.map(([st, sd], idx) => `
              <div class="col-12 col-sm-6 col-lg-3">
                <div class="roadmap-step gloss-card">
                  <span class="step-badge">0${idx + 1}</span>
                  <h3 class="h6 fw-bold mb-2">${escapeHtml(st)}</h3>
                  <p class="small mb-0">${escapeHtml(sd)}</p>
                </div>
              </div>
            `).join('')}
          </div>

          <div class="p-4 p-md-5 rounded-4 mb-5" style="background: var(--bg-surface); border: 1px solid var(--border-subtle);">
            <h2 class="h4 fw-bold mb-4">${escapeHtml(dict.srv_deliverables_title)}</h2>
            <div class="row g-3">
              ${content.deliverables.map(del => `
                <div class="col-md-6">
                  <div class="d-flex align-items-center gap-3 p-3 rounded-3" style="background: var(--bg-card); border: 1px solid var(--border-subtle);">
                    <span class="deliverable-check mt-0" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                    </span>
                    <span class="small fw-semibold">${escapeHtml(del)}</span>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="contact-info-card p-4 p-md-5 mb-5 flex-md-row align-items-md-center justify-content-between gap-4">
            <div>
              <h2 class="h3 fw-bold text-white mb-2">${escapeHtml(dict.srv_cta_title)}</h2>
              <p class="mb-0" style="color: rgba(235,244,252,0.84); max-width: 560px;">${escapeHtml(dict.srv_cta_desc)}</p>
            </div>
            <div class="d-flex flex-wrap gap-3 flex-shrink-0">
              <a href="index.html?service=${serviceKey}#contact-us" class="btn-brand-accent gloss-btn">${escapeHtml(dict.nav_cta)}</a>
              <a href="https://wa.me/${COMPANY.whatsapp}" target="_blank" rel="noopener noreferrer" class="whatsapp-cta gloss-btn py-2 px-4">WhatsApp</a>
            </div>
          </div>

          <h2 class="h4 fw-bold mb-3">${escapeHtml(dict.srv_related_title)}</h2>
          <div class="row g-3">
            ${others.map(o => `
              <div class="col-md-4">
                <a href="${o.url}" class="service-switch-card gloss-card">
                  <div>
                    <div class="small fw-bold" style="color: var(--color-accent);">${o.num}</div>
                    <div class="fw-bold" style="color: var(--text-heading);">${escapeHtml(getLocalized(o, currentLang).title)}</div>
                  </div>
                  <svg class="icon-dir flex-shrink-0" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="color: var(--color-accent);"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </a>
              </div>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  }

  function renderSuppliesGrid() {
    const grid = document.getElementById('suppliesGrid');
    if (!grid) return;
    const filtered = currentFilter === 'all' ? SUPPLIES : SUPPLIES.filter(item => item.cat === currentFilter);
    currentLightboxList = filtered;

    grid.innerHTML = filtered.map((item, idx) => {
      const [catLabel, title] = getLocalized(item, currentLang);
      return `
        <div class="col-12 col-sm-6 col-lg-4 reveal in-view">
          <article class="supply-card gloss-card" tabindex="0" role="button" data-idx="${idx}" aria-label="${escapeHtml(title)}">
            <div class="supply-img-box gloss-media">
              <img src="${item.img}" alt="${escapeHtml(title)}" loading="lazy" />
            </div>
            <div class="supply-meta">
              <div>
                <div class="supply-cat-tag">${escapeHtml(catLabel)}</div>
                <h3 class="supply-title">${escapeHtml(title)}</h3>
              </div>
              <span class="supply-zoom-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
              </span>
            </div>
          </article>
        </div>
      `;
    }).join('');

    grid.querySelectorAll('.supply-card').forEach(card => {
      const open = () => openLightbox(Number(card.dataset.idx));
      card.addEventListener('click', open);
      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
      });
    });
  }

  let lightboxInstance = null;
  function openLightbox(idx) {
    const modalEl = document.getElementById('lightboxModal');
    if (!modalEl || !currentLightboxList.length) return;
    currentLightboxIdx = (idx + currentLightboxList.length) % currentLightboxList.length;
    const item = currentLightboxList[currentLightboxIdx];
    const [catLabel, title, desc] = getLocalized(item, currentLang);
    document.getElementById('lightboxCat').textContent = catLabel;
    document.getElementById('lightboxTitle').textContent = title;
    document.getElementById('lightboxDesc').textContent = desc;
    const img = document.getElementById('lightboxImg');
    img.src = item.img;
    img.alt = title;
    if (!lightboxInstance && window.bootstrap) lightboxInstance = new bootstrap.Modal(modalEl);
    lightboxInstance?.show();
  }

  function renderFaqs() {
    const container = document.getElementById('homeFaqAccordion');
    if (!container) return;
    container.innerHTML = FAQS.map((faq, i) => {
      const [q, a] = getLocalized(faq, currentLang);
      const isFirst = i === 0;
      return `
        <div class="accordion-item">
          <h3 class="accordion-header" id="faqHead${i}">
            <button class="accordion-button ${isFirst ? '' : 'collapsed'}" type="button" data-bs-toggle="collapse" data-bs-target="#faqBody${i}" aria-expanded="${isFirst}" aria-controls="faqBody${i}">
              ${escapeHtml(q)}
            </button>
          </h3>
          <div id="faqBody${i}" class="accordion-collapse collapse ${isFirst ? 'show' : ''}" aria-labelledby="faqHead${i}" data-bs-parent="#homeFaqAccordion">
            <div class="accordion-body">${escapeHtml(a)}</div>
          </div>
        </div>
      `;
    }).join('');
  }

  function renderSearchResults(rawQuery) {
    const box = document.getElementById('searchResultsBox');
    if (!box) return;
    const q = rawQuery.trim().toLowerCase();
    const dict = I18N[currentLang];
    const homePrefix = isHome ? '' : 'index.html';

    const items = [
      ...Object.values(SERVICES_DATA).map(s => ({
        type: dict.services_kicker,
        title: getLocalized(s, currentLang).title,
        desc: getLocalized(s, currentLang).tagline,
        href: s.url
      })),
      ...SUPPLIES.map(sp => ({
        type: getLocalized(sp, currentLang)[0],
        title: getLocalized(sp, currentLang)[1],
        desc: getLocalized(sp, currentLang)[2],
        href: `${homePrefix}#medical-supplies`
      })),
      ...FAQS.map(f => ({
        type: dict.faq_kicker,
        title: getLocalized(f, currentLang)[0],
        desc: getLocalized(f, currentLang)[1],
        href: `${homePrefix}#faq`
      }))
    ];

    const matches = q
      ? items.filter(it => `${it.title} ${it.desc} ${it.type}`.toLowerCase().includes(q))
      : items.slice(0, 6);

    if (!matches.length) {
      box.innerHTML = `<p class="text-center py-4 mb-0">${escapeHtml(dict.search_empty)}</p>`;
      return;
    }

    box.innerHTML = matches.slice(0, 10).map(m => `
      <a href="${m.href}" class="search-result-item text-decoration-none">
        <div>
          <div class="small fw-bold" style="color: var(--color-accent);">${escapeHtml(m.type)}</div>
          <div class="fw-bold" style="color: var(--text-heading);">${escapeHtml(m.title)}</div>
          <div class="small" style="color: var(--text-muted);">${escapeHtml(m.desc.slice(0, 95))}${m.desc.length > 95 ? '…' : ''}</div>
        </div>
        <svg class="icon-dir flex-shrink-0 mt-2" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="color: var(--color-accent);"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
      </a>
    `).join('');

    box.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', () => {
        const modalEl = document.getElementById('searchModal');
        if (modalEl && window.bootstrap) bootstrap.Modal.getInstance(modalEl)?.hide();
      });
    });
  }

  function applyLanguage(lang) {
    if (!I18N[lang]) return;
    currentLang = lang;
    localStorage.setItem('gyro_lang', lang);
    const dict = I18N[lang];
    const dir = lang === 'ar' ? 'rtl' : 'ltr';

    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', dir);
    updateBootstrapDir(dir);

    const meta = LANG_META[lang] || LANG_META.en;
    document.querySelectorAll('.lang-dropdown-item').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });
    document.querySelectorAll('[data-active-flag]').forEach(el => {
      el.innerHTML = meta.flag;
    });
    document.querySelectorAll('[data-active-lang-code]').forEach(el => {
      el.textContent = meta.code;
    });
    document.querySelectorAll('[data-active-lang-label]').forEach(el => {
      el.textContent = meta.label;
    });
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
      const key = el.dataset.i18nPh;
      if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      const key = el.dataset.i18nAria;
      if (dict[key] !== undefined) el.setAttribute('aria-label', dict[key]);
    });

    if (isHome) {
      document.title = dict.page_title;
      renderSuppliesGrid();
      renderFaqs();
    } else {
      renderServiceDetailPage(pageType);
    }
    renderSearchResults(document.getElementById('globalSearchInput')?.value || '');
  }

  function wireEvents() {
    document.getElementById('themeToggleBtn')?.addEventListener('click', () => {
      applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
    });

    document.querySelectorAll('.lang-dropdown-item').forEach(btn => {
      btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
    });

    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        const menuEl = document.getElementById('mobileMenu');
        if (menuEl && window.bootstrap) bootstrap.Offcanvas.getInstance(menuEl)?.hide();
      });
    });

    document.getElementById('globalSearchInput')?.addEventListener('input', e => {
      renderSearchResults(e.target.value);
    });
    document.getElementById('searchModal')?.addEventListener('shown.bs.modal', () => {
      document.getElementById('globalSearchInput')?.focus();
      renderSearchResults(document.getElementById('globalSearchInput')?.value || '');
    });

    document.querySelectorAll('.filter-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        currentFilter = pill.dataset.filter;
        renderSuppliesGrid();
      });
    });

    document.getElementById('lightboxPrev')?.addEventListener('click', () => openLightbox(currentLightboxIdx - 1));
    document.getElementById('lightboxNext')?.addEventListener('click', () => openLightbox(currentLightboxIdx + 1));

    const params = new URLSearchParams(window.location.search);
    const reqService = params.get('service');
    if (reqService) {
      const sel = document.getElementById('cService');
      if (sel && sel.querySelector(`option[value="${reqService}"]`)) sel.value = reqService;
    }

    const contactForm = document.getElementById('contactForm');
    const submitMailBtn = document.getElementById('submitMailBtn');
    const normalizeDigits = s => s
      .replace(/[٠-٩]/g, d => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
      .replace(/[۰-۹]/g, d => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)));

    function buildMailtoUrl() {
      const dict = I18N[currentLang];
      const nameVal = document.getElementById('cName')?.value || '';
      const contactVal = document.getElementById('cContact')?.value || '';
      const companyVal = document.getElementById('cCompany')?.value || '';
      const serviceEl = document.getElementById('cService');
      const serviceVal = serviceEl?.options[serviceEl.selectedIndex]?.text || '';
      const msgVal = document.getElementById('cMessage')?.value || '';

      const fields = [
        [dict.lbl_name, nameVal],
        [dict.lbl_contact, contactVal],
        [dict.lbl_company, companyVal],
        [dict.lbl_service, serviceVal],
        [dict.lbl_msg, msgVal]
      ];
      const body = fields
        .filter(([, value]) => value && value.trim())
        .map(([label, value]) => `${label.replace(/\s*\*$/, '')}: ${value.trim()}`)
        .join('\n');
      const subject = serviceVal ? `${dict.wa_header} - ${serviceVal}` : dict.wa_header;
      return `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }

    function syncContactMailLinks() {
      const url = buildMailtoUrl();
      submitMailBtn?.setAttribute('href', url);
      return url;
    }

    function validateContactForm() {
      const nameEl = document.getElementById('cName');
      const contactEl = document.getElementById('cContact');
      const msgEl = document.getElementById('cMessage');
      let valid = true;

      if (!nameEl.value.trim() || nameEl.value.trim().length < 2) { nameEl.classList.add('is-invalid'); valid = false; }
      else nameEl.classList.remove('is-invalid');

      const cNorm = normalizeDigits(contactEl.value.trim());
      const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cNorm);
      const isPhone = /^[\d+\s\-()]{7,20}$/.test(cNorm);
      if (!isEmail && !isPhone) { contactEl.classList.add('is-invalid'); valid = false; }
      else contactEl.classList.remove('is-invalid');

      if (msgEl.value.trim().length < 3) { msgEl.classList.add('is-invalid'); valid = false; }
      else msgEl.classList.remove('is-invalid');

      if (!valid) contactForm?.querySelector('.is-invalid')?.focus();
      return valid;
    }

    if (contactForm) {
      syncContactMailLinks();
      ['cName', 'cContact', 'cCompany', 'cService', 'cMessage'].forEach(id => {
        const el = document.getElementById(id);
        el?.addEventListener('input', () => {
          el.classList.remove('is-invalid');
          syncContactMailLinks();
        });
        el?.addEventListener('change', syncContactMailLinks);
      });

      document.querySelectorAll('.lang-dropdown-item').forEach(btn => {
        btn.addEventListener('click', () => setTimeout(syncContactMailLinks, 0));
      });

      submitMailBtn?.addEventListener('click', e => {
        if (!validateContactForm()) {
          e.preventDefault();
          return;
        }
        const url = syncContactMailLinks();
        const directLink = document.getElementById('mailDirectLink');
        if (directLink) directLink.setAttribute('href', url);
        document.getElementById('formSuccess')?.classList.remove('d-none');
        setTimeout(() => {
          contactForm.reset();
          syncContactMailLinks();
        }, 250);
      });

      contactForm.addEventListener('submit', e => {
        e.preventDefault();
        if (!validateContactForm()) return;
        const url = syncContactMailLinks();
        const directLink = document.getElementById('mailDirectLink');
        if (directLink) directLink.setAttribute('href', url);
        document.getElementById('formSuccess')?.classList.remove('d-none');
        window.location.href = url;
        setTimeout(() => {
          contactForm.reset();
          syncContactMailLinks();
        }, 250);
      });
    }

    const navbar = document.getElementById('siteNavbar');
    const progressBar = document.getElementById('scroll-progress');
    const backToTopBtn = document.getElementById('backToTopBtn');

    window.addEventListener('scroll', () => {
      const scTop = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (progressBar) progressBar.style.width = `${maxScroll > 0 ? Math.min(100, (scTop / maxScroll) * 100) : 0}%`;
      navbar?.classList.toggle('scrolled', scTop > 18);
      backToTopBtn?.classList.toggle('visible', scTop > 380);

    }, { passive: true });

    backToTopBtn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealObs = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('in-view'); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => {
      if (reducedMotion) el.classList.add('in-view');
      else revealObs.observe(el);
    });
  }

  renderSharedChrome();
  applyTheme(currentTheme);
  applyLanguage(currentLang);
  wireEvents();
})();