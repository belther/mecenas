// Iteration 009: one plain stage per client commission, shown as a chip on the client's list.
export type Stage = 'pendingOffer' | 'awaitingPayment' | 'paymentUnavailable' | 'inProgress' | 'review' | 'revision'
  | 'approved' | 'disputed' | 'refundPending' | 'refunded';

export type OfferFacts = {
  offer: 'pending' | 'accepted';
  funded: boolean;
  delivery?: 'review' | 'revision' | 'approved' | 'disputed' | 'rejected';
  dispute?: 'open' | 'dismissed' | 'refundPending' | 'refunded';
};

/** `pixAvailable` is false where the sandbox Pix is not configured (production demo, MEC-003):
 * the accepted offer then shows an informative stage instead of asking the client to pay. */
export function offerStage(f: OfferFacts, pixAvailable = true): Stage {
  if (f.offer === 'pending') return 'pendingOffer';
  if (!f.funded) return pixAvailable ? 'awaitingPayment' : 'paymentUnavailable';
  if (f.dispute === 'refunded') return 'refunded';
  if (f.dispute === 'refundPending') return 'refundPending';
  if (f.dispute === 'open') return 'disputed';
  if (f.dispute === 'dismissed' || f.delivery === 'approved') return 'approved';
  if (!f.delivery) return 'inProgress';
  if (f.delivery === 'review') return 'review';
  if (f.delivery === 'revision') return 'revision';
  return 'disputed';
}

/** With several artists, the stage that needs the client first wins. A finished offer
 * (approved, refunded) shows only when no other offer is still in progress. */
const PRIORITY: Stage[] = ['review', 'awaitingPayment', 'paymentUnavailable', 'disputed', 'refundPending', 'revision',
  'inProgress', 'pendingOffer', 'approved', 'refunded'];

export function requestStage(offers: OfferFacts[], pixAvailable = true): Stage | undefined {
  return offers.map(offer => offerStage(offer, pixAvailable)).sort((a, b) => PRIORITY.indexOf(a) - PRIORITY.indexOf(b))[0];
}

export const STAGE_LABEL: Record<Stage, string> = {
  pendingOffer: 'Oferta enviada', awaitingPayment: 'Aguardando Pix', paymentUnavailable: 'Aceita · Pix desligado nesta demo', inProgress: 'Em produção',
  review: 'Entrega para avaliar', revision: 'Revisão pedida', approved: 'Aprovada',
  disputed: 'Em revisão da plataforma', refundPending: 'Reembolso pendente', refunded: 'Reembolsada',
};

/** Stages where the client has to act. */
export const CLIENT_ACTION: ReadonlySet<Stage> = new Set(['review', 'awaitingPayment']);
