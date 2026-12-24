

(() => {
  'use strict';

  const viewer = document.getElementById('rover');
  const loading = document.getElementById('loading');
  const progressFill = document.getElementById('progressFill');
  const progressValue = document.getElementById('progressValue');
  const rotateBtn = document.getElementById('rotateBtn');
  const resetBtn = document.getElementById('resetBtn');

  const DEFAULT_ORBIT = '35deg 75deg 2m';
  const VIEWS = {
    front: '0deg 90deg 2m',
    side: '90deg 90deg 2m',
    top: '0deg 12deg 2.2m'
  };

  function setProgress(p) {
    const percent = Math.round(Math.max(0, Math.min(1, p)) * 100);
    progressFill.style.width = percent + '%';
    progressValue.textContent = percent + '%';
  }

  function hideLoading() {
    setProgress(1);
    window.setTimeout(() => { loading.classList.add('is-hidden'); }, 250);
  }

  function setup() {
    viewer.addEventListener('progress', (e) => {
      if (e.detail && typeof e.detail.totalProgress === 'number') setProgress(e.detail.totalProgress);
    });
    viewer.addEventListener('load', hideLoading);
    viewer.addEventListener('error', () => {
      loading.innerHTML = '<div class="loading-text">Не удалось загрузить модель. Проверьте путь models/object.glb</div>';
    });

    function goTo(orbit) {
      viewer.cameraOrbit = orbit;
      viewer.jumpCameraToGoal();
    }

    document.querySelectorAll('[data-view]').forEach((button) => {
      button.addEventListener('click', () => goTo(VIEWS[button.dataset.view]));
    });

    resetBtn.addEventListener('click', () => {
      viewer.cameraTarget = 'auto auto auto';
      goTo(DEFAULT_ORBIT);
      document.querySelectorAll('[data-view]').forEach((b) => b.classList.remove('is-active'));
    });

    rotateBtn.addEventListener('click', () => {
      viewer.autoRotate = !viewer.autoRotate;
      rotateBtn.setAttribute('aria-pressed', String(viewer.autoRotate));
      rotateBtn.textContent = viewer.autoRotate ? '⏸ Автовращение: вкл.' : '▶ Автовращение: выкл.';
    });

    if (viewer.loaded) hideLoading();

    viewer.querySelectorAll('.hotspot').forEach((spot) => {
      spot.addEventListener('click', () => {
        spot.classList.add('is-open');
        window.setTimeout(() => spot.classList.remove('is-open'), 2200);
      });
    });
  }

  if (window.customElements && customElements.get('model-viewer')) setup();
  else customElements.whenDefined('model-viewer').then(setup);
})();
