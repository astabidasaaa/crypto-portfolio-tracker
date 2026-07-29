export const USD = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 2,
})

export const addSign = new Intl.NumberFormat('en-US', { signDisplay: 'exceptZero' })
