#!/usr/bin/env node
import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {StdioServerTransport} from '@modelcontextprotocol/sdk/server/stdio.js';
import {z} from 'zod';
import {estimate,video,keyframe,task} from './client.mjs';
const s=new McpServer({name:'google-flow-mcp',version:'0.1.0'});
const tier={quality:z.enum(['lite','fast']),resolution:z.enum(['720p','1080p','4K'])};
const prompt=z.string().trim().min(1);
function tool(name,description,inputSchema,fn,readOnlyHint=false){
  s.registerTool(name,{description,inputSchema,annotations:{readOnlyHint,openWorldHint:name!=='veo_estimate'}},async args=>{
    try{return {content:[{type:'text',text:JSON.stringify(await fn(args))}]};}
    catch(e){return {isError:true,content:[{type:'text',text:/^(BeatAPI HTTP \d+|Set BEATAPI_API_KEY|Invalid task ID)$/.test(e.message)?e.message:'Request failed. Check your task list before retrying.'}]};}
  });
}
tool('veo_estimate','Offline USD estimate for 8-second clips only. Excludes images.',{...tier,clips:z.number().int().min(1).max(100000)},a=>estimate(a.quality,a.resolution,a.clips),true);
tool('make_keyframe','Billable. Create one Nano Banana 3 2K image task. Poll flow_task for its output URL.',{prompt,confirm:z.literal(true)},a=>keyframe(a.prompt));
tool('veo_video','Billable. Create one Veo 3.1 clip, optionally from the HTTPS URL of a finished keyframe.',{prompt,...tier,frame:z.string().url().optional(),confirm:z.literal(true)},video);
tool('flow_task','Read a task by ID. On success inspect output.media.',{id:z.string().regex(/^[a-zA-Z0-9_-]+$/)},a=>task(a.id),true);
await s.connect(new StdioServerTransport());
