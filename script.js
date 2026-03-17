document.querySelectorAll(".memo").forEach((container) => {
  const textarea = container.querySelector(".memo-area");
  const counter  = container.querySelector(".char-count");
  const copyBtn  = container.querySelector(".btn-copy");
  const deleteBtn = container.querySelector(".btn-delete");
  
  const key = textarea.dataset.key;

  const sync = () => {
    const val = textarea.value;
    counter.textContent = `${val.length}文字`;
    localStorage.setItem(key, val);
  };

  textarea.value = localStorage.getItem(key) || "";
  sync();

  textarea.addEventListener("input", sync);

  copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(textarea.value);
  });

  deleteBtn.addEventListener("click", () => {
    if (confirm("内容を消去しますか？")) {
      textarea.value = "";
      sync();
    }
  });
});
