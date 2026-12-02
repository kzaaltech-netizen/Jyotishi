import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, User, ArrowRight, Loader2 } from 'lucide-react';
import { buttonPress } from '../../lib/motion.js';
import './BirthClock.css';

const TICKS = Array.from({ length: 12 }, (_, i) => i);

function FieldError({ message }) {
  return message ? <p className="bc-field-error font-body-sm">{message}</p> : null;
}

export default function BirthClock({
  form,
  onChange,
  cityResults,
  citySearching,
  onCitySearch,
  onSelectCity,
  fieldErrors = {},
  onSubmit,
  isGenerating,
  isComplete,
}) {
  // Hand angles follow the entered birth time (HH:MM).
  const { hourDeg, minuteDeg } = useMemo(() => {
    const [h, m] = (form.birthTime || '').split(':').map(Number);
    if (Number.isNaN(h) || Number.isNaN(m)) return { hourDeg: 0, minuteDeg: 0 };
    return { hourDeg: ((h % 12) + m / 60) * 30, minuteDeg: m * 6 };
  }, [form.birthTime]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form className="bc-card" onSubmit={handleSubmit} noValidate>
      <svg className="bc-dial" viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="46" className="bc-dial-ring" />
        <circle cx="50" cy="50" r="40" className="bc-dial-inner" />
        {TICKS.map((i) => (
          <line
            key={i}
            x1="50" y1="11" x2="50" y2={i % 3 === 0 ? 17 : 14}
            className="bc-dial-tick"
            transform={`rotate(${i * 30} 50 50)`}
          />
        ))}
        <line
          x1="50" y1="50" x2="50" y2="28"
          className="bc-hand bc-hand-hour"
          style={{ transform: `rotate(${hourDeg}deg)`, transformOrigin: '50px 50px' }}
        />
        <line
          x1="50" y1="50" x2="50" y2="19"
          className="bc-hand bc-hand-minute"
          style={{ transform: `rotate(${minuteDeg}deg)`, transformOrigin: '50px 50px' }}
        />
        <circle cx="50" cy="50" r="2.5" className="bc-dial-hub" />
      </svg>

      <div className="bc-fields">
        <div className="form-group">
          <label className="form-label font-label-sm" htmlFor="bc-name">Full Name (नाम)</label>
          <div className="input-frame">
            <User className="input-icon w-4 h-4 text-on-surface-variant" />
            <input
              id="bc-name"
              className="form-input"
              type="text"
              value={form.fullName}
              onChange={(e) => onChange('fullName', e.target.value)}
              placeholder="e.g. Tushar Sharma"
              autoComplete="name"
            />
          </div>
          <FieldError message={fieldErrors.fullName} />
        </div>

        <div className="bc-grid-2">
          <div className="form-group">
            <label className="form-label font-label-sm" htmlFor="bc-dob">Date of Birth (जन्म तिथि)</label>
            <div className="input-frame">
              <Calendar className="input-icon w-4 h-4 text-on-surface-variant" />
              <input
                id="bc-dob"
                className="form-input"
                type="date"
                value={form.dob}
                onChange={(e) => onChange('dob', e.target.value)}
                max={new Date().toISOString().split('T')[0]}
              />
            </div>
            <FieldError message={fieldErrors.dob} />
          </div>

          <div className="form-group">
            <label className="form-label font-label-sm" htmlFor="bc-tob">Time of Birth (जन्म समय)</label>
            <div className="input-frame">
              <Clock className="input-icon w-4 h-4 text-on-surface-variant" />
              <input
                id="bc-tob"
                className="form-input"
                type="time"
                value={form.birthTime}
                onChange={(e) => onChange('birthTime', e.target.value)}
              />
            </div>
            <FieldError message={fieldErrors.birthTime} />
          </div>
        </div>

        <div className="form-group bc-place">
          <label className="form-label font-label-sm" htmlFor="bc-place">Place of Birth (जन्म स्थान)</label>
          <div className="input-frame">
            <MapPin className="input-icon w-4 h-4 text-on-surface-variant" />
            <input
              id="bc-place"
              className="form-input"
              type="text"
              value={form.birthplace}
              onChange={(e) => onCitySearch(e.target.value)}
              placeholder="e.g. New Delhi, India"
              autoComplete="off"
            />
            {citySearching && <Loader2 className="input-icon w-4 h-4 text-primary animate-spin" />}
          </div>
          <FieldError message={fieldErrors.birthplace} />

          {cityResults.length > 0 && (
            <div className="bc-city-dropdown">
              {cityResults.map((c) => (
                <button
                  type="button"
                  key={c.displayName || c.label}
                  className="bc-city-option"
                  onClick={() => onSelectCity(c)}
                >
                  <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span>{c.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <motion.button
          type="submit"
          className="btn-submit font-title-md"
          disabled={isGenerating || !isComplete}
          {...buttonPress}
        >
          <span>Calculate Janam Kundli</span>
          <ArrowRight className="w-4 h-4 ml-1.5" />
        </motion.button>
      </div>
    </form>
  );
}
