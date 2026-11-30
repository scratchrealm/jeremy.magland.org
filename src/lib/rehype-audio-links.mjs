// A paragraph that ends with a link to an audio file (e.g. "... [Listen](clip.wav)")
// is rendered as the paragraph followed by an audio player, so the clip can be
// played in place. The link text labels the player; the link itself stays
// inside the <audio> element as a fallback. The Markdown is unchanged, so a
// post's recording still matches its text.

const AUDIO = /\.(wav|mp3|ogg|oga|opus|m4a|flac)$/i

const isBlank = (n) => n.type === 'text' && !n.value.trim()
const textOf = (n) => (n.type === 'text' ? n.value : (n.children ?? []).map(textOf).join(''))

export default function rehypeAudioLinks() {
  return (tree) => walk(tree)
}

function walk(node) {
  const kids = node.children
  if (!kids) return
  for (let i = 0; i < kids.length; i++) {
    const p = kids[i]
    const player = p.type === 'element' && p.tagName === 'p' ? takeAudioLink(p) : null
    if (!player) { walk(p); continue }
    if (p.children.every(isBlank)) kids.splice(i, 1, player) // the paragraph was only the link
    else { kids.splice(i + 1, 0, player); i++ }
  }
}

// Remove a trailing audio link from paragraph p and return its player, or null.
function takeAudioLink(p) {
  let j = p.children.length - 1
  while (j >= 0 && isBlank(p.children[j])) j--
  const a = p.children[j]
  const href = a?.type === 'element' && a.tagName === 'a' ? String(a.properties?.href ?? '') : ''
  if (!AUDIO.test(href.split(/[?#]/)[0])) return null
  p.children.splice(j)
  const last = p.children[p.children.length - 1]
  if (last?.type === 'text') last.value = last.value.replace(/\s+$/, '')
  const el = (tagName, properties, children = []) => ({ type: 'element', tagName, properties, children })
  return el('figure', { className: ['audio-clip'] }, [
    el('figcaption', {}, [{ type: 'text', value: textOf(a).trim() || 'Listen' }]),
    el('audio', { controls: true, preload: 'metadata', src: href }, [a]),
  ])
}
