import { createServer } from 'http';
import { app } from './rotas';

const PORTA_HTTP = 3000;
const httpServer = createServer(app);

httpServer.listen(PORTA_HTTP, () => {
  console.log(`🎮 Arena IoT Backend rodando na porta ${PORTA_HTTP}`);
  console.log(`🌐 http://localhost:${PORTA_HTTP}`);
});
