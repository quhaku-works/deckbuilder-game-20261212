let context
export let muted=false
export function toggleMute(){muted=!muted}
export function blip(hz=450){
 if(muted||!window.AudioContext)return
 context??=new AudioContext()
 const osc=context.createOscillator(),gain=context.createGain(),t=context.currentTime
 osc.frequency.value=hz
 osc.frequency.exponentialRampToValueAtTime(hz*1.6,t+.12)
 gain.gain.value=.055
 gain.gain.exponentialRampToValueAtTime(.001,t+.18)
 osc.connect(gain).connect(context.destination)
 osc.start();osc.stop(t+.2)
}
