import { nestRequest } from '../request/nest';

export function fetchPointFeatures() {
  return nestRequest<Api.Points.FeatureListResp>({
    url: '/admin/point-features',
    method: 'get'
  });
}

export function fetchPatchPointFeature(menuCode: string, data: Api.Points.PatchFeatureReq) {
  return nestRequest<Api.Points.Feature>({
    url: `/admin/point-features/${encodeURIComponent(menuCode)}`,
    method: 'patch',
    data
  });
}

export function fetchPointStats(params: Api.Points.StatsQuery) {
  return nestRequest<Api.Points.StatsResp>({
    url: '/admin/points/stats',
    method: 'get',
    params
  });
}

export function fetchPointStatsUsers(params: Api.Points.StatsUsersQuery) {
  return nestRequest<Api.Points.StatsUsersResp>({
    url: '/admin/points/stats/users',
    method: 'get',
    params
  });
}

export function fetchPointLedgers(params: Api.Points.LedgerListQuery) {
  return nestRequest<Api.Points.LedgerListResp>({
    url: '/admin/point-ledgers',
    method: 'get',
    params
  });
}

export function fetchPointStatsExport(params: Api.Points.StatsQuery) {
  return nestRequest<Api.Points.StatsResp>({
    url: '/admin/points/stats/export',
    method: 'get',
    params
  });
}

export function fetchPointLedgersExport(params: Omit<Api.Points.LedgerListQuery, 'page' | 'pageSize'>) {
  return nestRequest<Api.Points.LedgerExportResp>({
    url: '/admin/point-ledgers/export',
    method: 'get',
    params
  });
}
