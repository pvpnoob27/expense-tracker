/**
 * Helper Functions für das Habit Tracker Modul
 */

// Format date to "YYYY-MM-DD" in a timezone-safe way (local time)
export function localDateStr(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

// Generates an array of the current week (Monday to Sunday)
export function getCurrentWeek() {
  const days = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0); // Normalize today to midnight
  
  // Calculate difference to Monday
  // getDay() returns 0 for Sunday, 1 for Monday, etc.
  const dayOfWeek = today.getDay();
  const diffToMonday = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
  
  // Create a base date for Monday of the current week
  const monday = new Date(today);
  monday.setDate(today.getDate() - diffToMonday);
  
  // Generate the 7 days from Monday to Sunday
  for (let i = 0; i < 7; i++) {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    
    // Check if this date is today
    const isToday = d.getTime() === today.getTime();
    
    // Check if this date is in the future
    const isFuture = d.getTime() > today.getTime();
    
    days.push({
      dateStr: localDateStr(d),
      dayLabel: d.toLocaleDateString('de-DE', { weekday: 'short' }), // "Mo", "Di", etc.
      isToday: isToday,
      isFuture: isFuture
    });
  }
  return days;
}

// Calculate the current streak
// Rule: A streak is alive if it was completed today OR yesterday.
export function calculateCurrentStreak(completedDates) {
  if (!completedDates || completedDates.length === 0) return 0;
  
  const today = new Date();
  const todayStr = localDateStr(today);
  
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = localDateStr(yesterday);
  
  const dateSet = new Set(completedDates);
  
  // Check if streak is alive
  if (!dateSet.has(todayStr) && !dateSet.has(yesterdayStr)) {
    return 0; // Streak is broken
  }
  
  let streak = 0;
  let d = new Date();
  
  // Start counting backwards from today
  while (true) {
    const ds = localDateStr(d);
    if (dateSet.has(ds)) {
      streak++;
      d.setDate(d.getDate() - 1);
    } else {
      // If it's today and it's missed, it's fine as long as yesterday was done (checked above).
      // We just skip today and check yesterday.
      if (ds === todayStr) {
        d.setDate(d.getDate() - 1);
      } else {
        break;
      }
    }
  }
  
  return streak;
}

// Calculate the best all-time streak
export function calculateBestStreak(completedDates) {
  if (!completedDates || completedDates.length === 0) return 0;
  
  // Sort dates chronologically
  const sortedDates = [...completedDates].sort();
  
  let bestStreak = 1;
  let currentStreak = 1;
  
  for (let i = 1; i < sortedDates.length; i++) {
    const prevDate = new Date(sortedDates[i - 1]);
    const currDate = new Date(sortedDates[i]);
    
    // Difference in days
    const diffTime = Math.abs(currDate - prevDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) {
      // Consecutive day
      currentStreak++;
      if (currentStreak > bestStreak) {
        bestStreak = currentStreak;
      }
    } else if (diffDays > 1) {
      // Streak broken
      currentStreak = 1;
    }
    // If diffDays === 0, it's a duplicate entry, ignore.
  }
  
  return bestStreak;
}
