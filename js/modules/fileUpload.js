/**
 * Gestión de carga de recaudos mediante Drag & Drop y selector de archivos.
 */
(function (Habita) {
  'use strict';

  let selectedFiles = [];

  function renderFileList() {
    const fileList = Habita.utils.byId('fileList');
    if (!fileList) return;

    if (selectedFiles.length === 0) {
      fileList.innerHTML = '';
      return;
    }

    const { escapeHtml } = Habita.utils;
    fileList.innerHTML = selectedFiles
      .map(
        (file, idx) => `
        <li class="flex items-center justify-between px-3 py-2 rounded-lg border surface-input">
          <span class="truncate pr-2 font-mono-num">${escapeHtml(file.name)} <span class="theme-text-muted">(${(file.size / 1024).toFixed(1)} KB)</span></span>
          <button type="button" data-idx="${idx}" class="remove-file text-xs font-semibold px-2 py-0.5 rounded theme-text-danger">Quitar</button>
        </li>
      `
      )
      .join('');

    fileList.querySelectorAll('.remove-file').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedFiles.splice(Number(btn.dataset.idx), 1);
        renderFileList();
      });
    });
  }

  function addFiles(files) {
    if (!files || !files.length) return;
    selectedFiles = [...selectedFiles, ...Array.from(files)];
    renderFileList();
  }

  Habita.fileUpload = {
    getFiles() {
      return selectedFiles;
    },

    clear() {
      selectedFiles = [];
      const fileInput = Habita.utils.byId('recaudosFiles');
      if (fileInput) fileInput.value = '';
      renderFileList();
    },

    init() {
      const { byId } = Habita.utils;
      const dropzone = byId('dropzone');
      const fileInput = byId('recaudosFiles');
      if (!dropzone || !fileInput) return;

      dropzone.addEventListener('click', () => fileInput.click());
      dropzone.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          fileInput.click();
        }
      });

      fileInput.addEventListener('change', (e) => {
        addFiles(e.target.files);
        fileInput.value = '';
      });

      ['dragenter', 'dragover'].forEach((evt) => {
        dropzone.addEventListener(evt, (e) => {
          e.preventDefault();
          dropzone.classList.add('drag-over');
        });
      });

      ['dragleave', 'drop'].forEach((evt) => {
        dropzone.addEventListener(evt, (e) => {
          e.preventDefault();
          dropzone.classList.remove('drag-over');
        });
      });

      dropzone.addEventListener('drop', (e) => {
        if (e.dataTransfer.files.length) {
          addFiles(e.dataTransfer.files);
          Habita.toast.show(`${e.dataTransfer.files.length} archivo(s) adjuntado(s)`, 'success');
        }
      });
    }
  };
})((window.Habita = window.Habita || {}));
