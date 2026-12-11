import { nestRequest } from '../request/nest';

export interface ImageDistributionRollout {
  permanentEnabled: boolean;
  userIds: string[];
  updatedAt: string | null;
}

export function fetchImageDistributionRollout() {
  return nestRequest<ImageDistributionRollout>({ url: '/admin/image-distribution-rollout', method: 'get' });
}

export function saveImageDistributionRollout(data: Pick<ImageDistributionRollout, 'permanentEnabled' | 'userIds'>) {
  return nestRequest<ImageDistributionRollout>({ url: '/admin/image-distribution-rollout', method: 'put', data });
}
