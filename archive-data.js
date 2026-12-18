(function (root) {
  var topics = [
    {
      id: '2026-2-photo-etch',
      title: '2026-2 · 1조 포토·식각',
      files: [
        { kind: 'slides', path: 'materials/2026-2/photo-etch/slides.pdf', filename: 'litho&etch_1조.pdf' }
      ]
    },
    {
      id: '2026-2-diffusion',
      title: '2026-2 · 2조 확산',
      files: [
        { kind: 'slides', path: 'materials/2026-2/diffusion/slides.pdf', filename: 'diffusion_2조.pdf' }
      ]
    },
    {
      id: '2026-2-deposition',
      title: '2026-2 · 3조 증착',
      files: [
        { kind: 'slides', path: 'materials/2026-2/deposition/slides.pdf', filename: 'deposition_3조.pdf' }
      ]
    },
    {
      id: '2026-2-cleaning-cmp',
      title: '2026-2 · 4조 세정·CMP',
      files: [
        { kind: 'slides', path: 'materials/2026-2/cleaning-cmp/slides.pdf', filename: '세정&CMP_4조.pdf' }
      ]
    }
  ];
  if (typeof module === 'object' && module.exports) module.exports = topics;
  else root.HISEM_MATERIALS = topics;
})(typeof globalThis !== 'undefined' ? globalThis : this);
