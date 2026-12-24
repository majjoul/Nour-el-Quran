// إضافات الشكل فقط — كل الأزرار تستدعي دوالك الأصلية
(() => {
  const titles = { pageReader: 'المصحف', pageListen: 'الاستماع', pageRating: 'التقييم', pageSettings: 'الإعدادات' };
  const bar = document.querySelector('.mobile-top-bar');
  bar.insertAdjacentHTML('afterbegin',
    '<button type="button" class="back-btn" aria-label="رجوع" onclick="switchTab(\'home\')">→</button><span class="page-title"></span>');

  const card = document.querySelector('.feature-card-fav').cloneNode(true);
  card.classList.add('settings-card');
  card.dataset.navTarget = 'settings';
  card.setAttribute('onclick', "switchTab('settings')");
  card.querySelector('.feature-card-title').textContent = 'الإعدادات';
  card.querySelector('.feature-card-sub').textContent = 'إعدادات التطبيق';
  card.querySelector('.locked-tag').remove();
  card.querySelector('.feature-icon-box').innerHTML =
    document.querySelector('.mobile-nav-btn[data-tab="settings"] svg').outerHTML;
  document.querySelector('.quick-cards-row').appendChild(card);

  const update = () => {
    const id = document.querySelector('.page-section.active-page')?.id;
    document.body.classList.toggle('inner', id in titles);
    bar.querySelector('.page-title').textContent = titles[id] || '';
  };
  document.querySelectorAll('.page-section').forEach(s =>
    new MutationObserver(update).observe(s, { attributes: true, attributeFilter: ['class'] }));
  update();
})();
