// 1. Spline Watermark & Logo Complete Elimination
function stripSplineBranding() {
  const viewer = document.querySelector('spline-viewer');
  if (!viewer) return;

  const purge = () => {
    try {
      const root = viewer.shadowRoot;
      if (root) {
        // Query all possible logo / watermark / link elements inside shadow DOM
        const selectors = [
          '#logo', '#watermark', 'a[href*="spline.design"]', 'a', 
          '.watermark', '.spline-watermark', '#badge', '[class*="watermark"]',
          '[id*="logo"]', '[id*="watermark"]'
        ];
        
        selectors.forEach(sel => {
          const els = root.querySelectorAll(sel);
          els.forEach(el => {
            el.remove();
          });
        });

        // Inject strong CSS override into the shadow root
        if (!root.querySelector('#anti-spline-style')) {
          const style = document.createElement('style');
          style.id = 'anti-spline-style';
          style.textContent = `
            #logo, #watermark, #badge, a, [class*="watermark"], [id*="watermark"], [id*="logo"] {
              display: none !important;
              opacity: 0 !important;
              visibility: hidden !important;
              pointer-events: none !important;
              position: absolute !important;
              left: -9999px !important;
            }
          `;
          root.appendChild(style);
        }
      }
    } catch (e) {
      console.warn('Spline branding strip attempt:', e);
    }
  };

  viewer.addEventListener('load', purge);
  // Recurring check during initial rendering phases
  const intervals = [100, 300, 600, 1000, 2000, 4000];
  intervals.forEach(ms => setTimeout(purge, ms));
}
stripSplineBranding();

// 2. Live Digital Clock Widget
function updateClock() {
  const clockEl = document.getElementById('live-clock');
  const clockEl2 = document.getElementById('live-clock-bento');
  const now = new Date();
  
  let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12;
  const timeStr = `${hours}:${minutes}:${seconds} ${ampm}`;
  
  if (clockEl) clockEl.textContent = timeStr;
  if (clockEl2) clockEl2.textContent = timeStr;
}
setInterval(updateClock, 1000);
updateClock();

