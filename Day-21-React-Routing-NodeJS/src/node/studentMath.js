export function calculatePercentage(marksObtained, totalMarks = 500) {
  return Number(((marksObtained / totalMarks) * 100).toFixed(2));
}

export function classifyGrade(percentage) {
  if (percentage >= 90) return 'A+';
  if (percentage >= 80) return 'A';
  if (percentage >= 70) return 'B+';
  if (percentage >= 40) return 'Pass';
  return 'Fail';
}
