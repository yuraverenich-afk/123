import React, { useMemo, useState } from 'react';
import resourcesData from '../data/resources.json';
import type { Resource } from '../types/resource';
import ResourceCard from './ResourceCard';

interface Answers {
  ageRange: '18-24' | '25-30' | '30+' | 'prefer-not-to-say' | '';
  housing: 'stable' | 'couch-surfing' | 'unhoused' | 'prefer-not-to-say' | '';
  income: 'none' | 'some' | 'steady' | 'prefer-not-to-say' | '';
  school: 'hs-ged' | 'college' | 'not-in-school' | 'prefer-not-to-say' | '';
  hasChildren: 'yes' | 'no' | 'prefer-not-to-say' | '';
}

const initialAnswers: Answers = {
  ageRange: '',
  housing: '',
  income: '',
  school: '',
  hasChildren: '',
};

const EligibilityWizard: React.FC = () => {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<Answers>(initialAnswers);

  const maxStep = 5;

  const handleNext = () => {
    setStep(prev => Math.min(maxStep + 1, prev + 1));
  };

  const handleBack = () => {
    setStep(prev => Math.max(1, prev - 1));
  };

  const updateAnswer = <K extends keyof Answers>(key: K, value: Answers[K]) => {
    setAnswers(prev => ({ ...prev, [key]: value }));
  };

  const ageFilter = (resource: Resource): boolean => {
    const { ageRange } = answers;
    if (!ageRange || ageRange === 'prefer-not-to-say') return true;

    const ageMin = resource.age_min ?? 0;
    const ageMax = resource.age_max ?? 99;

    if (ageRange === '18-24') {
      return ageMin <= 24;
    }
    if (ageRange === '25-30') {
      return ageMax >= 25;
    }
    if (ageRange === '30+') {
      return ageMax >= 30;
    }
    return true;
  };

  const filteredResources = useMemo(() => {
    const all = resourcesData as Resource[];
    return all.filter(resource => {
      if (!ageFilter(resource)) return false;

      if (
        (answers.housing === 'unhoused' || answers.housing === 'couch-surfing') &&
        !(resource.category === 'Housing')
      ) {
        // let housing-focused programs rise to the top; for simplicity we keep all
      }

      return true;
    });
  }, [answers]);

  const showResults = step > maxStep;

  return (
    <section className="mt-2 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-sm text-slate-700">
        You are in control. You can skip questions that feel uncomfortable. Your
        answers stay in this browser and are not sent to a server.
      </p>

      {!showResults && (
        <>
          <div className="mt-4 flex items-center justify-between">
            <p className="text-sm font-medium text-slate-800">
              Step {step} of {maxStep}
            </p>
            <p className="text-xs text-slate-500">You can skip any question.</p>
          </div>

          {step === 1 && (
            <div className="mt-4">
              <h3 className="text-base font-semibold text-slate-900">How old are you?</h3>
              <p className="mt-1 text-sm text-slate-700">
                Many programs are designed for certain age ranges. Your best guess is OK.
              </p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {[
                  { value: '18-24', label: '18–24' },
                  { value: '25-30', label: '25–30' },
                  { value: '30+', label: '31 or older' },
                  { value: 'prefer-not-to-say', label: 'Prefer not to say' },
                ].map(option => {
                  const selected = answers.ageRange === option.value;
                  const base =
                    'focus-ring rounded-lg border px-3 py-2 text-left text-sm ';
                  const classes = selected
                    ? base + 'border-teal-700 bg-teal-50'
                    : base + 'border-slate-300 bg-white hover:bg-slate-50';

                  return (
                    <button
                      key={option.value}
                      type="button"
                      className={classes}
                      onClick={() =>
                        updateAnswer('ageRange', option.value as Answers['ageRange'])
                      }
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="mt-4">
              <h3 className="text-base font-semibold text-slate-900">
                What best describes where you are staying right now?
              </h3>
              <p className="mt-1 text-sm text-slate-700">
                This helps us highlight housing resources. Choose the closest match.
              </p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {[
                  { value: 'stable', label: 'Stable housing (lease, dorm, etc.)' },
                  { value: 'couch-surfing', label: 'Staying with friends or family' },
                  { value: 'unhoused', label: 'Unhoused / in a shelter / in a car' },
                  { value: 'prefer-not-to-say', label: 'Prefer not to say' },
                ].map(option => {
                  const selected = answers.housing === option.value;
                  const base =
                    'focus-ring rounded-lg border px-3 py-2 text-left text-sm ';
                  const classes = selected
                    ? base + 'border-teal-700 bg-teal-50'
                    : base + 'border-slate-300 bg-white hover:bg-slate-50';

                  return (
                    <button
                      key={option.value}
                      type="button"
                      className={classes}
                      onClick={() =>
                        updateAnswer('housing', option.value as Answers['housing'])
                      }
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="mt-4">
              <h3 className="text-base font-semibold text-slate-900">
                How would you describe your current income or work situation?
              </h3>
              <p className="mt-1 text-sm text-slate-700">
                This helps surface job and financial assistance programs.
              </p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {[
                  { value: 'none', label: 'No current income' },
                  { value: 'some', label: 'Some income (gig work, part-time, etc.)' },
                  { value: 'steady', label: 'Steady income (full-time, benefits, etc.)' },
                  { value: 'prefer-not-to-say', label: 'Prefer not to say' },
                ].map(option => {
                  const selected = answers.income === option.value;
                  const base =
                    'focus-ring rounded-lg border px-3 py-2 text-left text-sm ';
                  const classes = selected
                    ? base + 'border-teal-700 bg-teal-50'
                    : base + 'border-slate-300 bg-white hover:bg-slate-50';

                  return (
                    <button
                      key={option.value}
                      type="button"
                      className={classes}
                      onClick={() =>
                        updateAnswer('income', option.value as Answers['income'])
                      }
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="mt-4">
              <h3 className="text-base font-semibold text-slate-900">
                Are you in school or a training program right now?
              </h3>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {[
                  { value: 'hs-ged', label: 'High school / GED program' },
                  { value: 'college', label: 'College or training program' },
                  { value: 'not-in-school', label: 'Not in school right now' },
                  { value: 'prefer-not-to-say', label: 'Prefer not to say' },
                ].map(option => {
                  const selected = answers.school === option.value;
                  const base =
                    'focus-ring rounded-lg border px-3 py-2 text-left text-sm ';
                  const classes = selected
                    ? base + 'border-teal-700 bg-teal-50'
                    : base + 'border-slate-300 bg-white hover:bg-slate-50';

                  return (
                    <button
                      key={option.value}
                      type="button"
                      className={classes}
                      onClick={() =>
                        updateAnswer('school', option.value as Answers['school'])
                      }
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="mt-4">
              <h3 className="text-base font-semibold text-slate-900">
                Do you have children or are you pregnant?
              </h3>
              <p className="mt-1 text-sm text-slate-700">
                Some programs are specifically for young parents.
              </p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {[
                  { value: 'yes', label: 'Yes' },
                  { value: 'no', label: 'No' },
                  { value: 'prefer-not-to-say', label: 'Prefer not to say' },
                ].map(option => {
                  const selected = answers.hasChildren === option.value;
                  const base =
                    'focus-ring rounded-lg border px-3 py-2 text-left text-sm ';
                  const classes = selected
                    ? base + 'border-teal-700 bg-teal-50'
                    : base + 'border-slate-300 bg-white hover:bg-slate-50';

                  return (
                    <button
                      key={option.value}
                      type="button"
                      className={classes}
                      onClick={() =>
                        updateAnswer(
                          'hasChildren',
                          option.value as Answers['hasChildren']
                        )
                      }
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4">
            <button
              type="button"
              onClick={handleBack}
              disabled={step === 1}
              className="focus-ring inline-flex items-center rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 disabled:opacity-50"
            >
              Back
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="focus-ring inline-flex items-center rounded-md bg-teal-600 px-4 py-1.5 text-sm font-semibold text-white hover:bg-teal-700"
            >
              {step === maxStep ? 'See suggested programs' : 'Next'}
            </button>
          </div>
        </>
      )}

      {showResults && (
        <div className="mt-4">
          <h3 className="text-base font-semibold text-slate-900">
            Programs that may be a good fit
          </h3>
          <p className="mt-1 text-sm text-slate-700">
            This is not a final answer about eligibility. It is a starting point you can
            use when you reach out. You can always explore the full directory too.
          </p>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {filteredResources.map(resource => (
              <ResourceCard key={resource.id} resource={resource} />
            ))}
          </div>
          {filteredResources.length === 0 && (
            <p className="mt-3 text-sm text-slate-700">
              We could not match any programs based on these answers, but there are
              still resources that may help. Try visiting the full directory on the
              “Find Help” page.
            </p>
          )}
        </div>
      )}
    </section>
  );
};

export default EligibilityWizard;