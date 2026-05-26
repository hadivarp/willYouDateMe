'use client';

import { useMemo, useState } from 'react';

const copy = {
  en: {
    dir: 'ltr',
    question: 'Will you go on a date with me?',
    yes: 'Yes',
    no: 'No',
    surpriseTitle: 'Wait, you actually said yes?',
    surpriseNote: 'I was already preparing myself for a no',
    surpriseButton: 'okay, next',
    dateTitle: 'So... when are you free?',
    pickDay: 'Pick a Day',
    whatTime: 'What Time?',
    selectTime: 'Select a time...',
    setDate: 'set the date!',
    foodTitle: 'What are we feeling?',
    foodButton: 'this one!',
    thanksTitle: (time) =>
      `glad you didn't say no. be ready by ${time}, I'm coming to get you`,
    thanksNote: 'P.S. I made a website. normal behavior, no big deal.',
    restart: 'Start over',
    status: {
      idle: 'Preparing the message...',
      sending: 'Sending the email quietly in the background...',
      sent: 'The email was sent.',
      saved: 'The answer reached the server. Add SMTP settings to send email.',
      failed: 'The answer is shown here, but email sending failed.',
    },
    foods: {
      Pizza: 'Pizza',
      Sushi: 'Sushi',
      Burger: 'Burger',
      Coffee: 'Coffee',
      Pasta: 'Pasta',
      Ramen: 'Ramen',
    },
    times: {
      '4': '4:00 PM',
      '6': '6:00 PM',
      '8': '8:00 PM',
      '10': '10:00 PM',
    },
  },
  fa: {
    dir: 'rtl',
    question: 'باهام میای دیت؟',
    yes: 'آره',
    no: 'نه',
    surpriseTitle: 'صبر کن... یعنی آره؟',
    surpriseNote: 'من خودمو آماده کرده بودم بگی نه',
    surpriseButton: 'باشه، بریم بعدی',
    dateTitle: 'کی وقت داری؟',
    pickDay: 'روز رو انتخاب کن',
    whatTime: 'چه ساعتی؟',
    selectTime: 'یک ساعت انتخاب کن...',
    setDate: 'قرار رو ثبت کن!',
    foodTitle: 'چی بخوریم؟',
    foodButton: 'همین خوبه!',
    thanksTitle: (time) => `خوشحالم نگفتی نه. ساعت ${time} آماده باش، میام دنبالت`,
    thanksNote: 'پی‌نوشت: آره، براش سایت ساختم. خیلی هم جدیه.',
    restart: 'از اول',
    status: {
      idle: 'در حال آماده کردن پیام...',
      sending: 'دارم ایمیل رو آروم در پس‌زمینه می‌فرستم...',
      sent: 'ایمیل ارسال شد.',
      saved: 'جواب به سرور رسید. برای ارسال ایمیل تنظیمات SMTP را اضافه کن.',
      failed: 'جواب اینجا ثبت شد، ولی ارسال ایمیل ناموفق بود.',
    },
    foods: {
      Pizza: 'پیتزا',
      Sushi: 'سوشی',
      Burger: 'برگر',
      Coffee: 'قهوه',
      Pasta: 'پاستا',
      Ramen: 'رامن',
    },
    times: {
      '4': '۴',
      '6': '۶',
      '8': '۸',
      '10': '۱۰',
    },
  },
};

const timeOptions = [
  { value: '4', en: '4:00 PM', fa: '۴' },
  { value: '6', en: '6:00 PM', fa: '۶' },
  { value: '8', en: '8:00 PM', fa: '۸' },
  { value: '10', en: '10:00 PM', fa: '۱۰' },
];

const foodOptions = [
  { label: 'Pizza', emoji: '🍕' },
  { label: 'Sushi', emoji: '🍣' },
  { label: 'Burger', emoji: '🍔' },
  { label: 'Coffee', emoji: '☕' },
  { label: 'Pasta', emoji: '🍝' },
  { label: 'Ramen', emoji: '🍜' },
];

const petals = [
  '✿',
  '♡',
  '❀',
  '✿',
  '♡',
  '❁',
  '✿',
  '♡',
  '❀',
  '✿',
  '♡',
  '❁',
  '✿',
  '♡',
  '❀',
  '✿',
];

