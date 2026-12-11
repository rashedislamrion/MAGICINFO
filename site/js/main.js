/**
 * Magicinfo Masterclass — Interactive Scripts
 * Paste your checkout / bKash / Google Form URL into SITE_CONFIG.enrollUrl,
 * or set SITE_CONFIG.whatsappNumber (e.g. '8801XXXXXXXXX') to receive form leads via WhatsApp.
 */
const SITE_CONFIG = {
  enrollUrl: '',
  whatsappNumber: ''
};

/* EDITABLE_COPY: Update these legal & contact texts before cPanel upload if needed */
const POLICY_CONTENT = {
  privacy: {
    title: 'Privacy Policy',
    body: [
      'Magicinfo Identity Framework® আপনার ব্যক্তিগত তথ্যের গোপনীয়তাকে সর্বোচ্চ গুরুত্ব দেয়। এনরোলমেন্টের সময় সংগৃহীত আপনার নাম, মোবাইল নম্বর এবং ইমেইল শুধুমাত্র মাস্টারক্লাসের অ্যাক্সেস, আপডেট ও সাপোর্ট প্রদানের জন্য ব্যবহৃত হয়।',
      'আমরা কখনোই আপনার কোনো ব্যক্তিগত তথ্য তৃতীয় পক্ষের কাছে বিক্রি বা শেয়ার করি না।'
    ]
  },
  terms: {
    title: 'Terms of Service',
    body: [
      'এই ২ দিনের Live Masterclass-এর সকল স্লাইড, ওয়ার্ক-বুক এবং ফ্রেমওয়ার্ক Magicinfo Identity Framework®-এর মেধাস্বত্ব (Intellectual Property) দ্বারা সংরক্ষিত।',
      'কোর্সের রিসোর্সসমূহ শুধুমাত্র আপনার ব্যক্তিগত শেখার ও উন্নয়নের জন্য; অনুমতি ব্যতীত বাণিজ্যিক পুনঃবিতরণ নিষিদ্ধ।'
    ]
  },
  refund: {
    title: 'Refund Policy (Double Money Back Guarantee)',
    body: [
      'আপনি যদি ২ দিনের Live Masterclass সম্পূর্ণ করার পর মনে করেন যে প্রত্যাশিত Value পাননি, তাহলে পরবর্তী কোর্সে আপনার জন্য থাকবে Double Money Back Guarantee।',
      'যেকোনো রিফান্ড বা গ্যারান্টি সংক্রান্ত সহায়তার জন্য সেশন শেষ হওয়ার ৭ দিনের মধ্যে আমাদের সাপোর্ট টিমের সাথে যোগাযোগ করুন।'
    ]
  },
  contact: {
    title: 'Contact Us',
    body: [
      'কোর্স এনরোলমেন্ট, পেমেন্ট বা যেকোনো প্রশ্নের জন্য আমাদের সাথে যোগাযোগ করুন:',
      'Email: support@magicinfobd.com | Website: magicinfobd.com'
    ]
  }
};

