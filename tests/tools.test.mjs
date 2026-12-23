import test from 'node:test';
import assert from 'node:assert/strict';
import {Client} from '@modelcontextprotocol/sdk/client/index.js';
import {StdioClientTransport} from '@modelcontextprotocol/sdk/client/stdio.js';
test('stdio discovery, estimate and billing guards',async()=>{
 const c=new Client({name:'offline',version:'1'});
 await c.connect(new StdioClientTransport({command:process.execPath,args:['index.mjs'],env:{BEATAPI_API_KEY:''}}));
 try{
  assert.equal((await c.listTools()).tools.length,4);
  const args={quality:'fast',resolution:'1080p'};
  const r=await c.callTool({name:'veo_estimate',arguments:{...args,clips:10}});
  assert.equal(JSON.parse(r.content[0].text).usd,4);
  for(const confirm of [false,true])assert.ok((await c.callTool({name:'veo_video',arguments:{...args,prompt:'x',confirm}})).isError);
 }finally{await c.close()}
});
