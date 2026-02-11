/**
 * Detect if the app is running inside an iframe (e.g., v0 preview)
 */
export function isInIframe(): boolean {
  if (typeof window === 'undefined') return false
  
  try {
    return window.self !== window.top
  } catch (e) {
    // If we can't access window.top due to cross-origin restrictions,
    // we're definitely in an iframe
    return true
  }
}

/**
 * Detect if running in v0 preview specifically
 */
export function isV0Preview(): boolean {
  if (typeof window === 'undefined') return false
  
  try {
    // Check if in iframe and if the URL contains v0 indicators
    const inIframe = isInIframe()
    const url = window.location.href
    const isV0Domain = url.includes('v0.dev') || url.includes('v0.app')
    
    return inIframe || isV0Domain
  } catch (e) {
    return false
  }
}
