export const RELEASE_PAGE = 'https://github.com/gitalexcampos/oficina-cam/releases/latest';
export const RELEASE_API = 'https://api.github.com/repos/gitalexcampos/oficina-cam/releases/latest';

const formats = {
  'windows-exe': 'windows-x64.exe',
  'windows-msi': 'windows-x64.msi',
  'mac-arm': 'macos-arm64.dmg',
  'mac-intel': 'macos-x64.dmg',
  'linux-appimage': 'linux-x64.AppImage',
  'linux-deb': 'linux-x64.deb',
};

// Resolve only installers in the current stable release. Never retain a previous
// release as a fallback: the official latest-release page is the fallback.
export function resolveInstallers(release) {
  if (!release || release.draft || release.prerelease || !Array.isArray(release.assets) || typeof release.tag_name !== 'string') {
    throw new Error('Invalid stable release');
  }
  if (!/^v\d+\.\d+\.\d+$/.test(release.tag_name)) throw new Error('Invalid stable tag');
  const prefixName = 'Oficina-CAM_' + release.tag_name.slice(1) + '_';
  const links = {};
  for (const [platform, suffix] of Object.entries(formats)) {
    const asset = release.assets.find(a => a?.name === prefixName + suffix);
    if (!asset || (asset.state && asset.state !== 'uploaded') || asset.size === 0) continue;
    try {
      const url = new URL(asset.browser_download_url);
      const prefix = '/gitalexcampos/oficina-cam/releases/download/';
      if (url.origin !== 'https://github.com' || !url.pathname.startsWith(prefix) || url.username || url.password || url.hash || url.search) continue;
      const parts = url.pathname.slice(prefix.length).split('/');
      if (parts.length !== 2 || decodeURIComponent(parts[0]) !== release.tag_name || decodeURIComponent(parts[1]) !== asset.name) continue;
      links[platform] = url.href;
    } catch { /* Keep the official release page for malformed assets. */ }
  }
  return { version: release.tag_name, links };
}

async function loadDownloads() {
  const status = document.querySelector('#release-status');
  const buttons = [...document.querySelectorAll('[data-asset]')];
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  const fallback = button => {
    button.href = RELEASE_PAGE;
    button.querySelector('.filetype').textContent = status.dataset.fallbackLink;
  };
  try {
    const response = await fetch(RELEASE_API, {signal: controller.signal, cache: 'no-store', headers: {'Accept': 'application/vnd.github+json'}});
    if (!response.ok) throw new Error('Release lookup failed');
    const {version, links} = resolveInstallers(await response.json());
    document.querySelector('#release-version').textContent = version;
    document.querySelector('#release-files').href = RELEASE_PAGE.replace(/latest$/, 'tag/' + version);
    let found = 0;
    for (const button of buttons) {
      const href = links[button.dataset.asset];
      if (href) { button.href = href; found++; }
      else fallback(button);
    }
    status.textContent = found === buttons.length ? status.dataset.ready : status.dataset.fallback;
  } catch {
    buttons.forEach(fallback);
    status.textContent = status.dataset.fallback;
  } finally { clearTimeout(timeout); }
}

function initClip(clip, dialog, preview) {
  const clipLink = clip.querySelector('a');
  const frame = clipLink.querySelector('img');
  const poster = frame.src;
  const toggle = clip.querySelector('button');
  const caption = toggle.parentNode;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let play = !reducedMotion.matches;
  let visible = !('IntersectionObserver' in window);

  // GIFs have no native pause control. Restore the poster while stopped,
  // and play only one copy when the user enlarges the simulation.
  function update() {
    const moving = play && !document.hidden;
    const src = moving && visible && !dialog.open ? clipLink.href : poster;
    if (frame.src !== src) frame.src = src;
    if (dialog.contains(toggle)) {
      const enlarged = moving ? clipLink.href : poster;
      if (preview.src !== enlarged) preview.src = enlarged;
    }
    toggle.title = toggle.textContent = play ? toggle.dataset.stop : toggle.dataset.play;
    toggle.toggleAttribute('data-playing', play);
  }
  toggle.hidden = false;
  toggle.addEventListener('click', () => { play = !play; update(); });
  reducedMotion.addEventListener('change', () => { play = !reducedMotion.matches; update(); });
  document.addEventListener('visibilitychange', update);
  if (!visible) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    }).observe(frame);
  }
  update();
  return trigger => {
    const parent = trigger === clipLink ? dialog : caption;
    if (toggle.parentNode !== parent) parent.append(toggle);
    update();
  };
}

if (typeof document !== 'undefined') {
  const menu = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#navigation');
  menu?.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    navigation.classList.toggle('open', open);
  });
  navigation?.addEventListener('click', e => {
    if (!e.target.closest('a')) return;
    menu.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('open');
  });
  document.querySelector('.language select')?.addEventListener('change', e => {
    if (['index.html', 'pt.html', 'es.html'].includes(e.target.value)) location.assign(e.target.value + location.hash);
  });
  const dialog = document.querySelector('#image-dialog');
  const preview = dialog.querySelector('img');
  const clips = Array.from(document.querySelectorAll('.machining-clip'), clip => initClip(clip, dialog, preview));
  let imageTrigger;
  document.querySelectorAll('[data-zoom]').forEach(link => link.addEventListener('click', e => {
    if (!dialog?.showModal || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    imageTrigger = link;
    const source = link.querySelector('img');
    preview.src = source.src;
    preview.alt = source.alt;
    dialog.querySelector('p').textContent = source.alt;
    dialog.showModal();
    clips.forEach(sync => sync(link));
  }));
  dialog?.querySelector('button').addEventListener('click', () => dialog.close());
  dialog?.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  dialog?.addEventListener('close', () => {
    clips.forEach(sync => sync());
    preview.removeAttribute('src');
    imageTrigger?.focus({preventScroll: true});
  });
  // A link to the controller list must also reveal the collapsed answer.
  const showControllers = () => {
    if (location.hash === '#controllers') document.getElementById('controllers').open = true;
  };
  showControllers();
  window.addEventListener('hashchange', showControllers);
  for (const link of document.querySelectorAll('a[href="#controllers"]')) {
    link.addEventListener('click', () => {
      document.getElementById('controllers').open = true;
    });
  }
  loadDownloads();
}