function tomorrowInfo() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const iso = tomorrow.toISOString().slice(0, 10);
  const label = tomorrow.toLocaleDateString(undefined, {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
  return { iso, label };
}

function randomPosition() {
  return {
    x: `${-130 + Math.random() * 260}px`,
    y: `${-30 + Math.random() * 150}px`,
  };
}

export function InviteApp({ language = 'en' }) {
  const [step, setStep] = useState('question');
  const [noPosition, setNoPosition] = useState({ x: '80px', y: '82px' });
  const [interestBurst, setInterestBurst] = useState(false);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [food, setFood] = useState('');
  const [sendState, setSendState] = useState('idle');
  const dateInfo = useMemo(() => tomorrowInfo(), []);
  const t = copy[language];
  const selectedTimeLabel = time ? t.times[time] : '';

  function moveNoButton() {
    setNoPosition(randomPosition());
  }

  function sayYes() {
    setInterestBurst(true);
    window.setTimeout(() => setStep('surprise'), 700);
  }

  function confirmSurprise() {
    setDate(dateInfo.iso);
    setStep('date');
  }

  function submitDate(event) {
    event.preventDefault();
    if (!date || !time) return;
    setStep('food');
  }

  async function submitFood(value) {
    setFood(value);
    setStep('thanks');
    setSendState('sending');

    try {
      const response = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          date,
          time: selectedTimeLabel,
          food: t.foods[value],
          language,
        }),
      });
      const result = await response.json();
      setSendState(response.ok && result.emailed ? 'sent' : 'saved');
    } catch {
      setSendState('failed');
    }
  }

  return (
    <main className="page-shell" dir={t.dir} lang={language}>
      <div className="petal-field" aria-hidden="true">
        {petals.map((petal, index) => (
          <span key={`${petal}-${index}`}>{petal}</span>
        ))}
      </div>
      <section className="invite-card" aria-live="polite">
        {step === 'question' && (
          <div className="question-stage">
            <div className={interestBurst ? 'hero-kitty pop' : 'hero-kitty'}>
              <img className="kitty-art" src="/kitty-date.svg" alt="" />
            </div>
            <h1 className="cute-title">{t.question}</h1>
            <div className="button-row">
              <button className="yes-button" onClick={sayYes} type="button">
                {t.yes}
              </button>
            </div>
            {interestBurst && (
              <div className="emoji-burst" aria-hidden="true">
                😍 🥰 💖 ✨
              </div>
            )}
            <button
              className="no-button"
              style={{
                '--no-x': noPosition.x,
                '--no-y': noPosition.y,
              }}
              onMouseEnter={moveNoButton}
              onFocus={moveNoButton}
              onPointerDown={moveNoButton}
              onClick={moveNoButton}
              type="button"
            >
              {t.no}
            </button>
          </div>
        )}

        {step === 'surprise' && (
          <div className="message-stage">
            <div className="reaction-badge" aria-hidden="true">😭</div>
            <h1 className="loud-title">{t.surpriseTitle}</h1>
            <p className="tiny-note">{t.surpriseNote} 😅</p>
            <button className="wide-button" onClick={confirmSurprise} type="button">
              {t.surpriseButton} →
            </button>
          </div>
        )}

        {step === 'date' && (
          <form className="form-stage" onSubmit={submitDate}>
            <div className="mini-icons" aria-hidden="true">
              🗓️ 🐾 ♡
            </div>
            <h1 className="cute-title">{t.dateTitle}</h1>
            <label>
              <span>{t.pickDay} ♡</span>
              <input
                min={dateInfo.iso}
                onChange={(event) => setDate(event.target.value)}
                required
                type="date"
                value={date}
              />
            </label>
            <label>
              <span>{t.whatTime} ♡</span>
              <select
                onChange={(event) => setTime(event.target.value)}
                required
                value={time}
              >
                <option value="">{t.selectTime}</option>
                {timeOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option[language]}
                  </option>
                ))}
              </select>
            </label>
            <button className="wide-button" disabled={!date || !time} type="submit">
              {t.setDate} ❤
            </button>
          </form>
        )}

        {step === 'food' && (
          <div className="food-stage">
            <h1 className="cute-title">{t.foodTitle} ☕✨</h1>
            <div className="food-grid">
              {foodOptions.map((option) => (
                <button
                  key={option.label}
                  className={food === option.label ? 'food-card selected' : 'food-card'}
                  onClick={() => submitFood(option.label)}
                  type="button"
                >
                  <span aria-hidden="true">{option.emoji}</span>
                  {t.foods[option.label]}
                </button>
              ))}
            </div>
            <button className="wide-button muted" disabled type="button">
              {t.foodButton} →
            </button>
          </div>
        )}

        {step === 'thanks' && (
          <div className="message-stage">
            <div className="reaction-badge" aria-hidden="true">🚗</div>
            <h1 className="cute-title">{t.thanksTitle(selectedTimeLabel)}</h1>
            <p className="tiny-note">
              {t.thanksNote}
            </p>
            <StatusText sendState={sendState} statusCopy={t.status} />
            <button
              className="wide-button secondary"
              onClick={() => {
                setStep('question');
                setInterestBurst(false);
                setDate('');
                setTime('');
                setFood('');
                setSendState('idle');
                setNoPosition({ x: '80px', y: '82px' });
              }}
              type="button"
            >
              {t.restart}
            </button>
          </div>
        )}
      </section>
    </main>
  );
}

export default function Home() {
  return <InviteApp language="en" />;
}

function StatusText({ sendState, statusCopy }) {
  const text = statusCopy[sendState];

  return <p className={`status ${sendState}`}>{text}</p>;
}
