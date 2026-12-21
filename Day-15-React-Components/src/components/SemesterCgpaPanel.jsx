import { appConfig } from '../config/env';

const SEMESTER_COUNT = 8;

export function normalizeEightSemesters(values = [], fallback = '') {
  return Array.from({ length: SEMESTER_COUNT }, (_, idx) => {
    const v = values?.[idx];
    return v === undefined || v === null ? fallback : String(v);
  });
}

export function computeSemesterSummary(semesterMarks, semesterSgpas, fallbackMarks = 0) {
  const validMarks = semesterMarks
    .map((v) => (v === '' || v === null || v === undefined ? null : Number(v)))
    .filter((v) => v !== null && !Number.isNaN(v));

  const validSgpas = semesterSgpas
    .map((v) => (v === '' || v === null || v === undefined ? null : Number(v)))
    .filter((v) => v !== null && !Number.isNaN(v));

  const avgMarks = validMarks.length
    ? Math.round(validMarks.reduce((sum, n) => sum + n, 0) / validMarks.length)
    : Number(fallbackMarks || 0);

  const totalCgpa = validSgpas.length
    ? Number((validSgpas.reduce((sum, n) => sum + n, 0) / validSgpas.length).toFixed(2))
    : Number((avgMarks / 10).toFixed(2));

  return {
    completedSemesters: Math.max(validMarks.length, validSgpas.length),
    averageMarks: avgMarks,
    totalCgpa,
  };
}

export function getStandingLabel(cgpa) {
  if (cgpa >= 8.5) return 'First Class with Distinction';
  if (cgpa >= 7.0) return 'First Class';
  if (cgpa >= 6.0) return 'Second Class';
  if (cgpa >= 5.0) return 'Pass';
  return 'Needs Improvement';
}

export default function SemesterCgpaPanel({
  semesterMarks,
  semesterSgpas,
  fallbackMarks = 0,
  editable = true,
  onSemesterMarksChange,
  onSemesterSgpaChange,
  onAutoFillFromOverall,
  onClearSemesters,
  errors = {},
}) {
  const marksList = normalizeEightSemesters(semesterMarks);
  const sgpaList = normalizeEightSemesters(semesterSgpas);
  const summary = computeSemesterSummary(marksList, sgpaList, fallbackMarks);

  return (
    <div className="semester-panel">
      <div className="semester-summary-bar">
        <div className="semester-stat">
          <span className="semester-stat-label">Total CGPA (8 Semesters)</span>
          <strong className="semester-stat-value">{summary.totalCgpa.toFixed(2)} / 10.00</strong>
        </div>
        <div className="semester-stat">
          <span className="semester-stat-label">Average Marks</span>
          <strong className="semester-stat-value">{summary.averageMarks}%</strong>
        </div>
        <div className="semester-stat">
          <span className="semester-stat-label">Semesters Entered</span>
          <strong className="semester-stat-value">{summary.completedSemesters} / 8</strong>
        </div>
        <div className="semester-stat">
          <span className="semester-stat-label">Standing</span>
          <strong className="semester-standing">{getStandingLabel(summary.totalCgpa)}</strong>
        </div>
      </div>

      {editable && (onAutoFillFromOverall || onClearSemesters) && (
        <div className="semester-actions-row">
          {onAutoFillFromOverall && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={onAutoFillFromOverall}
            >
              Auto-Fill 8 Semesters from Overall Marks
            </button>
          )}
          {onClearSemesters && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={onClearSemesters}
            >
              Clear Semesters
            </button>
          )}
        </div>
      )}

      <div className="semester-grid">
        {Array.from({ length: SEMESTER_COUNT }, (_, idx) => {
          const semNum = idx + 1;
          const mVal = marksList[idx];
          const sVal = sgpaList[idx];
          const numericMarks = mVal === '' ? 0 : Math.min(100, Math.max(0, Number(mVal) || 0));

          return (
            <div key={semNum} className="semester-cell">
              <div className="semester-cell-head">
                <span className="semester-badge">Semester {semNum}</span>
                <span className="semester-sgpa-chip">
                  SGPA {sVal !== '' ? Number(sVal).toFixed(2) : '—'}
                </span>
              </div>

              {editable ? (
                <div className="semester-inputs">
                  <div>
                    <label htmlFor={`sem-marks-${semNum}`}>
                      Marks ({appConfig.minMarks}–{appConfig.maxMarks})
                    </label>
                    <input
                      id={`sem-marks-${semNum}`}
                      type="number"
                      min={appConfig.minMarks}
                      max={appConfig.maxMarks}
                      step="1"
                      value={mVal}
                      placeholder="0-100"
                      onChange={(e) => onSemesterMarksChange?.(idx, e.target.value)}
                    />
                  </div>
                  <div>
                    <label htmlFor={`sem-sgpa-${semNum}`}>SGPA (0–10)</label>
                    <input
                      id={`sem-sgpa-${semNum}`}
                      type="number"
                      min="0"
                      max="10"
                      step="0.01"
                      value={sVal}
                      placeholder="0.00-10.00"
                      onChange={(e) => onSemesterSgpaChange?.(idx, e.target.value)}
                    />
                  </div>
                </div>
              ) : (
                <div className="semester-readonly">
                  <span>Marks: <strong>{mVal !== '' ? `${mVal}%` : 'N/A'}</strong></span>
                  <span>SGPA: <strong>{sVal !== '' ? Number(sVal).toFixed(2) : 'N/A'}</strong></span>
                </div>
              )}

              <div className="semester-bar-track" aria-hidden="true">
                <div className="semester-bar-fill" style={{ width: `${numericMarks}%` }} />
              </div>

              {errors[`sem-${idx}`] && (
                <div className="field-error">{errors[`sem-${idx}`]}</div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
