export function getPaginationParams(page?: any, limit?: any) {
  const p = Math.max(1, parseInt(String(page || 1), 10));
  const l = Math.min(100, Math.max(1, parseInt(String(limit || 10), 10)));
  return { skip: (p - 1) * l, limit: l, page: p };
}
export function buildPaginationMeta({ total, page, limit }: any) {
  return { total, page, limit, totalPages: Math.ceil(total / limit), hasNextPage: page * limit < total, hasPrevPage: page > 1 };
}
export async function paginateQuery(query: any, countQuery: any, page: number, limit: number) {
  const [data, total] = await Promise.all([query, countQuery]);
  return { data, pagination: buildPaginationMeta({ total, page, limit }) };
}
