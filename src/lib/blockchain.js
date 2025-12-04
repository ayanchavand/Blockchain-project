// src/lib/blockchain.js
// Minimal blockchain for educational/demo use

const encoder = new TextEncoder();

async function sha256Hex(message) {
  const data = encoder.encode(message);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

export class Block {
  constructor(index, timestamp, data, previousHash = '') {
    this.index = index;
    this.timestamp = timestamp;
    this.data = data; // object: { studentId, name, status }
    this.previousHash = previousHash;
    this.hash = ''; // set after compute
  }

  async computeHash() {
    const payload = JSON.stringify({
      index: this.index,
      timestamp: this.timestamp,
      data: this.data,
      previousHash: this.previousHash
    });
    this.hash = await sha256Hex(payload);
    return this.hash;
  }
}

export class Blockchain {
  constructor(chain = []) {
    this.chain = chain.map(b => Object.assign(new Block(), b));
  }

  async initFromStorage(rawChain) {
    // rawChain: array of plain objects (e.g., loaded from localStorage)
    this.chain = [];
    for (let i = 0; i < rawChain.length; i++) {
      const b = rawChain[i];
      const block = new Block(b.index, b.timestamp, b.data, b.previousHash);
      block.hash = b.hash; // assume persisted
      this.chain.push(block);
    }
  }

  async createGenesis() {
    const genesis = new Block(0, new Date().toISOString(), { note: 'genesis' }, '0');
    await genesis.computeHash();
    this.chain = [genesis];
    return genesis;
  }

  getLatest() {
    return this.chain[this.chain.length - 1];
  }

  async addBlock(data) {
    const index = this.chain.length;
    const timestamp = new Date().toISOString();
    const previousHash = this.getLatest() ? this.getLatest().hash : '0';
    const block = new Block(index, timestamp, data, previousHash);
    await block.computeHash();
    this.chain.push(block);
    return block;
  }

  toJSON() {
    return this.chain.map(b => ({
      index: b.index,
      timestamp: b.timestamp,
      data: b.data,
      previousHash: b.previousHash,
      hash: b.hash
    }));
  }

  async isValid() {
    if (this.chain.length === 0) return false;
    for (let i = 1; i < this.chain.length; i++) {
      const current = this.chain[i];
      const prev = this.chain[i - 1];

      // recompute current hash from its content (without trusting stored hash)
      const payload = JSON.stringify({
        index: current.index,
        timestamp: current.timestamp,
        data: current.data,
        previousHash: current.previousHash
      });
      const recalculated = await sha256Hex(payload);

      if (current.hash !== recalculated) return { valid: false, reason: `Hash mismatch at index ${i}` };
      if (current.previousHash !== prev.hash) return { valid: false, reason: `Previous hash mismatch at index ${i}` };
    }
    return { valid: true };
  }
}
