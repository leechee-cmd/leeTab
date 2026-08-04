const ENGINES = {
  google: 'https://www.google.com/search?q=',
  bing: 'https://www.bing.com/search?q=',
  baidu: 'https://www.baidu.com/s?wd=',
  duckduckgo: 'https://duckduckgo.com/?q='
}

export function isUrl(str) {
  const urlPattern = /^(https?:\/\/)?([\w-]+\.)+[\w-]+(\/[\w-./?%&=]*)?$/i
  return urlPattern.test(str)
}

export function search(query, engine = 'bing') {
  if (isUrl(query)) {
    const url = query.startsWith('http') ? query : `https://${query}`
    window.location.href = url
  } else {
    const baseUrl = ENGINES[engine] || ENGINES.bing
    window.location.href = baseUrl + encodeURIComponent(query)
  }
}

export function getEngineUrl(engine) {
  return ENGINES[engine] || ENGINES.bing
}
