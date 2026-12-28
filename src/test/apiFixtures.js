export const users = [
  { id: 1, name: 'Leanne Graham', username: 'Bret', email: 'leanne@example.com', phone: '1-770-736-8031', company: { name: 'Romaguera', catchPhrase: 'Better together' }, website: 'hildegard.org', address: { city: 'Gwenborough', street: 'Kulas Light', suite: 'Apt. 556', zipcode: '92998' } },
  { id: 2, name: 'Ervin Howell', username: 'Antonette', email: 'ervin@example.com', phone: '010-692-6593', company: { name: 'Deckow' } },
  { id: 3, name: 'Clementine Bauch', username: 'Samantha', email: 'clementine@example.com', phone: '1-463-123-4447', company: { name: 'Romaguera' } },
];

export const posts = [{ id: 1, userId: 1, title: 'A useful publication', body: 'This is the body of the user post.' }];
export const response = (data) => ({ ok: true, status: 200, json: async () => data });

export function deferred() {
  let resolve;
  let reject;
  const promise = new Promise((resolvePromise, rejectPromise) => { resolve = resolvePromise; reject = rejectPromise; });
  return { promise, resolve, reject };
}
