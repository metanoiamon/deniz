
import { useState } from "react";
import "./Contact.css";

const PHONES = ["04142429900", "04142429310"];
const ADDRESS =
  "شبستر، خیابان طالقانی، بالاتر از کتابخانه عمومی";

const MAP_QUERY = encodeURIComponent(
  "فست فود دنیز، شبستر، خیابان طالقانی، بالاتر از کتابخانه عمومی"
);

const MAP_URL = `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`;
const MAP_EMBED_URL = `https://maps.google.com/maps?q=${MAP_QUERY}&output=embed`;

function Icon({ name }) {
  const paths = {
    phone: (
      <>
        <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z" />
      </>
    ),
    location: (
      <>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    instagram: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" />
      </>
    ),
    manager: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </>
    ),
    arrow: <path d="M7 17 17 7M7 7h10v10" />,
    send: (
      <>
        <path d="m22 2-7 20-4-9-9-4Z" />
        <path d="M22 2 11 13" />
      </>
    ),
    message: (
      <>
        <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </>
    ),
  };

  return (
    <svg
      className="contact-icon-svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

function Contact() {
  const [formStatus, setFormStatus] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    // فعلاً API ارسال پیام در پروژه متصل نیست.
    // بنابراین هیچ پیام موفقیت یا ارسال غیرواقعی نمایش داده نمی‌شود.
    setFormStatus(
      "اطلاعات فرم بررسی شد؛ اما هنوز سرویس ارسال پیام به بک‌اند متصل نشده است. لطفاً برای ارسال پیام از راه‌های ارتباطی بالا استفاده کنید."
    );
  };

  return (
    <main className="contact-page" id="contact" dir="rtl">
      {/* معرفی صفحه */}
      <section className="contact-hero">
        <div className="contact-container">
          <span className="contact-eyebrow">
            ارتباط با دنیز
          </span>

          <h1>
            خوشحال می‌شیم باهاتون
            <span> در ارتباط باشیم!</span>
          </h1>

          <p>
            برای ثبت سفارش، پرسیدن سؤالات یا ارتباط با مجموعه
            دنیز، از راه‌های زیر با ما در تماس باشید.
          </p>

          <a href="#contact-methods" className="contact-main-btn">
            راه‌های ارتباطی
            <Icon name="arrow" />
          </a>
        </div>
      </section>

      {/* کارت‌های ارتباطی */}
      <section
        className="contact-section contact-methods"
        id="contact-methods"
      >
        <div className="contact-container">
          <div className="contact-section-heading">
            <span>راه‌های ارتباطی</span>
            <h2>چطور با دنیز در تماس باشیم؟</h2>
            <p>
              راه ارتباطی موردنظرتون رو انتخاب کنید.
            </p>
          </div>

          <div className="contact-cards">
            {/* تماس تلفنی */}
            <article className="contact-card">
              <div className="contact-card-icon orange">
                <Icon name="phone" />
              </div>

              <h3>تماس تلفنی</h3>
              <p>برای سفارش یا دریافت اطلاعات با ما تماس بگیرید.</p>

              <div className="contact-phone-list">
                {PHONES.map((phone) => (
                  <a key={phone} href={`tel:${phone}`} dir="ltr">
                    {phone}
                  </a>
                ))}
              </div>

              <a
                href={`tel:${PHONES[0]}`}
                className="contact-card-btn orange-btn"
              >
                تماس با ما
                <Icon name="arrow" />
              </a>
            </article>

            {/* آدرس */}
            <article className="contact-card">
              <div className="contact-card-icon teal">
                <Icon name="location" />
              </div>

              <h3>آدرس مجموعه</h3>
              <p>برای مراجعه حضوری، ما رو در این آدرس پیدا کنید.</p>

              <div className="contact-card-detail">
                {ADDRESS}
              </div>

              <a
                href={MAP_URL}
                target="_blank"
                rel="noreferrer"
                className="contact-card-btn teal-btn"
              >
                مشاهده آدرس
                <Icon name="arrow" />
              </a>
            </article>

            {/* اینستاگرام */}
            <article className="contact-card">
              <div className="contact-card-icon orange">
                <Icon name="instagram" />
              </div>

              <h3>اینستاگرام دنیز</h3>
              <p>
                برای دیدن منو، اطلاع از پیشنهادها و اخبار دنیز
                همراه ما باشید.
              </p>

              <div className="contact-card-detail" dir="ltr">
                @fastfood_deniz
              </div>

              <a
                href="https://instagram.com/fastfood_deniz"
                target="_blank"
                rel="noreferrer"
                className="contact-card-btn orange-btn"
              >
                ورود به اینستاگرام
                <Icon name="arrow" />
              </a>
            </article>

            {/* مدیریت */}
            <article className="contact-card">
              <div className="contact-card-icon teal">
                <Icon name="manager" />
              </div>

              <h3>ارتباط با مدیریت</h3>
              <p>
                برای پیگیری، پیشنهاد یا ارتباط با مدیریت مجموعه
                می‌تونید از طریق اینستاگرام پیام بدید.
              </p>

              <div className="contact-card-detail">
                پاسخ‌گویی از طریق دایرکت
              </div>

              <a
                href="https://ig.me/m/fastfood_deniz"
                target="_blank"
                rel="noreferrer"
                className="contact-card-btn teal-btn"
              >
                پیام به مدیریت
                <Icon name="arrow" />
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* نقشه */}
      <section className="contact-section contact-location">
        <div className="contact-container">
          <div className="contact-section-heading">
            <span>ما را پیدا کنید</span>
            <h2>منتظرتون هستیم!</h2>
            <p>{ADDRESS}</p>
          </div>

          <div className="contact-map-wrapper">
            <iframe
              title="موقعیت فست فود دنیز در شبستر"
              src={MAP_EMBED_URL}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />

            <div className="contact-map-footer">
              <div className="contact-map-address">
                <span className="contact-map-icon">
                  <Icon name="location" />
                </span>

                <div>
                  <strong>فست فود دنیز</strong>
                  <p>{ADDRESS}</p>
                </div>
              </div>

              <a
                href={MAP_URL}
                target="_blank"
                rel="noreferrer"
                className="contact-map-btn"
              >
                مسیریابی
                <Icon name="arrow" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* فرم تماس */}
      <section className="contact-section contact-form-section">
        <div className="contact-container contact-form-layout">
          <div className="contact-form-intro">
            <span>پیام شما برای ما مهمه</span>
            <h2>با ما در ارتباط باشید</h2>
            <p>
              اگر سؤال، پیشنهاد یا درخواستی دارید، فرم روبه‌رو
              رو تکمیل کنید. به‌زودی امکان ارسال مستقیم پیام
              از طریق سایت هم فعال می‌شه.
            </p>

            <div className="contact-form-note">
              <Icon name="message" />
              <span>
                برای ارتباط فوری می‌تونید با شماره‌های تماس
                مجموعه ارتباط بگیرید.
              </span>
            </div>
          </div>

          <form
            className="contact-form"
            onSubmit={handleSubmit}
          >
            <div className="contact-form-row">
              <div className="contact-field">
                <label htmlFor="contact-name">
                  نام و نام خانوادگی
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="نام خود را وارد کنید"
                  autoComplete="name"
                  minLength={3}
                  maxLength={80}
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-phone">
                  شماره تماس
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  placeholder="مثلاً 09123456789"
                  dir="ltr"
                  inputMode="tel"
                  autoComplete="tel"
                  pattern="(09[0-9]{9}|\+989[0-9]{9})"
                  title="شماره موبایل معتبر وارد کنید."
                  required
                />
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-subject">
                موضوع پیام
              </label>
              <select
                id="contact-subject"
                name="subject"
                defaultValue=""
                required
              >
                <option value="" disabled>
                  موضوع پیام را انتخاب کنید
                </option>
                <option value="سفارش">سفارش</option>
                <option value="انتقاد و پیشنهاد">
                  انتقاد و پیشنهاد
                </option>
                <option value="پیگیری سفارش">
                  پیگیری سفارش
                </option>
                <option value="همکاری">همکاری</option>
                <option value="سایر موارد">سایر موارد</option>
              </select>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">
                متن پیام
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows="5"
                minLength={10}
                maxLength={1000}
                placeholder="پیام خود را اینجا بنویسید..."
                required
              />
            </div>

            <button type="submit" className="contact-submit-btn">
              بررسی اطلاعات فرم
              <Icon name="send" />
            </button>

            {formStatus && (
              <p
                className="contact-form-status"
                role="status"
                aria-live="polite"
              >
                {formStatus}
              </p>
            )}
          </form>
        </div>
      </section>
    </main>
  );
}

export default Contact;
