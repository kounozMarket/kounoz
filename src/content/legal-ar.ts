import type { LegalPageContent } from "@/content/legal";

/**
 * Arabic legal pages (D-31): a faithful translation of the French texts in
 * legal.ts, same sections and the same `todo` markers. Nothing is added.
 * To be proofread by the client before launch (batch 08).
 */
export const shippingPolicyAr: LegalPageContent = {
  slug: "politique-de-livraison",
  title: "سياسة التوصيل",
  titleLead: "سياسة",
  titleAccent: "التوصيل",
  intro: "توصيل سريع وموثوق إلى جميع أنحاء المغرب.",
  sections: [
    {
      id: "zone",
      title: "منطقة التوصيل",
      blocks: [{ type: "p", text: "نوصل إلى جميع أنحاء المغرب، مع تغطية واسعة لمدن المملكة." }],
    },
    {
      id: "delais",
      title: "آجال التوصيل",
      blocks: [
        {
          type: "p",
          text: "توصيل سريع وموثوق: تُسلَّم الطلبات خلال 24 إلى 48 ساعة، لتصلكم في أفضل الظروف.",
        },
        { type: "todo", label: "بداية احتساب الأجل، أيام العمل، والاستثناءات المحتملة.", question: "Q-11" },
      ],
    },
    {
      id: "confirmation",
      title: "تأكيد الطلب",
      blocks: [
        {
          type: "p",
          text: "بعد إرسال استمارة الطلب، يتصل بكم فريقنا عبر الهاتف أو واتساب لتأكيد طلبكم.",
        },
      ],
    },
    {
      id: "transporteurs",
      title: "شركات التوصيل",
      blocks: [
        { type: "p", text: "تتولى شركات التوصيل الشريكة لدينا شحن الطلبات وتوصيلها." },
        { type: "p", text: "لا تتم مشاركة معلومات التوصيل الخاصة بكم إلا مع شركة التوصيل المكلفة بإيصال طلبكم." },
      ],
    },
    {
      id: "paiement",
      title: "الدفع عند الاستلام",
      blocks: [
        {
          type: "p",
          text: "لا تدفعون إلا بعد استلام طردكم والتحقق منه بأنفسكم. لا يُطلب أي دفع عبر الإنترنت.",
        },
      ],
    },
    {
      id: "frais",
      title: "رسوم التوصيل",
      blocks: [{ type: "todo", label: "مبلغ رسوم التوصيل أو مجانيته، حسب المدينة.", question: "Q-04" }],
    },
    {
      id: "contact",
      title: "التتبع والأسئلة",
      blocks: [
        {
          type: "link",
          text: "لأي سؤال حول التوصيل، تواصلوا مع خدمة الدعم عبر واتساب من",
          label: "صفحة الاتصال",
          href: "/contact",
        },
      ],
    },
  ],
};

export const termsOfSaleAr: LegalPageContent = {
  slug: "conditions-generales",
  title: "الشروط العامة",
  titleLead: "الشروط",
  titleAccent: "العامة",
  intro: "القواعد المطبقة على الطلبات المقدمة عبر konouzmarket.com.",
  sections: [
    {
      id: "objet",
      title: "الموضوع",
      blocks: [
        {
          type: "p",
          text: "تنظم هذه الشروط العامة الطلبات المقدمة عبر موقع konouzmarket.com، المتجر الإلكتروني مع التوصيل إلى جميع أنحاء المغرب.",
        },
      ],
    },
    {
      id: "vendeur",
      title: "هوية البائع",
      blocks: [
        {
          type: "list",
          items: [
            "Konouz Market — متجر إلكتروني، التوصيل إلى جميع أنحاء المغرب",
            "المقر الإداري: حي الرياض، الرباط — المغرب، 10100",
            "البريد الإلكتروني: marketkonouz@gmail.com",
            "خدمة العملاء (الهاتف / واتساب): \u2066+212 677-513776\u2069",
          ],
        },
        { type: "todo", label: "الاسم التجاري، الشكل القانوني، ICE و RC.", question: "Q-11" },
      ],
    },
    {
      id: "commande",
      title: "الطلب",
      blocks: [
        {
          type: "p",
          text: "يتم الطلب من صفحة المنتج أو من السلة، دون إنشاء حساب. لا نطلب إلا المعلومات الضرورية لمعالجة الطلب وتوصيله:",
        },
        { type: "list", items: ["الاسم الكامل", "رقم الهاتف (واتساب)", "المدينة وعنوان التوصيل"] },
        { type: "p", text: "يتصل بكم فريقنا بعد ذلك عبر الهاتف أو واتساب لتأكيد الطلب." },
      ],
    },
    {
      id: "prix",
      title: "الأسعار",
      blocks: [
        {
          type: "p",
          text: "الأسعار معروضة بالدرهم المغربي في صفحة كل منتج. في حالة التخفيض، يظهر السعر القديم مشطوبًا.",
        },
        { type: "todo", label: "هل رسوم التوصيل مشمولة في السعر المعروض أم لا.", question: "Q-04" },
      ],
    },
    {
      id: "paiement",
      title: "الدفع عند الاستلام",
      blocks: [
        {
          type: "p",
          text: "يتم الدفع حصريًا عند الاستلام: لا تدفعون إلا بعد استلام طردكم والتحقق منه بأنفسكم. لا يوجد أي دفع عبر الإنترنت.",
        },
      ],
    },
    {
      id: "livraison",
      title: "التوصيل",
      blocks: [
        {
          type: "link",
          text: "تفاصيل التوصيل مبينة في",
          label: "سياسة التوصيل",
          href: "/politique-de-livraison",
        },
      ],
    },
    {
      id: "retours",
      title: "الاستبدال والاسترجاع",
      blocks: [
        {
          type: "link",
          text: "شروط الاستبدال مبينة في",
          label: "سياسة الاستبدال والاسترجاع",
          href: "/politique-de-retour",
        },
      ],
    },
    {
      id: "donnees",
      title: "المعطيات الشخصية",
      blocks: [
        { type: "p", text: "تُستعمل المعلومات المدخلة في الاستمارة فقط لمعالجة طلبكم وتوصيله." },
        {
          type: "link",
          text: "تفاصيل معالجة معطياتكم مبينة في",
          label: "سياسة الخصوصية",
          href: "/politique-de-confidentialite",
        },
      ],
    },
    {
      id: "droit",
      title: "القانون المطبق والنزاعات",
      blocks: [{ type: "todo", label: "القانون المطبق والمحكمة المختصة.", question: "Q-11" }],
    },
  ],
};

