/* MMIS — ND: Firebase production site. Complete the config before deploying. */
window.FAIR_CONFIG = {
  eventId: 'science-steam-computing-math-fair-2026-27',
  branchId: 'nd',
  schoolLabel: 'WELCOME TO THE FAIR',
  eventControl: {enabled:true, date:'2026-12-12', startAt:1797040800000},
  yearLabel: '2026-27',
  firebase: {
    // Intentionally true: an incomplete setup shows a connection error,
    // instead of silently accepting fake local votes.
    enabled: true,
    config: {
      apiKey: 'AIzaSyBekgg8YyoFqHydjXg_xgIJDDevjdR3_GE',
      authDomain: 'steam-fair-26-27.firebaseapp.com',
      projectId: 'steam-fair-26-27',
      appId: '1:992645474123:web:8c5ec10ceb9ce2630eaace',
      messagingSenderId: '992645474123',
      storageBucket: 'steam-fair-26-27.firebasestorage.app'
    }
  }
};
