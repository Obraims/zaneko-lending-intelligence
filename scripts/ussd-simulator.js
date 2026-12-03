/**
 * Zaneko Offline USSD & Kill-Switch Simulator (JavaScript)
 * Simulates feature-phone USSD menus (*484#) and GUARD override codes (*#700#, *#733#, *#799#).
 */

export function handleUssdInput(dialCode, context = {}) {
  switch (dialCode) {
    case '*#700#':
      return { action: 'PAUSE_SCOUT', message: 'Scout coaching SMS messages paused.' };
    case '*#733#':
      return { action: 'HUMAN_TAKEOVER', message: 'Human loan officer notified. SLA: 15 mins.' };
    case '*#799#':
      return { action: 'EMERGENCY_STOP', message: 'All automated agent activity paused.' };
    case '*484#':
      return {
        action: 'MAIN_MENU',
        message: '1. Check Harvest Calendar\n2. Request Micro-Credit\n3. Group Pool Balance',
        country: context.countryCode || 'KE',
      };
    default:
      return { action: 'UNKNOWN', message: 'Invalid USSD code. Dial *484# for Zaneko menu.' };
  }
}