export const returnPolicyAr: LegalPageContent = {
  slug: "politique-de-retour",
  title: "سياسة الاستبدال والاسترجاع",
  titleLead: "الاستبدال",
  titleAccent: "والاسترجاع",
  intro: "رضا عملائنا في صميم التزاماتنا.",
  sections: [
    {
      id: "droit",
      title: "حق الاستبدال",
      blocks: [
        {
          type: "p",
          text: "يحق لكم طلب استبدال منتج في حالة عيب في التصنيع، أو ضرر وقع أثناء النقل، أو عدم مطابقته للمنتج المطلوب.",
        },
      ],
    },
    {
      id: "delai",
      title: "الأجل",
      blocks: [
        {
          type: "p",
          text: "يرجى إبلاغنا بأي مشكلة عبر خدمة الدعم على واتساب خلال 48 ساعة من استلام طردكم.",
        },
      ],
    },
    {
      id: "conditions",
      title: "الشروط",
      blocks: [{ type: "p", text: "يجب إرجاع المنتج في غلافه الأصلي، كاملًا وغير مستعمل." }],
    },
    {
      id: "frais",
      title: "مصاريف الإرجاع",
      blocks: [
        {
          type: "p",
          text: "في حالة عيب مثبت أو خطأ من جهتنا، تتحمل Konouz Market كامل مصاريف إعادة الشحن.",
        },
      ],
    },
  ],
};

export const privacyPolicyAr: LegalPageContent = {
  slug: "politique-de-confidentialite",
  title: "سياسة الخصوصية",
  titleLead: "سياسة",
  titleAccent: "الخصوصية",
  intro: "ما هي المعطيات التي نجمعها، ولماذا، وكيف نحميها.",
  sections: [
    {
      id: "donnees",
      title: "المعطيات المجمعة",
      blocks: [
        {
          type: "p",
          text: "عند تأكيد الطلب، لا نجمع إلا المعلومات الضرورية لمعالجة طرودكم وتوصيلها:",
        },
        {
          type: "list",
          items: ["الاسم الكامل.", "رقم الهاتف (للتأكيد وتتبع التوصيل).", "المدينة وعنوان التوصيل."],
        },
      ],
    },
    {
      id: "utilisation",
      title: "استعمال معلوماتكم",
      blocks: [
        { type: "p", text: "تُستعمل معطياتكم الشخصية حصريًا من أجل:" },
        {
          type: "list",
          items: [
            "تأكيد طلباتكم ومعالجتها عبر الهاتف أو واتساب.",
            "ضمان الشحن والتوصيل عبر شركائنا في النقل.",
            "ضمان خدمة ما بعد البيع ودعم العملاء.",
          ],
        },
      ],
    },
    {
      id: "protection",
      title: "حماية المعطيات ومشاركتها",
      blocks: [
        {
          type: "p",
          text: "نلتزم بالحفاظ على السرية التامة لمعطياتكم. لا تُباع معلوماتكم ولا تُؤجَّر ولا تُفوَّت لأطراف أخرى لأغراض إشهارية بأي حال من الأحوال.",
        },
        { type: "p", text: "لا تتم مشاركة معلومات التوصيل الخاصة بكم إلا مع شركة التوصيل المكلفة بإيصال طلبكم." },
      ],
    },
    {
      id: "cookies",
      title: "ملفات تعريف الارتباط (الكوكيز)",
      blocks: [
        {
          type: "p",
          text: "يستعمل موقعنا ملفات تعريف ارتباط أساسية وأدوات تحليل معيارية لتحسين أداء التصفح وسلاسة تجربة المستخدم وأمان منصتنا.",
        },
      ],
    },
    {
      id: "contact",
      title: "الاتصال",
      blocks: [
        {
          type: "link",
          text: "لأي سؤال حول سياسة الخصوصية أو معطياتكم، تواصلوا معنا مباشرة عبر خدمة الدعم على واتساب من",
          label: "صفحة الاتصال",
          href: "/contact",
        },
      ],
    },
  ],
};
