export async function loadImageWithProgress(url, onBytes, signal) {
  const res = await fetch(url, { mode: 'cors', signal });
  if (!res.ok) {
    throw new Error(`Failed to fetch ${url}: ${res.status}`);
  }

  const contentLengthHeader = res.headers.get('content-length');
  const total = contentLengthHeader ? Number(contentLengthHeader) : 0;

  if (!res.body) {
    const blob = await res.blob();
    onBytes(blob.size, total || blob.size, true);
    return createImageBitmap(blob);
  }

  const reader = res.body.getReader();
  const chunks = [];
  let loaded = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    loaded += value.byteLength;
    onBytes(loaded, total, false);
  }

  onBytes(loaded, total || loaded, true);
  const blob = new Blob(chunks, { type: res.headers.get('content-type') || 'image/webp' });
  return createImageBitmap(blob);
}

export async function loadLogImages(bareUrl, mossUrl, onProgress, signal) {
  const state = [
    { loaded: 0, total: 0, done: false },
    { loaded: 0, total: 0, done: false },
  ];

  const report = () => {
    const allHaveLength = state.every((s) => s.total > 0);
    if (allHaveLength) {
      const sumLoaded = state[0].loaded + state[1].loaded;
      const sumTotal = state[0].total + state[1].total;
      onProgress(Math.min(1, sumLoaded / sumTotal));
    } else {
      const finished = state.filter((s) => s.done).length;
      onProgress(finished / 2);
    }
  };

  const [bare, moss] = await Promise.all([
    loadImageWithProgress(
      bareUrl,
      (loaded, total, done) => {
        state[0] = { loaded, total, done };
        report();
      },
      signal
    ),
    loadImageWithProgress(
      mossUrl,
      (loaded, total, done) => {
        state[1] = { loaded, total, done };
        report();
      },
      signal
    ),
  ]);

  return { bare, moss };
}
