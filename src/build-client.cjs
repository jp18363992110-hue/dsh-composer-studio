const fs = require('node:fs')
const path = require('node:path')

const root = path.resolve(__dirname, '..')
const original = path.join(__dirname, 'voice-client.original.js')
const injected = path.join(__dirname, 'studio-client-injected.js')
const output = path.join(root, 'client.js')

let source = fs.readFileSync(original, 'utf8')
const snippet = fs.readFileSync(injected, 'utf8')

function replaceOnce(text, search, replacement) {
  const at = text.indexOf(search)
  if (at < 0) throw new Error(`Anchor not found: ${search.slice(0, 100)}`)
  if (text.indexOf(search, at + search.length) >= 0) throw new Error(`Anchor is not unique: ${search.slice(0, 100)}`)
  return text.slice(0, at) + replacement + text.slice(at + search.length)
}

source = replaceOnce(
  source,
  'window.__ModuleLoader__.load({id:`@deepseek-ai/dsh-experimental-client-ui-voice-input`',
  'window.__ModuleLoader__.load({id:`@local/dsh-composer-studio`',
)

const injectAnchor = 'const inject=[`remote`,`slots`,`locale`];function registerUi(ctx){'
source = replaceOnce(source, injectAnchor, `${snippet}\n${injectAnchor}`)

source = replaceOnce(
  source,
  'function registerUi(ctx){ctx.effect(()=>ctx.locale.register(NS,{zh,en,ja,es,fr,de,ru,pt}));',
  'function registerUi(ctx){ctx.effect(()=>studioInstallStyles());ctx.effect(()=>ctx.locale.register(NS,{zh,en,ja,es,fr,de,ru,pt}));ctx.effect(()=>ctx.locale.register(STUDIO_NS,STUDIO_LOCALES));',
)

source = replaceOnce(
  source,
  'recordings.add(recording);return recording},transcribe:',
  'recordings.add(recording);return recording},createStreamingMic:()=>{const recording=new StudioStreamingMic(()=>{recordings.delete(recording)},microphone.getSnapshot().id);recordings.add(recording);return recording},transcribe:',
)

const voiceRegistration = 'ctx.slots.inject(`conversation.input.activity`,()=>ctx.slots.register({name:`conversation.input.activity`,locale:NS,inject:()=>actions},VoiceInput));'
source = replaceOnce(
  source,
  voiceRegistration,
  'ctx.slots.inject(`conversation.input.activity`,()=>ctx.slots.register({name:`conversation.input.activity`,locale:NS,inject:()=>actions},StudioVoiceInput));ctx.slots.inject(`conversation.input.right`,()=>ctx.slots.register({name:`conversation.input.right`,id:`prompt-optimizer`,order:20,locale:STUDIO_NS},StudioPromptOptimizer));',
)

source = source.replace(/\n?\/\/# sourceMappingURL=client\.js\.map\s*$/, '\n')
fs.writeFileSync(output, source)
console.log(`Generated ${path.relative(root, output)} (${source.length} chars)`)
