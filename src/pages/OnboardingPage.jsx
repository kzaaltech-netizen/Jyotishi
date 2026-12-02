import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  ArrowRight,
  Loader2
} from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { useTokens } from '../context/TokenContext.jsx';
import { autocompleteCities } from '../lib/geocoding.js';
import TopBar from '../components/layout/TopBar.jsx';
import BirthClock from '../components/ui/BirthClock.jsx';
import { springTransition, gentleSpring, buttonPress } from '../lib/motion.js';
import './OnboardingPage.css';

export default function OnboardingPage() {
  const { generateNewChart, setCurrentPage, navigateWithCurtain, isGenerating, generateError } = useApp();
  const { deduct } = useTokens();

  const [form, setForm] = useState({
    fullName: '',
    dob: '',
    birthTime: '',
    birthplace: '',
  });

  const [cityResults, setCityResults] = useState([]);
  const [selectedCity, setSelectedCity] = useState(null);
  const [citySearching, setCitySearching] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [localError, setLocalError] = useState('');
  const [step, setStep] = useState('details'); // details | generating | intro
  const [generatedResult, setGeneratedResult] = useState(null);
  const debounceRef = useRef(null);

  const setField = (key, val) => {
    setForm((prev) => ({ ...prev, [key]: val }));
    // Clear field-specific error upon typing
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleCityChange = (val) => {
    setField('birthplace', val);
    setSelectedCity(null);
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      if (val.length < 2) {
        setCityResults([]);
        return;
      }
      setCitySearching(true);
      const results = await autocompleteCities(val);
      setCityResults(results);
      setCitySearching(false);
    }, 450);
  };

  const selectCity = (c) => {
    setSelectedCity(c);
    setField('birthplace', c.label.split(',')[0]);
    setCityResults([]);
  };

  const validate = () => {
    const errs = {};
    if (!form.fullName.trim()) errs.fullName = 'Please enter your full name.';
    if (!form.dob) errs.dob = 'Please select your date of birth.';
    if (!form.birthTime) errs.birthTime = 'Please enter your exact birth time.';
    if (!form.birthplace.trim()) errs.birthplace = 'Please select your birth location.';
    return errs;
  };

  const isFormComplete = Boolean(
    form.fullName.trim() && form.dob && form.birthTime && form.birthplace.trim()
  );

  const handleGenerate = async () => {
    if (isGenerating) return; // Prevent duplicate submissions

    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs);
      setLocalError(Object.values(errs)[0]);
      return;
    }

    setFieldErrors({});
    setLocalError('');
    setStep('generating');

    try {
      deduct('generate_chart', 'Generate natal chart');
      const profile = {
        fullName: form.fullName.trim(),
        dob: form.dob,
        birthTime: form.birthTime,
        birthplace: form.birthplace.trim(),
        lat: selectedCity?.lat,
        lon: selectedCity?.lon,
      };
      const res = await generateNewChart(profile);
      setGeneratedResult(res);
      setStep('intro');
    } catch (e) {
      setStep('details');
      setLocalError(e.message || 'Chart calculation failed. Please check birth coordinates.');
    }
  };

  return (
    <div className="onboarding-page-wrapper">
      <TopBar />

      <main className="onboarding-main">
        <AnimatePresence mode="wait">
          {step === 'details' && (
            <motion.div
              key="details"
              className="onboarding-clock-stage"
              initial={{ opacity: 0, scale: 0.98, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -10 }}
              transition={springTransition}
            >
              {/* Stage Header */}
              <div className="onboarding-stage-header">
                <div className="shastric-kicker-badge">
                  <span className="kicker-om">ॐ</span>
                  <span className="font-label-xs tracking-widest uppercase font-bold text-primary">
                    होरा समय चक्रम् · SACRED TIMEPIECE
                  </span>
                </div>

                <h1 className="onboarding-hero-title font-headline-xl text-on-surface mt-2">
                  Every chart begins with a moment.
                </h1>

                <p className="onboarding-hero-subtitle font-editorial-italic text-on-surface-variant mt-1.5">
                  Set the astronomical instrument to your exact moment of birth to discover your Janam Kundli.
                </p>
              </div>

              {/* General or Calculation Error Banner */}
              {(localError || generateError) && (
                <div className="onboarding-error-banner font-body-sm flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-error shrink-0" />
                  <span>{localError || generateError}</span>
                </div>
              )}

              {/* The Single Master Interactive Birth Clock */}
              <BirthClock
                form={form}
                onChange={setField}
                selectedCity={selectedCity}
                cityResults={cityResults}
                citySearching={citySearching}
                onCitySearch={handleCityChange}
                onSelectCity={selectCity}
                fieldErrors={fieldErrors}
                onSubmit={handleGenerate}
                isGenerating={isGenerating}
                isComplete={isFormComplete}
              />

              {/* Classical Shastric Footnote */}
              <div className="onboarding-stage-footnote font-label-xs text-on-surface-variant">
                <span>Authentic Sidereal Ephemeris</span>
                <span className="dot-divider">·</span>
                <span>Lahiri Ayanamsha</span>
                <span className="dot-divider">·</span>
                <span>Sub-arcminute Mathematical Precision</span>
              </div>
            </motion.div>
          )}

          {step === 'generating' && (
            <motion.div
              key="generating"
              className="generating-card text-center"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={gentleSpring}
            >
              <div className="mantra-circle floating">
                <Loader2 className="w-8 h-8 text-primary animate-spin" />
              </div>
              <h2 className="font-headline-lg text-primary mt-space-sm">Aligning Your Janam Kundli…</h2>
              <p className="font-editorial-italic text-on-surface-variant mt-space-2xs">
                Computing planetary celestial spheres from your exact birth horologe…
              </p>
              <div className="gen-steps-list mt-space-lg">
                {[
                  'Resolving geographic coordinates & atmospheric refraction',
                  'Calculating sidereal planetary longitudes under Lahiri Ayanamsha',
                  'Structuring 12 classical Bhavas and Janma Nakshatra Pada',
                  'Calibrating 120-year Vimshottari Dasha sequence'
                ].map((s) => (
                  <div key={s} className="gen-step-item">
                    <span className="gen-dot"></span>
                    <span className="font-body-sm text-on-surface">{s}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {step === 'intro' && (
            <motion.div
              key="intro"
              className="intro-card text-center"
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={springTransition}
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-100 mb-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-700" />
              </div>
              <span className="font-label-sm text-secondary uppercase tracking-widest font-semibold block">
                ॥ कुण्डली सम्पूर्णम् · CHART READY ॥
              </span>
              <h2 className="font-headline-lg text-on-surface mt-space-2xs">
                Namaste, {form.fullName.split(' ')[0]}
              </h2>
              <p className="font-editorial-italic text-on-surface-variant mt-space-xs max-w-md mx-auto">
                Your Janam Kundli has been calculated from your exact birth coordinates.
              </p>

              <div className="intro-editorial-coords mt-space-md">
                <div className="coord-item">
                  <span className="font-label-sm text-on-surface-variant">Lagna (लग्न)</span>
                  <span className="font-headline-sm text-primary font-bold">
                    {generatedResult?.chart?.lagna?.sign || 'Calculated'}
                  </span>
                </div>
                <div className="coord-divider">·</div>
                <div className="coord-item">
                  <span className="font-label-sm text-on-surface-variant">Chandra (चन्द्र)</span>
                  <span className="font-headline-sm text-secondary font-bold">
                    {generatedResult?.chart?.planets?.find((p) => p.name === 'Moon')?.sign || 'Calculated'}
                  </span>
                </div>
                <div className="coord-divider">·</div>
                <div className="coord-item">
                  <span className="font-label-sm text-on-surface-variant">Nakshatra (नक्षत्र)</span>
                  <span className="font-headline-sm text-on-surface font-bold">
                    {generatedResult?.chart?.nakshatra?.name || 'Calculated'}
                  </span>
                </div>
              </div>

              <motion.button
                className="btn-submit font-title-md mt-space-xl"
                onClick={() => navigateWithCurtain('dashboard')}
                {...buttonPress}
              >
                <span>Open Janam Kundli</span>
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
