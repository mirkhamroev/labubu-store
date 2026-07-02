// The next drop countdown target: now + 2 days, 13 hours, 47 minutes.
// Computed once at module load so the timer is stable across renders.
export const DROP_TARGET = Date.now() + (2 * 24 * 60 + 13 * 60 + 47) * 60 * 1000

export const DELIVERY_FEE = { uzs: 35000, kzt: 1500 }
export const MYSTERY_BOX_PRICE = { uzs: 199000, kzt: 8600 }

// Floating mobile tab bar geometry. Pages use CLEARANCE to keep their content
// and any bottom CTAs above the floating pill.
export const MOBILE_NAV = { inset: 14, height: 64 }
export const MOBILE_NAV_CLEARANCE = MOBILE_NAV.inset + MOBILE_NAV.height + 14 // 92

