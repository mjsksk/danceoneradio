// Midnight January 7 in the station's America/Los_Angeles timezone (PST).
export const CHRISTMAS_THEME_END = Date.parse('2027-01-07T00:00:00-08:00');
export const isChristmasThemeActive = (now = Date.now()) => now < CHRISTMAS_THEME_END;
