import { expect } from 'e2e';

const a = new Map();
const b = new Map();
a.set('next', b);
b.set('next', a);

const self = new Map();
self.set('next', self);

expect(self).not.toEqual(a);
console.log('Self-loop differs from two-node cycle');
expect(a).not.toEqual(self);

