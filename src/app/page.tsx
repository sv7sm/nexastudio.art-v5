'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useTheme } from './components/ThemeProvider';

export default function Home() {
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

    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (this: HTMLAnchorElement, e: Event) {
        const href = this.getAttribute('href');

        // Only prevent default for hash links on the same page
        if (href && href !== '#' && document.querySelector(href)) {
          e.preventDefault();
          const target = document.querySelector(href);

          if (target) {
            const offsetTop = (target as HTMLElement).offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
              top: offsetTop,
              behavior: 'smooth'
            });
          }
        }
      });
    });

    // Active navigation link on scroll
    const sections = document.querySelectorAll('section[id]');
    const navLinksAll = document.querySelectorAll('.nav-link');

    function updateActiveNavLink() {
      const scrollY = window.pageYOffset;

      sections.forEach(section => {
        const sectionHeight = (section as HTMLElement).offsetHeight;
        const sectionTop = (section as HTMLElement).offsetTop - 100;
        const sectionId = section.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          navLinksAll.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${sectionId}`) {
              link.classList.add('active');
            }
          });
        }
      });
    }

    window.addEventListener('scroll', updateActiveNavLink);

    // Navbar background on scroll
    const navbar = document.querySelector('.navbar') as HTMLElement | null;

    window.addEventListener('scroll', () => {
      if (navbar) {
        if (window.scrollY > 50) {
          navbar.style.boxShadow = 'var(--shadow-md)';
          navbar.style.background = 'var(--bg-primary)';
        } else {
          navbar.style.boxShadow = 'none';
          navbar.style.background = 'var(--bg-primary)';
        }
      }
    });

    // Scroll animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
        }
      });
    }, observerOptions);

    // Observe all elements with animate-on-scroll class
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
      observer.observe(el);
    });

    // Add animation classes to cards on page load
    const cards = document.querySelectorAll('.service-card, .feature-card, .contact-card, .term-card');
    cards.forEach((card, index) => {
      (card as HTMLElement).style.animationDelay = `${index * 0.1}s`;
    });

    // Counter animation for stats
    function animateCounter(element: HTMLElement, target: number, duration = 2000) {
      let start = 0;
      const increment = target / (duration / 16); // 60 FPS

      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          element.textContent = target + '+';
          clearInterval(timer);
        } else {
          element.textContent = Math.floor(start) + '+';
        }
      }, 16);
    }

    // Animate counters when they come into view
    const statObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const counter = entry.target.querySelector('h3');
          if (counter) {
            const target = parseInt(counter.textContent || '0');
            animateCounter(counter as HTMLElement, target);
            statObserver.unobserve(entry.target);
          }
        }
      });
    }, { threshold: 0.5 });

    document.querySelectorAll('.stat-item').forEach(stat => {
      statObserver.observe(stat);
    });

    // Scroll to top button
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollToTopBtn.className = 'scroll-to-top';
    scrollToTopBtn.style.cssText = `
      position: fixed;
      bottom: 30px;
      right: 30px;
      width: 50px;
      height: 50px;
      border-radius: 50%;
      background: var(--primary-color);
      color: white;
      border: none;
      cursor: pointer;
      display: none;
      align-items: center;
      justify-content: center;
      font-size: 20px;
      box-shadow: var(--shadow-lg);
      z-index: 999;
      transition: var(--transition);
    `;

    document.body.appendChild(scrollToTopBtn);

    window.addEventListener('scroll', () => {
      if (window.pageYOffset > 300) {
        scrollToTopBtn.style.display = 'flex';
      } else {
        scrollToTopBtn.style.display = 'none';
      }
    });

    scrollToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });

    scrollToTopBtn.addEventListener('mouseenter', () => {
      scrollToTopBtn.style.transform = 'translateY(-5px) scale(1.1)';
    });

    scrollToTopBtn.addEventListener('mouseleave', () => {
      scrollToTopBtn.style.transform = 'translateY(0) scale(1)';
    });

    // Add hover effects to cards
    const allCards = document.querySelectorAll('.service-card, .feature-card, .contact-card, .term-card');

    allCards.forEach(card => {
      card.addEventListener('mouseenter', function(this: HTMLElement) {
        this.style.transform = 'translateY(-8px)';
      });

      card.addEventListener('mouseleave', function(this: HTMLElement) {
        this.style.transform = 'translateY(0)';
      });
    });

    // Parallax effect for hero section
    const hero = document.querySelector('.hero');
    if (hero) {
      window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroContent = document.querySelector('.hero-content');
        if (heroContent) {
          (heroContent as HTMLElement).style.transform = `translateY(${scrolled * 0.3}px)`;
          (heroContent as HTMLElement).style.opacity = (1 - (scrolled / 600)).toString();
        }
      });
    }

    // Loading animation
    document.body.style.opacity = '0';
    setTimeout(() => {
      document.body.style.transition = 'opacity 0.5s ease-in';
      document.body.style.opacity = '1';
    }, 100);

    // Console welcome message
    console.log('%c🎨 Nexa Studio', 'font-size: 24px; font-weight: bold; color: #ff820a;');
    console.log('%cاستوديو التصميم الاحترافي', 'font-size: 16px; color: #666;');
    console.log('%cWebsite developed with ❤️', 'font-size: 12px; color: #999;');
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
              <Link href="#home" className="nav-link active">الرئيسية</Link>
              <Link href="#services" className="nav-link">خدماتنا</Link>
              <Link href="#portfolio" className="nav-link">أعمالنا</Link>
              <Link href="#contact" className="nav-link">تواصل معنا</Link>
              <Link href="/terms" className="nav-link">شروط الخدمة</Link>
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

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-background">
          <div className="hero-shape shape-1"></div>
          <div className="hero-shape shape-2"></div>
          <div className="hero-shape shape-3"></div>
        </div>
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">
              <i className="fas fa-star"></i>
              <span>استوديو التصميم الاحترافي</span>
            </div>
            <h1 className="hero-title">
              نحول أفكارك إلى
              <span className="gradient-text" > تصاميم استثنائية</span>
            </h1>
            <p className="hero-description">
              نقدم حلول تصميم احترافية ومبتكرة تلبي احتياجاتك وتتجاوز توقعاتك.
              فريق محترف من المصممين المبدعين في خدمتك.
            </p>
            <div className="hero-buttons">
              <a href="#contact" className="btn btn-primary">
                <i className="fas fa-rocket"></i>
                ابدأ مشروعك الآن
              </a>
              <a href="#portfolio" className="btn btn-secondary">
                <i className="fas fa-images"></i>
                استعرض أعمالنا
              </a>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <i className="fas fa-users"></i>
                <div className="stat-content">
                  <h3>150+</h3>
                  <p>عميل راضٍ</p>
                </div>
              </div>
              <div className="stat-item">
                <i className="fas fa-project-diagram"></i>
                <div className="stat-content">
                  <h3>300+</h3>
                  <p>مشروع مكتمل</p>
                </div>
              </div>
              <div className="stat-item">
                <i className="fas fa-award"></i>
                <div className="stat-content">
                  <h3>5+</h3>
                  <p>جائزة وتقدير</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">
              <i className="fas fa-briefcase"></i>
              خدماتنا
            </span>
            <h2 className="section-title">ما نقدمه لك</h2>
            <p className="section-description">
              مجموعة شاملة من خدمات التصميم الاحترافية لتلبية جميع احتياجاتك
            </p>
          </div>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-palette"></i>
              </div>
              <h3>تصميم الهوية البصرية</h3>
              <p>نصمم هوية بصرية متكاملة تعكس قيم علامتك التجارية وتميزك عن المنافسين</p>
              <ul className="service-features">
                <li><i className="fas fa-check"></i> تصميم الشعار</li>
                <li><i className="fas fa-check"></i> دليل الهوية</li>
                <li><i className="fas fa-check"></i> بطاقات العمل</li>
              </ul>
            </div>
            <div className="service-card featured">
              <div className="featured-badge">الأكثر طلباً</div>
              <div className="service-icon">
                <i className="fab fa-discord"></i>
              </div>
              <h3>تصاميم دسكورد</h3>
              <p>تصميم سيرفرات دسكورد احترافية بتصاميم مميزة وأيقونات فريدة تعكس هوية مجتمعك</p>
              <ul className="service-features">
                <li><i className="fas fa-check"></i> تصميم البنرات </li>
                <li><i className="fas fa-check"></i>  تصميم الوقوهات </li>
                <li><i className="fas fa-check"></i> إيموجيات مخصصة</li>
              </ul>
            </div>
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-photo-video"></i>
              </div>
              <h3>تصميم الجرافيك</h3>
              <p>تصاميم جرافيكية إبداعية لجميع احتياجاتك التسويقية والإعلانية</p>
              <ul className="service-features">
                <li><i className="fas fa-check"></i> منشورات السوشيال ميديا</li>
                <li><i className="fas fa-check"></i> البروشورات والفلايرات</li>
                <li><i className="fas fa-check"></i> البنرات الإعلانية</li>
              </ul>
            </div>
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-video"></i>
              </div>
              <h3>الموشن جرافيك</h3>
              <p>فيديوهات موشن جرافيك احترافية تجذب الانتباه وتوصل رسالتك بفعالية</p>
              <ul className="service-features">
                <li><i className="fas fa-check"></i> فيديوهات ترويجية</li>
                <li><i className="fas fa-check"></i> فيديوهات توضيحية</li>
                <li><i className="fas fa-check"></i> انيميشن 2D/3D</li>
              </ul>
            </div>
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-shopping-cart"></i>
              </div>
              <h3>تصميم المتاجر الإلكترونية</h3>
              <p>متاجر إلكترونية احترافية بتصميم جذاب وتجربة مستخدم سلسة</p>
              <ul className="service-features">
                <li><i className="fas fa-check"></i> تصميم متجاوب</li>
                <li><i className="fas fa-check"></i> سهولة الاستخدام</li>
                <li><i className="fas fa-check"></i> تكامل مع بوابات الدفع</li>
              </ul>
            </div>
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-print"></i>
              </div>
              <h3>التصميم الطباعي</h3>
              <p>تصاميم طباعية عالية الجودة جاهزة للطباعة بأفضل المواصفات</p>
              <ul className="service-features">
                <li><i className="fas fa-check"></i> الكتيبات والمجلات</li>
                <li><i className="fas fa-check"></i> التغليف والعبوات</li>
                <li><i className="fas fa-check"></i> اللوحات الإعلانية</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="portfolio">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">
              <i className="fas fa-images"></i>
              معرض الأعمال
            </span>
            <h2 className="section-title">أعمالنا المميزة</h2>
            <p className="section-description">
              نفخر بتقديم أفضل التصاميم لعملائنا الكرام
            </p>
          </div>
          <div className="portfolio-link-card">
            <div className="portfolio-link-content">
              <div className="portfolio-link-icon">
                <i className="fab fa-behance"></i>
              </div>
              <div className="portfolio-link-text">
                <h3>استعرض معرض أعمالنا الكامل</h3>
                <p>شاهد مئات المشاريع المكتملة بنجاح على منصة Behance</p>
              </div>
              <a href="https://www.behance.net/Floxetxx" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <i className="fab fa-behance"></i>
                زيارة Behance
                <i className="fas fa-arrow-left"></i>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose-us">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">
              <i className="fas fa-star"></i>
              لماذا نحن
            </span>
            <h2 className="section-title">لماذا تختار Nexa Studio؟</h2>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-bolt"></i>
              </div>
              <h3>سرعة في التنفيذ</h3>
              <p>نلتزم بالمواعيد المحددة ونسلم مشاريعك في الوقت المناسب</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-gem"></i>
              </div>
              <h3>جودة عالية</h3>
              <p>نستخدم أحدث الأدوات والتقنيات لضمان أفضل النتائج</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-headset"></i>
              </div>
              <h3>دعم مستمر</h3>
              <p>فريق الدعم متاح دائماً للإجابة على استفساراتك</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-shield-alt"></i>
              </div>
              <h3>ضمان الجودة</h3>
              <p>نضمن رضاك التام عن العمل المقدم</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">
              <i className="fas fa-envelope"></i>
              تواصل معنا
            </span>
            <h2 className="section-title">ابدأ مشروعك الآن</h2>
            <p className="section-description">
              نحن هنا لمساعدتك في تحقيق رؤيتك
            </p>
          </div>
          <div className="contact-content">
            <div className="contact-info">
              <div className="contact-card">
                <div className="contact-icon">
                  <i className="fab fa-discord"></i>
                </div>
                <h3>انضم إلى Discord</h3>
                <p>تواصل معنا مباشرة عبر سيرفر Discord الخاص بنا</p>
                <a href="https://discord.gg/nexa" target="_blank" rel="noopener noreferrer" className="contact-link">
                  discord.gg/nexa
                  <i className="fas fa-arrow-left"></i>
                </a>
              </div>
              <div className="contact-card">
                <div className="contact-icon">
                  <i className="fas fa-ticket-alt"></i>
                </div>
                <h3>نظام التذاكر</h3>
                <p>جميع المعاملات تتم حصرياً عبر نظام التذاكر في المتجر</p>
                <div className="contact-note">
                  <i className="fas fa-info-circle"></i>
                  <span>التواصل الرسمي فقط داخل المتجر</span>
                </div>
              </div>
              <div className="contact-card">
                <div className="contact-icon">
                  <i className="fas fa-file-contract"></i>
                </div>
                <h3>شروط الخدمة</h3>
                <p>اطلع على سياساتنا المالية وشروط التعديلات</p>
                <Link href="/terms" className="contact-link">
                  عرض الشروط
                  <i className="fas fa-arrow-left"></i>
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
                <a href="https://www.behance.net/Floxetxx" target="_blank" rel="noopener noreferrer" className="social-link">
                  <i className="fab fa-behance"></i>
                </a>
                <a href="https://discord.gg/nexa" target="_blank" rel="noopener noreferrer" className="social-link">
                  <i className="fab fa-discord"></i>
                </a>
              </div>
            </div>
            <div className="footer-section">
              <h4>روابط سريعة</h4>
              <ul className="footer-links">
                <li><Link href="#home">الرئيسية</Link></li>
                <li><Link href="#services">خدماتنا</Link></li>
                <li><Link href="#portfolio">أعمالنا</Link></li>
                <li><Link href="#contact">تواصل معنا</Link></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>الخدمات</h4>
              <ul className="footer-links">
                <li><Link href="#services">تصميم الهوية البصرية</Link></li>
                <li><Link href="#services">تصميم واجهات المستخدم</Link></li>
                <li><Link href="#services">تصميم الجرافيك</Link></li>
                <li><Link href="#services">الموشن جرافيك</Link></li>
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