document.addEventListener('DOMContentLoaded', () => {
  /* ------------------------------------------------------------------------
     1. CTA Buttons, Enrollment Modal & WhatsApp Lead Routing
     ------------------------------------------------------------------------ */
  const enrollModal = document.getElementById('enrollModal');
  const closeEnrollBtn = document.getElementById('closeEnrollModal');
  const enrollForm = document.getElementById('enrollForm');
  const enrollSuccess = document.getElementById('enrollSuccess');
  const enrollTriggers = document.querySelectorAll('.js-enroll-trigger');

  const policyModal = document.getElementById('policyModal');
  const closePolicyBtn = document.getElementById('closePolicyModal');
  const policyModalTitle = document.getElementById('policyModalTitle');
  const policyModalBody = document.getElementById('policyModalBody');
  const policyTriggers = document.querySelectorAll('.js-policy-trigger');

  const openModal = (modalEl) => {
    if (!modalEl) return;
    modalEl.hidden = false;
    document.body.style.overflow = 'hidden';
    const firstInput = modalEl.querySelector('input, button.modal-close');
    if (firstInput) firstInput.focus();
  };

  const closeModal = (modalEl) => {
    if (!modalEl) return;
    modalEl.hidden = true;
    document.body.style.overflow = '';
  };

  enrollTriggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const url = (SITE_CONFIG.enrollUrl || '').trim();
      if (url !== '') {
        window.open(url, '_blank', 'noopener,noreferrer');
      } else {
        openModal(enrollModal);
      }
    });
  });

  if (closeEnrollBtn) closeEnrollBtn.addEventListener('click', () => closeModal(enrollModal));
  if (enrollModal) {
    enrollModal.addEventListener('click', (e) => {
      if (e.target === enrollModal) closeModal(enrollModal);
    });
  }

  if (enrollForm) {
    enrollForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(enrollForm);
      const name = (formData.get('name') || '').toString().trim();
      const phone = (formData.get('phone') || '').toString().trim();
      const email = (formData.get('email') || '').toString().trim();

      const waNum = (SITE_CONFIG.whatsappNumber || '').replace(/[^0-9]/g, '');
      if (waNum !== '') {
        const msg = `Assalamu Alaikum! I want to enroll in the Magicinfo 2-Day Masterclass (499 BDT).\n\nName: ${name}\nPhone: ${phone}\nEmail: ${email}`;
        const waUrl = `https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`;
        window.open(waUrl, '_blank', 'noopener,noreferrer');
      }

      enrollForm.hidden = true;
      if (enrollSuccess) enrollSuccess.hidden = false;
    });
  }

  /* ------------------------------------------------------------------------
     2. Policy / Info Modal (Footer Links)
     ------------------------------------------------------------------------ */
  policyTriggers.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const key = link.getAttribute('data-policy');
      const data = POLICY_CONTENT[key];
      if (!data || !policyModalTitle || !policyModalBody) return;

      policyModalTitle.textContent = data.title;
      policyModalBody.innerHTML = '';
      data.body.forEach((paragraph) => {
        const p = document.createElement('p');
        p.textContent = paragraph;
        policyModalBody.appendChild(p);
      });
      openModal(policyModal);
    });
  });

  if (closePolicyBtn) closePolicyBtn.addEventListener('click', () => closeModal(policyModal));
  if (policyModal) {
    policyModal.addEventListener('click', (e) => {
      if (e.target === policyModal) closeModal(policyModal);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (enrollModal && !enrollModal.hidden) closeModal(enrollModal);
      if (policyModal && !policyModal.hidden) closeModal(policyModal);
    }
  });

  /* ------------------------------------------------------------------------
     3. FAQ Accordion
     ------------------------------------------------------------------------ */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    const panel = item.querySelector('.faq-panel');
    const icon = item.querySelector('.faq-icon');

    if (!trigger || !panel) return;

    trigger.addEventListener('click', () => {
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';

      faqItems.forEach((other) => {
        const otherTrigger = other.querySelector('.faq-trigger');
        const otherPanel = other.querySelector('.faq-panel');
        const otherIcon = other.querySelector('.faq-icon');
        if (other !== item && otherTrigger && otherPanel) {
          other.classList.remove('is-open');
          otherTrigger.setAttribute('aria-expanded', 'false');
          otherPanel.hidden = true;
          if (otherIcon) otherIcon.textContent = '+';
        }
      });

      item.classList.toggle('is-open', !isExpanded);
      trigger.setAttribute('aria-expanded', String(!isExpanded));
      panel.hidden = isExpanded;
      if (icon) icon.textContent = isExpanded ? '+' : '×';
    });
  });

  /* ------------------------------------------------------------------------
     4. Testimonials Load More / Show Less Toggle
     ------------------------------------------------------------------------ */
  const testimonialsWrapper = document.getElementById('testimonialsWrapper');
  const loadMoreBtn = document.getElementById('loadMoreTestimonials');

  if (testimonialsWrapper && loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
      const expanded = testimonialsWrapper.classList.toggle('is-expanded');
      loadMoreBtn.textContent = expanded ? 'SHOW LESS' : 'LOAD MORE';
    });
  }
});
