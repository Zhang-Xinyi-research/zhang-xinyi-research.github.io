const copy = document.querySelector('.copy-email');
const address = document.getElementById('email');
const feedback = document.querySelector('.feedback');
const zh = document.documentElement.lang === 'zh-CN';
let timer;

if (navigator.clipboard?.writeText) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(address.textContent);
      feedback.textContent = zh ? '已复制' : 'Copied';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(address);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      feedback.textContent = zh ? '请手动复制已选邮箱' : 'Copy the selected address';
    }
    timer = setTimeout(() => { feedback.textContent = ''; }, 2600);
  });
}
