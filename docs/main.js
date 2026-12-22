{
  // Accent swatches: CSS does the recolouring, this only remembers the choice.
  const radios = document.querySelectorAll('[name=accent]')
  try {
    const saved = localStorage.getItem('accent')
    for (const r of radios) if (r.value === saved) r.checked = true
  } catch {}
  for (const r of radios) r.addEventListener('change', () => { try { localStorage.setItem('accent', r.value) } catch {} })

  // Point the download buttons straight at the newest installer.
  // If GitHub can't be reached they keep linking to the latest release page.
  fetch('https://api.github.com/repos/everlongi/everclient/releases/latest')
    .then(r => r.ok ? r.json() : Promise.reject(r.status))
    .then(release => {
      const exe = release.assets.find(a => a.name.endsWith('.exe'))
      if (!exe) return
      for (const a of document.querySelectorAll('[data-download]')) a.href = exe.browser_download_url
      const meta = document.querySelector('[data-meta]')
      meta.textContent = `Version ${release.tag_name.replace(/^v/, '')}, ${Math.round(exe.size / 1e6)} MB`
      meta.hidden = false
    })
    .catch(() => {})
}
