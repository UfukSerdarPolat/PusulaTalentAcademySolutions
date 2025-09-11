export function download(filename, content, mime){
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([content], {type:mime}));
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}
