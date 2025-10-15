'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useTheme } from '../components/ThemeProvider';

export default function Terms() {
  const { theme, toggleTheme, autoToggle, setAutoToggle } = useTheme();

  useEffect(() => {
    // Update theme icon
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
      const updateThemeIcon = (currentTheme: string) => {
        const icon = themeToggle.querySelector('i');
        if (icon) {
          if (currentTheme === 'dark') {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
          } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
          }
        }
      };

      updateThemeIcon(theme);
    }

    // Mobile menu functionality
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuToggle && navLinks) {
      mobileMenuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileMenuToggle.querySelector('i');
        if (icon) {
          if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
          } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
          }
        }
      });

      // Close mobile menu when clicking on a link
      const navLinksItems = document.querySelectorAll('.nav-link');
      navLinksItems.forEach(link => {
        link.addEventListener('click', () => {
          navLinks.classList.remove('active');
          const icon = mobileMenuToggle.querySelector('i');
          if (icon) {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
          }
        });
      });

      // Close mobile menu when clicking outside
      document.addEventListener('click', (e) => {
        if (!navLinks.contains(e.target as Node) && !mobileMenuToggle.contains(e.target as Node)) {
          navLinks.classList.remove('active');
          const icon = mobileMenuToggle.querySelector('i');
          if (icon) {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
          }
        }
      });
    }

    // Terms page smooth scroll
    document.querySelectorAll('.terms-nav-link').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = (link as HTMLAnchorElement).getAttribute('href') || '';
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
          const offsetTop = (targetSection as HTMLElement).offsetTop - 100;
          window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
          });
        }
      });
    });

    // Add hover effects to cards
    const cards = document.querySelectorAll('.term-card');
    cards.forEach(card => {
      card.addEventListener('mouseenter', function(this: HTMLElement) {
        this.style.transform = 'translateY(-8px)';
      });

      card.addEventListener('mouseleave', function(this: HTMLElement) {
        this.style.transform = 'translateY(0)';
      });
    });
  }, []);

  return (
    <>
      {/* Navigation */}
      <nav className="navbar">
        <div className="container">
          <div className="nav-content">
            <div className="logo">
              <Image src="/logo nexa.png" alt="Nexa Studio Logo" className="logo-img" width={500} height={500} />
              <span>NEXA STUDIO</span>
            </div>
            <div className="nav-links">
              <Link href="/" className="nav-link">الرئيسية</Link>
              <Link href="/#services" className="nav-link">خدماتنا</Link>
              <Link href="/#portfolio" className="nav-link">أعمالنا</Link>
              <Link href="/#contact" className="nav-link">تواصل معنا</Link>
              <Link href="/terms" className="nav-link active">شروط الخدمة</Link>
            </div>
            <div className="nav-actions">
              <button className="theme-toggle" id="themeToggle" onClick={toggleTheme}>
                <i className="fas fa-moon"></i>
              </button>
              <button className="auto-toggle" onClick={() => setAutoToggle(!autoToggle)}>
                <i className={`fas ${autoToggle ? 'fa-pause' : 'fa-play'}`}></i>
              </button>
              <button className="mobile-menu-toggle" id="mobileMenuToggle">
                <i className="fas fa-bars"></i>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Terms Hero */}
      <section className="terms-hero">
        <div className="container">
          <div className="terms-hero-content">
            <div className="terms-icon">
              <i className="fas fa-file-contract"></i>
            </div>
            <h1>شروط الخدمة</h1>
            <p>يرجى قراءة الشروط والأحكام بعناية قبل البدء بأي خدمة</p>
            <div className="terms-badge">
              <i className="fas fa-shield-alt"></i>
              <span>آخر تحديث: 2025</span>
            </div>
          </div>
        </div>
      </section>

      {/* Warning Alert */}
      <section className="terms-warning">
        <div className="container">
          <div className="warning-card">
            <div className="warning-icon">
              <i className="fas fa-exclamation-triangle"></i>
            </div>
            <div className="warning-content">
              <h3>⚠️ تنبيه هام</h3>
              <p>في حال عدم قراءة الشروط والأحكام بالكامل، لا نتحمل أي مسؤولية عن أي سوء فهم أو خلاف قد يحدث. يُعتبر استخدامك لخدماتنا موافقة صريحة على جميع الشروط المذكورة أدناه.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Terms Content */}
      <section className="terms-content">
        <div className="container">
          <div className="terms-navigation">
            <a href="#financial" className="terms-nav-link">
              <i className="fas fa-money-bill-wave"></i>
              السياسة المالية
            </a>
            <a href="#modifications" className="terms-nav-link">
              <i className="fas fa-edit"></i>
              سياسة التعديلات والتواصل
            </a>
          </div>

          {/* Financial Policy */}
          <div id="financial" className="terms-section">
            <div className="terms-header">
              <div className="terms-header-icon">
                <i className="fas fa-money-bill-wave"></i>
              </div>
              <div className="terms-header-text">
                <h2>السياسة المالية</h2>
                <p>شروط الدفع والاسترجاع</p>
              </div>
            </div>
            <div className="terms-cards">
              <div className="term-card">
                <div className="term-number">01</div>
                <div className="term-icon">
                  <i className="fas fa-credit-card"></i>
                </div>
                <div className="term-content">
                  <h3>الدفع المسبق</h3>
                  <p>الدفع الكامل مسبقًا قبل بدء أي خدمة، ولا يتم التسليم قبل استلام المبلغ كاملاً</p>
                </div>
                <div className="term-badge important">
                  <i className="fas fa-exclamation-circle"></i>
                  إلزامي
                </div>
              </div>

              <div className="term-card">
                <div className="term-number">02</div>
                <div className="term-icon">
                  <i className="fas fa-bolt"></i>
                </div>
                <div className="term-content">
                  <h3>الطلبات المستعجلة</h3>
                  <p>الطلبات المستعجلة تتطلب رسوماً إضافية على السعر الأساسي</p>
                </div>
                <div className="term-badge warning">
                  <i className="fas fa-clock"></i>
                  رسوم إضافية
                </div>
              </div>

              <div className="term-card">
                <div className="term-number">03</div>
                <div className="term-icon">
                  <i className="fas fa-percentage"></i>
                </div>
                <div className="term-content">
                  <h3>الضرائب والرسوم</h3>
                  <p>يتحمل العميل جميع الضرائب ورسوم التحويل</p>
                </div>
                <div className="term-badge info">
                  <i className="fas fa-info-circle"></i>
                  مسؤولية العميل
                </div>
              </div>

              <div className="term-card">
                <div className="term-number">04</div>
                <div className="term-icon">
                  <i className="fas fa-ban"></i>
                </div>
                <div className="term-content">
                  <h3>سياسة الاسترجاع</h3>
                  <p>لا يمكن استرجاع المبلغ بعد الدفع</p>
                </div>
                <div className="term-badge danger">
                  <i className="fas fa-times-circle"></i>
                  غير قابل للاسترجاع
                </div>
              </div>
            </div>

            <div className="terms-note">
              <div className="note-icon">
                <i className="fas fa-lightbulb"></i>
              </div>
              <div className="note-content">
                <h4>ملاحظة مهمة</h4>
                <p>نحن نلتزم بتقديم أفضل جودة ممكنة، ولذلك فإن سياسة عدم الاسترجاع تضمن التزامنا الكامل بإنجاز المشروع بأعلى معايير الجودة.</p>
              </div>
            </div>
          </div>

          {/* Modifications Policy */}
          <div id="modifications" className="terms-section">
            <div className="terms-header">
              <div className="terms-header-icon">
                <i className="fas fa-edit"></i>
              </div>
              <div className="terms-header-text">
                <h2>سياسة التعديلات والتواصل</h2>
                <p>شروط التعديلات وطرق التواصل الرسمية</p>
              </div>
            </div>
            <div className="terms-cards">
              <div className="term-card">
                <div className="term-number">01</div>
                <div className="term-icon">
                  <i className="fas fa-ticket-alt"></i>
                </div>
                <div className="term-content">
                  <h3>التواصل الرسمي</h3>
                  <p>يتم التواصل حصرياً داخل قسم التذاكر في المتجر، وأي معاملات خارجية غير معترف بها</p>
                </div>
                <div className="term-badge important">
                  <i className="fas fa-shield-alt"></i>
                  حصرياً
                </div>
              </div>

              <div className="term-card">
                <div className="term-number">02</div>
                <div className="term-icon">
                  <i className="fas fa-sliders-h"></i>
                </div>
                <div className="term-content">
                  <h3>نطاق التعديلات</h3>
                  <p>التعديلات تشمل التفاصيل البسيطة فقط داخل التصميم، ولا تشمل تغيير الخلفيات</p>
                </div>
                <div className="term-badge info">
                  <i className="fas fa-info-circle"></i>
                  محدود
                </div>
              </div>

              <div className="term-card">
                <div className="term-number">03</div>
                <div className="term-icon">
                  <i className="fas fa-images"></i>
                </div>
                <div className="term-content">
                  <h3>حقوق العرض</h3>
                  <p>يحق لنا عرض الأعمال بعد تسليمها كجزء من نماذج الأعمال الخاصة بالمتجر</p>
                </div>
                <div className="term-badge success">
                  <i className="fas fa-check-circle"></i>
                  معتمد
                </div>
              </div>

              <div className="term-card">
                <div className="term-number">04</div>
                <div className="term-icon">
                  <i className="fas fa-redo"></i>
                </div>
                <div className="term-content">
                  <h3>التعديلات المجانية</h3>
                  <p>يحق للعميل 3 تعديلات مجانية، وأي تعديل إضافي يكون مدفوعاً</p>
                </div>
                <div className="term-badge success">
                  <i className="fas fa-gift"></i>
                  3 مجاناً
                </div>
              </div>

              <div className="term-card">
                <div className="term-number">05</div>
                <div className="term-icon">
                  <i className="fas fa-laptop"></i>
                </div>
                <div className="term-content">
                  <h3>طبيعة الخدمات</h3>
                  <p>جميع خدماتنا رقمية بالكامل</p>
                </div>
                <div className="term-badge info">
                  <i className="fas fa-cloud"></i>
                  رقمي 100%
                </div>
              </div>
            </div>

            <div className="terms-highlight">
              <div className="highlight-icon">
                <i className="fas fa-star"></i>
              </div>
              <div className="highlight-content">
                <h3>التزامنا تجاهك</h3>
                <p>نحن ملتزمون بتقديم أفضل تجربة ممكنة لعملائنا. جميع هذه الشروط موضوعة لضمان سير العمل بسلاسة وتحقيق أفضل النتائج لمشروعك.</p>
              </div>
            </div>
          </div>

          {/* Summary Section */}
          <div className="terms-summary">
            <div className="summary-header">
              <i className="fas fa-clipboard-check"></i>
              <h3>ملخص الشروط</h3>
            </div>
            <div className="summary-grid">
              <div className="summary-item">
                <i className="fas fa-check"></i>
                <span>دفع كامل مسبقاً</span>
              </div>
              <div className="summary-item">
                <i className="fas fa-check"></i>
                <span>3 تعديلات مجانية</span>
              </div>
              <div className="summary-item">
                <i className="fas fa-check"></i>
                <span>تواصل عبر التذاكر فقط</span>
              </div>
              <div className="summary-item">
                <i className="fas fa-check"></i>
                <span>خدمات رقمية 100%</span>
              </div>
              <div className="summary-item">
                <i className="fas fa-check"></i>
                <span>لا استرجاع بعد الدفع</span>
              </div>
              <div className="summary-item">
                <i className="fas fa-check"></i>
                <span>رسوم إضافية للمستعجل</span>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="terms-cta">
            <div className="cta-content">
              <h3>هل لديك أي استفسار؟</h3>
              <p>فريقنا جاهز للإجابة على جميع أسئلتك</p>
              <div className="cta-buttons">
                <a href="https://discord.gg/nexa" target="_blank" className="btn btn-primary">
                  <i className="fab fa-discord"></i>
                  تواصل معنا
                </a>
                <Link href="/" className="btn btn-secondary">
                  <i className="fas fa-home"></i>
                  العودة للرئيسية
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
            <div className="footer-logo">
                <Image src="/logo nexa.png" alt="Nexa Studio Logo" className="logo-img" width={500} height={500} />
                <span>NEXA STUDIO</span>
              </div>
              <p className="footer-description">
                استوديو تصميم احترافي متخصص في تقديم حلول إبداعية ومبتكرة
              </p>
              <div className="social-links">
                <a href="https://www.behance.net/Floxetxx" target="_blank" className="social-link">
                  <i className="fab fa-behance"></i>
                </a>
                <a href="https://discord.gg/nexa" target="_blank" className="social-link">
                  <i className="fab fa-discord"></i>
                </a>
              </div>
            </div>
            <div className="footer-section">
              <h4>روابط سريعة</h4>
              <ul className="footer-links">
                <li><Link href="/">الرئيسية</Link></li>
                <li><Link href="/#services">خدماتنا</Link></li>
                <li><Link href="/#portfolio">أعمالنا</Link></li>
                <li><Link href="/#contact">تواصل معنا</Link></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>الخدمات</h4>
              <ul className="footer-links">
                <li><Link href="/#services">تصميم الهوية البصرية</Link></li>
                <li><Link href="/#services">تصميم واجهات المستخدم</Link></li>
                <li><Link href="/#services">تصميم الجرافيك</Link></li>
                <li><Link href="/#services">الموشن جرافيك</Link></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>معلومات مهمة</h4>
              <ul className="footer-links">
                <li><Link href="/terms">شروط الخدمة</Link></li>
                <li><Link href="/terms#financial">السياسة المالية</Link></li>
                <li><Link href="/terms#modifications">سياسة التعديلات</Link></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 Nexa Studio. جميع الحقوق محفوظة.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
