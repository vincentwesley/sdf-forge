import { decodeDoc, parseHash } from './core/share';
import { exampleById, DEFAULT_EXAMPLE } from './gallery/examples';
import type { SdfDoc } from './core/graph/doc';
import { DOC_KEY, PREVIOUS_DOC_KEY, actions, loadDoc, loadSavedDoc, toast } from './state/store';

function clearHash() {
  history.replaceState(null, '', location.pathname + location.search);
}

/**
 * Open a document from a link. On a fresh page the link used to replace the visitor's autosaved shape with
 * no way back (the autosave then wrote over it). Their own shape now stays one Undo away, and a copy of it is
 * kept in storage. Returns true when there was own work to keep.
 */
function openFromLink(doc: SdfDoc, initial: boolean): boolean {
  if (!initial) {
    loadDoc(doc, { keepHistory: true });
    return false;
  }
  const saved = loadSavedDoc();
  const own = !!saved && saved.nodes.length > 1 && JSON.stringify(saved) !== JSON.stringify(doc);
  if (own) {
    try {
      const raw = localStorage.getItem(DOC_KEY);
      if (raw) localStorage.setItem(PREVIOUS_DOC_KEY, raw);
    } catch {
      /* storage blocked: Undo still brings it back in this visit */
    }
    loadDoc(saved);
  }
  loadDoc(doc, { keepHistory: own });
  return own;
}

/** Load whatever the URL asks for (shared graph or example), else the autosave, else the welcome example. */
export async function bootDocument(initial: boolean) {
  const h = parseHash(location.hash);
  if (h?.view && initial) {
    // view-only player (embeds): show the shape, never touch the visitor's own saved work
    actions.set({ viewOnly: true });
    try {
      const doc =
        h.kind === 'graph'
          ? await decodeDoc(h.code)
          : (exampleById(h.id)?.build() ?? exampleById(DEFAULT_EXAMPLE)!.build());
      loadDoc(doc);
    } catch {
      loadDoc(exampleById(DEFAULT_EXAMPLE)!.build());
      toast('This link is damaged or incomplete, so it could not be opened.', 'error', 6000);
    }
    return;
  }
  if (h?.kind === 'graph') {
    try {
      const doc = await decodeDoc(h.code);
      const kept = openFromLink(doc, initial);
      toast(
        initial && !kept
          ? `Opened shared shape “${doc.title}”`
          : `Opened shared shape “${doc.title}”. Ctrl+Z goes back${kept ? ' to your own shape' : ''}.`,
        'success',
        kept ? 6000 : undefined,
      );
    } catch {
      toast('This share link is damaged or incomplete, so it could not be opened.', 'error', 6000);
      if (initial) loadDoc(loadSavedDoc() ?? exampleById(DEFAULT_EXAMPLE)!.build());
    }
    clearHash();
    return;
  }
  if (h?.kind === 'example') {
    const ex = exampleById(h.id);
    if (ex && openFromLink(ex.build(), initial))
      toast(`Opened the example “${ex.title}”. Ctrl+Z goes back to your own shape.`, 'success', 6000);
    else toast(`There is no example called “${h.id}”.`, 'error');
    clearHash();
    if (ex || !initial) return;
  }
  if (initial) loadDoc(loadSavedDoc() ?? exampleById(DEFAULT_EXAMPLE)!.build());
}
