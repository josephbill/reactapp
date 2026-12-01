// Simulates a real network call with latency.
// Same shape you'd get from a real REST API.

const initialMembers = [
  { id: 1, name: 'Ada Lovelace',   role: 'Frontend Engineer' },
  { id: 2, name: 'Alan Turing',    role: 'Backend Engineer'  },
  { id: 3, name: 'Grace Hopper',   role: 'DevOps Engineer'   },
  { id: 4, name: 'Linus Torvalds', role: 'Systems Engineer'  },
];

export function fetchMembers() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(initialMembers), 9000);  // fake latency
  });
}

export function createMember(member) {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ ...member, id: Date.now() }), 600);
  });
}