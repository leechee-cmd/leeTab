export function getFaviconUrl(domain) {
  return `https://www.google.com/s2/favicons?domain=${domain}&sz=128`
}

export function extractDomain(url) {
  try {
    const urlObj = new URL(url.startsWith('http') ? url : `https://${url}`)
    return urlObj.hostname
  } catch {
    return ''
  }
}

export function getInitial(name) {
  return name ? name.charAt(0).toUpperCase() : '?'
}
