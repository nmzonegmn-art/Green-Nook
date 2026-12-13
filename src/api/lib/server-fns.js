import {
  getLocalOrders,
  getLocalSession,
  placeLocalOrder,
  saveLocalContact,
  saveLocalSubscriber,
} from "@/lib/localStore";

export async function placeOrder({ data }) {
  return placeLocalOrder(data);
}

export async function listMyOrders() {
  const session = getLocalSession();
  return session ? getLocalOrders(session.email) : [];
}

export async function submitContact({ data }) {
  return saveLocalContact(data);
}

export async function subscribeNewsletter({ data }) {
  return saveLocalSubscriber(data.email);
}
