const prices = {lite: {'720p':15,'1080p':25,'4K':75},fast:{'720p':30,'1080p':40,'4K':90}};
export function estimate(quality='lite', resolution='720p', clips=1){
  const cents = prices[quality]?.[resolution];
  if (!Number.isInteger(cents) || !Number.isInteger(clips) || clips<1 || clips>100000) throw Error('Invalid tier, resolution or clip count');
  return {usd:cents*clips/100, clips, asOf:'2026-12-23'};
}
function text(prompt){
  if(typeof prompt!=='string'||!prompt.trim()) throw Error('Prompt required');
  return prompt;
}
export function videoBody({prompt,quality='lite',resolution='720p',frame}){
  estimate(quality,resolution);
  const body={model:'veo-3.1',prompt:text(prompt),quality,resolution,aspect_ratio:'16:9'};
  if(frame!==undefined){
    if(typeof frame!=='string'||!/^https:\/\//.test(frame)||!URL.canParse(frame)) throw Error('HTTPS image URL required');
    body.images=[frame];
  }
  return body;
}
async function request(path,body){
  const key=process.env.BEATAPI_API_KEY;
  if(!key) throw Error('Set BEATAPI_API_KEY');
  const res=await fetch('https://api.beatapi.io/v1/'+path,{
    method:body?'POST':'GET',redirect:'error',signal:AbortSignal.timeout(30000),
    headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},
    body:body?JSON.stringify(body):undefined
  });
  if(!res.ok) throw Error('BeatAPI HTTP '+res.status);
  const {data}=await res.json();
  if(!data?.id || !data.status) throw Error('Unexpected task response');
  return data;
}
export const video=options=>request('videos/tasks',videoBody(options));
export const keyframe=prompt=>request('images/tasks',{model:'nano-banana-3',prompt:text(prompt),resolution:'2K',aspect_ratio:'16:9'});
export function task(id){
  if(typeof id!=='string'||!/^[a-zA-Z0-9_-]+$/.test(id)) throw Error('Invalid task ID');
  return request('tasks/'+id);
}
export async function wait(id){
  for(let i=0;i<90;i++){
    const data=await task(id);
    if(data.status==='succeeded') return data.output.media;
    if(!['queued','running','processing','pending','in_progress'].includes(data.status)) throw Error('Task '+id+': '+data.status);
    await new Promise(r=>setTimeout(r,Math.min(60,Math.max(5,Number(data.poll_after_seconds)||8))*1000));
  }
  throw Error('Polling timed out. Resume task '+id);
}
