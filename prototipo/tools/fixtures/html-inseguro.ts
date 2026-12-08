// Arquivo de exemplo do teste das ferramentas: as linhas 8 a 12 são proibidas de propósito.
declare const element: HTMLElement;
declare const content: string;
declare const sanitizer: { bypassSecurityTrustHtml(value: string): unknown };

export function unsafe(): void {
  // Linhas acusadas pelo no-restricted-syntax:
  element.innerHTML = content;
  element.outerHTML = content;
  element.insertAdjacentHTML('beforeend', content);
  document.write(content);
  sanitizer.bypassSecurityTrustHtml(content);
}
