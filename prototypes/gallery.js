const previewObserver = new ResizeObserver(entries => {
  for (const entry of entries) {
    const frame = entry.target.querySelector('iframe');
    frame.style.transform = `scale(${entry.contentRect.width / 1440})`;
    frame.style.top = '0';
  }
});
document.querySelectorAll('.card-preview').forEach(element => previewObserver.observe(element));
