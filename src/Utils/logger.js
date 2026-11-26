/* Fynixor Baileys maintained distribution. Upstream notices and license are preserved in LICENSE. */
import P from 'pino';
export default P({ timestamp: () => `,"time":"${new Date().toJSON()}"` });