document.addEventListener('DOMContentLoaded', () => {
  stripSplineBranding();

  // 3. Interactive FAQ Accordion
  const accordionHeaders = document.querySelectorAll('.accordion-header');
  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const currentItem = header.parentElement;
      const isActive = currentItem.classList.contains('active');
      
      document.querySelectorAll('.accordion-item').forEach(item => {
        if (item !== currentItem) item.classList.remove('active');
      });
      
      if (isActive) {
        currentItem.classList.remove('active');
      } else {
        currentItem.classList.add('active');
      }
    });
  });

  // 4. Tactile Process Selector Switch Interaction
  const switchToggle = document.getElementById('tactile-switch');
  const switchStatus = document.getElementById('switch-status-text');
  const switchLed = document.getElementById('switch-led');
  
  if (switchToggle) {
    switchToggle.addEventListener('click', () => {
      const isOn = switchToggle.dataset.state === 'on';
      if (isOn) {
        switchToggle.dataset.state = 'off';
        switchToggle.classList.remove('translate-y-0');
        switchToggle.classList.add('translate-y-8');
        if (switchStatus) switchStatus.textContent = '기존 롤 재생 & 재도금 모드';
        if (switchLed) {
          switchLed.classList.remove('bg-emerald-500', 'shadow-emerald-500/50');
          switchLed.classList.add('bg-amber-500', 'shadow-amber-500/50');
        }
      } else {
        switchToggle.dataset.state = 'on';
        switchToggle.classList.remove('translate-y-8');
        switchToggle.classList.add('translate-y-0');
        if (switchStatus) switchStatus.textContent = '신규 제작 & 초정밀 연마';
        if (switchLed) {
          switchLed.classList.remove('bg-amber-500', 'shadow-amber-500/50');
          switchLed.classList.add('bg-emerald-500', 'shadow-emerald-500/50');
        }
      }
    });
  }

  // 5. Mobile Menu Toggle
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener('click', () => {
      mobileDrawer.classList.toggle('hidden');
    });
  }

  // 6. Modal Open & Close System
  const openModalBtns = document.querySelectorAll('[data-open-modal]');
  const closeModalBtns = document.querySelectorAll('[data-close-modal]');
  const modalOverlays = document.querySelectorAll('.modal-overlay');

  openModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = btn.getAttribute('data-open-modal');
      const targetModal = document.getElementById(targetId);
      if (targetModal) {
        targetModal.classList.add('open');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  closeModalBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      btn.closest('.modal-overlay').classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  modalOverlays.forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        overlay.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  });

  // 7. Interactive 6-Category Tab Filter
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabTarget = btn.getAttribute('data-tab');
      
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      tabPanels.forEach(panel => {
        if (panel.id === `tab-panel-${tabTarget}`) {
          panel.classList.remove('hidden');
        } else {
          panel.classList.add('hidden');
        }
      });
    });
  });

  // 8. Online Roll Quote Estimator Calculation
  const calcRollType = document.getElementById('calc-roll-type');
  const calcProcess = document.getElementById('calc-process');
  const calcDiameter = document.getElementById('calc-diameter');
  const calcLength = document.getElementById('calc-length');
  const calcSummaryText = document.getElementById('calc-summary-text');
  const calcForm = document.getElementById('quote-calc-form');

  function calculateEstimate() {
    if (!calcRollType || !calcDiameter || !calcLength) return;

    const rollType = calcRollType.value;
    const process = calcProcess ? calcProcess.value : 'new';
    const diameter = parseFloat(calcDiameter.value) || 200;
    const length = parseFloat(calcLength.value) || 1200;

    let baseDays = 5;
    let desc = '';

    if (rollType === 'thermal') {
      baseDays = process === 'new' ? 14 : 7;
      desc = `냉각/히팅 롤 (Ø${diameter}mm × ${length}mm) — 이중 자켓 유로 정밀 가공 및 수압/온도 균일도 테스트 포함`;
    } else if (rollType === 'rubber') {
      baseDays = process === 'new' ? 10 : 4;
      desc = `고무/우레탄 롤 (Ø${diameter}mm × ${length}mm) — 맞춤 경도 배합, 피복 및 초정밀 원통 연마`;
    } else if (rollType === 'chrome') {
      baseDays = process === 'new' ? 8 : 4;
      desc = `경질 크롬 도금 롤 (Ø${diameter}mm × ${length}mm) — 경질 크롬 도금 + Super Finishing (Ra 0.05μm)`;
    } else if (rollType === 'teflon') {
      baseDays = process === 'new' ? 9 : 5;
      desc = `RTV / 테프론(PTFE) 코팅 롤 (Ø${diameter}mm × ${length}mm) — 비점착/내약품 특수 표면 코팅`;
    } else if (rollType === 'embossing') {
      baseDays = 15;
      desc = `엠보싱 및 조각 롤 (Ø${diameter}mm × ${length}mm) — 패턴 정밀 조각 및 표면 열처리`;
    } else if (rollType === 'dyeing') {
      baseDays = 20;
      desc = `분사식 나염기 기계 (특허 제 0389579호) — 전용 프레임 제작, 구동 축계 정렬 및 시운전`;
    }

    if (calcSummaryText) {
      calcSummaryText.innerHTML = `
        <div class="space-y-1.5">
          <p class="font-bold text-zinc-900 text-sm">${desc}</p>
          <div class="flex items-center gap-3 text-xs text-zinc-600">
            <span>⏱️ 예상 표준 납기: <strong class="text-[#FF5533]">${baseDays}~${baseDays + 3}일</strong></span>
            <span>⚖️ 동적 밸런스 검사: <strong>포함</strong></span>
          </div>
        </div>
      `;
    }
  }

  if (calcRollType) calcRollType.addEventListener('change', calculateEstimate);
  if (calcProcess) calcProcess.addEventListener('change', calculateEstimate);
  if (calcDiameter) calcDiameter.addEventListener('input', calculateEstimate);
  if (calcLength) calcLength.addEventListener('input', calculateEstimate);
  calculateEstimate();

  if (calcForm) {
    calcForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('견적 및 기술 상담 요청이 접수되었습니다!\n담당 엔지니어가 기재해주신 연락처로 30분 이내에 연락드리겠습니다.\n\n(긴급 도면 문의: 010-8704-8818)');
      const modal = document.getElementById('modal-quote');
      if (modal) modal.classList.remove('open');
      document.body.style.overflow = '';
    });
  }

  // 9. Copy to Clipboard Utility
  window.copyToClipboard = function(text, label) {
    navigator.clipboard.writeText(text).then(() => {
      alert(`[${label}] 클립보드에 복사되었습니다:\n${text}`);
    }).catch(err => {
      prompt('다음 텍스트를 복사하세요:', text);
    });
  };
});
