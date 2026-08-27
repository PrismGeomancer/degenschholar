(() => {
  const nav = document.querySelector('nav.fixed.left-0');
  if (!nav) return;

  const page = document.body.dataset.navPage;
  const pages = [
    ['dashboard', '../index.html_dashboard/code.html', 'coffee', 'Dashboard'],
    ['moon-cycle', '../calendar.html_moon_cycle/code.html', 'dark_mode', 'Moon Cycle'],
    ['editor', '../editor.html_journal/code.html', 'edit_note', 'Editor'],
    ['portfolio', '../portfolio.html_minted_portfolio/code.html', 'account_balance_wallet', 'Portfolio'],
    ['coffee-shop', '../feed.html_coffee_shop/code.html', 'storefront', 'Coffee Shop'],
  ];

  const inactive = 'text-on-surface-variant hover:bg-surface-container-high hover:text-primary';
  const active = 'bg-primary-container text-primary font-bold shadow-[0_4px_20px_rgba(0,0,0,0.2)]';
  const links = pages.map(([id, href, icon, label]) => {
    const selected = id === page;
    return `<a class="${selected ? active : inactive} flex items-center gap-stack-gap rounded-xl px-4 py-3 transition-all active:scale-[0.98]" href="${href}"${selected ? ' aria-current="page"' : ''}>
      <span class="material-symbols-outlined"${selected ? ' style="font-variation-settings: \'FILL\' 1;"' : ''}>${icon}</span>
      <span class="font-label-caps text-label-caps">${label}</span>
    </a>`;
  }).join('');

  nav.className = 'hidden md:flex fixed inset-y-0 left-0 z-40 w-64 flex-col gap-6 rounded-r-lg border-r border-outline-variant/20 bg-surface-container p-6 shadow-[10px_0_30px_rgba(0,0,0,0.5)]';
  nav.innerHTML = `
    <a class="flex items-center gap-3 hover:opacity-80 transition-opacity" href="../index.html_dashboard/code.html">
      <img class="h-10 w-10 rounded-full border border-outline-variant/30 object-cover" alt="Degen Scholar" src="https://lh3.googleusercontent.com/aida/AEtjO1U9TleBg84dw7tzCZB7coNVH14wB1QVRSMsBLeiHInL6C0vJn06MYGFpMiCZZVavRob0k3qmYdPbf8YD6Mvi68N4-ygWfSGmhC-LexvdM5WYTpc7ghvxeTDRZTYtWViFzi0SvmH-cnA56sGLhAWUB86nI-6CfkHxdkaWZVa1aXb7o7s9BxYb6q_EwjXBFoK_6-PDhsvBUPTZ2olXqVbt1Ab0E2StAty9F4jocT6xoiiN82UcsXlNEVhgj3A">
      <span><span class="block font-display-degen text-2xl leading-none text-primary">Degen Scholar</span><span class="font-label-caps text-label-caps text-on-surface-variant">Writing Streak: 5 Days</span></span>
    </a>
    <a class="flex w-full items-center justify-center gap-2 rounded-full bg-[#FFB347] py-3 font-headline-lg text-[20px] text-surface-dim transition-all hover:shadow-[0_0_15px_rgba(255,179,71,0.4)]" href="../editor.html_journal/code.html"><span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">add</span>New Entry</a>
    <div class="flex flex-1 flex-col gap-2">${links}</div>
    <div class="flex flex-col gap-2 border-t border-outline-variant/30 pt-4">
      <a class="flex items-center gap-stack-gap rounded-xl px-4 py-3 text-on-surface-variant transition-all hover:bg-surface-container-high hover:text-primary" href="https://x.com" target="_blank" rel="noopener noreferrer"><span class="material-symbols-outlined">public</span><span class="font-label-caps text-label-caps">Twitter / X</span></a>
      <a class="flex items-center gap-stack-gap rounded-xl px-4 py-3 text-on-surface-variant transition-all hover:bg-surface-container-high hover:text-primary" href="#"><span class="material-symbols-outlined">help</span><span class="font-label-caps text-label-caps">Support</span></a>
      <a class="flex items-center gap-stack-gap rounded-xl px-4 py-3 text-on-surface-variant transition-all hover:bg-surface-container-high hover:text-primary" href="#"><span class="material-symbols-outlined">logout</span><span class="font-label-caps text-label-caps">Logout</span></a>
    </div>`;
})();
