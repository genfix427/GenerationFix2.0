import http from 'node:http';
import app from './app.js';
import { connectDatabase,disconnectDatabase } from './config/db.js';
import { env } from './config/env.js';
import { closeNotificationStreams } from './services/notificationService.js';

let server;
let shuttingDown=false;

async function start(){
  try{
    await connectDatabase();
    server=http.createServer(app);
    server.keepAliveTimeout=65_000;
    server.headersTimeout=66_000;
    server.listen(env.PORT,'0.0.0.0',()=>console.log(`GenerationsFix listening on port ${env.PORT} in ${env.NODE_ENV} mode`));
  }catch(error){
    console.error('Unable to start server:',error.message);
    process.exit(1);
  }
}

async function shutdown(signal){
  if(shuttingDown)return;
  shuttingDown=true;
  console.log(`${signal} received; shutting down gracefully.`);
  closeNotificationStreams();
  const forceTimer=setTimeout(()=>{
    console.error('Graceful shutdown timed out; closing remaining connections.');
    server?.closeAllConnections?.();
    setTimeout(()=>process.exit(1),2_000).unref();
  },20_000);
  forceTimer.unref();

  if(!server){await disconnectDatabase().catch(()=>{});process.exit(0);return;}
  server.close(async error=>{
    clearTimeout(forceTimer);
    await disconnectDatabase().catch(dbError=>console.error('Database shutdown failed:',dbError.message));
    process.exit(error?1:0);
  });
}

process.on('SIGTERM',()=>shutdown('SIGTERM'));
process.on('SIGINT',()=>shutdown('SIGINT'));
process.on('unhandledRejection',error=>{console.error('Unhandled rejection',error);shutdown('unhandledRejection');});
process.on('uncaughtException',error=>{console.error('Uncaught exception',error);shutdown('uncaughtException');});

start();
